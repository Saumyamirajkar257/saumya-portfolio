"use client";
import { useState } from "react";
import { useReady } from "@/lib/useReady";
import { ArrowUpRight } from "lucide-react";
import { disciplines } from "@/lib/profile";
import { projectPath, projects } from "@/lib/projects";
import { skillEvidence } from "@/lib/evidence";

export default function Skills() {
  const [active, select] = useState("React");
  const ready = useReady();
  return (
    <section className="section practice" data-nav="about" id="skills">
      <h2 className="label">
        <span />
        Skills in practice
      </h2>
      <div className="split">
        <label className="chooseSkill">
          Select a skill
          <select disabled={!ready} value={active} onChange={(e) => select(e.target.value)}>
            {disciplines.map(([title, items]) => (
              <optgroup key={title} label={title}>
                {items.map((skill) => (
                  <option key={skill}>{skill}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="desktopSkills">
          {disciplines.map(([title, items]) => (
            <div key={title} className="skillSet">
              <h3>{title}</h3>
              <div className="filters skills">
                {items.map((skill) => (
                  <button
                    key={skill}
                    disabled={!ready}
                    aria-pressed={active === skill}
                    onClick={() => select(skill)}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="matches" aria-live="polite">
          <h3>{active}</h3>
          {active === "AI coursework" ? (
            <a href="#certifications">
              <strong>Professional certificates</strong>
              <span>Studying AI with IBM and Google. Explore the coursework below.</span>
              <ArrowUpRight size={18} />
            </a>
          ) : (
            projects
              .filter((p) => p.stack.includes(active))
              .map((p) => (
                <a key={p.slug} href={projectPath(p)}>
                  <strong>{p.title}</strong>
                  <span>{skillEvidence(active, p)}</span>
                  <ArrowUpRight size={18} />
                </a>
              ))
          )}
        </div>
      </div>
      <noscript>
        <p>{disciplines.flatMap((d) => d[1]).join(" · ")}</p>
      </noscript>
    </section>
  );
}
