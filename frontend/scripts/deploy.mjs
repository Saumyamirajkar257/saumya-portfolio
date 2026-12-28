import fs from "node:fs";
import { execFileSync } from "node:child_process";
const projects = ["saumya-mirajkar-portfolio", "saumya-portfolio"];
const preview = process.argv.includes("--preview");
const branch = preview ? "review" : "main";
const config = "wrangler.jsonc";
if (fs.existsSync(config)) throw Error("Existing wrangler.jsonc would be overwritten");
for (const name of preview ? projects.slice(0, 1) : projects) {
  const bindings = [{ binding: "INBOX", id: "ffbe8dce119249d8b438ff1bbdfdb90a" }];
  const settings = {
    name,
    compatibility_date: "2026-12-17",
    pages_build_output_dir: "./out",
    kv_namespaces: [],
    env: { production: { kv_namespaces: bindings }, preview: { kv_namespaces: [] } },
  };
  fs.writeFileSync(config, JSON.stringify(settings, null, 2), { flag: "wx" });
  try {
    execFileSync(
      process.execPath,
      [
        "node_modules/wrangler/bin/wrangler.js",
        "pages",
        "deploy",
        "out",
        "--project-name",
        name,
        "--branch",
        branch,
        "--commit-dirty=true",
      ],
      { stdio: "inherit" },
    );
  } finally {
    fs.unlinkSync(config);
  }
}
