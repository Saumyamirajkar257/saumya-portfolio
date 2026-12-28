"use client";
import { useState, useRef, useEffect } from "react";
import { answer, search } from "@/lib/discovery";
import { ArrowUpRight, ArrowRight } from "lucide-react";
const samples = [
  "Compare AutoInvoice and Spider-Wallet",
  "Which projects use IoT?",
  "Explain AutoInvoice’s architecture",
  "Show certifications",
  "Summarize the internship",
];
export default function Discovery({ mode }: { mode: "search" | "ask" }) {
  const [query, set] = useState("");
  const [question, ask] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const isAsk = mode === "ask";
  const result = question ? answer(question) : null;
  const hits = (isAsk ? result?.sources : search(query)) || [];
  useEffect(() => {
    input.current?.focus();
  }, [mode]);
  function send(q: string) {
    if (q.trim()) {
      ask(q.trim());
      set("");
      input.current?.focus();
    }
  }
  return (
    <div
      className="discovery"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.currentTarget.closest("dialog")?.close();
          return;
        }
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("input,a"));
        const i = items.indexOf(e.target as HTMLElement);
        if (i < 0) return;
        e.preventDefault();
        items[(i + items.length + (e.key === "ArrowDown" ? 1 : -1)) % items.length].focus();
      }}
    >
      {isAsk && (
        <p>
          This guide matches your question to published notes on this device. It uses fixed rules,
          no language model, and keeps no chat history.
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isAsk) send(query);
          else if (hits.length) {
            e.currentTarget.closest("dialog")?.close();
            window.location.assign(hits[0].url);
          }
        }}
      >
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(e) => set(e.target.value)}
          aria-label={isAsk ? "Ask a question" : "Search portfolio"}
          placeholder={isAsk ? "Ask about Saumya’s work" : "Search projects, skills, credentials…"}
          maxLength={240}
        />
        {isAsk && (
          <button aria-label="Ask question">
            <ArrowRight />
          </button>
        )}
      </form>
      {isAsk && !question && (
        <div className="questions">
          {samples.map((q) => (
            <button key={q} onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
      <div role="status">
        {isAsk ? (
          result && (
            <>
              <strong>{question}</strong>
              <p>{result.text}</p>
            </>
          )
        ) : !hits.length ? (
          <p>No results. Try Arduino, React or résumé.</p>
        ) : (
          <span className="sr">
            {hits.length} {hits.length === 1 ? "result" : "results"}
          </span>
        )}
      </div>
      {isAsk && !!hits.length && <span className="label">Sources</span>}
      <div className="hits">
        {hits.map((d) => (
          <a
            key={d.title}
            href={d.url}
            target={d.url.startsWith("https://") ? "_blank" : undefined}
            rel="noreferrer"
          >
            {d.title}
            <small>{d.type}</small>
            <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
      {isAsk && result && (
        <div className="questions followup">
          <span className="mono">Ask next</span>
          {(result.sources[0]?.type === "Case study"
            ? [
                "How was " + result.sources[0].title + " tested?",
                "Explain " + result.sources[0].title + " architecture",
                "Which projects use React?",
              ]
            : samples
          )
            .filter((q) => q !== question)
            .slice(0, 2)
            .map((q) => (
              <button
                key={q}
                onClick={() => {
                  send(q);
                  input.current?.focus();
                }}
              >
                {q}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
