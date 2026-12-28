"use client";
import { useReady } from "@/lib/useReady";
import { useState } from "react";
import certs from "@/lib/certificates.json";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
const categories = [...new Set(certs.map((c) => c.category))];
const professional = certs
  .filter((c) => c.name.endsWith("Professional Certificate"))
  .sort((a, b) => (a.name.startsWith("IBM") ? -1 : b.name.startsWith("IBM") ? 1 : 0));
const archive = certs.filter((c) => !professional.includes(c));
function Evidence({ record: c }: { record: (typeof certs)[number] }) {
  return c.url ? (
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={(c.url.startsWith("/") ? "View file for " : "Verify ") + c.name + " in a new tab"}
    >
      {c.url.startsWith("/") ? "View file" : "Verify"}
      <ArrowUpRight size={16} />
    </a>
  ) : (
    <span className="unlinked">No public link</span>
  );
}
export default function Archive() {
  const ready = useReady();
  const [term, search] = useState("");
  const [category, choose] = useState("");
  const [all, expand] = useState(false);
  const filtering = !!(term.trim() || category);
  const shown = filtering
    ? [...professional, ...archive].filter(
        (c) =>
          (!category || c.category === category) &&
          [c.issuer, c.name, c.date].join(" ").toLowerCase().includes(term.trim().toLowerCase()),
      )
    : archive;
  return (
    <section className="section" id="certifications" data-nav="experience">
      <h2>
        Credentials<span>.</span>
      </h2>
      {!filtering && (
        <div className="honours">
          {professional.map((c) => (
            <div key={c.name}>
              <div>
                <span className="mono">
                  {c.issuer} · {c.date}
                </span>
                <h3>{c.name}</h3>
              </div>
              <Evidence record={c} />
            </div>
          ))}
        </div>
      )}
      <div className="tools row">
        <span role="status" className="mono">
          {filtering
            ? shown.length + " " + (shown.length === 1 ? "match" : "matches")
            : certs.length + " credentials"}
        </span>
        <input
          disabled={!ready}
          type="search"
          placeholder="Search title or issuer"
          maxLength={80}
          aria-label="Search credentials"
          value={term}
          onChange={(e) => search(e.target.value)}
        />
        <select
          disabled={!ready}
          aria-label="Credential category"
          value={category}
          onChange={(e) => choose(e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      {!filtering && (
        <button
          disabled={!ready}
          aria-controls="courses"
          aria-expanded={all}
          className="expand"
          onClick={() => expand(!all)}
        >
          {all ? "Collapse course archive" : "View all " + archive.length + " additional courses"}
          {all ? <Minus /> : <Plus />}
        </button>
      )}
      <ul id="courses" className="records">
        {shown.map((c) => (
          <li key={c.name} className={!filtering && !all ? "overflowRecord" : undefined}>
            <strong>{c.name}</strong>
            <span>{c.issuer}</span>
            <span>{c.date}</span>
            <Evidence record={c} />
          </li>
        ))}
      </ul>
      {filtering && (
        <p className="empty">
          {!shown.length && "No credentials found. "}
          <button
            onClick={() => {
              choose("");
              search("");
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </section>
  );
}
