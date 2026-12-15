# ACT Creative Website Project Context

Last updated: 2026-12-14, Asia/Singapore.

This file is the living handoff document for `actcreativelocal`. Update it in the same commit as every meaningful website, content, data, AI, deployment, or operations change. If another tool or developer continues this project, read this file first.

## Maintenance Rule

- Treat this file as the shared project memory.
- After each development update, add the relevant change under "Development History" or the appropriate section below.
- Keep operational facts concrete: paths, commands, ports, environment variables, known risks, and verification results.
- Do not paste secrets, private conversation logs, raw user messages, service-account JSON, or private API tokens.
- Commit and push this file together with the code/content changes it describes so local and remote context stay aligned.

## Project Identity

ACT Creative / 及物创意 is positioned as a Singapore-based creative production and cross-border execution partner. The site targets event agencies, brands, PR teams, exhibition contractors, retail marketing teams, Chinese brands entering Singapore/Southeast Asia, and clients needing China-side production support.

Core business themes:

- Singapore event fabrication and custom production.
- Exhibition booth, trade show booth, pop-up, roadshow and retail mall activation support.
- Custom props, FRP/fiberglass sculpture, flying inflatables, food truck/event vehicle customization, and installation work.
- China sourcing, supplier coordination, samples, QC, packing, and China-to-Southeast-Asia logistics.
- Art exhibition planning and installation.
- Singapore venue service: public venue finder/map, reviewed shortlist support, site recaps, and venue SEO content.

User intent and product direction:

- The site should function as a serious commercial acquisition surface, not a decorative portfolio only.
- SEO matters: service pages, case-study pages, venue pages, schema, canonical URLs, sitemap freshness, and Search Console feedback have driven many changes.
- Claims should be practical and defensible. Avoid unverifiable availability, pricing, date, or capacity guarantees.
- For venue data, prefer reviewed public records, official sources when available, and explicit "reference record" language when not official.
- The user values bilingual capability, but English service SEO and Simplified Chinese accessibility are both important.
- The website AI assistant is intentionally retired. Do not restore its UI, API proxy, local runtime, Ollama service or Cloudflare Tunnel unless the user explicitly reverses this decision.
- Privacy matters: conversation logs stay local/private; public insight files must contain aggregate or curated prompts only.

## Repository And Remote

- Local workspace: `/Users/SDQ/Documents/actcreative_website`
- Git remote: `https://github.com/noahchen93/actcreativelocal.git`
- Active branch at this update: `codex/security-seo-ai-retirement`
- Production domain: `https://actcreative.net`
- AI gateway public tunnel hostname: `https://ai.actcreative.net`

## Technology Stack

Frontend:

- React 18 with TypeScript.
- Vite 6, output directory `build`.
- `@vitejs/plugin-react-swc`.
- Tailwind CSS utilities are present through project CSS/imports.
- UI dependencies include Radix UI primitives, lucide-react icons, motion, embla-carousel-react, sonner, and assorted shadcn-style component wrappers.
- Vercel Analytics is enabled in the React app.

Static/public site:

- Many SEO service and case-study pages are static HTML under `public/`.
- Vite build copies public assets and injects first-party analytics into static pages.
- Homepage is React-driven from `index.html` and `src/`.
- A localized Chinese homepage is generated at build time under `/zh/`.

Backend/API:

- The website AI assistant was retired on 2026-08-09.
- `api/chat.ts` returns `410 Gone` and does not connect to any upstream service.
- The homepage and static pages no longer render or inject the floating assistant.

Retired local AI archive:

- The former gateway, RAG and supervisor code remains in the repository only as an offline archive.
- Ollama, the local gateway and Cloudflare Tunnel are stopped and have no autostart entry.
- Archived chat model: `act-event-assistant`.
- Archived embedding model: `act-rag-embedding`.
- RAG index: `local-ai/knowledge/index/act-creative-rag-index.json`
- System prompt: `local-ai/system-prompt.md`
- Conversation logs: `local-ai/conversations/YYYY-MM-DD.ndjson`
- Private insight reports: `local-ai/insights/conversation-insights.json` ignored by Git.
- Public popular-question feed: `public/ai-insights/top-questions.json`

Retired production path:

```text
actcreative.net/api/chat/ -> 410 Gone
ai.actcreative.net -> no local Tunnel connection
127.0.0.1:8787 -> not listening
127.0.0.1:11434 -> not listening
```

Archived operations scripts:

- Scripts under `scripts/*production-ai*`, `scripts/start-production-tunnel.ps1` and `scripts/local-ai-server.mjs` must not be run unless the user explicitly restores the retired service.

Data/tooling:

- Venue data pipeline uses Python and Node scripts under `scripts/`.
- Image processing uses `sharp`.
- Google Search Console and Google Sheets scripts use `googleapis`.
- Playwright is available for smoke/visual testing.

## Important Commands

Install and run:

```powershell
npm install
npm run dev
```

Build and venue workflows:

```powershell
npm run build
npm run sanitize:venue-finder
npm run validate:venue-finder
npm run generate:venue-pages
npm run generate:venue-details
npm run smoke:venue-finder
```

AI insights:

```powershell
npm run ai:insights
npm run ai:insights:preview
```

Google/Search Console workflows:

```powershell
npm run gsc
npm run gsc:auth
npm run gsc:sheet
```

## Current File Map

Core app:

- `src/App.tsx`: homepage composition, lazy-loaded homepage sections, and analytics.
- `src/components/Header.tsx`: navigation and language-aware header behavior.
- `src/components/Hero.tsx`, `HeroSlideshow.tsx`: first viewport.
- `src/components/CaseStudies.tsx`, `CaseDetailDialog.tsx`: project case content and dialogs.
- `src/components/ProductCategories.tsx`, `Services.tsx`: business capability sections.
- `src/components/Contact.tsx`: contact and brief-building interaction.

Static pages and public assets:

- `public/about/`
- `public/art-exhibition-planning-installation/`
- `public/blog/`
- `public/booth-design-build-*`
- `public/case-studies/`
- `public/china-*`
- `public/custom-*`
- `public/event-*`
- `public/frp-sculpture-fabrication-singapore/`
- `public/singapore-event-venue-finder/`
- `public/singapore-event-venue-sourcing/assets/` remains as legacy assets only; the old sourcing URL redirects to `/singapore-event-venue-finder/`.
- `public/singapore-event-venues/`
- `public/trade-show-booth-singapore/`
- `public/zh/`
- `public/seo-service-page.css`
- `public/inquiry-attribution.js`: inquiry attribution, email-first CTA normalization, and the global fixed WhatsApp entry point.
- `public/venue-detail-tracking.js`
- `public/sitemap.xml`, `robots.txt`, `llms.txt`

AI and knowledge:

- `local-ai/Modelfile`
- `local-ai/EmbeddingModelfile`
- `local-ai/system-prompt.md`
- `local-ai/knowledge/`
- `local-ai/conversations/`
- `local-ai/insights/`
- `scripts/local-ai-server.mjs`
- `scripts/build-local-ai-index.mjs`
- `scripts/lib/local-ai-rag.mjs`
- `scripts/analyze-ai-conversations.mjs`

Venue and SEO data scripts:

- `scripts/generate-venue-finder-data.py`
- `scripts/sanitize-venue-public-data.mjs`
- `scripts/validate-venue-finder.py`
- `scripts/generate-venue-seo-pages.mjs`
- `scripts/generate-featured-venue-pages.mjs`
- `scripts/audit-venue-images.mjs`
- `scripts/refresh-venue-images.mjs`
- `scripts/generate-venue-finder-og.mjs`
- `scripts/generate-og-images.mjs`

Operations:

- `docs/production-ai-operations.md`
- `scripts/start-production-ai.ps1`
- `scripts/start-production-tunnel.ps1`
- `scripts/watch-production-ai.ps1`
- `scripts/install-production-ai-supervisor.ps1`
- `scripts/check-production-ai.ps1`
- `vercel.json`
- `.env.example`
- `.env.local` exists locally and must not be committed.

## Development History

### 2026-12-14 core inquiry refinement (local, not deployed)

- User explicitly chose not to connect GA4. Existing account showed setup/welcome; no new analytics account, tag or telemetry was enabled.
- GSC browser inspection for Nov15–Dec12 (page-contains filters, Web/Text) found props 5 clicks/506 impressions, with broad fabrication queries often ranking 46–71; event page 2/1480 with main fabrication queries around 22–23; booth page 0/2732, main design term 38.9 and contractor term 26.3. Low CTR is not evidence that title wording alone is defective; the December11 metadata is left unchanged. Filters may include localized pages and query tables omit some queries.
- Props lede now emphasizes individual display pieces and supplier coordination. Existing event proof note maps documented cases to build types. Three English hero mailto drafts now include concise service-specific scoping fields to reduce follow-up, preserving TBC and no-auto-send wording. Contact checks assert distinct fields and preservation when source context is appended. No claims of ranking or conversion uplift.

### 2026-12-11 contact-channel conflict fix (local, not deployed)

- Venue finder shortlist now explicitly preserves WhatsApp. Previously the common attribution script changed its label/channel to email, while the venue script subsequently rewrote its href to WhatsApp, producing a load-order-dependent mismatch and potentially incorrect click attribution.
- Shortlist redraws now use the public attribution helper when available, retaining selected venue names and source context. Existing separate email entry remains unchanged.
- Contact checks cover both label/destination directions including title/aria labels, preservation markup and the shipped attribution runtime through initial enhancement, redraw and one WhatsApp intent event. Local browser verified empty and selected shortlist states without sending messages. Architecture, SEO and build checks passed. No commit or production deployment this turn.

### 2026-12-11 service positioning update (local, not deployed)

- User approved production/booth and seasonal copy improvements and explicitly requested food trucks emphasize customization and procurement rather than rental. English/Chinese truck titles, descriptions, structured service metadata, hero and English inquiry draft now prioritize custom sourcing, purchase and delivery; existing URLs, Kombi references and one-to-two local-unit availability warning remain. Rental is a secondary limited option, not an owned guaranteed fleet.
- Booth/event hero copy distinguishes concept-stage design support from approved-drawing fabrication. Holiday hero addresses Christmas 2026/CNY 2027, client-drawing procurement/installation and condition-dependent reuse. No new project completion, schedule, permit or stock guarantees are invented.
- Public agent catalog and bilingual source descriptions regenerated. Architecture, SEO and production build passed; no commit/push/deployment authorized this turn.

### 2026-11-23 core-service SEO/GEO release preparation

- User authorized committing, pushing and production deployment of the accumulated changes below. Seven core services are props, sculpture, inflatables, booths, event fabrication, Christmas/New Year and cross-border sourcing; food trucks and interactive displays are supplementary.
- Homepage service routes and bilingual fallback content reflect those priorities. Catalog now contains 14 services with explicit business roles, contextual inquiry links and source-backed descriptions; inflatables include existing Sentosa case evidence. Updated machine-readable summaries and llms discovery text without ranking guarantees.
- Architecture, SEO and production build checks pass, including retired-assistant guards and 74-page search audit. Four mobile Chromium/WebKit English/Chinese profiles passed. The experimental public read-only service lookup is not a restored chat assistant. No Hong Kong local-team promises or supplier identities are added.

### 2026-11-02 SEO and personal-agent follow-up (local, not released)

- Research distinguishes Google indexing/citation eligibility from agent task completion. Sources, adoption decisions and X access limits are in `docs/seo-personal-agents-2026-11-02.md`; neutral future visibility tasks are in `docs/agent-search-evaluation-2026-11-02.json`.
- Fixed generated `/zh/` no-JavaScript content: `src/data/home-fallback.zh.html` now supplies Chinese service/case/inquiry content, substituted only in the Chinese build by `localizedHomepagePlugin`. Root fallback markers and checks prevent English fallback silently leaking into the Chinese page. React users see the existing compact homepage.
- Service catalog v1.1 adds source-page modification dates and language-aware, allowlisted inquiry URLs for all 13 services. `src/data/brief-entry-routes.json` is the shared routing map; `scripts/sync-core-navigation.mjs` explicitly retains its original four-page scope.
- Homepage loads `public/agent-services.js`, an experimental feature-detected WebMCP tool `actcreative_get_services`. Supports current Document and earlier Navigator host shapes. Reads public catalog on invocation only; returns canonical facts/cases/brief links. No form access, order, quote, message sending, backend MCP/A2A endpoint, assistant UI or chat runtime is introduced.
- `agent:check` covers source consistency, permitted types, localization, unsupported hosts, input rejection, read-only behavior, caching and transient-error recovery. Build checks validate actual Chinese output and script inclusion. Chromium/WebKit verified no-JS English/Chinese content, no overflow, contextual type preselection and simulated-host invocation through the real catalog. Native WebMCP was unavailable in the installed test browsers; no native compatibility certification or ranking uplift is claimed.
- Existing build, SEO/content, contact, architecture and retired-assistant checks passed. `geo` CLI is unavailable; use the repository checks instead of inventing a score. GSC read-only export failed because no effective credentials were configured; query/ranking/AI-performance changes remain unmeasured.

### 2026-11-02 mobile release

- Released signed commit `9a95756941362bb7d8c0b8e70114230a07fd9c74` to production through Vercel deployment `dpl_CfEqRqBPP1abQj9ct4xK6tTxMQFN`; both custom domains point to it. Retained remote `1b62aaf` service-directory work before release.
- Mobile layouts, 28 local browser profiles and 200% text stress checks are recorded in `docs/mobile-ui-review-2026-11-02.md`; production Chromium/WebKit English/Chinese checks passed. Prior production was `dpl_EKqyG23TfGtgh8VmXdVQwYffg1Ut` / `1b62aaf`.


### 2026-10-23 unified homepage theme release

- User approved the final homepage design and requested committing and deploying it. Release scope includes the warm-light homepage, four real hero cases with manual controls, refined appearance popover, local-time Auto mode and unified contact/footer colours. The intermediate always-dark sections and gradient bridges were removed before release.
- Target: existing `codex/security-seo-ai-retirement` branch in `noahchen93/actcreativelocal`, Vercel project `prj_1yzUrOsA30ZpejjROeBVhmieckAR` under `team_0HhVtai5ohDD9jVDAAcvpsGK`, production `actcreative.net`.
- Verified previous production deployment `dpl_52ZbyAu9dfGtyw3rtPzPSDXXRkut`, SHA `a41f4383caf1128e268a46f427fdb0ff0f6c3855`. All earlier local-preview entries below describe implementation stages; this entry records authorization to release the final result. Exact new SHA and verified production outcome are recorded in shared memory after deployment.

### 2026-10-23 unified theme and compact appearance menu (local preview)

- User revised the visual direction: each mode should apply throughout the homepage, including contact and footer; no light/dark section transitions. This supersedes the gradient bridges and always-dark contact/footer described in the earlier preview entry.
- Removed the gradient elements/styles. Contact panels, fields, previews, controls, footer headings/text/icons and footer background now use the active theme's surface/text tokens. Kept the footer's content spacing.
- Replaced the native appearance select with a compact sun/moon pill and a themed popover offering Auto/Light/Dark with icons and selection marks. Native details/summary supports keyboard interaction; Escape and outside click close it, selecting a mode restores focus to its trigger. The existing local-time schedule and saved preferences remain in place.
- Browser confirmed light contact/footer and field text/background, dark contact/footer, preserved typed delivery date across switching and Escape dismissal. No messages sent. Build, theme/brief checks and existing production guards passed. Still local; production remains `a41f438`.

### 2026-10-23 homepage spacing, transitions and day/night modes (local preview)

- User requested more space above dark-section icons/text, softer light/dark boundaries and automatic day/night appearance. Continued the existing uncommitted homepage preview.
- Theme styles now live in `src/styles/home-theme.css` under `.home-theme`, with light/dark surface and text tokens. Footer content has 48–88px top padding after a 72–128px gradient bridge; contact has matching entry/exit bridges. Footer secondary text contrast increased.
- Default Auto follows the visitor's local clock: 07:00 inclusive to 19:00 exclusive is light, otherwise dark. Header offers Auto/Light/Dark (localized); a manual selection is stored under `act-home-theme-v1`. Auto refreshes each minute and on focus/visibility, and preference changes sync across tabs. Storage failure leaves the switch usable.
- An early head script sets the initial background/theme colour before React loads. `HomeThemeProvider` uses the same schedule; the existing toast component now receives the resolved homepage theme. Static service pages remain unchanged.
- Added `npm run theme:check` for exact time boundaries, explicit overrides, invalid/blocked storage and agreement between the first-paint script and React's resolver. This extends the earlier warm-light preview; no new dependencies, commit, push or deployment.
- Validation passed: production build and its architecture/contact/AI-retirement/GEO guards, `seo:check`, `brief:check`, `theme:check` and diff checks. Browser verified 1440px/320px layouts, Chinese controls and menu, remembered dark mode after navigation, Auto selection, footer padding/gradient, and retention of a typed delivery date across a theme switch with a matching mailto preview. No mail sent; browser warning/error scan was empty. Preview server runs on `127.0.0.1:3000`; screenshots are `/private/tmp/act-footer-soft-transition.jpg` and `/private/tmp/act-home-night-mode.jpg`.

### 2026-10-23 warm-light homepage preview (local, awaiting visual approval)

- User approved trying the first proposed visual direction after finding the existing site too dark. This is a homepage preview only; do not publish until explicitly requested.
- Added homepage-scoped theme styles (now `src/styles/home-theme.css`): warm paper `#F4F2EC`, charcoal `#1C211F`, readable olive links and lime primary CTAs. Navigation, service cards, case background and catalog are light; contact and footer retain charcoal. Static service-page styles remain untouched.
- Homepage heading colour is now a section token (dark in light sections, white in contact); startup background and browser theme colour match the new paper palette. Photo-overlay titles remain white.
- Hero now shows four existing delivered projects with real titles and case links. Kick Off Challenge leads, nighttime Big Big World remains selectable. Replaced automatic random/catalog-image rotation with manual accessible numbered controls; unvisited images are not loaded. Existing source photos are unmodified.
- Retained lazy-loaded sections, bilingual navigation, inquiry state/attribution and mailto behaviour. No new dependencies, backend or external telemetry.
- Verification: `build`, `seo:check`, `brief:check`, architecture/contact/AI-retirement/GEO guards and diff checks passed. All four hero image paths/case links exist. Browser checked 1440px and 390px with no document overflow, English/Chinese switching, mobile menu close-on-language-change, photo control/image loading, case anchor and contact mailto preview. No message sent.
- Local preview: `http://127.0.0.1:3000/`. No commit, push or deployment. Production remains festive-copy release `a41f438`.

### 2026-10-23 client-drawing festive procurement and installation

- At the user's request, added explicit client-drawing procurement and Singapore installation support to `/holiday-decorations-singapore/`, which covers Christmas trees, New Year and Lunar New Year projects.
- Updated the hero introduction, inquiry copy/checklist and matching Service structured-data description. Clients can engage procurement and installation without a new design commission; feasibility, site requirements and scope are reviewed before quotation.
- No new supplier names, delivery guarantees or Hong Kong local-service claims. Initially implemented locally; user subsequently authorized committing and deploying this update to the existing production project and branch.
- Verification passed: targeted hero/inquiry/JSON-LD copy checks, `seo:check`, `build` (including architecture/contact/AI-retirement guards) and `git diff --check`.
- Pre-release production baseline verified: `0e01c12`, deployment `dpl_3C4NgZjgMkhefYWKk7VVE5PnBrJz`. Final release SHA and production verification are recorded in shared memory after deployment completes.

### 2026-10-23 contextual brief release authorization

- User explicitly requested committing and deploying the contextual brief and mobile-input improvements. Target remains the existing GitHub branch `codex/security-seo-ai-retirement` and Vercel production project `actcreativelocal` / `actcreative.net`.
- Pre-release checks rerun successfully: `brief:check`, `seo:check`, `build` (including architecture, contact routing, AI retirement and GEO guards), `git diff --check`, and production sitemap comparison (74 URLs). Remote branch matched local HEAD before the new commit.
- Verified previous production: `dpl_64v7YHn4yQiQ9eFzatuFnWd2JZHi`, commit `812a96d03ae84db34fb6857279cabfb3e863b4d4`. The earlier implementation entry below is historical; record final release SHA, deployment status and live checks in shared memory after deployment, not before remote verification.

### 2026-10-23 contextual brief entry (local, not released)

- Started from a clean workspace at released commit `812a96d`. The October 21 release is recorded as production-ready in shared memory (`dpl_64v7YHn4yQiQ9eFzatuFnWd2JZHi`); the historical "local, not released" entry below describes the earlier implementation stage, not the current release status.
- Four English core service pages now carry an allowlisted `service` query parameter into the existing homepage brief builder. Header, mobile navigation, inline and footer links share `src/data/brief-entry-routes.json`; `navigation:sync` maintains the mapping.
- Brief project type is initialized once, following React lazy-state initialization guidance. Visitor edits are not overwritten on rerender. Unknown, empty or duplicate service parameters fall back to "Need advice"; no free-text customer data is accepted as a prefill or persisted by this feature.
- Mobile brief controls use 16px text. This reduces small-text/auto-zoom risk; a 390×844 browser viewport test confirmed the computed font size and no horizontal overflow, but is not a physical iOS keyboard/zoom test.
- Regression coverage checks all four mappings, malformed/duplicate inputs, existing mailto safety, contextual brief-entry analytics and generated core-page destinations.
- Passed `brief:check`, `architecture:check`, `seo:check`, `build` and `git diff --check`; build checks covered 74 HTML pages and 200 contact links. Browser verified food-truck service entry → correct preselection → manual change to custom props → updated preview/mailto subject and body. No message sent; no browser error/warning logs captured.
- No new metrics claim: only two days since the previous release, insufficient to infer an inquiry impact. No commit, push or deployment in this step. AI retirement, supplier privacy and Hong Kong service boundaries remain unchanged.

### 2026-10-21 release authorization

- User requested publication and production deployment of the contact consistency and brief-builder work. Release includes the previously local October 5 brief changes and the October 21 CTA fixes.
- Target verified: GitHub `noahchen93/actcreativelocal`, existing branch `codex/security-seo-ai-retirement`; Vercel project `actcreativelocal`, project ID `prj_1yzUrOsA30ZpejjROeBVhmieckAR`, team `team_0HhVtai5ohDD9jVDAAcvpsGK`, production domain `actcreative.net`.
- Previous production deployment: `dpl_9vWU8qv7f6bo434f9XaJgmK9XEUY`, commit `662df9873263249ea34be337309f9ca0da3d9fee`. Production sitemap comparison passed before release (74 URLs); no protected venue or case page omitted.
- CLI token was expired; the authenticated Vercel connector remains available. Release outcome and exact deployment ID must be verified after the remote build, not inferred from a push.

### 2026-10-21 contact consistency and service-page handoff (local, not released)

- Fixed the food-truck “WhatsApp ACT Creative” link pointing to email. Preserved the email-first policy; did not redirect email buttons back to WhatsApp.
- Updated the core-navigation generator to normalize complete anchors, including stale WhatsApp text and event labels; added idempotence and explicit-preservation tests.
- Added `contact:check` to prebuild and postbuild: scans HTML contact protocols, wording and channel labels, including malformed `/mailto:` paths. The anomalous path seen in analytics was not found as a literal source link; its origin remains unconfirmed.
- Added short service-specific handoff guidance and a brief-builder link near core service CTAs. Existing real case studies are retained; no new delivery claims, response-time guarantees or vehicle availability promises were added.
- Vercel custom-event reporting was unavailable on the current plan on 2026-10-21. `docs/inquiry-measurement.md` records the gap, event definitions and manual received-inquiry workflow; no paid plan or new telemetry provider was activated.
- Preserved the pre-existing October 5 brief-builder changes. No commit, push or deployment in this optimization step.
- Verification: `contact:check`, `brief:check`, `architecture:check`, `seo:check`, `build` and `git diff --check` passed. Built HTML check covered 74 pages and 200 contact links. Browser preview verified the food-truck email destination, retained WhatsApp floating link and navigation to the existing brief builder with source context. No message was sent. This was a desktop preview, not a full mobile visual audit.

The git history shows these major phases:

1. Figma-origin React site foundation.
   - Initial code bundle came from a Figma design.
   - React/Vite homepage was tuned for production builds, vendor chunking, lazy-loaded sections, image optimization, and bilingual homepage support.

2. Core business and SEO expansion.
   - Service pages were added for booth design, event fabrication, event merchandise, China sourcing, China production support, logistics, FRP sculpture, custom props, flying inflatables, food truck customization, retail mall activation, roadshow production, Hong Kong event fabrication, and trade show booths.
   - Case studies were enriched for Sentosa Big Big World, PACMAN and Friends, Artbox, Barbie runway exhibition, Craig & Karl, Florentijn Hofman, K11/public art style work, and Kick Off Challenge at The Star Vista.
   - SEO improvements were driven by Search Console tracking, canonical/meta cleanup, schema, social preview images, sitemap freshness, and service page proof sections.
   - Commercial SEO landing pages were tightened around clearer acquisition intent, proof sections, and less generic service positioning.

3. Inquiry attribution and tracking.
   - `public/inquiry-attribution.js` captures inquiry context.
   - Contact/brief flows were expanded to help users prepare actionable project requests.

4. Singapore event venue finder.
   - `public/singapore-event-venue-finder/` became a public venue discovery surface.
   - The venue map/search experience was moved to the foreground so visitors can start with location, capacity, district, and venue-type filtering.
   - The previous standalone `/singapore-event-venue-sourcing/` page was removed as a separate destination and permanently redirected to `/singapore-event-venue-finder/`.
   - Venue service copy now combines self-serve map discovery with human shortlist support, restrictions review, and site recap assistance.
   - Scripts sanitize venue data, remove sensitive notes, filter bad/corrupt text, enrich images, and validate public-safe records.
   - SEO venue guide pages were generated for Sentosa, Marina Bay, outdoor venues, hotel ballrooms, 200+ guest venues, and arts/performance venues.
   - Featured venue detail pages were added under `public/singapore-event-venues/`.
   - Venue copy should always clarify that capacity is a planning reference unless official/current source support is explicit.

5. Brand and navigation repositioning.
   - Header/navigation language shifted from a broad portfolio feel toward clearer service entry points, especially venue service, event fabrication, booth/trade show support, China production/sourcing, and case studies.
   - Homepage/service messaging was adjusted to make ACT Creative feel more operationally credible and commercially specific.

6. Kick Off Challenge case study.
   - Added `public/case-studies/kick-off-challenge-star-vista-singapore/` with project page, schema, image proof, and case-study index entry.
   - Added `public/case-studies/images/kick-off-challenge.webp` for case cards and the homepage slideshow.
   - Scope should stay precise: ACT Creative supported as one supplier for carpet procurement/installation, football fencing, truss protection covers, football bowling props, consultation, and selected setup tasks.

7. Local AI assistant with RAG.
   - Local Ollama models were created:
     - `act-event-assistant`
     - `act-rag-embedding`
   - `scripts/build-local-ai-index.mjs` indexes website/service/case content into a local RAG index.
   - `scripts/local-ai-server.mjs` handles `/api/chat`, RAG retrieval, model streaming, conversation logging, health checks, and single-request concurrency.
   - The React floating assistant was added to the homepage and static pages.

8. Production AI exposure.
   - Production uses Vercel proxy plus Cloudflare Tunnel to reach the local gateway.
   - `api/chat.ts` prevents direct browser access to the tunnel secret and limits allowed origins.
   - Ollama itself must never be exposed publicly.

9. Conversation logs and insight groundwork.
   - Completed chat turns are stored locally under `local-ai/conversations/`.
   - `scripts/analyze-ai-conversations.mjs` was added to aggregate conversation topics.
   - Public popular questions are exported to `public/ai-insights/top-questions.json`.
   - Private raw insights stay under `local-ai/insights/` and are ignored by Git.
   - Current public threshold is three matching topic records; lower-threshold preview exists for testing.

10. Ollama/Cloud Code repair on 2026-06-27.
   - Cloud Code/Claude experimentation introduced an alternate Ollama environment and model directory.
   - Problem observed:
     - `127.0.0.1:11434` could list models or health responses, but chat/embed calls timed out or could not find `act-*` models.
     - Conflicting model directories included `F:\LLM\Ollama` and `H:\LLM\Ollama\models`.
   - Correct site model directory is `H:\LLM\Ollama\models`.
   - The repaired production launch path uses:
     - `OLLAMA_MODELS=H:\LLM\Ollama\models`
     - `OLLAMA_HOST=127.0.0.1:11434`
     - `OLLAMA_CONTEXT_LENGTH=8192`
     - `OLLAMA_KEEP_ALIVE=24h`
     - `OLLAMA_LOAD_TIMEOUT=10m`
     - `OLLAMA_NUM_PARALLEL=1`
     - `OLLAMA_VULKAN=false`
   - `scripts/start-production-ai.ps1` now checks that `act-event-assistant:latest` and `act-rag-embedding:latest` are visible before treating Ollama as healthy.

11. Project context handoff file on 2026-06-27.
   - This file was added so future tools/developers can understand project history, intent, operations, and constraints quickly.
   - README links to this file.

12. Christmas/NewYear holiday decorations page committed 2026-06-28 (by Claude, on Codex's behalf).
   - Committed Codex's local work on branch `codex/Christmas-NewYear-CNY` (commit `20d8ec0`): new static page `public/holiday-decorations-singapore/` (index.html + 7 `.webp` assets) plus `src/components/HolidayPromo.tsx` wired into the homepage via `App`/`Hero`; `Header` nav and `sitemap.xml` updated.
   - Pushed the branch to `origin/codex/Christmas-NewYear-CNY` and created a Vercel preview with `vercel deploy`.
   - Preview URL: `https://actcreativelocal-9zpqx1p9s-noah-chens-projects-c58c1ebe.vercel.app` (Vercel SSO-gated; deployment id `dpl_CKmtMf9RXyKEqW5DWpZ7sbJBWuLT`).
   - Page images live in `public/holiday-decorations-singapore/assets/` and are referenced by absolute path in `index.html`; swap in place by overwriting the same `.webp` filename, then `npm run build` + redeploy. No code change needed unless filename/extension changes.
   - Real product images to be supplied by the user. OG image still uses `og-default.png` (page-specific OG is a future SEO improvement).
   - Promoted to production on 2026-06-28 via `vercel deploy --prod`: deployment id `dpl_2Mn8C3J1GKhgWjG3u2MDL1SNivnX`, aliased to `https://actcreative.net`. This production update also brought live the Kick Off Challenge case study (`ed490f6`) and AI assistant ops hardening (`76b063f`), which were committed after the previous 2026-06-24 production deploy. Verified live: `/` 200, `/holiday-decorations-singapore/` 200, hero asset 200. Rollback, if needed: promote the previous production deployment `actcreativelocal-3nbgckvgq` via Vercel dashboard/CLI. Real product images still pending from the user; swap is a follow-up deploy.

13. SEO quick-fix batch on 2026-06-28 (by Claude, on Codex's behalf; branch `codex/Christmas-NewYear-CNY`).
   - Committed as `5dabf7d` and pushed to `origin/codex/Christmas-NewYear-CNY`. Promoted to production the same day via `vercel deploy --prod --yes`: deployment id `dpl_5FGqF9RHBU4eceSqEVRuPvUSgBKu`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote the previous production deployment `dpl_2Mn8C3J1GKhgWjG3u2MDL1SNivnX` via Vercel dashboard/CLI.
   - Verified live: holiday page `og:image`/`twitter:card`/`twitter:image` now point at `/og/holiday-decorations-singapore.png` (200, 402832 bytes, image/png); holiday imgs carry width/height; sitemap serves the Kick Off entry (4 occurrences) and the corrected zh `<image:title>` (新加坡展位设计与搭建 / 新加坡展位设计案例作品集 / ARTBOX Singapore 活动周边采购案例 / Shopping bag 色卡比对); `singapore-event-venues/marina-bay-sands/` now has `twitter:image`.
   - Sitemap: added the Kick Off Challenge case study entry (`/case-studies/kick-off-challenge-star-vista-singapore/`, hreflang en-sg + x-default, image `atrium-carpet-overview.webp`, priority 0.7). Sitemap is now 65 URLs, no duplicates, valid XML.
   - Sitemap: fixed 4 genuinely corrupt zh `<image:title>` entries (`zh/booth-design-build-singapore`, `zh/booth-design-build-portfolio`, and the two on `zh/case-studies/artbox-singapore-merchandise-materials`). The file contained wrong codepoints (private-use + GBK-misread mojibake), not just a console display artifact — verified by reading raw UTF-8 codepoints. Corrected to 新加坡展位设计与搭建 / 新加坡展位设计案例作品集 / ARTBOX Singapore 活动周边采购案例 / Shopping bag 色卡比对. UTF-8 BOM and CRLF preserved.
   - Holiday OG image: extended `scripts/generate-og-images.mjs` with a `holiday-decorations-singapore` card (source `public/holiday-decorations-singapore/assets/holiday-hero.webp`); `npm run og` now also emits `public/og/holiday-decorations-singapore.png` (1200×630). Updated the holiday page `<head>`: `og:image` switched from `og-default.png` to the new OG, added `og:image:width/height/alt`, added `twitter:card/title/description/image`, added `hreflang` en-sg + x-default. (Supersedes item 12's "OG image still uses og-default.png" note.)
   - twitter:card + twitter:image added to 19 pages that previously had no Twitter card meta (about, art-exhibition-planning-installation, blog, craig-and-karl, florentijn-hofman, case-studies/index, k11, china-event-production-support, china-southeast-asia-logistics, custom-merchandise-props-consulting, custom-props-singapore, event-fabrication-hong-kong, event-merchandise-sourcing, retail-mall-activation-singapore, roadshow-production-singapore, and 4 zh pages), each `twitter:image` reusing the page's existing `og:image`.
   - Also completed 26 `singapore-event-venues/*` detail pages that already had `twitter:card` but were missing `twitter:image` (incomplete cards — `summary_large_image` needs an image); added `twitter:image` reusing each page's `og:image`. After this, all 63 card-bearing pages have a matching image (0 card-without-image).
   - width/height added to all 11 content `<img>` tags on the holiday page (3 multi-line hero imgs + 8 product/section imgs) using sharp-measured intrinsic dims (`holiday-hero.webp` 1672×941; all others 1448×1086) to reduce CLS. Case-study pages were re-checked and already carry width/height, so no change there.
   - `npm run build` passes (✓ 7.42s; assistant injected into 63 static pages). One-off helper scripts live in gitignored `tmp/` (add_twitter_card.py, fix_twitter_image.py, add_img_dims.py) and are not committed.

14. SEO title shortening batch on 2026-06-28 (by Claude, on Codex's behalf; branch `codex/Christmas-NewYear-CNY`).
   - Shortened 44 EN page `<title>`s that were over Google's ~60-char display limit (measured in DECODED length — `&` counts as 1, not `&amp;`'s 5; the earlier raw-byte counts were inflated). All new titles ≤62 chars; only `case-studies/` index is intentionally left at its original longer title per user instruction.
   - 20 venue detail pages: dropped the repetitive `Event Venue Singapore: Capacity & Spaces | ACT Creative` suffix to `Event Venue [Singapore] | ACT Creative`, keeping each venue's factual name verbatim and avoiding duplicate "Singapore" where the venue name already contains it. Biggest cuts: Ritz-Carlton 91→62, Sports Hub 90→61, Esplanade/Star 87→58.
   - 5 venue guide pages: dropped descriptive colon clauses (e.g. `: Theatres & Arts Centres`, `: Gardens, Beaches & Decks`).
   - 6 case-study pages: trimmed per user-approved decisions — PACMAN keeps `Event Fabrication` (drops Human Game/Wearable Inflatables); Wings of Art keeps `Butterfly Sculpture` (drops Barbie Runway/Procurement); Kick Off drops the `Case Study` label; K11 `Public Artworks`→`Public Art`; BIG BIG WORLD and ARTBOX light trims. `case-studies/` index left unchanged (user: don't cut).
   - 13 service/blog/holiday pages: light trims. Holiday drops `New Year` from the title (`Christmas & CNY`; the page still covers all three). `singapore-event-venue-finder/` reworded `Venue Service`→`Venue Finder` (matches URL slug/product name, same length). 4 pages whose old titles were already ≤60 were also trimmed per user's "change all optionals" decision (booth-design-build-singapore, booth-design-build-portfolio dropping `44 Visual Case Groups`, event-fabrication-singapore, singapore-event-venue-finder).
   - `&` written as `&amp;` in the files for HTML validity. `npm run build` passes (✓ 5.16s). One-off helper in gitignored `tmp/apply_titles.py`. Committed as `e425269` and pushed. Promoted to production the same day via `vercel deploy --prod --yes`: deployment id `dpl_EJkCvx18h6DC4RfbymJEf7eZNco2`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote `dpl_5FGqF9RHBU4eceSqEVRuPvUSgBKu` via Vercel dashboard/CLI. Verified live: Ritz-Carlton 62, PACMAN keeps `Event Fabrication`, Wings of Art keeps `Butterfly Sculpture`, holiday `Christmas & CNY`, venue-finder reworded to `Venue Finder`; `case-studies/` index unchanged (original, per user).

15. Production AI watchdog and auto-recovery hardening on 2026-06-30.
   - `scripts/start-production-ai.ps1` was changed from a blocking foreground script into an idempotent repair script. It now exits when healthy, cleans up duplicate `ollama.exe` service processes, preserves normal `llama-server.exe` model worker processes, verifies ACT models, starts Ollama with the site-specific environment, starts the local gateway detached, and waits for local health.
   - `scripts/start-production-tunnel.ps1` now validates direct Tunnel health through `https://ai.actcreative.net/api/chat?health=1` with the local gateway secret, and restarts the matching `cloudflared` process when local gateway health is good but Tunnel health fails.
   - Added `scripts/watch-production-ai.ps1`, a mutex-protected watchdog that checks the local AI stack and Tunnel every 60 seconds and warms the chat/embedding models every 12 hours via direct Ollama API calls, avoiding maintenance messages in conversation logs.
   - Added `scripts/install-production-ai-supervisor.ps1`, which tries scheduled-task installation first and falls back to a current-user Startup shortcut plus hidden runner if Task Scheduler registration is denied.
   - Added `scripts/check-production-ai.ps1` and `npm run ai:prod:*` commands for status, install, start, tunnel, and watch workflows.
   - Current workstation state after installation: Windows denied ScheduledTasks and `schtasks.exe`, so the active autostart method is the Startup shortcut fallback at `%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\ACTCreativeProductionAISupervisor.lnk`, backed by gitignored files in `tmp/`.
   - Verification on 2026-06-30: one `ollama.exe`, one `cloudflared.exe`, local ports `11434` and `8787` listening, required ACT models visible, local gateway ready, direct Tunnel ready, production health ready, local POST returned `ACT AI online`, and production POST with `Origin: https://actcreative.net` returned `ACT AI online`.
16. Artbox case-study image update on 2026-06-29 (Codex; branch `codex/venue-finder-finish`).
   - Fast-forwarded the branch to include the already-deployed `codex/Christmas-NewYear-CNY` holiday/SEO/title commits before publishing, avoiding a production rollback of those changes.
   - Committed `9b24582`: replaced the Artbox case-study visual in `public/booth-design-build-singapore/index.html`, `public/case-studies/index.html`, and `src/components/CaseStudies.tsx` with the real `public/china-sourcing-agent/assets/artbox-final-product-display.webp` image; recompressed the image at the same 1333×1000 dimensions.
   - `npm run build` passes locally and on Vercel; both builds injected the floating assistant into 63 static pages.
   - Promoted to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_d6QCUdoPwZDbSW89N5QFueLinbck`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote the previous production deployment `dpl_EJkCvx18h6DC4RfbymJEf7eZNco2`.

17. Holiday decorations service-page repositioning on 2026-06-30 (Codex; branch `codex/venue-finder-finish`).
   - Reworked `public/holiday-decorations-singapore/index.html` from a standard festive product/order page into an evergreen B2B service page for custom festive decoration consulting, sourcing, fabrication, installation, maintenance and dismantling.
   - New page structure: consultation entry, Christmas/CNY/New Year capability taxonomy, B2B client fit, 8-step turnkey process, ACT Creative differentiation and stronger brief CTA.
   - Updated `src/components/HolidayPromo.tsx` so the homepage promo points to the page as a strategic service, not a temporary product catalog; also simplified the promo visual to one stable hero image and repaired the holiday promo Chinese copy.
   - `npm run build` passes; Playwright desktop/mobile screenshots for the holiday page and homepage promo were saved under `output/playwright/`. Local Vite dev URL used for verification: `http://localhost:3000/`.
   - Promoted to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_AMHrL9sndJ7sEYPnPXgkWvzUadz6`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote the previous production deployment `dpl_d6QCUdoPwZDbSW89N5QFueLinbck`.

18. Holiday hero visual refinement on 2026-07-01 (Codex; branch `codex/venue-finder-finish`).
   - Replaced the holiday page hero's three separate image cards with a single CSS-only carousel frame so the images are wider and captions sit in a dedicated copy band rather than covering the image subject.
   - Added stronger holiday-themed red, gold and lime linear-gradient blending across the black page background and hero area.
   - `npm run build` passes; Playwright verified the carousel frame, three slide states, desktop/mobile screenshots, and first-frame visibility at `http://localhost:3000/holiday-decorations-singapore/index.html`.
   - Promoted to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_8RxTgz38oyay4pjYjsBpef5mhEwu`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote the previous production deployment `dpl_AMHrL9sndJ7sEYPnPXgkWvzUadz6`.

19. Holiday page bolder background color pass on 2026-07-01 (Codex; branch `codex/venue-finder-finish`).
   - Intensified the holiday page's black background with broader red, gold and lime color fields behind the hero and carousel instead of small decorative color blobs.
   - Strengthened the carousel frame border, shadow and caption band color treatment so the right-side visual area feels integrated with the new festive background.
   - `npm run build` passes; Playwright desktop/mobile screenshots saved as `output/playwright/holiday-bold-bg-desktop.png` and `output/playwright/holiday-bold-bg-mobile.png`. Static verification used `python -m http.server 5174 --directory public` and `http://localhost:5174/holiday-decorations-singapore/index.html`; Vite dev returns 404 for this public-directory HTML route.
   - Promoted to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_HccbkXgy9pyPWCLrL1exr6C9xine`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote the previous production deployment `dpl_8RxTgz38oyay4pjYjsBpef5mhEwu`.

20. Holiday homepage promo strip production recovery on 2026-07-07 (Codex; branch `codex/venue-finder-finish`).
   - Investigation found production was still serving old homepage JS `assets/main-C7Jg93cB.js`, whose `HolidayPromo` implementation used the large relative banner (`padding: calc(86px + 1rem) 1rem 1rem`) rather than the thin fixed top strip from commit `347fde6`.
   - Local `npm run build` passed and emitted `build/assets/main-CA06cJwN.js`, which contains the fixed top strip styles (`--holiday-promo-height`, `position: fixed`) and the header offset below it.
   - Promoted commit `347fde6` to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_TTcHke3sDNEePfV5yYne8nvgYJQL`, aliased to `https://actcreative.net` (READY). Rollback, if needed: promote the previous production deployment `dpl_HccbkXgy9pyPWCLrL1exr6C9xine`.

21. Holiday promo strip production-branch merge on 2026-07-09 (Codex; branch `codex/Christmas-NewYear-CNY`).
   - Root cause of the repeated regression: Vercel production was auto-deploying `codex/Christmas-NewYear-CNY`; on 2026-07-09 it promoted commit `b05c425` as `dpl_DWWQgBXQTs8omPtDhfAish8X1KzC`, which rebuilt the old `assets/main-C7Jg93cB.js` banner and overwrote the manual `codex/venue-finder-finish` production deployment.
   - Merged `origin/codex/venue-finder-finish` into `codex/Christmas-NewYear-CNY` as commit `1b46cce`, preserving the AI/search updates from the production branch and the thin fixed holiday strip from `347fde6`.
   - `npm run build` passes and emits `build/assets/main-CA06cJwN.js`; verified the built and live JS include `--holiday-promo-height` and do not include the old large-banner padding.
   - Promoted to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_4Yd6SXirXSdhBVXy4i2yfYmhpeuA`, aliased to `https://actcreative.net` (READY). Live verification loaded `assets/main-CA06cJwN.js`. Rollback, if needed: promote `dpl_DWWQgBXQTs8omPtDhfAish8X1KzC`.

22. Header navigation laptop-width restore on 2026-07-09 (Codex; branch `codex/Christmas-NewYear-CNY`).
   - Root cause: the thin holiday strip merge left `.act-desktop-nav` hidden until `min-width: 1180px`, so laptop-width viewports between 1024 and 1179 showed the mobile menu instead of the desktop navigation buttons.
   - Changed the desktop navigation breakpoint to `min-width: 1024px`; kept the right-side language/send-brief action cluster at `min-width: 1180px` to avoid crowding, and tightened nav spacing/font size at the laptop breakpoint.
   - `npm run build` passes and emits `build/assets/main-nTrCC71d.js`. Playwright verified live `https://actcreative.net/`: at 1024px and 1180px `.act-desktop-nav` is `display: flex`; at 390px desktop nav remains hidden and `.act-mobile-actions` is `display: flex`.
   - Promoted to production via `npx --yes vercel deploy --prod --yes`: deployment id `dpl_98cgbRr5hbAiojbExk9eg366ba4r`, aliased to `https://actcreative.net` (READY). Live verification loaded `assets/main-nTrCC71d.js`.

23. Conversion, sculpture indexing and deploy-safety optimization on 2026-07-31 (Codex; branch `master`, local only at handoff).
   - Expanded `public/inquiry-attribution.js` with privacy-safe Vercel/dataLayer events for brief starts, inquiry CTAs, proof views, service exploration, venue exploration, 15-second engagement, scroll depth and mobile sticky WhatsApp CTAs with page-specific brief text.
   - Added homepage brief-builder start/copy/email-copy tracking in `src/components/Contact.tsx` and project/filter interaction tracking in the sculpture portfolio app.
   - Clarified the Custom Props service boundary against sculpture and full event fabrication, added the Kick Off Challenge prop proof, strengthened Event Fabrication case-role context, and aligned the booth page title/H1 with exhibition booth contractor intent.
   - Added `scripts/generate-sculpture-seo-index.mjs`, which generates a crawlable 43-project named index from 67 total sculpture references while retaining ACT Creative's systems-and-solutions integration positioning and omitting partner branding.
   - Added `scripts/check-content-integrity.mjs` and `scripts/content-integrity-baseline.json`. Every build now protects minimum page/case/venue/sitemap counts and 17 critical service, venue and case URLs; the optional production comparison checks that no live sitemap URL is missing locally.
   - Verification passed: `npm run seo:check`, `npm run content:guard:production`, `npm run build`, JavaScript syntax checks and `git diff --check`. Build audit reported 72 HTML pages, 74 sitemap URLs and 5 localized pairs. No commit, push or deployment was performed in this update.

23. Local workspace migration on 2026-08-09 (Codex; branch `codex/Christmas-NewYear-CNY`).
   - Moved the working repository from `E:\actcreativelocal` to `G:\actcreativelocal` while preserving Git history, the GitHub remote, the Vercel project link, local dependencies, and private environment files.
   - Reinstalled the production AI supervisor from the G-drive repository so its Startup shortcut and generated runners no longer reference the removed E-drive workspace.
   - Updated the production health check to use the canonical trailing-slash API URL, avoiding a false failure on Vercel's `308` redirect.
   - Included the pending AI supervisor hardening: startup repair no longer terminates unrelated Ollama sessions, and watchdog repair subprocesses now run hidden with a 300-second timeout.
   - Verification: the production build and search audit passed; local Ollama, RAG, gateway, Tunnel, and production proxy all reported `ready`; a production `Noa Test` POST returned `ACT AI online`.

24. AI assistant retirement on 2026-08-09 (Codex; branch `codex/Christmas-NewYear-CNY`).
   - Removed the floating assistant from the React homepage and all generated static pages, removed the local Vite proxy and runtime npm commands, and changed `/api/chat/` to return `410 Gone` without contacting an upstream service.
   - Disabled the Startup shortcut, stopped the supervisor, local gateway, both loaded Ollama models, the Ollama service and the Cloudflare Tunnel process; ports `8787` and `11434` are no longer listening.
   - Kept model files, private conversation logs, local AI source code and Cloudflare configuration as offline archives for rollback. Do not restart them unless the user explicitly restores the service.

25. Email-first inquiry routing on 2026-08-09 (Codex; branch `codex/Christmas-NewYear-CNY`).
   - Changed the homepage header, hero, service, product, holiday and footer inquiry actions to open a prefilled email to `contact@actcreative.net`.
   - Made the contact brief's primary action email-only and removed WhatsApp and phone from that action group.
   - Updated `public/inquiry-attribution.js` so prominent inquiry buttons on static pages open prefilled email drafts, including prominent buttons that previously opened WhatsApp.
   - Kept WhatsApp available as one global, fixed bottom-right entry point for visitors who actively prefer it; lower-emphasis inline WhatsApp references remain available where context requires them.

26. Search Console follow-up SEO and model-search proof expansion on 2026-08-09 (Codex; branch `codex/Christmas-NewYear-CNY`).
   - Added an English, source-aware HIKVISION and EZVIZ booth case reference for GITEX Asia 2025 Singapore, with six existing project images, Article/WebPage/Breadcrumb structured data and links to the three distinct booth service intents.
   - Linked the independent case from the booth design-and-build, approved-drawing production, overseas trade-show support, portfolio and case-study hub pages so search engines and answer models can connect service claims to visual project evidence.
   - Rewrote the Marina Bay Sands and Resorts World Ballroom search titles and descriptions around event spaces and officially reviewed capacity signals, reflecting their high-impression Search Console queries.
   - Added durable per-venue SEO overrides to the generator and changed all generated venue-detail primary enquiry actions from WhatsApp to prefilled email, preserving the site's email-first conversion policy on future regeneration.
   - Added the new case and refreshed venue-page dates in the XML image sitemap.

27. Safe production reconciliation, security hardening and CTR/AEO repair on 2026-08-12 (Codex; branch `codex/security-seo-ai-retirement`, local only at handoff).
   - Reconciled the production branch with the local conversion and content-integrity work while preserving the intentional AI assistant retirement and email-first inquiry flow. No assistant component, static embed, active proxy or runtime command was restored.
   - Added a source/build retirement guard to every production build. It fails if retired assistant files, injection markers or runtime scripts return; `/api/chat/` remains an explicit `410 Gone` endpoint.
   - Removed the vulnerable direct `undici` pin, upgraded transitive `undici`, `nanoid` and `sharp`, and verified `npm audit` reports zero known vulnerabilities across 337 dependencies.
   - Added security response headers and a report-only Content Security Policy for safe production inventory before enforcement.
   - Improved Search Console opportunity pages: aligned the exhibition booth, event fabrication and mobile event truck titles/H1s/snippets with search intent; added a direct mobile-event-truck answer and FAQ; refreshed the National Museum venue title/description; and aligned the English and Chinese venue finder to the exact reviewed count of 135.
   - Made the venue finder validator data-driven instead of hard-coding `100+`, refreshed affected sitemap dates/descriptions, and preserved distinct intent boundaries between full-service booth design/build, approved-drawing production, and trade-show coordination.
   - Verification passed: `npm run validate:venue-finder`, `npm run seo:check`, `npm run build`, `npm run smoke:venue-finder`, the source/build AI retirement guard, `npm audit`, and `git diff --check`. The build contains 71 static pages, 11 case studies, 26 venue pages and 75 sitemap URLs. No push or production deployment was performed.

28. GEO / AI answer-engine discovery optimization on 2026-08-13 (Codex; branch `codex/security-seo-ai-retirement`, local only at handoff).
   - Installed and applied the user-specified Auriti Labs GEO Optimizer skill. The public production baseline scored 73/100; the final local production build scored 91/100, with citability improving from 83 to 100.
   - Added `/.well-known/ai.txt`, `/ai/summary.json`, `/ai/faq.json`, `/ai/service.json`, `/llms-full.txt` and `/feed.xml`. The files provide canonical service and evidence links, claim limitations, RSS discovery and source-aware answers without restoring the retired website assistant.
   - Added homepage RSS discovery, entity freshness, aligned Organization/meta descriptions, raw About discovery, evidence figures and visible author/publisher attribution. Reduced unnecessary repetition while preserving dedicated service-page query intent.
   - Added `scripts/check-geo-discovery.mjs` and wired it into SEO, prebuild and postbuild checks so discovery files, JSON validity, RSS, freshness, canonical sources and the public venue count cannot silently regress.
   - Deliberately omitted fake knowledge-graph profiles, a false all-site `SearchAction` and score-only WebMCP declarations. Details and category deltas are recorded in `docs/geo-optimizer-audit-2026-08-13.md`.
   - Verification passed: `npm run geo:check`, `npm run seo:check`, `npm run build`, source/build AI retirement checks, GEO Optimizer local-build audit and `git diff --check`. The user approved a signed commit, remote push and production deployment on 2026-08-13; the production result is recorded in the follow-up entry below.

29. GEO production release on 2026-08-13 (Codex; branch `codex/security-seo-ai-retirement`).
   - Created and verified signed commit `b559271` (`Improve GEO discovery and AI citability`) and pushed the branch to `origin/codex/security-seo-ai-retirement`.
   - Built preview deployment `dpl_BsemqVrTJ7tp3WXjePr3pHHPTrYP` and verified it through Vercel's authenticated request path because anonymous preview access is protected. Homepage, four AI discovery endpoints, `llms-full.txt` and RSS returned the expected content and response types; `/api/chat/` returned `410 retired`.
   - Promoted the validated artifact to production deployment `dpl_3q4SsJyPKZvRAKdFdJW3vDFXzced`, aliased to `https://actcreative.net` and `https://www.actcreative.net`. Previous production rollback point: `dpl_2EqRYWfPaxJdnUC2wbY9VkdA9nTE`.
   - Public verification confirmed homepage and discovery endpoints at HTTP 200, no production `noindex`, active security headers, correct JSON/text/RSS content types, and `/api/chat/` still retired at HTTP 410.
   - The public GEO Optimizer audit scored 91/100 (Excellent), with all tested citation crawlers accessible, citability 100/100, Perplexity readiness 85 and Google AI readiness 90. The first-hour Vercel error-log scan returned no errors.

30. Food truck and Kombi van service expansion on 2026-08-23 (Codex; branch `codex/security-seo-ai-retirement`, local only at handoff).
   - Added a supplier-neutral vintage Kombi van route to the English and Chinese food truck service pages, using two approved source-material images without supplier names or logos.
   - Split the local offer into compact commercial mobile units, vintage Kombi-style activations and purpose-built China production so visitors can distinguish vehicle character, operating limits and ownership routes.
   - Replaced the former fixed “two sample units” claim with a prominent, date-sensitive warning that the compact silver local format normally has only one to two units in the local pool and is not secured until confirmed.
   - Updated page metadata, structured FAQs, sitemap image entries and public AI/GEO discovery files with the same availability boundary. The retired website AI assistant remains absent.

31. Latest Search Console CTR and answer-intent optimization on 2026-08-24 (Codex; branch `codex/security-seo-ai-retirement`, local only at handoff).
   - Compared the latest 28 days with the prior period in `sc-domain:actcreative.net`. Search visibility and clicks increased and average ranking improved, while CTR declined because new visibility grew much faster than clicks. Exact query and performance data remains in a private local report and is intentionally excluded from the public repository.
   - Re-aligned the food truck page around the high-opportunity `mobile event truck in Singapore` intent, while preserving the new Kombi route and limited-stock wording.
   - Strengthened the event fabrication snippet and visible answer for end-to-end product-launch and brand-activation fabrication, logistics, Singapore setup and installation handover.
   - Rechecked Marina Bay Sands against current official sources, updated Sands Grand Ballroom from 7,000 to 8,000 theatre-style guests, and added direct, source-linked answers for Roselle-Simpor Ballroom and the 2,183-seat Sands Theatre. Updated the source dataset, per-venue audit record, generator and affected category references together.
   - Deliberately left the three booth-intent pages structurally unchanged: the full-service, approved-drawing and local trade-show support boundaries are already explicit, while additional keyword repetition is unlikely to solve the current ranking constraint.
   - Saved the reviewed data, findings and two-chart report locally outside the public commit. No website AI assistant code was restored.

32. Kombi van and GSC optimization production release on 2026-08-24 (Codex; branch `codex/security-seo-ai-retirement`).
   - Created signed commit `d8df10d` (`Improve GSC landing pages and vehicle services`), confirmed GitHub signature verification as valid, and pushed it to `origin/codex/security-seo-ai-retirement`.
   - Kept the detailed GSC report private on the local workstation and added Git/Vercel exclusion rules so query and performance data is not uploaded to the public repository or deployment context.
   - Built and authenticated the preview deployment `dpl_9kGVZXTFC2XA3XGJQU3WRQtNQ49F`. Verified the food truck/Kombi page, event fabrication page, Marina Bay Sands venue guide and AI discovery file at HTTP 200; `/api/chat/` remained retired at HTTP 410.
   - Promoted the validated artifact to production deployment `dpl_F9Js4NrfwipYEHnftQCKnZRCAMTX`, aliased to `https://actcreative.net` and `https://www.actcreative.net`. Previous production rollback point: `dpl_3q4SsJyPKZvRAKdFdJW3vDFXzced`.
   - Public content checks matched the submitted source, and the first post-release Vercel error-log scan returned no errors.

33. Landing-page clarity and venue-to-service handoff on 2026-09-12 (Codex; local only, not committed or deployed).
   - Refined the English booth page's title and description, aligned social and WebPage metadata, replaced search-keyword commentary with buyer-facing build scope, and linked approved-drawing enquiries to the existing production page. The three booth-service intent boundaries remain unchanged.
   - Preserved the recently revised event fabrication search title and description; aligned its social/schema summaries and clarified the single-project-contact model and information needed for a scoped estimate.
   - Aligned MBS capacity-guide headings and metadata, explicitly qualified ballroom maxima as theatre-style capacities, and added tracked links to booth design and event fabrication with separate venue-booking/approval boundaries. Updated the venue generator and generated MBS page together; other venue pages were unchanged.
   - Updated only these three sitemap modification dates. No new capacity claims, venue audit review dates, supplier identities, overseas local-service promises, assistant code or private analytics data were added.
   - Evaluate the copy and internal-link hypothesis after an approved release; no CTR uplift or enquiry causation is established by these edits.
   - Verification passed: `npm run seo:check`, `npm run build`, source/build AI retirement and GEO guards, and `git diff --check`. Targeted checks confirmed title/description/schema agreement, single H1s, existing internal-link targets, tracked MBS handoffs and matching sitemap modification dates for the three edited pages.

34. Core navigation and mobile experience refactor on 2026-09-14 (Codex; local only, no commit/push/deployment).
   - Replaced the expansive homepage menus with Solutions, Projects, About and a real in-page brief route. Six bilingual service destinations share one JSON source with the four English core service-page headers; `npm run navigation:sync` refreshes those static headers and footers without editing venue pages.
   - Simplified the promotional strip and homepage lead, added service-selection cards, reduced the delivery explanation to four steps, moved the catalogue below the brief builder and limited its initial display to three formats. All catalogue options remain expandable. Product disclosure uses a keyboard-accessible button and hides collapsed contents from focus.
   - Added real prop-project imagery and shared heading/button treatments to the core pages. Email-first CTA destinations are now explicit in those HTML pages; legacy pages retain their email-first WhatsApp compatibility rule, but ordinary internal Contact links are no longer rewritten to email.
   - Fixed lazy-section hash activation and bounded layout stabilization with user-scroll cancellation. Removed the catch-all homepage rewrite and added a noindex 404 page. Confirm actual Vercel 404 status after an approved deployment; the Vite development fallback is not a production routing test.
   - Removed obsolete Hong Kong coverage wording from the Chinese-homepage build template. Added architecture regression checks for navigation targets, shared-page structure, images, contact destinations, 404 routing and the metadata service-area boundary.
   - Browser checks used the in-app browser because agent-browser CLI is unavailable. Verified desktop rendering, 390px mobile layout across all four core pages without overflow, collapsed menu, repeat hash navigation and props image loading without sending enquiries. Final `architecture:check`, `seo:check`, `build`, source/build GEO and AI-retirement guards, and `git diff --check` all passed. The main JS chunk is 53.36 kB / 18.82 kB gzip; this is a bundle measurement, not a field Core Web Vitals claim.
   - The concurrent weekly analytics review remains separate from this unreleased UI work: do not attribute current production metrics to these local changes. Vercel Analytics browser access requires login; do not substitute deployment or request counts for visitor analytics.

## AI Assistant Operating Notes

### 2026-10-24 personal-agent discovery

- Added a source-derived directory for 13 services at `/ai/catalog.json`, `/ai/services.en.md` and `/ai/services.zh.md`, including canonical metadata, available translations, case references and email brief fields.
- Linked resources through existing discovery files and homepage head with UTF-8 Markdown types. `agent:catalog` regenerates metadata; `agent:check` detects drift through GEO/prebuild checks.
- Official mechanisms and uncertainties are recorded in `docs/agent-discovery-2026-10-24.md`. WorkBuddy, TRAE and Claude Code names were confirmed by the owner. No hidden prompt injection, claimed registration, restored assistant or outbound message was introduced.
- Retrievability is checked locally; indexing and recommendation uplift require separate post-release observation.

### 2026-10-05 inquiry handoff improvement (local, not released)

- The September navigation/SEO changes above were released and pushed as signed commit `662df98` on September 14. Current inquiry changes are separate and have not been committed, pushed or deployed.
- Simplified the bilingual brief builder with native project/budget/stage selects, optional production details, food-truck/interactive/seasonal categories, and a direct-email bypass. Unknown details remain allowed; no minimum-order rule or response-time promise was introduced.
- Added structured email subjects, quantity/dimensions, stage and reference-attachment guidance. Export-only selection removes installation from both controls and generated scope. Email actions explicitly open a draft, not a server-side submission or confirmed delivery.
- Copy failures select the preview for manual copying. Email opening no longer copies the email address or emits an extra copy-intent event. Brief-start tracking requires editing rather than touching the preview; copied events follow successful clipboard writes. Added brief-entry and missing service-route tracking without sending free-text inputs as analytics event properties.
- Added `npm run brief:check` (Node 22 type stripping), pure brief formatting/encoding tests and attribution event tests. Brief, architecture, SEO and full build checks passed, as did source/build AI-retirement and GEO guards and diff whitespace checks. Browser checks covered English/Chinese, 390px no-overflow layout, generated mailto contents, successful copy and export-scope exclusion. No test enquiry was sent; actual email delivery is not observable by this static site.
- `docs/inquiry-reply-playbook.md` is an internal-use, generic bilingual response guide, not a public landing page. No automatic replies, mail account rules or CRM were configured. A deployment still requires explicit authorization.

The service is retired. Expected state:

- No floating AI control is present on any website page.
- `/api/chat/` returns HTTP `410` with status `retired`.
- No ACT Creative AI supervisor Startup shortcut is enabled.
- No local process listens on ports `8787` or `11434`.
- No site `cloudflared` Tunnel process or Ollama model worker is running.

## Privacy And Data Rules

- Never commit `.env`, `.env.local`, service account files, OAuth tokens, Google refresh tokens, or Cloudflare credentials.
- Never expose port `11434` publicly.
- Conversation `.ndjson` files under `local-ai/conversations/` are private and ignored by Git.
- Public AI suggestions must use curated topic questions, not raw user wording.
- IP addresses are not recorded by the local conversation logger.
- Avoid publishing private venue pricing, availability, minimum spend, quote, or date-sensitive information.

## User Preferences And Editing Style

- Prefer pragmatic, commercially useful changes over decorative redesign.
- Keep ACT Creative positioned as experienced and operationally credible.
- SEO pages should be clear, specific, and source-aware, not generic filler.
- Avoid overclaiming: use "can support", "planning reference", "confirm with venue", and "reviewed public records" where appropriate.
- Preserve bilingual context; Simplified Chinese support matters, but English SEO is often the acquisition priority.
- Do not add, inject or restart an AI assistant unless the user explicitly reverses the retirement decision.
- When adding automation or analytics, keep raw data private and expose only aggregate/curated outputs.
- After any meaningful change, update this file and push the update to the remote repository.

## Current Known Risks

- Archived AI start scripts and Cloudflare configuration can restore the retired service if run manually; do not run them without explicit user approval.
- The Content Security Policy is report-only until production telemetry confirms the final allow-list; it provides visibility but does not yet block disallowed sources.
- Venue data must remain public-safe and source-aware; do not ingest unreviewed sensitive notes into public JSON.
- Generated files and ignored local data can make local/remote context diverge if this file is not updated in the same commit as changes.

## Recommended Handoff Checklist

Before handing work to another tool or developer:

1. Run `git status --short --untracked-files=all`.
2. Update this `PROJECT_CONTEXT.md` with any new facts, decisions, or operational changes.
3. Run the relevant verification:
   - `npm run build` for frontend/build changes.
   - `npm run smoke:venue-finder` for venue finder changes.
4. Commit code and this file together.
5. Push to `origin` so remote context matches local context.
