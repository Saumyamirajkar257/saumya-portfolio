"use client";
import { useReady } from "@/lib/useReady";
import { useState } from "react";
import { projects, projectPath } from "@/lib/projects";
import { skills } from "@/lib/profile";
import { ArrowUpRight } from "lucide-react";
export default function Skills() {
  const ready = useReady();
  const [active, choose] = useState("React");
  return (
    <section id="skills" data-nav="about" className="section split">
      <h2 className="label">
        <span />
        Skills in practice
      </h2>
      <div>
        <div className="filters skills">
          {skills.map((s) => (
            <button disabled={!ready} key={s} aria-pressed={s === active} onClick={() => choose(s)}>
              {s}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="matches">
          {projects
            .filter((p) => p.stack.includes(active))
            .map((p) => (
              <a key={p.slug} href={projectPath(p)}>
                <strong>{p.title}</strong>
                <span>
                  {active === "Python"
                    ? "Generating the single-page résumé with ReportLab"
                    : p.role.split(" · ")[1]}
                </span>
                <ArrowUpRight size={18} />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
