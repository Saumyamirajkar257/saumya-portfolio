import { meta } from "@/lib/site";
import {
  resume,
  email,
  dates,
  internship,
  education,
  contribution,
  skills,
  school,
  github,
} from "@/lib/profile";
import { projects, projectPath } from "@/lib/projects";
import { ArrowUpRight, Download } from "lucide-react";
import Print from "./Print";
export const metadata = meta(
  "/resume",
  "Résumé",
  "Print Saumya Mirajkar’s professional summary or open the one-page résumé PDF.",
);
export default function Resume() {
  return (
    <article className="wrap prose summary section">
      <p className="label">
        <span />
        Professional summary
      </p>
      <h1>Saumya Mirajkar</h1>
      <p>
        Computer Engineering &amp; IoT · Pune, Maharashtra · <a href={"mailto:" + email}>{email}</a>{" "}
        · <a href={github}>GitHub</a> · <a href="/">Portfolio</a>
      </p>
      <div className="cta">
        <a className="button" href={resume} download>
          Download PDF <Download size={18} />
        </a>
        <a href={resume}>
          View PDF <ArrowUpRight size={18} />
        </a>
        <Print />
      </div>
      <p>
        Computer engineering student building full-stack billing tools, offline web apps and
        sensor-driven prototypes.
      </p>
      <h2>Experience</h2>
      <strong>
        {internship} · {dates}
      </strong>
      <p>{contribution}</p>
      <h2>Selected projects</h2>
      {projects.map((p) => (
        <div key={p.slug}>
          <a href={projectPath(p)}>
            {p.title}
            <ArrowUpRight size={15} />
          </a>
          <p>{p.summary}</p>
        </div>
      ))}
      <h2>Technical skills</h2>
      <p>{skills.join(" · ")}</p>
      <h2>Education</h2>
      <p>
        {education}
        <br />
        {school}
      </p>
      <a className="lineLink" href="/#certifications">
        View credentials
      </a>
    </article>
  );
}
