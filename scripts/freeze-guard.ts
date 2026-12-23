/**
 * Deploy freeze guard (WP-13) — run in CI on pushes to master: `pnpm ops:freeze-guard`.
 * Also `pnpm ops:freeze-guard --calendar` prints the freeze windows.
 *
 * Reads the pushed range from FREEZE_BASE / FREEZE_HEAD (set by CI from the push event), else
 * HEAD~1..HEAD. Fails (exit 1) when code files change during a freeze window without
 * "FREEZE-EXCEPTION: <reason>" in a commit message. Content and fact fixes always pass.
 */
import { execFileSync } from "node:child_process";
import { freezeVerdict, freezeWindows } from "../lib/ops/freeze.ts";

function git(args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

if (process.argv.includes("--calendar")) {
  for (const w of freezeWindows()) console.log(`${w.from} → ${w.to}  ${w.label}`);
  process.exit(0);
}

const SHA = /^[0-9a-f]{7,40}$/;
const head = process.env.FREEZE_HEAD && SHA.test(process.env.FREEZE_HEAD) ? process.env.FREEZE_HEAD : "HEAD";
let base = process.env.FREEZE_BASE && SHA.test(process.env.FREEZE_BASE) && !/^0+$/.test(process.env.FREEZE_BASE) ? process.env.FREEZE_BASE : "";
if (!base) {
  try {
    base = git(["rev-parse", `${head}~1`]);
  } catch {
    console.log("freeze-guard: no previous commit to compare with; nothing to check.");
    process.exit(0);
  }
}

const files = git(["diff", "--name-only", `${base}..${head}`]).split("\n").filter(Boolean);
const messages = git(["log", "--format=%B%x00", `${base}..${head}`]).split("\0").map((m) => m.trim()).filter(Boolean);
const now = process.env.FREEZE_NOW ? Date.parse(process.env.FREEZE_NOW) : Date.now();
const v = freezeVerdict(now, files, messages);

console.log(`freeze-guard: ${files.length} files changed, ${v.codeFiles.length} code files; ${v.reason}`);
if (!v.ok) {
  console.error(`Code files:\n  ${v.codeFiles.slice(0, 30).join("\n  ")}`);
  process.exit(1);
}
