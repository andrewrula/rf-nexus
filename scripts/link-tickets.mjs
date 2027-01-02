#!/usr/bin/env node
// Adds GitHub's built-in "blocked by" links between EXISTING issues, using the GitHub CLI (gh).
// It only adds links. It never removes a link or changes an issue's text.
//
// Run it from the ROOT of your repo:
//   node scripts/link-tickets.mjs tickets/dependencies.json          (dry run: shows what would be linked)
//   node scripts/link-tickets.mjs tickets/dependencies.json --link   (really adds the links)
//
// In the file, "issue" and "blockedBy" may use an issue number or an exact title. Titles let new tickets
// be planned before they have numbers. Create the tickets first, then run this.
//
// Links that already exist are left alone, so it is safe to run twice.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const doLink = args.includes("--link");
const file = args.find((a) => !a.startsWith("--"));

if (!file) {
  console.error("Usage: node scripts/link-tickets.mjs <dependencies-file.json> [--link]");
  process.exit(1);
}

let entries;
try {
  entries = JSON.parse(readFileSync(file, "utf8"));
} catch (err) {
  console.error(`Could not read ${file}: ${err.message}`);
  process.exit(1);
}

function gh(ghArgs) {
  return execFileSync("gh", ghArgs, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 50 * 1024 * 1024 });
}

function lines(text) {
  return text.split("\n").map((s) => s.trim()).filter(Boolean);
}

function pause(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

// The link API wants each issue's internal id, which is not the same as its #number.
let issues;
try {
  const out = gh(["api", "repos/{owner}/{repo}/issues?state=all&per_page=100", "--paginate", "-q", ".[] | select(.pull_request == null) | {number, id, title}"]);
  issues = new Map(lines(out).map((line) => JSON.parse(line)).map((issue) => [issue.number, issue]));
} catch (err) {
  console.error(`Could not read the issues from GitHub: ${err.stderr || err.message}`);
  console.error("Check that gh is installed, you are logged in, and you are inside your repo folder.");
  process.exit(1);
}

// Turn each number or title in the file into an issue number.
const byTitle = new Map([...issues.values()].map((issue) => [issue.title, issue.number]));
const problems = [];

function find(ref) {
  const number = typeof ref === "number" ? ref : byTitle.get(ref);
  if (!issues.has(number)) problems.push(`No issue found for ${JSON.stringify(ref)}`);
  return number;
}

// Check the whole file before changing anything.
for (const e of entries) {
  const number = find(e.issue ?? e.title);
  const issue = issues.get(number);
  if (issue && e.title && issue.title !== e.title) {
    problems.push(`#${number} is titled "${issue.title}", but the file says "${e.title}"`);
  }
  e.issue = number;
  e.blockedBy = e.blockedBy.map(find);
}
if (problems.length > 0) {
  console.error("Fix these problems first (nothing was linked). Have the new tickets been created yet?\n");
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}

console.log(doLink ? "Mode: LINK (changes will be made)\n" : "Mode: DRY RUN (nothing will be changed)\n");

let added = 0;
let existing = 0;

for (const e of entries) {
  const path = `repos/{owner}/{repo}/issues/${e.issue}/dependencies/blocked_by`;
  const already = new Set(lines(gh(["api", path, "--paginate", "-q", ".[].number"])).map(Number));
  for (const b of e.blockedBy) {
    if (already.has(b)) {
      existing++;
      continue;
    }
    console.log(`  ${doLink ? "linking" : "would link"}  #${e.issue} blocked by #${b}`);
    if (doLink) {
      try {
        gh(["api", "--method", "POST", path, "-F", `issue_id=${issues.get(b).id}`]);
      } catch (err) {
        console.error(`\nStopped at #${e.issue} blocked by #${b}: ${err.stderr || err.message}`);
        console.error(`Added ${added} link(s) before stopping. It is safe to run again.`);
        process.exit(1);
      }
      pause(1000); // be gentle with GitHub's rate limits
    }
    added++;
  }
}

console.log(
  `\nDone. ${doLink ? "Added" : "Would add"} ${added} link(s), ${existing} already there.` +
    (doLink ? "" : "\nRun again with --link to do it for real.")
);
