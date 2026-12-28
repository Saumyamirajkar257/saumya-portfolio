import type { Metadata } from "next";
const origin = process.env.SITE_URL || "https://saumya-portfolio-acv.pages.dev";
if (new URL(origin).origin !== origin || !origin.startsWith("https://"))
  throw Error("SITE_URL must be an HTTPS origin");
export const site = origin;
export function meta(path: string, name: string, description: string): Metadata {
  const title = name + " — Saumya Mirajkar";
  const images = [
    {
      url: site + (path.startsWith("/projects/") ? path + ".jpg" : "/share.jpg"),
      width: 1200,
      height: 630,
      alt: title,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: site + path },
    openGraph: {
      title,
      description,
      images,
      url: site + path,
      type: path.startsWith("/projects/") ? "article" : "website",
      siteName: "Saumya Mirajkar",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
