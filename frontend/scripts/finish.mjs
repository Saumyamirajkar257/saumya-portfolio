import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// Static Pages has no per-request nonce. Limit script execution to this build's Next boot scripts.
for (const file of fs.readdirSync("out", { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const dest = path.join("out", file);
  const html = fs.readFileSync(dest, "utf8");
  const hashes = new Set();
  for (const [, attrs, content] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!content || attrs.includes("src=") || attrs.includes("ld+json")) continue;
    hashes.add("'sha256-" + createHash("sha256").update(content).digest("base64") + "'");
  }
  if (!hashes.size || !html.includes("<head>")) throw Error("Review changed Next markup in " + file);
  const policy =
    "script-src 'self' " + Array.from(hashes).join(" ") + "; script-src-attr 'none'; base-uri 'none'";
  const tag = '<meta http-equiv="Content-Security-Policy" content="' + policy + '"/>';
  fs.writeFileSync(dest, html.replace("<head>", "<head>" + tag));
}
