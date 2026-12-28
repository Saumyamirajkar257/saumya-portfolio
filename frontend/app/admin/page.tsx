"use client";
import { useState } from "react";
import { collection, doc, getDocs, writeBatch, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { audit } from "@/components/Owner";

type RecordData = { id: string; body: Record<string, unknown> };
const groups = [
  "Inbox",
  "messages",
  "profile",
  "certifications",
  "projects",
  "skills",
  "experience",
  "education",
];
export default function Admin() {
  const [group, choose] = useState("");
  const [list, show] = useState<RecordData[]>([]);
  const [cursor, page] = useState("");
  const [record, edit] = useState<RecordData | null>(null);
  const [notice, status] = useState("");
  const [busy, wait] = useState(false);
  async function inbox(body: object) {
    const res = await fetch("/api/inbox", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + (await auth!.currentUser!.getIdToken()),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw Error();
    return res.json();
  }
  async function load(name: string, after = "") {
    wait(true);
    edit(null);
    choose(name);
    status("");
    show([]);
    page("");
    try {
      if (name === "Inbox") {
        const { items, cursor } = await inbox({ action: "list", cursor: after });
        show(items.map(({ id, ...body }: Record<string, string>) => ({ id, body })));
        page(cursor || "");
      } else {
        const docs = await getDocs(collection(db!, name));
        show(docs.docs.map((d) => ({ id: d.id, body: d.data() })));
      }
    } catch {
      status("Unable to load this collection. Check verification and access.");
    } finally {
      wait(false);
    }
  }
  async function update(row: RecordData, action: "create" | "edit" | "delete", body = row.body) {
    if (action === "delete" && !confirm("Delete this record permanently?")) return;
    wait(true);
    try {
      if (group === "Inbox") {
        await inbox({
          id: row.id,
          action: action === "delete" ? "delete" : "mark",
          handled: body.handled,
        });
        show(
          list.flatMap((r) =>
            r.id !== row.id ? [r] : action === "delete" ? [] : [{ ...row, body }],
          ),
        );
      } else {
        const batch = writeBatch(db!);
        const ref = row.id ? doc(db!, group, row.id) : doc(collection(db!, group));
        if (action === "delete") batch.delete(ref);
        else if (group === "messages") batch.update(ref, { handled: body.handled });
        else batch.set(ref, body);
        batch.set(doc(collection(db!, "audit")), { action, group, at: serverTimestamp() });
        await batch.commit();
        await load(group);
      }
    } catch {
      status("Change could not be confirmed. Reload before retrying.");
    } finally {
      wait(false);
    }
  }
  const drafts = group && group !== "Inbox" && group !== "messages";
  return (
    <div className="wrap owner section">
      <h1>Owner workspace</h1>
      <p>
        Drafts are private. Export a collection for review before updating the public site. The
        résumé is published from the checked-in PDF.
      </p>
      <a className="lineLink" href="/ielts">
        IELTS practice log
      </a>
      <div className="filters">
        {groups.map((g) => (
          <button disabled={busy} key={g} aria-pressed={g === group} onClick={() => load(g)}>
            {g === "messages" ? "Legacy inbox" : g}
          </button>
        ))}
      </div>
      <p role="status">
        {busy
          ? "Working…"
          : notice ||
            (!group
              ? "Choose a collection."
              : list.length + (list.length === 1 ? " record" : " records"))}
      </p>
      {drafts && (
        <div className="cta">
          <button onClick={() => edit({ id: "", body: { name: "" } })}>New draft</button>
          <button
            onClick={async () => {
              try {
                await audit("export", group);
                const a = document.createElement("a");
                a.download = group + ".json";
                a.href = URL.createObjectURL(
                  new Blob([JSON.stringify(list, null, 2)], { type: "application/json" }),
                );
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 5000);
              } catch {
                status("Export failed.");
              }
            }}
          >
            Export drafts
          </button>
        </div>
      )}
      {record && (
        <form
          key={record.id}
          onSubmit={(e) => {
            e.preventDefault();
            try {
              const body = JSON.parse(String(new FormData(e.currentTarget).get("draft")));
              if (!body || typeof body !== "object" || Array.isArray(body)) throw Error();
              update(record, record.id ? "edit" : "create", body);
            } catch {
              status("Use a JSON object.");
            }
          }}
        >
          <label>
            Draft data (JSON)
            <textarea name="draft" rows={15} defaultValue={JSON.stringify(record.body, null, 2)} />
          </label>
          <button disabled={busy}>Save draft</button>{" "}
          <button type="button" onClick={() => edit(null)}>
            Cancel
          </button>
        </form>
      )}
      {list.map((r) => (
        <section className="adminRow" key={r.id}>
          <strong>
            {String(r.body.name || r.body.title || r.body.company || r.body.institution || r.id)}
          </strong>
          {drafts ? (
            <button
              onClick={() => {
                edit(r);
                window.scrollTo(0, 0);
              }}
            >
              Edit
            </button>
          ) : (
            <>
              <p>
                {String(r.body.email)} ·{" "}
                {r.body.created
                  ? new Date(Number(r.body.created)).toLocaleString()
                  : "Legacy message"}
              </p>
              <p>{String(r.body.message)}</p>
              <button
                disabled={busy}
                onClick={() => update(r, "edit", { ...r.body, handled: !r.body.handled })}
              >
                {r.body.handled ? "Reopen" : "Mark handled"}
              </button>
            </>
          )}
          <button disabled={busy} onClick={() => update(r, "delete")}>
            Delete
          </button>
        </section>
      ))}
      {cursor && (
        <button disabled={busy} onClick={() => load(group, cursor)}>
          Next messages
        </button>
      )}
    </div>
  );
}
