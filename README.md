# Saumya Mirajkar · engineering portfolio

Next.js 16 App Router and React 19 generate a static website. Cloudflare Pages serves the export and runs two same-origin Functions. There is no FastAPI server or separate model service.

[Public portfolio](https://saumya-portfolio-acv.pages.dev/) · [Résumé summary](https://saumya-portfolio-acv.pages.dev/resume) · [Review and threat model](docs/REVIEW.md) · [Atelier release and QA](docs/ATELIER.md) · [Earlier baseline](docs/QA.md)

## Development

Use Node 24 or 25, npm, and Java 21 or newer for the Firestore emulator. In `frontend` run the following.

```sh
npm ci
npm run dev
```

The development server is on port 3000. It renders the UI without Pages Functions. The public content needs no environment variables. Use `.env.local.example` for the optional owner tools. Provide all four Firebase Web values for the intended environment. The browser SDK configuration is public. Never add Admin SDK keys, model tokens, database passwords or mail credentials. The build-only SITE_URL must be an HTTPS origin. Production defaults to the URL supplied for this portfolio.

```sh
npm run lint
npm run typecheck
npm test
npm run scan
npm audit --audit-level=high
npm run build
npm run links
npx playwright install chromium
npm run test:e2e
```

The end-to-end suite starts Wrangler on 127.0.0.1 port 4100 and uses local KV only. Set CHROME_PATH to a compatible existing Chromium executable if needed. Use `npm start` to inspect the export locally. The link check makes read-only public HTTPS requests. No production contact messages should be used for smoke testing.

From the repository root run the isolated rules suite.

```sh
npx --yes firebase-tools@15.34.0 emulators:exec --only firestore --project demo-portfolio "npm --prefix frontend run test:rules"
```

## Publishing content

- Edit `frontend/lib/projects.ts` for a project. Give it a unique slug, scope, implementation facts, evidence, limitations and test status. Case pages, the exhibition, sitemap and search derive from these records. A gallery flags a featured project. Add desktop, phone and detail captures with fictional data and a smaller WebP variant for each desktop image. The current art direction is specific to AutoInvoice and Spider-Wallet. Keep labels and evidence in sync with lib/evidence.ts. Run `node scripts/social.mjs` in `frontend` with Chromium installed to regenerate the five 1200 × 630 sharing images after changing titles or exhibits. Check the resulting JPEGs before building. Only link public repositories and use synthetic examples in screenshots.
- Update the approved public profile in `frontend/lib/profile.ts`. Credential records are in `frontend/lib/certificates.json`. Check every issuer, date and link before publication. Add local evidence in `frontend/public/certificates` only after a privacy review. Keep unpublished evidence out of the repository.
- Update the approved résumé with the root generator and review the single page visually. Keep the public summary, official PDF and project facts aligned. Keep unrelated personal documents outside `public`.
- `/admin` is the existing owner workspace. Use the owner email and password. When prompted, select **Send verification email**, follow the verification link, then sign out and back in. No password or API credential was changed. Use **Inbox** for new inquiries and **Legacy inbox** for older messages. Review and delete older messages manually. New inquiries expire after 30 days. There are no email notifications.
- Draft CRUD now uses a private JSON editor and export. Review and merge approved fields into the source files, then rebuild. Automatic publishing, browser model keys, remote certificate ingestion and in-browser résumé replacement have been retired. Local study history at `/ielts` remains in the owner's browser profile, protected in the UI by the same owner sign-in. Clear local data only after exporting records you wish to retain.
- `lib/discovery.ts` ranks titles, keywords, summaries and detailed technical notes and assembles answers from approved excerpts. The assistant has a 240-character input limit and does not keep prior questions. It has no remote inference dependency. Run the evaluation tests when changing copy or intents.

## Deployment

Authenticate Wrangler and the Firebase CLI as the existing owner. GitHub Actions validates changes, with no production credentials or automatic deploy steps. Both Pages projects use Direct Upload. A Git push alone leaves the deployed assets unchanged.

1. From `frontend`, run `npm run preview` to build and upload a review branch on the mirror project without a production inbox binding. Review the generated URL, metadata, assets, contact fallback and first-party navigation. A preview is publicly accessible.
2. When Firestore rules change, run the emulator suite first. From the repository root run `firebase deploy --only firestore:rules --project saumya-portfolio-2026`. This does not migrate, replace or delete existing documents.
3. From `frontend`, run `npm run deploy`. The script builds the export and writes a temporary Wrangler config per project, with the existing INBOX KV namespace bound in production only. It invokes Wrangler Pages deploy on `saumya-mirajkar-portfolio` and `saumya-portfolio` using main. The namespace ID is a resource identifier, not a token. Both deployments use the same inbox. Do not run a second deployment concurrently. If reusing a verified build, `node scripts/deploy.mjs` uploads the existing out directory.
4. Verify both hostnames, sitemap, a case URL, the PDF and the GET-only 405 response at /api/contact. Check Cloudflare bindings without reading records. Commit reviewed changes and push main. Review the GitHub checks. Use the Pages dashboard for production errors and the Firebase console for the owner audit collection. Event names exclude visitor message text.

## Rollback

Use the Cloudflare Pages **Deployments** history for each project. Roll back to the last known good production deployment on each and check both domains. Keep the inbox namespace and restrictive rules. Pre-upgrade builds depend on the older Firebase data flow, so an emergency rollback can leave contact submission disabled. Keep email available. Do not restore the old broad Firebase access rules. Prefer fixing forward from the last reviewed Git commit. To reproduce an older compatible build, use a separate Git worktree, install from its lockfile, rerun checks and deploy with the same bindings. Do not delete messages or reset production credentials as part of rollback.

The pre-Atelier production deployment IDs began with `86c721d9` on the canonical project and `d4b2c539` on the mirror.
