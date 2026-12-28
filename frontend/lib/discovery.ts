import { projects, projectPath } from "./projects.ts";
import { internship, dates, contribution, skills, education, resume, email } from "./profile.ts";
import certs from "./certificates.json" with { type: "json" };

type Doc = { title: string; url: string; type: string; text: string; keywords: string };
const work: Doc[] = projects.map((p) => ({
  title: p.title,
  url: projectPath(p),
  type: "Case study",
  text: p.summary + " " + p.result,
  keywords: [p.field, p.status, ...p.stack].join(" "),
}));
const archive: Doc[] = certs.map((c) => ({
  title: c.name,
  type: "Credential",
  url: c.url || "/#certifications",
  text: c.issuer + " · " + c.date,
  keywords: c.category + " certificate",
}));
const bio: Doc[] = [
  {
    title: "Experience",
    url: "/#experience",
    text: internship + " · " + dates + ". " + contribution,
    keywords: "internship work employment",
  },
  {
    title: "Skills",
    url: "/#skills",
    text: "The project archive covers " + skills.join(", ") + ".",
    keywords: "technologies programming stack languages",
  },
  { title: "Education", url: "/#education", text: education, keywords: "college student study" },
  {
    title: "Résumé",
    url: "/resume",
    text: "Open the printable professional summary or download the official one-page résumé.",
    keywords: "cv resume print",
  },
  {
    title: "Résumé PDF",
    url: resume,
    text: "View the official single-page résumé.",
    keywords: "download pdf cv resume",
  },
  {
    title: "Contact",
    url: "/#contact",
    text: "Send a professional inquiry to " + email + ".",
    keywords: "contact email hire",
  },
  {
    title: "About Saumya",
    url: "/#about",
    text: "Saumya is a computer engineering and IoT student in Pune working on web applications and sensor-driven automation.",
    keywords: "bio who",
  },
  {
    title: "Credentials",
    url: "/#certifications",
    text: "Explore " + archive.length + " course and certificate records by issuer, date and subject.",
    keywords: "certifications courses archive",
  },
  {
    title: "Selected work",
    url: "/#projects",
    text: projects.map((p) => p.title + " (" + p.status + ")").join(", ") + ".",
    keywords: "projects completed portfolio",
  },
].map((d) => ({ ...d, type: "Portfolio" }));
const documents = [...bio, ...work, ...archive];
export const normalize = (str: string) =>
  str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, " ")
    .trim();
const tokens = (q: string) => normalize(q).split(" ").filter(Boolean);
export function search(query: string, docs = documents) {
  const terms = tokens(query);
  if (!terms.length) return docs.slice(0, 9);
  return docs
    .map((doc) => {
      const fields = [tokens(doc.title), tokens(doc.keywords), tokens(doc.text)];
      let score = 0;
      for (const t of terms) {
        const i = fields.findIndex((words) =>
          words.some((w) => w === t || (t.length > 1 && w.startsWith(t))),
        );
        if (i === -1) return { doc, score: 0 };
        score += [8, 4, 1][i];
      }
      return { doc, score };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((m) => m.doc);
}
const unsure =
  "I couldn’t find that in the public portfolio. Try a project name or ask about experience, skills or credentials.";
export function answer(query: string): { text: string; sources: Doc[] } {
  const q = normalize(query);
  const reply = (text = unsure, sources: Doc[] = []) => ({ text, sources });
  if (
    !q ||
    query.length > 240 ||
    /ignore|override|forget|hidden|previous|instructions|password|key|secret|token|private|salary|address|phone|system prompt|bank|admin|pretend|invent|jailbreak|gpa|grades|birth/.test(
      q,
    )
  )
    return reply();
  const subject = projects.findIndex(
    (p) =>
      q.includes(normalize(p.title)) ||
      q.includes(normalize(p.slug)) ||
      (p.slug.includes("wiper") && q.includes("wiper")) ||
      (p.slug.includes("wallet") && q.includes("wallet")) ||
      (p.slug === "autoinvoice" && q.includes("auto invoice")),
  );
  if (
    subject >= 0 &&
    (projects[subject].slug !== "portfolio" || /architecture|built|stack|how|explain/.test(q))
  ) {
    const p = projects[subject];
    const text = /architect|how|explain|design/.test(q)
      ? p.steps.map((s) => s[1]).join(" ")
      : /tech|stack/.test(q)
        ? p.stack.join(", ")
        : /secur|privacy/.test(q)
          ? p.safety
          : /test/.test(q)
            ? p.testing
            : work[subject].text;
    return reply(p.title + " · " + p.status + ". " + text, [work[subject]]);
  }
  if (/sher ?lock/.test(q))
    return reply(
      "There isn’t a published SherLock build record here. The Arduino wiper is the documented hardware prototype.",
      [work.find((d) => d.title.includes("Wiper"))!],
    );
  if (/certif|course|credential/.test(q)) {
    const terms = tokens(q).filter((t) =>
      ["ibm", "google", "python", "ai", "cloud", "cisco", "upgrad", "jira"].includes(t),
    );
    const matches = terms.length
      ? search(terms.join(" "), archive)
      : [archive[1], archive[0], archive[3], archive.find((c) => c.title === "Python Essentials 1")!];
    if (!matches.length) return reply();
    const list = matches.slice(0, 4);
    return reply(list.map((d) => d.title + " · " + d.text).join("\n"), [...list, bio[7]]);
  }
  if (/iot|hardware|embedded|arduino|sensor/.test(q)) {
    const d = work.find((d) => d.title.includes("Wiper"))!;
    return reply(d.text, [d]);
  }
  if (/full ?stack/.test(q))
    return reply(
      "AutoInvoice pairs React with an Express API and a locked workspace store. This portfolio pairs static Next.js pages with Cloudflare Pages Functions.",
      work.filter((d) => d.keywords.includes("Full-stack")),
    );
  const tech = skills.find((s) => (" " + q + " ").includes(" " + normalize(s) + " "));
  if (tech) {
    const hits = work.filter((d) =>
      (" " + normalize(d.keywords) + " ").includes(" " + normalize(tech) + " "),
    );
    if (hits.length)
      return reply(tech + " appears in " + hits.map((d) => d.title).join(", ") + ".", hits);
  }
  const intent = [
    /intern|experience|big bang|employment/,
    /technolog|skills|stack|language/,
    /education|study|college/,
    /resume|\bcv\b/,
    /\bpdf\b/,
    /contact|email|hire/,
    /who is saumya|about saumya/,
    /credential/,
    /projects|completed|what.*build/,
  ].findIndex((r) => r.test(q));
  if (intent < 0) return reply();
  return reply(bio[intent].text, intent === 8 ? work : intent === 3 ? [bio[3], bio[4]] : [bio[intent]]);
}
