import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/ielts", "/secret", "/vault"] },
    sitemap: site + "/sitemap.xml",
  };
}
