# Engineering Atelier review

## Baseline and implementation checklist

The starting point was a clean main at a716951, with five static case studies, two interactive examples, one product screenshot, 26 credentials, an approved PDF, session-based Firebase owner tools and two Cloudflare Pages Functions. Compared live desktop and phone captures with the checked-in App Router routes, local scripts, tests, rules, data and deployment configuration. The full repo inventory includes unrelated historical prompts, source media, legacy generators and the isolated IELTS tool. Those stay outside the public export.

- [x] Inspect live and exported pages, content provenance, owner access, contact lifecycle and tests.
- [x] Preserve the portrait, streamline navigation and build a paper exhibition with genuine product views.
- [x] Give every project a specific engineering question, diagram or interactive example.
- [x] Connect skills and internship details to evidence. Prioritize professional credentials.
- [x] Improve discovery, form recovery, authorization checks and sharing.
- [x] Validate production export, layout, keyboard and motion, accessibility, data boundaries and performance.
- [x] Release both direct uploads after verification and synchronize GitHub.

The work list repeated global search and required client-side filtering across just five items. Four projects lacked a visual in the list. The unused wiper diagram, two-mode discovery dialog, native case URLs, official résumé and existing interactions are worth retaining. The prior assistant selected only one matching project. Search did not index engineering details. All social previews shared the same image. Unlinked credentials showed a blank. The hero used two grain layers, a generic sparkle and a redundant scroll action. Contact validation left stale errors, and the owner API performed an upstream permission check before validating the requested operation.

## Exhibition and engineering changes

- The portrait and SM mark retain their positions. Fewer contour strokes, a single orbit trace and an intermediate portrait width reduce work. Anton headlines, locally hosted DM Sans body type and IBM Plex Mono annotations carry through the dark introduction, warm paper exhibition and project pages. The orbit draws once. Reduced motion disables animations and smooth scrolling. There is no WebGL or animation gate.
- The work index uses native anchors. Two alternating compositions lead into three illustrated links. A server-rendered Work component replaces the redundant search and client filter. Each project has an engineering question, implementation route, role, stack, trade-offs, safety notes, limitations, testing evidence, next action and individual preview image. The portfolio page also demonstrates its type, colour and retrieval system.
- AutoInvoice uses the Phase II Studio, INV-26-0001 and phone captures. The browser fixture populates Fieldwork Press and Clay Studio with example.invalid addresses. The component overlays a crop of the issued document on the editor. These are two separate samples. The interactive quantity and payment review runs in memory. Its total is independent of both screenshots. The internship role is limited to the editor, PDF work and team activities supported by existing records. The 14 backend tests come from the project report.
- Spider-Wallet uses the local Brooklyn overview, walletHub-mobile and analytics captures. Its visual fixture creates 24 synthetic transactions, three wallets and goals, without signing into a real account. The private source, history, release reports, sync and accounting code support the data flow. The reported 77 checks, seven emulator checks and earlier filter timing refer to the project's own runs. This review did not repeat them or inspect any live ledger. The portfolio simulation demonstrates the balance invariant, a queued edit, successful replay and both conflict decisions without a cloud write.
- The wiper uses its existing schematic and interactive illustrative thresholds. LifeTrackr retains a labeled illustration. Missing evidence includes a hardware photo and measured wiper results, authenticated LifeTrackr captures, a verified SherLock prototype or firmware release and some credential links. No public SherLock case or unverified employer metrics were added.
- The About text, internship timeline, skills by discipline and résumé connect to implementation examples. The approved PDF is unchanged. The web summary adds a concise introduction, links and secondary school. Professional certificates precede the 24-course archive. Search covers all 26 records. Unlinked items are labeled. The existing discrepancy between the approved PDF's GitHub handle and the account hosting the repositories is preserved for owner review.
- Search and Ask share a keyboard-accessible dialog. Search uses exact and prefix matches weighted by title, keywords, summary and technical detail. Ask uses deterministic intents, two-project comparisons, explicit skill evidence and follow-ups. Only the public corpus is imported. It cannot run commands or access owner data. This finite matcher can still miss intent or return an adjacent topic. No model provider or API key was added.
- The form preserves retry text, clears field errors on correction, gives timing and rate-limit feedback and prevents changes during submission. Direct email and GitHub remain available. Privacy describes temporary simulations. The existing terms already explain the limits of demonstrations.

## Defensive review

The [earlier threat model](REVIEW.md) still applies. Verified owner Firebase rules are unchanged. The browser gate does not grant data access. The inbox checks method, origin, content type, bearer syntax, rate and storage binding. It now rejects malformed operations, extra fields, invalid IDs and malformed cursors before making a remote Firestore authorization query. An authorized query is still required before any KV operation. Cursor validation checks type and request size. Provider errors stay generic. Tests use mocks, local Pages KV and the Firestore emulator. No production inquiry, customer record, verification email or database mutation was used.

The contact API retains bounded UTF-8 JSON parsing, exact schema, text normalization, honeypot, timing, duplicate controls and a 30-day TTL. KV cooldowns and per-isolate limits remain best effort under concurrent requests. Provider quotas and availability are separate concerns. Event logs omit message bodies. Legacy Firestore mail and browser-local study data still require owner retention review.

React renders user text and serialized JSON-LD escapes less-than characters. The static security header now also denies inline event handlers. The build continues to pin boot scripts through an additional hash-based meta policy. Header compatibility still allows inline styles and inline scripts subject to the stricter document policy. Private routes remain outside the sitemap with noindex and restricted storage access. Private preview artifacts and environment files are ignored. The local pattern scan covers working-tree text, not full history, external infrastructure, user devices or every secret format. No production login or provider-wide security assessment was performed.

## Review results

The original 24 unit checks and 20 browser checks passed using the installed Chromium executable via CHROME_PATH. The default browser cache referred to a missing binary. The revised tests cover 41 application checks including 33 guide prompts, two Firestore emulator checks and 23 Playwright scenarios. These include 12 axe scans covering desktop and mobile, Ask, the five project pages, legal pages, résumé and signed-out admin. The first iteration exposed visible text mismatches in the credential and gallery link names, a test that matched both a sentence and a button, and weak guide answers for an unlisted language, issuer and an education question. Corrected each and repeated the affected suites.

Chromium reflow checks use 320, 375, 430, 768, 1024, 1440 and 1920 CSS pixels with additional intermediate widths. A separate 200% text sweep covers all nine public routes. Checked reduced motion, keyboard focus and dismissal, JavaScript-disabled navigation, back and forward, galleries and metadata, receipt rejection, acceptance and reset, wallet replay and conflicting edits, rain thresholds, retrieval offline, print and PDF access, skill selection, archive filters and simulated contact recovery. Local submissions stayed in test storage. The external checker received 15 HTTP 200 responses. The printed summary occupied one A4 page with 12 mm margins.

Desktop and phone visual inspection covered the opening view, both exhibits, the compact archive, skills, credentials, product screenshots, comparison dialog and simulated workflows. The phone skill picker now uses grouped options to keep results close to the selection. Renders under private-preview are local review artifacts. The final image pass uses smaller phone and archive thumbnails. No physical-device testing, assistive technology certification, Safari or Firefox coverage, real-user INP, or authenticated production inbox session is claimed.

## Editorial assessment

| Area | /10 | Judgment |
| --- | ---: | --- |
| Visual identity | 9 | Portrait, SM mark and restrained print palette survive the transition between sections. |
| Creativity | 8.5 | The two flagship exhibits have product-specific compositions and decisions a visitor can try. The compact archive has less original imagery. |
| UI and UX | 8.5 | Native links, shortcut discovery and a phone skill selector simplify common tasks. Detailed case pages still require scrolling. |
| Project storytelling | 8.5 | Workflows and limits are concrete. LifeTrackr and hardware evidence remain thin. |
| Accessibility | 8.5 | Keyboard, reflow and automated coverage are strong. Manual screen-reader review remains open. |
| Responsiveness | 9 | Desktop, tablet, mobile and enlarged text passed the Chromium sweep. Real device testing is pending. |
| Security | 8 | Narrow data flows and emulator checks. Best-effort rate limiting and provider access deserve periodic review. |
| Maintainability | 8 | Typed records and reusable displays coexist with project-specific layout rules and a manual content approval step. |
| Professional credibility | 8.5 | Project scope and report provenance are visible. A few external verification links and evidence assets remain unavailable. |
| Performance | 8 | Desktop is fast. Mobile blocking time varies, and the richer gallery adds desktop image traffic. |

## Deployment and verification

On 28 December 2026 the production build completed with 17 static outputs in the Next.js build report. Wrangler uploaded the checked export and Functions to both existing Direct Upload projects. The main deployment is b25412a3 on saumya-portfolio-acv.pages.dev and the mirror is 53bde85d on saumya-mirajkar-portfolio.pages.dev. Use the [runbook](../README.md) for local development, deployment and rollback. The same production KV binding is used on both sites. There was no Firebase rule change or provisioning.

The first live run timed out waiting for hydration while the deployment was fresh. A new browser session confirmed both sites enabled the guide. The subsequent full smoke test reported zero browser errors on both domains. It exercised the two-project answer, invoice acceptance, offline transfer and reconnect, mobile skill selector and 200% reflow at 375px. Both domains responded with 200 for the résumé PDF, sitemap, share image and wallet thumbnail, 404 for a missing page and 405 for a read-only contact request. Both owner routes returned noindex and the mirror retained its site-wide indexing exclusion. No live form submission was sent.

## Performance methodology

Lighthouse 13.9.1 used fresh local Chromium profiles against gzipped loopback exports of a716951 and the new build, with standard mobile simulation and a desktop preset. Each paired batch used three mobile runs per build and one desktop run per build. Numbers vary with workstation load. The first batch ran around deployment and smoke checks. A second batch ran separately. These results cannot predict field INP or actual network behavior.

The first mobile batch scored 95, 85 and 95 before and 84, 87 and 95 after. Median LCP changed from 1.13 s to 1.88 s, and total blocking time from 244 to 496 ms. Lighthouse identified the original heading and the larger replacement portrait as different largest elements in the inspected traces. Desktop performance, accessibility and SEO each scored 100 on both builds. Mobile transfer decreased from 436,034 to 414,824 bytes. JavaScript increased from 155,454 to 158,065 bytes. Desktop transfer increased to 485,205 bytes with the product exhibits.

In the separate batch mobile scores were 83, 97 and 92 before and 91, 91 and 95 after. The target of a consistent mobile score of at least 95 remains open. The paired results below use medians for mobile.

| Metric | Before mobile | After mobile | Before desktop | After desktop |
| --- | ---: | ---: | ---: | ---: |
| Performance | 92 | 91 | 100 | 100 |
| LCP | 1.10 s | 1.88 s | 0.52 s | 0.56 s |
| Total blocking time | 342 ms | 331 ms | 21 ms | 9 ms |
| Layout shift | 0 | 0 | 0.0049 | 0.0048 |
| Transfer | 436 KB | 415 KB | 436 KB | 485 KB |

The intermediate portrait and small product renders saved transfer bytes in the simulated mobile viewport. Further improvement should focus on profiling initial main-thread work, keeping the guide available offline and testing the portrait on physical phones.
