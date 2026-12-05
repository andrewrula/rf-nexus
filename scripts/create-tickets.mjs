#!/usr/bin/env node
// Creates GitHub labels, milestones and issues from a tickets file, using the GitHub CLI (gh).
//
// Run it from the ROOT of your repo:
//   node scripts/create-tickets.mjs tickets/m0.json            (dry run: shows the plan, changes nothing)
//   node scripts/create-tickets.mjs tickets/m0.json --create   (really creates everything)
//
// Safe to run twice: labels and milestones that exist are reused, and any ticket whose
// title already exists as an issue is skipped.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const doCreate = args.includes("--create");
const ticketFile = args.find((a) => !a.startsWith("--"));

if (!ticketFile) {
  console.error("Usage: node scripts/create-tickets.mjs <tickets-file.json> [--create]");
  process.exit(1);
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    console.error(`Could not read ${path}: ${err.message}`);
    process.exit(1);
  }
}

const config = readJson("tickets/config.json");
const tickets = readJson(ticketFile);

// ---------- 1. Check the ticket file before touching GitHub ----------

const milestoneTitles = config.milestones.map((m) => m.title);
const labelNames = config.labels.map((l) => l.name);
const problems = [];
const seenTitles = new Set();

tickets.forEach((t, i) => {
  const where = `Ticket ${i + 1} ("${t.title ?? "no title"}")`;
  for (const field of ["title", "epic", "milestone", "description", "doneWhen"]) {
    if (!t[field]) problems.push(`${where}: missing "${field}"`);
  }
  if (t.milestone && !milestoneTitles.includes(t.milestone)) {
    problems.push(`${where}: milestone "${t.milestone}" is not in tickets/config.json`);
  }
  for (const label of t.labels ?? []) {
    if (!labelNames.includes(label)) {
      problems.push(`${where}: label "${label}" is not in tickets/config.json`);
    }
  }
  if (seenTitles.has(t.title)) problems.push(`${where}: duplicate title in this file`);
  seenTitles.add(t.title);
});

if (problems.length > 0) {
  console.error("Fix these problems first (nothing was created):\n");
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

// ---------- 2. Helpers for talking to GitHub ----------

function gh(ghArgs) {
  return execFileSync("gh", ghArgs, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

function lines(text) {
  return text.split("\n").map((s) => s.trim()).filter(Boolean);
}

function pause(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function buildBody(t) {
  return [
    `**Epic:** ${t.epic}`,
    `## Description\n${t.description}`,
    `## Done when\n${t.doneWhen}`,
    `## Test\n${t.test ?? "No automated test (no testable output)."}`,
  ].join("\n\n");
}

// ---------- 3. Find the repo ----------

let repo;
try {
  repo = gh(["repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"]).trim();
} catch {
  console.error(
    "Could not reach GitHub. Check that:\n" +
      "  - the GitHub CLI (gh) is installed\n" +
      "  - you have run: gh auth login\n" +
      "  - you are running this from inside your repo folder"
  );
  process.exit(1);
}

console.log(`Repo: ${repo}`);
console.log(doCreate ? "Mode: CREATE (changes will be made)\n" : "Mode: DRY RUN (nothing will be changed)\n");

// ---------- 4. Labels ----------

const epicNames = [...new Set(tickets.map((t) => t.epic))];
const allLabels = [
  ...config.labels,
  ...epicNames.map((e) => ({ name: `epic: ${e}`, color: "ededed", description: "Epic" })),
];

console.log(`Labels (${allLabels.length}): ${allLabels.map((l) => l.name).join(", ")}`);
if (doCreate) {
  for (const l of allLabels) {
    // --force updates the label if it already exists
    gh(["label", "create", l.name, "--color", l.color, "--description", l.description ?? "", "--force"]);
  }
}

// ---------- 5. Milestones ----------

const existingMilestones = lines(
  gh(["api", "repos/{owner}/{repo}/milestones?state=all&per_page=100", "--paginate", "-q", ".[].title"])
);

console.log("\nMilestones:");
for (const m of config.milestones) {
  if (existingMilestones.includes(m.title)) {
    console.log(`  exists   ${m.title}`);
  } else {
    console.log(`  ${doCreate ? "creating" : "would create"} ${m.title}`);
    if (doCreate) {
      gh(["api", "repos/{owner}/{repo}/milestones", "-f", `title=${m.title}`, "-f", `description=${m.description ?? ""}`]);
    }
  }
}

// ---------- 6. Issues ----------

const existingIssues = new Set(
  lines(gh(["issue", "list", "--state", "all", "--limit", "1000", "--json", "title", "-q", ".[].title"]))
);

console.log("\nIssues:");
let created = 0;
let skipped = 0;

for (const t of tickets) {
  if (existingIssues.has(t.title)) {
    console.log(`  skip (already exists)  ${t.title}`);
    skipped++;
    continue;
  }
  console.log(`  ${doCreate ? "creating" : "would create"}  [${t.milestone}] ${t.title}`);
  if (doCreate) {
    const issueArgs = ["issue", "create", "--title", t.title, "--body", buildBody(t), "--milestone", t.milestone];
    for (const label of [...(t.labels ?? []), `epic: ${t.epic}`]) issueArgs.push("--label", label);
    gh(issueArgs);
    pause(1000); // be gentle with GitHub's rate limits
  }
  created++;
}

console.log(
  `\nDone. ${doCreate ? "Created" : "Would create"} ${created} issue(s), skipped ${skipped}.` +
    (doCreate ? "" : "\nRun again with --create to do it for real.")
);
