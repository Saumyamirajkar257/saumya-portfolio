"use client";
import { useReady } from "@/lib/useReady";
import { useState } from "react";
import { Link2 } from "lucide-react";

export default function Share({ url }: { url: string }) {
  const ready = useReady();
  const [label, set] = useState("Copy link");
  return (
    <>
      <button
        disabled={!ready}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            set("Link copied");
          } catch {
            set("Select link");
          }
        }}
      >
        <Link2 size={18} />
        <span role="status">{label}</span>
      </button>
      {label === "Select link" && (
        <input aria-label="Case study URL" readOnly value={url} onFocus={(e) => e.target.select()} />
      )}
    </>
  );
}
