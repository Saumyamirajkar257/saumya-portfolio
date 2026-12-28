"use client";
import { useReady } from "@/lib/useReady";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Search, Menu, X } from "lucide-react";
import { menu } from "@/lib/profile";
import Discovery from "./Discovery";
type Mode = "menu" | "search" | "ask";

export default function Navigation() {
  const ready = useReady();
  const path = usePathname();
  const [current, setCurrent] = useState("");
  const [mode, setMode] = useState<Mode | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    function track() {
      const here = sections
        .filter((el) => el.getBoundingClientRect().top <= Math.min(190, innerHeight / 3))
        .at(-1);
      setCurrent(
        path.startsWith("/projects/")
          ? "projects"
          : path !== "/"
            ? ""
            : scrollY + innerHeight >= document.documentElement.scrollHeight - 3
              ? "contact"
              : here?.dataset.nav || "home",
      );
    }
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else setMode("search");
      }
    }
    const ask = () => setMode("ask");
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    window.addEventListener("keydown", keys);
    window.addEventListener("portfolio-ask", ask);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      window.removeEventListener("keydown", keys);
      window.removeEventListener("portfolio-ask", ask);
    };
  }, [path]);
  useEffect(() => {
    if (!mode) return;
    const el = dialog.current!;
    el.showModal();
    el.querySelector("input")?.focus();
    document.documentElement.classList.add("locked");
    return () => document.documentElement.classList.remove("locked");
  }, [mode]);
  const links = menu.map(([label, id]) => (
    <a key={id} href={"/#" + id} aria-current={current === id ? "location" : undefined}>
      {label}
    </a>
  ));
  return (
    <>
      <header>
        <div className="wrap bar">
          <a href="/#home" className="logo" aria-label="Saumya Mirajkar home">
            <img width="67" height="36" alt="" src="/favicon.svg" />
          </a>
          <nav aria-label="Main">{links}</nav>
          <div className="actions">
            <button
              disabled={!ready}
              aria-label="Search portfolio"
              aria-keyshortcuts="Control+k Meta+k"
              title="Search (Ctrl or ⌘ K)"
              onClick={() => setMode("search")}
            >
              <Search size={21} />
            </button>
            <a
              aria-current={path === "/resume" ? "page" : undefined}
              className="resume"
              href="/resume"
            >
              Résumé <ArrowUpRight size={17} />
            </a>
            <button
              disabled={!ready}
              aria-label="Menu"
              className="hamburger"
              onClick={() => setMode("menu")}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label={
          mode === "menu" ? "Navigation" : mode === "ask" ? "Ask Saumya" : "Search portfolio"
        }
        onClose={() => setMode(null)}
        onClick={(e) => {
          if (e.target === dialog.current || (e.target as Element).closest("a"))
            dialog.current?.close();
        }}
      >
        <div className="dialogBody">
          <div className="dialogBar">
            {mode === "menu" ? (
              <span className="label">Navigation</span>
            ) : (
              <div className="filters" role="group" aria-label="Discovery mode">
                <button aria-pressed={mode === "search"} onClick={() => setMode("search")}>
                  Search
                </button>
                <button aria-pressed={mode === "ask"} onClick={() => setMode("ask")}>
                  Ask Saumya
                </button>
              </div>
            )}
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {mode === "menu" ? (
            <nav className="mobileLinks" aria-label="Mobile">
              {links}
              <a href="/#skills">Skills</a>
              <a href="/#certifications">Credentials</a>
              <button onClick={() => setMode("ask")}>Ask Saumya</button>
            </nav>
          ) : (
            mode && <Discovery mode={mode} />
          )}
        </div>
      </dialog>
      <noscript>
        <nav className="plain">
          {links}
          <a href="/#skills">Skills</a>
          <a href="/#certifications">Credentials</a>
        </nav>
      </noscript>
    </>
  );
}
