# Release verification · 27 December 2026

## What changed

A visitor can go straight from the portrait to the five project URLs, inspect design decisions and limitations, run two examples, look up evidence, print a summary or start a professional inquiry. The page no longer waits for a preloader or public Firestore listeners. Local fonts, responsive WebP sources, a static SVG composition and CSS replace the scroll and WebGL dependencies. The black-and-white portrait stays prominent. Orange indicates actions and section markers. Desktop and phone layouts use different reading orders for the artwork. The new case pages provide direct links and architecture walkthroughs in ordinary HTML.

The public archive uses 26 reviewed credential entries. The original CMS is now a private draft editor and inbox. Publication is an explicit source review and build. The existing Firebase project remains the owner identity and legacy store. Cloudflare KV isolates new inquiries and provides expiration. The searchable content excludes personal phone details, grades, owner records and contact submissions. Search works locally, including after disconnecting a loaded page.

## Controlled measurements

Lighthouse 13.9.1 used Chromium from the local Playwright installation, a loopback server with gzip for both exported homepages, the standard simulated mobile profile and the desktop preset. These are lab observations on this machine. Connection and host load vary, particularly the CPU measurements. No field INP, percentile data or real-user Core Web Vitals were collected. Total blocking time is a separate lab metric.

| Measurement | Previous mobile | Updated mobile | Previous desktop | Updated desktop |
| --- | ---: | ---: | ---: | ---: |
| Performance | 49 | 91 | 96 | 100 |
| Accessibility | 97 | 100 | 97 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| Largest contentful paint | 6.88 s | 0.80 s | 1.36 s | 0.55 s |
| Cumulative layout shift | 0 | 0.013 | 0 | 0.005 |
| Total blocking time | 1,660 ms | 380 ms | 31 ms | 5 ms |
| Script transfer | 572,096 B | 154,891 B | 433,850 B | 154,891 B |
| Total transfer | 2,225,738 B | 435,104 B | 2,086,495 B | 435,104 B |

The table uses one baseline run per device, one desktop release run and the medians of three release mobile runs. Mobile performance ranged from 90 to 99 (90, 91, 99). The 95-point target was not reached consistently. Mobile blocking varied from 139 to 403 ms. The longest tasks included initial document processing and the Next.js runtime. Layout shift rose slightly and stayed below 0.1. These measurements were taken before the final text-enlargement CSS adjustment. The release checks below cover that adjustment separately.

## Coverage and findings

- Production build, TypeScript no-emit, ESLint and working-tree credential-pattern checks. The initial audit reported 2 critical, 11 high and 1 moderate package finding. After dependency upgrades and a transitive patch the npm audit returned zero. These checks do not cover historical secrets, every logic defect or all provider settings.
- The 24 Node checks include 18 assistant prompts covering project summaries, architecture, evidence, missing facts and refusals. Other tests cover search, schema boundaries, cross-origin and oversized requests, missing storage, duplicate handling and the private inbox lifecycle.
- The two Firestore emulator tests exercise anonymous, unrelated, unverified and verified identities, restricted updates and audit writes. The API test sends the same permission query as the inbox through a local emulator. Expected permission denials appear in its logs.
- Chromium tests exercise keyboard search, focus restoration and Escape, mobile navigation, case sharing, back and forward, filters and empty states, résumé access, no-script HTML, offline answers, form validation, network error and retry, local KV and both interactive examples. The local form fixture uses a reserved example address. Production smoke tests use GET only on the contact endpoint. No real inquiry was submitted.
- Before the change axe reported 2 inappropriate roles, 19 contrast failures on desktop (18 on mobile) and 4 accessible-name mismatches. The new automated checks cover the desktop and mobile homepage, assistant dialog, five case studies, two legal pages, résumé and signed-out owner route. Automated checks are not proof of full WCAG conformance. Real phones, Safari, Firefox, assistive technology and an authenticated production inbox remain manual follow-up.
- Standard layout checks span 320, 360, 390, 430, 640, 680, 700, 768, 1024, 1280, 1440 and 1920 CSS pixels. A separate test enlarges root text to 200% at eight widths. The professional summary printed on one A4 page in Chromium. The supplied official PDF was rendered and reviewed as one page.
- The external checker received HTTP 200 from 15 distinct destinations including Coursera, Spider-Wallet and the relevant GitHub profile and repositories. HTTP status does not verify issuer identity, content or future availability.

## Release record

The first release was verified at `df72f863` on the canonical project and `7c83d62e` on the mirror. Both domains served the new publication, correct 404 and API statuses, PDF and contact headers. The Cloudflare control plane reported an INBOX binding for production and none for preview. The Firestore release matched the checked-in rules. See the [runbook](../README.md) for deployment and rollback and the [threat model](REVIEW.md) for the review boundaries.

The final text enlargement release deployed as `86c721d9` on the canonical project and `d4b2c539` on the mirror. All 20 browser checks passed locally.
