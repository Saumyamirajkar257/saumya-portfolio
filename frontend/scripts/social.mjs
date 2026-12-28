// Render the public share layout against local assets only. Run after installing Chromium.
import { chromium } from "@playwright/test";
import fs from "node:fs";
import { projects } from "../lib/projects.ts";
const asset = (file, mime) =>
  "data:" + mime + ";base64," + fs.readFileSync(file).toString("base64");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const font = asset(
    "node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
    "font/woff2",
  );
  for (const p of projects) {
    const src =
      p.image?.src || (p.gallery ? "/projects/" + p.gallery[0].src + ".webp" : "/share.jpg");
    const picture = asset(
      "public" + src,
      src.endsWith(".svg") ? "image/svg+xml" : src.endsWith(".jpg") ? "image/jpeg" : "image/webp",
    );
    await page.setContent(`<style>
 @font-face{font-family:Anton;src:url(${font})}
 *{box-sizing:border-box;margin:0}
 body{background:#101010;color:#f0eee7;font:24px Arial;display:flex;height:100vh;align-items:center}
 main{width:52%;padding:60px;display:grid;align-content:space-between;height:100%}
 section{flex:1;background:${p.lab === "payment" ? "#afc0b4" : p.lab === "transfer" ? "#df9a41" : "#d8d4cb"};height:100%;display:grid;align-items:center;overflow:hidden}
 section img{width:104%;margin-left:7%;box-shadow:0 16px 36px #10101044}
 h1{font:80px/1.09 Anton;text-transform:uppercase;letter-spacing:-.025em;margin:20px 0 0}
 span{color:#ff6939}small{font:21px monospace}
 </style><main><img width="88" src="${asset("public/favicon.svg", "image/svg+xml")}"><div><small></small><h1></h1></div><p>Saumya Mirajkar <span> / </span> Engineering portfolio</p></main><section><img src="${picture}"></section>`);
    await page.evaluate(
      async ({ field, title }) => {
        document.querySelector("small").textContent = field;
        const h = document.querySelector("h1");
        h.textContent = title;
        h.append(Object.assign(document.createElement("span"), { textContent: "." }));
        await document.fonts.ready;
        while (h.scrollWidth > h.clientWidth && parseInt(getComputedStyle(h).fontSize) > 45)
          h.style.fontSize = parseInt(getComputedStyle(h).fontSize) - 1 + "px";
      },
      { field: p.field, title: p.title },
    );
    await page.screenshot({ path: "public/projects/" + p.slug + ".jpg", quality: 88 });
  }
} finally {
  await browser.close();
}
