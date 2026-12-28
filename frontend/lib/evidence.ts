import type { Project } from "./projects.ts";

const examples: Record<string, Record<string, string>> = {
  autoinvoice: {
    React: "I worked on the editor that pairs a draft with its invoice preview.",
    JavaScript: "The same calculation rules drive draft totals and server checks.",
    "Node.js": "A Node process handles workspace writes and scheduled email jobs.",
    Express: "The API checks the account before saving a document snapshot.",
    jsPDF: "I worked on generating the downloadable invoice from the issued data.",
  },
  "spider-wallet": {
    JavaScript: "Transfer entries change two balances without adding to expenses.",
    HTML: "Transaction forms capture amounts and wallet choices.",
    CSS: "The dashboard adapts to a narrow phone layout with quick entry.",
    Firebase: "Authentication and Firestore paths keep each cloud account separate.",
    IndexedDB: "The local queue stores pending edits by account.",
    "Service worker": "Application files are cached separately from account edits.",
  },
  "automatic-car-wiper": {
    Arduino: "The controller reads the sensor circuit and drives the wiper.",
    Sensors: "The moisture and rain sensors translate water on the plate into a signal.",
    C: "The C/C++ firmware compares readings with a threshold.",
    "C++": "The control logic starts the mechanism when the plate detects rain.",
  },
  lifetrackr: {
    HTML: "Forms capture daily tasks, journal notes and expenses.",
    CSS: "The dashboard adapts those daily views to narrow screens.",
    JavaScript: "Interface updates reflect habit and task records.",
    Firebase: "Firebase Authentication opens a session and Firestore stores daily records.",
  },
  portfolio: {
    "Next.js": "The build creates one static page for each project.",
    TypeScript: "Shared project types drive the case studies and search index.",
    Python: "I generate the single-page résumé with ReportLab.",
    React: "I use local state for simulations, discovery and credential filters.",
    CSS: "I use container queries for text enlargement and a print layout for the résumé.",
    "Cloudflare Pages":
      "Pages serves static case studies and runs the contact and inbox functions.",
  },
};
export function skillEvidence(skill: string, p: Project) {
  return examples[p.slug]?.[skill] || p.summary;
}
