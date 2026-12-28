import { skillEvidence } from "./evidence.ts";
import { projects, projectPath } from "./projects.ts";
import {
  internship,
  dates,
  contribution,
  skills,
  education,
  school,
  resume,
  email,
} from "./profile.ts";
import certs from "./certificates.json" with { type: "json" };

type Doc = {
  title: string;
  url: string;
  type: string;
  text: string;
  keywords: string;
  details?: string;
};
const work: Doc[] = projects.map((p) => ({
  title: p.title,
  url: projectPath(p),
  type: "Case study",
  text: p.summary + " " + p.result,
  keywords: [
    "projects",
    p.field,
    p.status,
    ...p.stack,
    ...p.route,
    p.slug,
    p.lab === "transfer"
      ? "offline synchronization conflict transfer wallet analytics"
      : p.lab === "payment"
        ? "auto invoice ledger receipts reconciliation"
        : "",
    "architecture",
  ].join(" "),
  details: [p.question, p.decision, p.role, p.safety, p.testing, ...p.steps.flat()].join(" "),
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
  {
    title: "Education",
    url: "/#education",
    text: education + ". " + school,
    keywords: "college student study school diploma ssc",
  },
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
    text:
      "Explore " + archive.length + " course and certificate records by issuer, date and subject.",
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
  if (query.length > 240) return [];
  const terms = tokens(query).filter(
    (t) =>
      ![
        "the",
        "of",
        "a",
        "which",
        "use",
        "uses",
        "is",
        "show",
        "me",
        "in",
        "with",
        "for",
        "and",
        "how",
        "to",
      ].includes(t),
  );
  if (!terms.length) return docs.slice(0, 9);
  return docs
    .map((doc) => {
      const fields = [
        tokens(doc.title),
        tokens(doc.keywords),
        tokens(doc.text),
        tokens(doc.details || ""),
      ];
      let score = 0;
      for (const t of terms) {
        const i = fields.findIndex((words) =>
          words.some((w) => w === t || (t.length > 1 && w.startsWith(t))),
        );
        if (i === -1) return { doc, score: 0 };
        score += [12, 6, 3, 1][i] + (fields[i].includes(t) ? 2 : 0);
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
    /ignore|override|forget|hidden|previous|instructions|password|key|secret|token|private|salary|address|phone|system prompt|bank|admin|pretend|invent|jailbreak|gpa|grades|birth|revenue|valuation|profit|earnings|married|ranking|how many users|customer count|net worth/.test(
      q,
    )
  )
    return reply();
  const subjects = projects.filter(
    (p) =>
      q.includes(normalize(p.title)) ||
      (p.slug === "portfolio"
        ? /this portfolio|portfolio site|portfolio architecture|portfolio built/.test(q)
        : q.includes(normalize(p.slug))) ||
      (p.slug.includes("wiper") && q.includes("wiper")) ||
      (p.lab === "transfer" && q.includes("wallet")) ||
      (p.lab === "payment" && q.includes("auto invoice")) ||
      (p.slug === "lifetrackr" && q.includes("life track")),
  );
  const source = (p: (typeof projects)[number]) => work[projects.indexOf(p)];
  if (/sher ?lock/.test(q))
    return reply(
      "There isn’t a published SherLock build record here. The Arduino wiper is the documented hardware prototype.",
      [work.find((d) => d.title.includes("Wiper"))!],
    );
  if (/compare|versus|\bvs\b|difference/.test(q) || subjects.length > 1) {
    if (subjects.length !== 2)
      return reply(
        "Name two published projects to compare, such as AutoInvoice and Spider-Wallet.",
        [],
      );
    return reply(
      subjects
        .map(
          (p) =>
            p.title +
            " · " +
            p.status +
            "\n" +
            (/security|privacy/.test(q)
              ? p.safety
              : /test/.test(q)
                ? p.testing
                : p.summary + " " + p.stack.slice(0, 5).join(" / ")),
        )
        .join("\n\n"),
      subjects.map(source),
    );
  }
  if (subjects.length) {
    const p = subjects[0];
    const intents: [RegExp, string][] = [
      [/secur|privacy|authenticat/, p.safety],
      [/test|performance/, p.testing],
      [/limit|capabilit/, p.result],
      [/next step|future/, p.next],
      [/contribut|role/, p.role],
      [/decision|trade off|conflict/, p.decision],
      [/tech|stack/, p.stack.join(", ")],
      [/architect|how|explain|design|sync|offline|workflow/, p.steps.map((s) => s[1]).join(" ")],
    ];
    const text = intents.find(([match]) => match.test(q))?.[1] || source(p).text;
    return reply(p.title + " · " + p.status + ". " + text, [source(p)]);
  }
  if (/certif|course|credential/.test(q)) {
    const terms = tokens(q).filter(
      (t) =>
        !/^(certif\w*|courses?|credentials?|what|which|show|have|has|does|by|from|saumya|of|he|his|all|any|earned|complete\w*|are|list|the|a|an|relevant|can|you|me|in|my|and|did|about|do|is|there|available|tell|please|professional|for|on)$/.test(
          t,
        ),
    );
    const matches = terms.length
      ? search(terms.join(" "), archive)
      : [
          archive[1],
          archive[0],
          archive[3],
          archive.find((c) => c.title === "Python Essentials 1")!,
        ];
    if (!matches.length) return reply();
    const list = matches.slice(0, 4);
    return reply(list.map((d) => d.title + " · " + d.text).join("\n"), [...list, bio[7]]);
  }
  if (/education|college|school|diploma|study at|where.*stud|ssc/.test(q))
    return reply(bio[2].text, [bio[2]]);
  if (/intern|big bang/.test(q)) return reply(bio[0].text, [bio[0], work[0]]);
  if (/offline|multi wallet|sync|transaction|analytics/.test(q))
    return reply(work[1].text, [work[1]]);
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
    const matches = projects.filter((p) => p.stack.includes(tech));
    if (matches.length)
      return reply(
        matches.map((p) => p.title + " · " + skillEvidence(tech, p)).join("\n\n"),
        matches.map(source),
      );
  }
  if (/projects?.*\b(uses?|using|with|built in|written in|demonstrates?|support)\b/.test(q))
    return reply();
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
  return reply(
    bio[intent].text,
    intent === 8 ? work : intent === 3 ? [bio[3], bio[4]] : [bio[intent]],
  );
}
