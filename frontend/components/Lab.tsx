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
        Move the sensor level above 60 to start a sweep. Drop below 35 to stop. The gap prevents
        rapid switching near a single threshold. These are illustrative values.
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
const money = (n: number) => "₹" + n.toLocaleString("en-IN");
function Payment() {
  const [state, set] = useState<"Issued" | "Pending review" | "Accepted" | "Rejected">("Issued");
  const [qty, change] = useState(2);
  const total = qty * 1200;
  const accepted = state === "Accepted";
  const pending = state === "Pending review";
  return (
    <>
      <h3>Invoice Studio</h3>
      <p>
        Set a quantity, then review a client’s payment reference. This fictional example moves no
        money and has no bank connection.
      </p>
      <div className="bench">
        <div className="document">
          <div className="row">
            <b>Fieldwork Press</b>
            <span>INV–014</span>
          </div>
          <p>Bill to Clay Studio</p>
          <div className="item">Layout design · ₹1,200 per page</div>
          <label>
            Pages{" "}
            <select
              value={qty}
              disabled={state !== "Issued"}
              onChange={(e) => change(Number(e.target.value))}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <div className="row">
            Invoice total <strong>{money(total)}</strong>
          </div>
          <div className="row">
            Recorded receipt <strong>{money(accepted ? total : 0)}</strong>
          </div>
        </div>
        <div>
          <span className="mono">Sample transfer / REF–214</span>
          <output aria-atomic="true">
            {state} · Balance due {money(accepted ? 0 : total)}
          </output>
          <p>
            {pending
              ? "The client reports sending " +
                money(total) +
                ". Review the reference against your account before accepting."
              : accepted
                ? "Receipt entered in the ledger. The invoice is now paid."
                : state === "Rejected"
                  ? "The reference was declined. No receipt was posted. Submit corrected evidence or reset."
                  : "A reference alone leaves the full balance open."}
          </p>
          <div className="cta">
            {!accepted && (
              <button
                className="button"
                onClick={() => set(pending ? "Accepted" : "Pending review")}
              >
                {pending ? "Accept receipt" : "Submit evidence"}
              </button>
            )}
            {pending && <button onClick={() => set("Rejected")}>Reject receipt</button>}
            <button
              onClick={() => {
                change(2);
                set("Issued");
              }}
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
function Transfer() {
  const [amount, choose] = useState(500);
  const [phase, set] = useState<"Offline" | "Queued" | "Conflict" | "Synced" | "Discarded">(
    "Offline",
  );
  const delta = phase === "Offline" || phase === "Discarded" ? 0 : amount;
  const steps = {
    Offline: "Choose how much to move from your bank wallet to cash. Spending stays at ₹0.",
    Queued: "Both balances changed locally. One edit is waiting for a connection.",
    Conflict:
      "Another device changed the same record. Editing pauses while you choose which version to keep.",
    Synced: "The local transfer is recorded once. The queue is empty and spending is still ₹0.",
    Discarded: "The cloud version has no transfer. Both balances have been restored.",
  };
  return (
    <>
      <h3>Move money between wallets</h3>
      <p>
        Try a transfer offline, then reconnect. These fictional balances and the sync responses
        exist only on this page.
      </p>
      <div className="bench">
        <div className="walletReadout">
          {(
            [
              ["Bank", 3500 - delta],
              ["Cash", 500 + delta],
            ] as const
          ).map(([title, n]) => (
            <div key={title}>
              <div className="row">
                {title}
                <b>{money(n)}</b>
              </div>
              <div className="balance">
                <span style={{ width: n / 40 + "%" }} />
              </div>
            </div>
          ))}
          <div className="row">
            Combined <strong>₹4,000</strong>
          </div>
          <div className="row">
            Spending <strong>₹0</strong>
          </div>
        </div>
        <div>
          <label>
            Transfer amount{" "}
            <select
              value={amount}
              disabled={phase !== "Offline"}
              onChange={(e) => choose(Number(e.target.value))}
            >
              {[250, 500, 1000].map((n) => (
                <option key={n} value={n}>
                  {money(n)}
                </option>
              ))}
            </select>
          </label>
          <output aria-atomic="true">
            {phase} · {money(3500 - delta)} bank / {money(500 + delta)} cash
          </output>
          <p>{steps[phase]}</p>
          <div className="cta">
            {phase === "Offline" && (
              <button className="button" onClick={() => set("Queued")}>
                Transfer offline
              </button>
            )}
            {phase === "Queued" && (
              <>
                <button className="button" onClick={() => set("Synced")}>
                  Reconnect
                </button>
                <button onClick={() => set("Conflict")}>Simulate conflict</button>
              </>
            )}
            {phase === "Conflict" && (
              <>
                <button className="button" onClick={() => set("Synced")}>
                  Keep local transfer
                </button>
                <button onClick={() => set("Discarded")}>Use cloud version</button>
              </>
            )}
            <button
              onClick={() => {
                set("Offline");
                choose(500);
              }}
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default function Lab({ kind }: { kind: Project["lab"] }) {
  const ready = useReady();
  return (
    <fieldset
      id="lab"
      disabled={!ready}
      onClick={(e) => {
        const element = e.target;
        const container = e.currentTarget;
        if (element instanceof Element && element.closest("button"))
          requestAnimationFrame(() => {
            if (!container.contains(document.activeElement))
              container.querySelector("button")?.focus({ preventScroll: true });
          });
      }}
      className="lab"
      aria-label="Interactive simulation"
    >
      <span className="label">
        <span />
        Interactive simulation
      </span>
      {kind === "rain" ? <Rain /> : kind === "transfer" ? <Transfer /> : <Payment />}
    </fieldset>
  );
}
