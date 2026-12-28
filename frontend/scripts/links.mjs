import fs from "node:fs";
const urls = new Set();
for (const file of fs.readdirSync("out", { recursive: true }).filter((f) => f.endsWith(".html"))) {
  const content = fs.readFileSync("out/" + file, "utf8");
  for (const [, url] of content.matchAll(/<a [^>]*href="(https:\/\/[^"]+)"/g)) urls.add(url);
}
for (const c of JSON.parse(fs.readFileSync("lib/certificates.json", "utf8")))
  if (c.url.startsWith("https://")) urls.add(c.url);
for (const url of urls) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
    await r.body?.cancel();
    console.log(r.status, url);
    if (!r.ok) process.exitCode = 1;
  } catch {
    console.error("Unreachable", url);
    process.exitCode = 1;
  }
}
