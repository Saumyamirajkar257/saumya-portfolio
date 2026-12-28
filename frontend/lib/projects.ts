import { github } from "./profile.ts";

export type Project = {
  slug: string;
  title: string;
  field: string;
  status: string;
  role: string;
  summary: string;
  stack: string[];
  problem: string;
  steps: [string, string][];
  decision: string;
  safety: string;
  testing: string;
  result: string;
  next: string;
  evidence: string;
  repo?: string;
  demo?: string;
  lab?: "rain" | "payment" | "transfer";
  question: string;
  route: [string, string, string];
  gallery?: { name: string; src: string; alt: string; caption: string }[];
  image?: { src: string; alt: string; caption: string };
};

export const projects: Project[] = [
  {
    slug: "autoinvoice",
    title: "AutoInvoice",
    field: "Full-stack",
    status: "Internship · Local demo",
    question: "When is an invoice actually paid?",
    route: ["React editor", "Express API", "Workspace file"],
    gallery: [
      {
        name: "Invoice Studio",
        src: "invoice",
        alt: "Client form next to the live invoice proof",
        caption: "Change a line item and review the total before issuing the PDF.",
      },
      {
        name: "Issued document",
        src: "receipt",
        alt: "Issued invoice with a partial receipt and outstanding balance",
        caption:
          "A separate example shows a ₹59,000 invoice after a ₹12,000 receipt. The business still has ₹47,000 to collect.",
      },
      {
        name: "Mobile",
        src: "studio-phone",
        alt: "Invoice Studio in a phone viewport",
        caption: "On a narrow screen the editor stacks the invoice fields.",
      },
    ],
    role: "Web development · invoice editor and PDF workflow",
    summary:
      "An invoicing workspace for small businesses. Draft a bill, issue a PDF and review payment evidence before updating the ledger.",
    stack: ["React", "Vite", "JavaScript", "Node.js", "Express", "jsPDF"],
    problem:
      "A client sends a transfer reference after receiving a bill. Has the business been paid? The answer changes the balance in the ledger. I wanted the software to keep that decision in the hands of the person checking the account.",
    steps: [
      [
        "Draft",
        "The React editor takes client and catalogue data. A shared calculator works in minor units so a line total rounds the same way in the browser and on the server.",
      ],
      [
        "Issue",
        "Express saves a snapshot of rates, items and business details. jsPDF renders the invoice from that snapshot. Later product edits leave the issued document intact.",
      ],
      [
        "Reconcile",
        "The customer can submit evidence through a private link. A reference stays pending until the owner accepts or rejects it. Only an accepted receipt reduces the balance.",
      ],
    ],
    decision:
      "A single host can lock and replace one JSON workspace file per write. That keeps the demo easy to run and a failed edit out of the ledger. It also means every mutation reads the store. An optional Firestore mirror is secondary.",
    safety:
      "The API scopes records to the authenticated user. It checks a local bearer token or a Firebase ID token, limits requests and serves a smaller document to the customer. A shared link can be revoked.",
    testing:
      "The Phase II report records 14 passing backend tests, including tax arithmetic, account separation and reconciliation. The browser workflow followed an invoice through issue, customer evidence and receipt. Email tests used isolated SMTP.",
    result:
      "The local edition includes quotations, invoice PDFs, email jobs, UPI payment details and manual receipt review. Local text rules can suggest draft fields. It does not collect funds, verify bank transfers or file tax returns.",
    next: "Before running multiple servers, move the workspace transitions to a transactional database and test concurrent reconciliation.",
    evidence:
      "Internship edition · engineering guide, Phase II test report and application source. The public repository may show a different revision.",
    repo: github + "/autoinvoice-app",
    lab: "payment",
  },
  {
    slug: "spider-wallet",
    question: "Did I spend ₹500 or just move it?",
    route: ["Wallet entry", "Local outbox", "Cloud account"],
    lab: "transfer",
    gallery: [
      {
        name: "Overview",
        src: "wallet",
        alt: "Spider-Wallet dashboard with a temporary session, quick entry and budget progress",
        caption:
          "A sample month with three wallets. Quick entry records an expense against the selected wallet.",
      },
      {
        name: "Wallets",
        src: "wallet-phone",
        alt: "Mobile wallet view with cash, bank and UPI balances",
        caption:
          "Balances stay separate. A transfer moves value between two wallets in the same ledger.",
      },
      {
        name: "Analytics",
        src: "trends",
        alt: "Seven-day spending chart and category breakdown",
        caption:
          "The sample month shows ₹11,400 income and ₹4,940 net expenses. The seven-day bars answer a different question about recent spending.",
      },
    ],
    title: "Spider-Wallet",
    field: "Web apps",
    status: "Published",
    role: "Web development · transaction entry and wallet reporting",
    summary:
      "A personal finance tracker that distinguishes spending from transfers between wallets, even when a connection drops.",
    stack: ["JavaScript", "HTML", "CSS", "Firebase", "IndexedDB", "Service worker"],
    problem:
      "Moving ₹500 from one wallet to another should change both balances without increasing the monthly spending total. A dropped connection makes it easy to count a transfer twice.",
    steps: [
      [
        "Record",
        "The entry screen captures a wallet, a transaction type and an amount. The calculation layer uses paise and keeps transfers inside the ledger.",
      ],
      [
        "Review",
        "Category views, spending trends and budgets reuse those records. A date range changes the detailed report while the overview keeps its monthly context.",
      ],
      [
        "Reconnect",
        "The service worker caches application assets. An encrypted, account-specific IndexedDB queue holds pending cloud edits for replay when the network returns.",
      ],
    ],
    decision:
      "The interface cache holds application files. Account edits wait in a separate outbox. If a cloud record has changed, the app pauses editing for review. The user can keep the cloud version or confirm local changes. Blindly replaying a stale edit could overwrite newer work.",
    safety:
      "Firebase Authentication and per-user Firestore paths separate cloud accounts. Session, local vault and signed-in modes have different persistence. Financial records and screenshots of real balances are excluded here.",
    testing:
      "The local Brooklyn review records 77 passing checks and seven emulator checks, including recovery from a stale read after saving. An earlier v4.5 Chromium run filtered 20,000 synthetic rows in 46 ms. That measures the predicate alone and excludes rendering.",
    result:
      "The published app supports multiple wallets, transfers, budgets and trend reports. The offline queue handles pending work. It still needs a connection for cloud reconciliation.",
    next: "Test interrupted replay on physical phones with limited storage and make conflicts easier to review.",
    evidence:
      "Private source review · finance core, sync outbox, service worker, v4.5 and Brooklyn reports. Captures use a synthetic local session. The live build can differ.",
    demo: "https://spider-wallet.pages.dev/",
  },
  {
    slug: "automatic-car-wiper",
    question: "What happens between the first drop and the first sweep?",
    route: ["Sensor plate", "Arduino", "Wiper motor"],
    image: {
      src: "/projects/car-wiper.svg",
      alt: "Signal diagram connecting the rain sensor, Arduino and wiper motor",
      caption: "Control path · schematic of the bench prototype",
    },
    title: "Automatic Car Wiper System",
    field: "Hardware & IoT",
    status: "Hardware prototype",
    role: "Embedded development · sensor wiring and control logic",
    summary:
      "An Arduino prototype that starts a wiper when rain and moisture sensors detect water.",
    stack: ["Arduino", "C", "C++", "Sensors"],
    problem:
      "A manual control needs a person to notice the first drops. The prototype explores whether a small sensor circuit can start the mechanism on its own.",
    steps: [
      [
        "Sense",
        "Water reaches the rain and moisture sensors. The circuit gives the Arduino an electrical reading.",
      ],
      [
        "Decide",
        "Firmware in C/C++ tests the reading against a sensitivity threshold. Calibration matters because a damp surface can remain wet after rain stops.",
      ],
      [
        "Actuate",
        "The controller switches the wiper mechanism on when it detects rain. The lab below illustrates a separate stop threshold to reduce rapid switching.",
      ],
    ],
    decision:
      "A local control loop keeps the signal path short and avoids a network dependency. The project can be understood and tested one signal at a time.",
    safety:
      "This is a bench prototype. It has no automotive safety certification. A road system would need failure detection and a manual override.",
    testing:
      "The project record describes threshold calibration. A repeatable bench test would compare a dry plate, individual drops and a wet surface while recording motor transitions.",
    result:
      "The prototype demonstrated automatic activation in response to water. No timing, durability or road-test measurements are available.",
    next: "Log raw sensor values over repeated wet and dry cycles, then validate separate start and stop thresholds on the actual controller.",
    evidence: "Official résumé and original project notes · no public firmware or measurements.",
    lab: "rain",
  },
  {
    slug: "lifetrackr",
    question: "Can one daily view replace four separate check-ins?",
    route: ["Sign-in", "Daily dashboard", "Firestore"],
    title: "LifeTrackr",
    field: "Web apps",
    status: "Built",
    role: "Web development · responsive dashboard and authentication",
    summary: "A single daily view of tasks, habit streaks, journal entries and expenses.",
    stack: ["HTML", "CSS", "JavaScript", "Firebase"],
    problem:
      "Checking a task, recording a habit and writing a note can require three different apps. I wanted to bring those actions into a single daily routine.",
    steps: [
      ["Sign in", "Firebase Authentication establishes the user session."],
      ["Capture", "Responsive forms collect tasks, habits, expense entries and journal notes."],
      [
        "Review",
        "JavaScript updates the dashboard from records in Cloud Firestore so progress can be reviewed in one place.",
      ],
    ],
    decision:
      "Plain HTML and CSS keep the widgets independent. Firebase supplies identity and persistence without a custom account server.",
    safety:
      "Journal entries and financial records are personal. This page uses an illustration. The deployed access rules have not been independently checked.",
    testing:
      "A repeatable check would create a habit, mark it complete, reload, then sign in with a second test account and check for isolation. No test report accompanies the résumé.",
    result:
      "The documented build includes authentication, cloud storage and a responsive dashboard.",
    next: "Test date changes across time zones and add automated account-isolation checks.",
    evidence: "Official résumé and original portfolio notes.",
    image: {
      src: "/projects/lifetrackr.svg",
      alt: "Illustration of the LifeTrackr dashboard",
      caption: "Interface illustration · sample entries",
    },
  },
  {
    slug: "portfolio",
    title: "Portfolio Engineering",
    question: "What should work before JavaScript loads?",
    route: ["Typed records", "Static HTML", "Cloudflare Pages"],
    field: "Full-stack",
    status: "Published",
    role: "Design and engineering · interface, content and deployment",
    summary:
      "A statically rendered project archive with local question answering and a separate inquiry endpoint.",
    stack: ["Next.js", "React", "TypeScript", "CSS", "Python", "Cloudflare Pages"],
    problem:
      "A recruiter should be able to open one project, understand a decision and share it without replaying an animation or opening a modal.",
    steps: [
      [
        "Publish",
        "Typed project records produce static HTML, metadata and the sitemap. A Python script generates the separate one-page résumé.",
      ],
      [
        "Explore",
        "Native links work before hydration. Search and Ask Saumya use the same approved material, with links back to each source.",
      ],
      [
        "Contact",
        "A Pages Function handles validation, rate limiting and private message storage. Firebase access is isolated to the owner tools.",
      ],
    ],
    decision:
      "Static exports keep browsing independent of a live database. A small retrieval index can answer questions from a finite body of work without a model key, a vector store or a conversation log.",
    safety:
      "The public assistant has no write tools. Private drafts require a verified owner account and a review before publication. Contact requests are bounded and checked at the edge.",
    testing:
      "Browser tests exercise deep links, credential filters, keyboard use, slow or missing services and responsive layouts. Unit tests cover retrieval and the contact endpoint. Firestore rules have a separate emulator suite.",
    result:
      "Each case study has an address and a readable HTML walkthrough. The hero and project descriptions stay visible with scripting disabled.",
    next: "Check screen-reader behavior on physical devices and compare field performance with controlled browser tests.",
    evidence: "This repository · content, tests and deployment guide.",
    repo: github + "/saumya-portfolio",
    demo: "/",
  },
];
export const projectPath = (project: Project) => "/projects/" + project.slug;
