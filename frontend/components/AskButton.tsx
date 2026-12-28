"use client";
import { useReady } from "@/lib/useReady";
import { MessagesSquare } from "lucide-react";
export default function AskButton() {
  const ready = useReady();
  return (
    <button
      disabled={!ready}
      className="ask"
      onClick={() => window.dispatchEvent(new Event("portfolio-ask"))}
    >
      <MessagesSquare size={19} /> Ask Saumya
    </button>
  );
}
