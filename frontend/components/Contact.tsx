"use client";
import { useReady } from "@/lib/useReady";
import { useState, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { validate, limits, type Issues } from "@/lib/contact";
import { email } from "@/lib/profile";

export default function Contact() {
  const ready = useReady();
  const [errors, setErrors] = useState<Issues>({});
  const [status, set] = useState("");
  const [sent, done] = useState(false);
  const busy = useRef(false);
  const start = useRef(0);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current || sent) return;
    const form = e.currentTarget;
    const { website, ...fields } = Object.fromEntries(new FormData(form));
    const clean = validate(fields);
    if (!clean) return;
    setErrors(clean.issues);
    set("");
    if (Object.keys(clean.issues).length) {
      (form.elements.namedItem(Object.keys(clean.issues)[0]) as HTMLElement)?.focus();
      return;
    }
    busy.current = true;
    set("Sending…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({ ...clean.value, website, elapsed: Date.now() - start.current }),
      });
      if (res.status === 429) {
        set("Too many attempts. Please wait a few minutes or use email.");
        return;
      }
      if (res.status !== 201 || (await res.json()).ok !== true) throw Error();
      form.reset();
      done(true);
      set("Thank you. Your message is in Saumya’s inbox.");
    } catch {
      set("Delivery couldn’t be confirmed. Your text is still here. Retry or send it by email.");
    } finally {
      busy.current = false;
    }
  }
  return (
    <form
      className="inquiry"
      noValidate
      onFocus={() => {
        start.current ||= Date.now();
      }}
      onSubmit={submit}
      action={"mailto:" + email}
      method="post"
      encType="text/plain"
    >
      {!sent && (
        <>
          {(["name", "email", "message"] as const).map((k) => {
            const attrs = {
              id: k,
              name: k,
              maxLength: limits[k],
              required: true,
              "aria-invalid": !!errors[k],
              "aria-describedby": errors[k] ? k + "-error" : undefined,
            };
            return (
              <div key={k}>
                <label htmlFor={k}>
                  {k === "name" ? "Your name" : k === "email" ? "Email address" : "Message"}
                </label>
                {k === "message" ? (
                  <textarea {...attrs} rows={4} />
                ) : (
                  <input {...attrs} type={k === "email" ? "email" : "text"} autoComplete={k} />
                )}
                {errors[k] && (
                  <p role="alert" id={k + "-error"}>
                    {errors[k]}
                  </p>
                )}
              </div>
            );
          })}
          <label hidden>
            Leave blank
            <input name="website" autoComplete="off" tabIndex={-1} />
          </label>
          <p>
            Messages expire after 30 days. <a href="/privacy">Privacy policy</a>
          </p>
          <button className="button" disabled={!ready || status === "Sending…"}>
            Send message <ArrowUpRight size={18} />
          </button>
        </>
      )}
      <p role="status">{status}</p>
      {sent && (
        <button
          onClick={() => {
            done(false);
            set("");
            start.current = 0;
          }}
          type="button"
        >
          Write another message
        </button>
      )}
    </form>
  );
}
