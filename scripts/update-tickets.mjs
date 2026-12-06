#!/usr/bin/env node
// Updates the descriptions of EXISTING GitHub issues from a tickets file, using the GitHub CLI (gh).
// Issues are matched by exact title. Only the description (body) is changed.
//
// Run it from the ROOT of your repo:
//   node scripts/update-tickets.mjs tickets/m1-a.json            (dry run: shows what would change)
//   node scripts/update-tickets.mjs tickets/m1-a.json --update   (really updates the issues)
//
// Tickets whose title has no matching issue are listed but not created (use create-tickets.mjs for those).
// Issues whose description already matches are left alone, so it is safe to run twice.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const doUpdate = args.includes("--update");
const ticketFile = args.find((a) => !a.startsWith("--"));

if (!ticketFile) {
  console.error("Usage: node scripts/update-tickets.mjs <tickets-file.json> [--update]");
  process.exit(1);
}

let tickets;
try {
  tickets = JSON.parse(readFileSync(ticketFile, "utf8"));
} catch (err) {
  console.error(`Could not read ${ticketFile}: ${err.message}`);
  process.exit(1);
}

function gh(ghArgs) {
  return execFileSync("gh", ghArgs, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 50 * 1024 * 1024 });
}

function pause(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

// This must match how create-tickets.mjs builds the description.
function buildBody(t) {
  return [
    `**Epic:** ${t.epic}`,
    `## Description\n${t.description}`,
    `## Done when\n${t.doneWhen}`,
    `## Test\n${t.test ?? "No automated test (no testable output)."}`,
  ].join("\n\n");
}

// GitHub may change line endings or trailing spaces, so compare ignoring those.
function normalize(text) {
  return (text ?? "").replace(/\r\n/g, "\n").trim();
}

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
console.log(doUpdate ? "Mode: UPDATE (issue descriptions will be changed)\n" : "Mode: DRY RUN (nothing will be changed)\n");

const existing = JSON.parse(
  gh(["issue", "list", "--state", "all", "--limit", "1000", "--json", "number,title,body,state"])
);
const byTitle = new Map(existing.map((issue) => [issue.title, issue]));

let updated = 0;
let unchanged = 0;
let missing = 0;

for (const t of tickets) {
  const issue = byTitle.get(t.title);
  if (!issue) {
    console.log(`  not found (not created)  ${t.title}`);
    missing++;
    continue;
  }
  const newBody = buildBody(t);
  if (normalize(issue.body) === normalize(newBody)) {
    console.log(`  already up to date  #${issue.number}  ${t.title}`);
    unchanged++;
    continue;
  }
  const note = issue.state === "CLOSED" ? " (closed issue)" : "";
  console.log(`  ${doUpdate ? "updating" : "would update"}  #${issue.number}${note}  ${t.title}`);
  if (doUpdate) {
    gh(["issue", "edit", String(issue.number), "--body", newBody]);
    pause(1000); // be gentle with GitHub's rate limits
  }
  updated++;
}

console.log(
  `\nDone. ${doUpdate ? "Updated" : "Would update"} ${updated}, already up to date ${unchanged}, not found ${missing}.` +
    (doUpdate ? "" : "\nRun again with --update to do it for real.")
);
