"use client";
import { useReady } from "@/lib/useReady";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectPath, projects } from "@/lib/projects";
const fields = ["All", ...new Set(projects.map((p) => p.field))];
export default function Work() {
  const ready = useReady();
  const [field, setField] = useState("All");
  const [query, setQuery] = useState("");
  const visible = projects.filter(
    (p) =>
      (field === "All" || p.field === field) &&
      [p.title, p.summary, ...p.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section id="projects" className="section wrap" data-nav="projects">
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="row tools">
        <div className="filters" role="group" aria-label="Project category">
          {fields.map((f) => (
            <button disabled={!ready} key={f} aria-pressed={field === f} onClick={() => setField(f)}>
              {f}
            </button>
          ))}
        </div>
        <input
          disabled={!ready}
          type="search"
          value={query}
          placeholder="Find a project or skill"
          aria-label="Filter projects"
          onChange={(e) => setQuery(e.target.value)}
          maxLength={60}
        />
      </div>
      <span className="sr" role="status">
        {visible.length} projects
      </span>
      {visible.map((p) => (
        <a
          key={p.slug}
          href={projectPath(p)}
          className={"project " + (p.slug === "autoinvoice" ? "feature" : "")}
        >
          {p.slug === "autoinvoice" && (
            <div className="proof">
              <img src={p.image!.src} loading="lazy" alt="" width="1440" height="960" />
            </div>
          )}
          <div className="projectText">
            <div className="mono">
              <span className="num">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>{" "}
              &nbsp;/&nbsp; {p.field} &nbsp;·&nbsp; {p.status}
            </div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <span className="stack">{p.stack.slice(0, 4).join("  /  ")}</span>
          </div>
          <ArrowUpRight size={34} />
        </a>
      ))}
      {!visible.length && (
        <p className="empty">
          No projects match those filters.{" "}
          <button
            disabled={!ready}
            onClick={() => {
              setField("All");
              setQuery("");
            }}
          >
            Show all projects
          </button>
        </p>
      )}
    </section>
  );
}
