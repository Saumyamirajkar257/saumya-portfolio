"use client";
import { useReady } from "@/lib/useReady";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Project } from "@/lib/projects";
function Rain() {
  const [wet, setWet] = useState(20);
  const [running, setRunning] = useState(false);
  return (
    <>
      <h3>Rain sensor</h3>
      <p>
        Move the sensor level above 60 to start a sweep. Drop below 35 to stop. The gap prevents rapid
        switching near a single threshold. These are illustrative values.
      </p>
      <svg viewBox="0 0 420 115" className="meter" aria-hidden="true">
        <path
          stroke="currentColor"
          fill="none"
          d="M8 88h230m-150 7V39m57 56V39M290 94a55 55 0 0 1 110 0z"
        />
        <rect x="8" y="64" height="12" width={wet * 2.3} fill="currentColor" />
        <g
          style={{
            transform: "rotate(" + (running ? 54 : -54) + "deg)",
            transformOrigin: "345px 94px",
            transition: "transform .45s ease",
          }}
          stroke="currentColor"
          strokeWidth="4"
        >
          <path d="M345 94V42" />
        </g>
        <text x="79" y="30">
          35
        </text>
        <text x="135" y="30">
          60
        </text>
      </svg>
      <label>
        Sensor level · {wet}
        <input
          type="range"
          value={wet}
          onChange={(e) => {
            const v = Number(e.target.value);
            setWet(v);
            setRunning(v > 60 || (running && v >= 35));
          }}
        />
      </label>
      <output>{running ? "Wiper on" : "Wiper off"}</output>
    </>
  );
}
function Payment() {
  const [state, set] = useState("Issued");
  return (
    <>
      <h3>From reference to receipt</h3>
      <p>
        This fictional ₹2,400 invoice has one transfer reference. Decide when it belongs in the ledger.
      </p>
      <output>
        {state} · Balance due {state === "Accepted" ? "₹0" : "₹2,400"}
      </output>
      <div className="cta">
        {state === "Pending review" ? (
          <>
            <button className="button" onClick={() => set("Accepted")}>
              Accept receipt
            </button>
            <button onClick={() => set("Rejected")}>Reject</button>
          </>
        ) : (
          state !== "Accepted" && (
            <button className="button" onClick={() => set("Pending review")}>
              Submit evidence
            </button>
          )
        )}
        <button onClick={() => set("Issued")}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </>
  );
}
export default function Lab({ kind }: { kind: Project["lab"] }) {
  const ready = useReady();
  return (
    <fieldset disabled={!ready} className="lab" aria-label="Interactive simulation">
      <span className="label">
        <span />
        Interactive simulation
      </span>
      {kind === "rain" ? <Rain /> : <Payment />}
    </fieldset>
  );
}
