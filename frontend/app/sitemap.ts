import { site } from "@/lib/site";
import { projects, projectPath } from "@/lib/projects";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", "/resume", "/privacy", "/terms", ...projects.map(projectPath)].map((path) => ({
    url: site + path,
  }));
}
