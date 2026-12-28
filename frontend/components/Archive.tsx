"use client";
import { useReady } from "@/lib/useReady";
import { useState } from "react";
import certs from "@/lib/certificates.json";
import { ArrowUpRight } from "lucide-react";
const categories = [...new Set(certs.map((c) => c.category))];
export default function Archive() {
  const ready = useReady();
  const [term, search] = useState("");
  const [category, choose] = useState("");
  const [all, expand] = useState(false);
  const shown = certs.filter(
    (c) =>
      (!category || c.category === category) &&
      [c.issuer, c.name, c.date].join(" ").toLowerCase().includes(term.trim().toLowerCase()),
  );
  const limit = all || term || category ? shown.length : 5;
  return (
    <section className="section" id="certifications" data-nav="certifications">
      <h2>
        Credentials<span>.</span>
      </h2>
      <div className="tools row">
        <span role="status" className="mono">
          {shown.length} of {certs.length} credentials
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
      <ul className="records">
        {shown.map((c, i) => (
          <li key={c.name} className={i >= limit ? "overflowRecord" : undefined}>
            <strong>{c.name}</strong>
            <span>{c.issuer}</span>
            <span>{c.date}</span>
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={"View " + c.name}>
                View <ArrowUpRight size={16} />
              </a>
            ) : (
              <span />
            )}
          </li>
        ))}
      </ul>
      {!shown.length ? (
        <p className="empty">
          No credentials found.{" "}
          <button
            disabled={!ready}
            onClick={() => {
              choose("");
              search("");
            }}
          >
            Clear filters
          </button>
        </p>
      ) : (
        !category &&
        !term && (
          <button
            disabled={!ready}
            aria-expanded={all}
            className="lineLink"
            onClick={() => expand(!all)}
          >
            {all ? "Show fewer credentials" : "View all " + certs.length + " credentials"}
          </button>
        )
      )}
    </section>
  );
}
