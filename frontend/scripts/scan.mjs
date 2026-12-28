import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve("..");
const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], {
  cwd: root,
  encoding: "utf8",
})
  .split("\0")
  .filter(Boolean);
const pattern =
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|(?:ghp_|github_pat_|sk-(?:proj-)?)[\w-]{24,}|AIza[\w-]{35}|(?:NEXT_PUBLIC_\w*(?:GEMINI|OPENAI|SECRET|PASSWORD)|admin_gemini_api_key)|(?:passcode|password|secret)\s*(?:===?|:)\s*["'][^"'\s]{4,}["']/i;
let count = 0;
for (const file of files) {
  const full = path.join(root, file);
  if (
    !fs.existsSync(full) ||
    file.endsWith("scripts/scan.mjs") ||
    file.includes("package-lock.json") ||
    fs.statSync(full).size > 2e6
  )
    continue;
  const source = fs.readFileSync(full, "utf8");
  if (source.includes("\x00")) continue;
  count++;
  if (pattern.test(source)) {
    console.error("Review possible credential in", file);
    process.exitCode = 1;
  }
}
console.log("Inspected", count, "working tree text files");
