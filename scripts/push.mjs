#!/usr/bin/env node
/**
 * Safe push helper.
 *
 * Run with:  npm run push
 *
 * It asks whether this push is for the safe "dev" branch or the
 * production "main" branch, then pushes to every configured remote.
 *
 * Safety rules:
 *  - Refuses to run with uncommitted changes.
 *  - Production requires typing DEPLOY to confirm.
 *  - Production refuses to run if origin/main has commits your
 *    branch does not contain (no accidental history rewrites).
 */

import { execFileSync, spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const TEAM_REMOTE = "https://github.com/challengehub-team/Challengehub.git";

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function run(args) {
  const result = spawnSync("git", args, { stdio: "inherit" });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function getTargets() {
  const remotes = git(["remote"]).split(/\r?\n/).filter(Boolean);
  const targets = remotes.map((name) => ({ name, remote: name }));

  const hasTeam = remotes.some((name) => {
    try {
      return git(["remote", "get-url", name]).includes("challengehub-team/Challengehub");
    } catch {
      return false;
    }
  });

  if (!hasTeam) {
    targets.push({ name: "team", remote: TEAM_REMOTE });
  }

  return targets;
}

const changes = git(["status", "--porcelain"]);

if (changes) {
  console.error("You have uncommitted changes. Commit them first:\n");
  console.error(changes);
  process.exit(1);
}

const branch = git(["rev-parse", "--abbrev-ref", "HEAD"]);
console.log(`Current branch: ${branch}`);
console.log("");

const rl = createInterface({ input: stdin, output: stdout });

const choice = (
  await rl.question(
    [
      "Where do you want to push?",
      "  1) dev  - safe test (GitHub builds it, production stays unchanged)",
      "  2) main - PRODUCTION deploy (live website)",
      "  3) cancel",
      "Choose [1/2/3]: ",
    ].join("\n")
  )
).trim();

if (choice === "3" || choice.toLowerCase() === "cancel") {
  rl.close();
  console.log("Cancelled. Nothing was pushed.");
  process.exit(0);
}

const target = choice === "1" ? "dev" : choice === "2" ? "main" : null;

if (!target) {
  rl.close();
  console.error("Invalid choice. Nothing was pushed.");
  process.exit(1);
}

if (target === "main") {
  const confirm = (
    await rl.question('\nType DEPLOY to confirm the production release: ')
  ).trim();

  if (confirm !== "DEPLOY") {
    rl.close();
    console.log("Cancelled. Nothing was pushed.");
    process.exit(0);
  }

  try {
    git(["fetch", "origin", "main"]);
    git(["merge-base", "--is-ancestor", "origin/main", "HEAD"]);
  } catch {
    rl.close();
    console.error("");
    console.error("Your branch is missing commits from origin/main.");
    console.error("Merge origin/main into your branch first, then try again:");
    console.error("  git merge origin/main");
    process.exit(1);
  }
}

rl.close();

const targets = getTargets();

console.log("");
console.log(`Pushing ${branch} -> ${target} on ${targets.length} remote(s)...`);

for (const targetInfo of targets) {
  console.log(`> ${targetInfo.name}`);
  run(["push", targetInfo.remote, `HEAD:${target}`]);
}

console.log("");
console.log(`Done. Pushed to ${target}.`);

if (target === "dev") {
  console.log("Dev build runs verification only. Production is unchanged.");
} else {
  console.log("Production deploy started. Watch it here:");
  console.log("https://github.com/challengehub-team/Challengehub/actions");
}
