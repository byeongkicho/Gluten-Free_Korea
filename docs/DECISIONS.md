# DECISIONS.md

Append-only architecture decisions.
Rule: never edit old entries; add a new entry to supersede prior decisions.

## 2026-03-10 — Automation-first place publishing
- Status: accepted
- Decision: Introduce a generated runtime dataset (`data/places.json`) produced from candidate pool + selected SIDs + per-SID overrides.
- Rationale: Enables reliable automation while preserving static build and minimal runtime complexity.

## 2026-03-10 — No category routes in MVP
- Status: accepted
- Decision: Keep only `/`, `/guide`, `/place/[slug]`; do not introduce `/food`, `/dining`, `/shop` categories now.
- Rationale: Minimize routing complexity and avoid migration churn while content volume is small.

## 2026-03-10 — Never commit raw Naver export
- Status: accepted
- Decision: Raw export artifacts are ignored from git; only sanitized candidate fields are committed.
- Rationale: Reduce sensitive/noisy data in repository and keep deterministic, reviewable inputs.

## 2026-03-10 — select:sync publishes all candidates by default
- Status: accepted
- Decision: `scripts/sync_selected_sids.mjs` rewrites `selected_sids.txt` with every SID in `candidates.naver.json`. No manual cherry-picking step.
- Rationale: Curation happens upstream at the import stage (which candidates enter `candidates.naver.json`), not at the selection stage. Keeps the publish loop to 4 commands: `import:naver → select:sync → build:places → pages:build`.
- Consequence: to exclude a specific place, remove it from `candidates.naver.json` (or add an override) rather than editing `selected_sids.txt` by hand.

## 2026-03-10 — Dual data entry paths (Naver + manual)
- Status: accepted (manual path pending implementation)
- Decision: `places.json` will be merged from two sources: (1) Naver pipeline via `candidates.naver.json` + `selected_sids.txt`, (2) `data/manual.json` for non-Naver places (Instagram, blog-sourced, etc.). Manual entries require explicit `slug` field; no `sid` needed.
- Slug convention: Naver slugs → `{ascii-name}-{sid}` (ends in numeric). Manual slugs → plain words. Prevents collision by convention.
- Status note: `manual.json` path not yet implemented in `build_places.mjs`.

## 2026-03-10 — Remove selected_sids indirection
- Status: accepted
- Decision: `build_places.mjs` now iterates all deduped candidates directly and no longer reads `data/selected_sids.txt`.
- Supersedes: “select:sync publishes all candidates by default” for runtime behavior.
- Rationale: removes one file and one command from the operational loop while preserving overrides and dedupe.

## 2026-03-10 — Cloudflare Pages deployment via wrangler CLI
- Status: accepted
- Decision: Deploy using `npx wrangler pages deploy` with API token authentication. Project name: `gluten-free-korea`.
- Config: `wrangler.toml` at repo root manages compatibility flags and env vars.
- Rationale: SSH environment prevents browser-based OAuth login; API token with Cloudflare Pages:Edit permission works headlessly.

## 2026-03-10 — wrangler.toml manages env vars (not dashboard)
- Status: accepted
- Decision: All environment variables (`NEXT_PUBLIC_SITE_URL`, `SITE_URL`) are declared in `wrangler.toml [vars]`. Dashboard env var management is disabled when wrangler.toml is present.
- Consequence: Non-secret env vars must be committed to `wrangler.toml`; only secrets (encrypted) can be set via dashboard.

## 2026-03-10 — SITE_URL for sitemap runtime fallback
- Status: accepted
- Decision: `app/sitemap.js` uses `process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL` with hardcoded fallback `https://gluten-free-korea.pages.dev`.
- Rationale: `NEXT_PUBLIC_SITE_URL` is inlined at build time by Next.js; sitemap may run at runtime in Cloudflare Workers where build-time inlining is unavailable. `SITE_URL` (non-prefixed) is available at runtime via wrangler.toml vars.

## 2026-03-12 — Codex-executable improvement backlog in docs/TASKS.md
- Status: accepted
- Decision: Improvement tasks (P0–P3) and deployment automation are tracked in `docs/TASKS.md` using a Codex-executable format. Claude plans; Codex executes.
- Task scope: sitemap dates, Tailwind v4 cleanup, html lang, aria-labels, shared utils extraction, OG meta cleanup, canonical URLs, custom 404, security headers, GitHub Actions CI/CD.
- CI/CD target: GitHub Actions → `npm run pages:build` → `npx wrangler pages deploy` on push to main.
- Rationale: Separates planning (Claude) from implementation (Codex) to keep context clean and diffs reviewable.

## 2026-03-10 — Bilingual place data (nameEn, addressEn, location)
- Status: accepted
- Decision: All 11 places have `nameEn`, `addressEn`, and `location` (English) fields in `overrides.json`. Place detail pages show Korean + English address side by side for taxi use.
- Rationale: Target users are English-speaking tourists who need readable addresses for navigation.

## 2026-03-12 — Bilingual safety notes via note_ko
- Status: accepted
- Decision: Place overrides may include `note_ko` alongside English `note`, and `build_places.mjs` passes both through into `data/places.json`.
- Rationale: The UI now renders practical safety notes in both English and Korean without introducing a second runtime data source.

## 2026-03-26 — Image optimization pipeline (optimize-images.mjs)
- Status: accepted
- Decision: Original photos in `public/images/NoGlutenSeoul_Assets/{한국어폴더}/` are converted to webp via sharp (1200px full + 640px thumb) into `public/images/places/{slug}/`. Output dir is cleaned before each run.
- Rationale: Reduces 332MB originals to ~6MB; keeps static build; avoids external image services.

## 2026-03-26 — coverImage field in overrides
- Status: accepted
- Decision: `overrides.json` supports `"coverImage": "05.webp"` to select card thumbnail. `build_places.mjs` moves it to front of images array. Omit for default (01.webp).
- Rationale: Decouples thumbnail selection from file naming; no file renaming needed.

## 2026-03-26 — Manual-only place entries
- Status: accepted
- Supersedes: "Dual data entry paths" (manual.json path)
- Decision: Manual places use string SIDs (e.g., `manual_francois`) directly in `overrides.json`. `build_places.mjs` processes override-only entries not found in candidates.
- Rationale: Simpler than a separate `manual.json`; single file to manage all overrides.

## 2026-03-26 — Unified documentation in PROJECT.md
- Status: accepted
- Decision: `docs/PROJECT.md` is the sole comprehensive reference. `CLAUDE.md` and `AGENTS.md` point to it. Includes image system, pipeline commands, component specs, and known gaps.
- Rationale: Eliminates need for agents to scan multiple files on every session start.

## 2026-04-06 — LLM Wiki vault (NoGlutenKorea/)
- Status: accepted
- Decision: An Obsidian vault at `NoGlutenKorea/` serves as an LLM Wiki following Karpathy's pattern: raw sources → wiki markdown → schema (CLAUDE.md). Separate git repo.
- Rationale: Structured knowledge base for LLM-assisted site operation and gluten-free domain knowledge.

## 2026-04-06 — Place count correction (18 → 21)
- Status: accepted
- Supersedes: "All 11 places" count in 2026-03-10 bilingual entry
- Decision: `data/places.json` now contains 21 verified places. All 21 have at least 1 image. 4 places tagged Dedicated GF (sisemdal-atelier, 237-pizza, cafe-rebirths, monil2-house).
- Rationale: Documentation audit found PROJECT.md stated 18, actual data has 21. Previous "5 places without photos" gap is resolved.

## 2026-04-06 — 3-Agent Harness 아키텍처 도입
- Status: accepted
- Supersedes: MULTI_AGENT.md, OPERATING_MODEL.md (이력 보존, SUPERSEDED 표시)
- Decision: 모든 비자명한 작업은 Planner→Generator→Evaluator 3단계 루프를 거침. `docs/HARNESS.md`가 아키텍처 정의, `docs/HANDOFF.md`가 세션 간 컨텍스트 전달.
- Subagent 가드레일: 파일 4개/agent, 1000줄/파일, 병렬 3개, 같은 파일 동시 수정 금지.
- Rationale: 에이전트 자체 평가 부재로 품질 불안정 + 세션 간 컨텍스트 소실 문제 해결.

## 2026-04-06 — CODEX_RUN.md → HARNESS 체계 마이그레이션
- Status: accepted
- Supersedes: CODEX_RUN.md (이력 보존, SUPERSEDED 표시)
- Decision: CODEX_RUN.md의 14개 태스크 시스템을 `docs/TASKS.md` (HARNESS 포맷)으로 이관. 13/14 완료 아카이브, TASK-12(CopyButton 통합)만 미완으로 이관. 각 태스크에 Evaluator 체크리스트 추가.
- Rationale: CODEX_RUN.md는 Codex 전용이었으나, HARNESS 체계는 Claude Code/Codex 모두 사용 가능하며 Evaluator 단계가 추가되어 품질 게이트가 강화됨.

## 2026-07-24 — Domain migrated to noglutenkorea.com
- Status: accepted
- Supersedes: all earlier `gluten-free-korea.pages.dev` references (incl. 2026-03-10 SITE_URL fallback entry)
- Decision: Canonical domain is now `noglutenkorea.com` (custom domain on CF Pages). The `gluten-free-korea.pages.dev` URL is obsolete.
- Rationale: Branded custom domain for SEO and E-E-A-T; matches @noglutenkorea Instagram and contact@noglutenkorea.com email.

## 2026-07-24 — Cloudflare Pages project renamed to noglutenkorea
- Status: accepted
- Supersedes: "Project name: `gluten-free-korea`" (2026-03-10 wrangler CLI entry)
- Decision: CF Pages project name is now `noglutenkorea`. Deploy target: `npx wrangler pages deploy .vercel/output/static --project-name noglutenkorea`.
- Rationale: Aligns project name with the canonical domain and brand.

## 2026-07-24 — Place count correction (21 → 24); Dedicated GF = 3
- Status: accepted
- Supersedes: "Place count correction (18 → 21)" (2026-04-06) and all earlier 11-place counts
- Decision: `data/places.json` now contains 24 verified places. Dedicated GF places = 3: `237-pizza`, `cafe-rebirths`, `monil2-house` (previously stated as 4).
- Rationale: Documentation audit against current `data/places.json` found stale count (21) and stale Dedicated GF list (4).

## 2026-07-24 — CI/CD now exists (GitHub Actions)
- Status: accepted
- Supersedes: "No GitHub Actions CI/CD (manual wrangler deploy)" known gap in PROJECT.md
- Decision: `.github/workflows/deploy.yml` auto-deploys to Cloudflare Pages on push to `main`. Manual `npx wrangler pages deploy` is now a fallback, not the primary path.
- Rationale: CI/CD target from the 2026-03-12 TASKS backlog is now implemented; removes manual-deploy toil.

## 2026-07-24 — SSOT reorganization: operations vault vs. docs/
- Status: accepted
- Decision: `NoGlutenKorea/operations/` is the operating SSOT (planning, content, run state); `docs/` is technical reference. `docs/CODEX_RUN.md`, `docs/MULTI_AGENT.md`, `docs/OPERATING_MODEL.md`, and `docs/TASKS.md` are archived under `docs/archive/` (SUPERSEDED / complete). The blog system and the (parked) GF product-search feature were committed 2026-07-24.
- Rationale: Separates live operating state from stable technical reference; retires superseded planning docs while preserving history.

## 2026-08-05 — Blog frontmatter `affiliate` field + build-time schema guard
- Status: accepted
- Decision: `content/blog/*.md` frontmatter accepts `affiliate: { program, items[], subId? }`. `resolveAffiliate()` in `app/lib/affiliate.js` maps item ids to the Coupang catalog and returns `AffiliateBox` props; unknown program/item/empty list throws at build time. Each link gets `?subId=<slug>` (overridable) and `AffiliateBox` sends `affiliate_placement` to GA4. `app/lib/blog.js` validates every post against an allowed-key list and the two valid `status` values, failing the build on a typo (absence is not checked — the upcoming stubs have no ogImage/pillar/faq).
- Rationale: Blog posts are plain markdown rendered by react-markdown without `rehype-raw`, so a component written into the body compiles and then silently disappears. Reusing the FAQ pattern (frontmatter → template) keeps one mechanism for both. The disclosure text is a compliance requirement, so it lives in one module rather than being copied per page. Silent failures are the real risk here: a missing affiliate box or a `status: Published` typo is invisible until someone reads the deployed HTML, and a failed build only blocks the deploy step while the previous deploy keeps serving.

## 2026-08-07 — Place image scan accepts `.webp` only
- Status: accepted
- Decision: `scripts/build_places.mjs` scans `public/images/places/{slug}/` for `.webp` files only. Source formats (`.jpg`, `.jpeg`, `.png`) are ignored rather than turned into Cloudinary public ids.
- Rationale: The scan strips the extension to form a public id, but only `.webp` is ever uploaded — `optimize-images` generates it and `upload-cloudinary` pushes it. Accepting source formats minted ids for objects that were never uploaded: four stray originals in `cafe-pepper/` produced four live 404s that went unnoticed from 07-24 because the eval that checks image integrity had not run in four months. That directory is generated output (CLAUDE.md Forbidden), so a non-webp file in it is a leftover, not a deliverable. `data/places.json` drops from 83 to 79 image references.

## 2026-08-07 — Judgment records as a data model + harness conformance checks
- Status: accepted
- Decision: Two new artifact types. (1) `prompts/judge-{seo-eeat,accuracy-safety}.{md,rubric.json}` — the dual-judge publishing gate as prompts plus machine-readable rubrics; the rubric JSON is the sole definition of points, read by the prompt renderer, the response schema, and the tally. (2) `eval/judgments/<slug>.json` — one record per judged post carrying `content_sha256`, `rubric_version`, model, effort, per-criterion points, findings, and a `provenance` enum whose only permitted value is `"runner"`. `scripts/check-harness.mjs` verifies both the rule documents (cited paths, cited npm scripts, baseline freshness, eval/README accuracy, forbidden files) and the judgment records (present, hash-current, rubric-current). No new npm dependencies — `@anthropic-ai/sdk` and `gray-matter` were already present.
- Rationale: The "two judges, both 9.5/10" rule had existed since July as prose in HANDOFF.md with no prompt, rubric, runner, or recorded score — a gate nobody could re-run. Splitting it into a paid non-deterministic judge track and a free deterministic evidence track lets CI verify that judging happened without an API key, and makes editing a post after it was judged break the hash. `provenance` is an enum of one so that a hand-written score is unrepresentable rather than merely discouraged. The model returns per-criterion integers and never a total: asked for "a score out of 10" it picks the number first and justifies backwards. The response schema is built by hand instead of via `jsonSchemaOutputFormat()`, which rewrites `enum` into a `description` string and would demote the point ranges from constraint to suggestion.

## 2026-09-28 — Operator override for a FAIL judge gate (`eval/gate-overrides.json`)
- Status: accepted
- Decision: `content-001` (`check-harness.mjs judgments`) accepts a published post whose recorded gate is FAIL only when `eval/gate-overrides.json` holds an entry for that slug with `approved_by`, `approved_at`, `reason`, and a `content_sha256` equal to both the judgment record's hash and the current file's hash. The judgment record itself is never edited — it stays FAIL with its findings. Every passing run prints each override as an `OVERRIDE:` line. First entry: `gluten-free-restaurants-seoul` (published 2026-09-08 over accuracy-safety 7/9.5; open major = the NCGS-only evidence base cannot establish coeliac suitability, a methodology question rather than a sentence fix).
- Rationale: The gate had been red on every push since 2026-09-07 while HANDOFF still read "CI green". Once one post is knowingly published over a FAIL, the gate can never go green again, and a permanently red check stops being read — it would hide the next real regression. The two previous honest exits (fix and re-judge, or stay red) had no room for a deliberate operator decision. The override lives in its own file because `judge-post.mjs` owns and rewrites the judgment records, and `provenance` forbids hand-written scores. Pinning it to the hash means it cannot outlive the text it was granted for: any edit voids it and forces a re-judge.

## 2026-09-29 — Place pages: `visits` / `details` fields + automatic "Featured in our guides"
- Status: accepted
- Decision: `data/overrides.json` entries may carry `visits` / `visits_ko` (one line: how we know, with months) and `details` / `details_ko` (parallel string arrays; the Korean list is used only when its length matches). The place page renders them as "What we found", and only when present. Separately, every place page lists the published posts whose markdown links to `/place/<slug>` (`getPostsLinkingToPlace` in `app/lib/blog.js`) — matched on the link target, never on the name. The dormant `verified: "visited"` badge is now set where visits are recorded. First entry: `monil2-house`.
- Rationale: Place pages were 20–60 words of note while the same places carried richer, already-judged detail inside blog posts that never reached them. `details` is filled only from sentences already published and judged (or from dated operator confirmation), so the page adds no claim the posts have not already stood behind; a place with nothing verified keeps empty sections rather than guessed ones. Link-based backlinks cost no data entry, are deterministic, and add internal links both ways. Name matching was rejected because passing mentions and spelling variants ("monil2 house" vs "Monil2 House") would attach posts that say nothing useful about the place.

## 2026-12-04 — Place pages can be re-indexed one at a time (`indexable`)
- Status: accepted (code + first two flags committed locally; push waits for the 2026-12-05 operator batch approval)
- Decision: `data/overrides.json` entries may carry `indexable: true`. `isIndexable()` in `app/lib/places.js` returns true only when the flag is set and the place is neither `closed` nor `unverified`; the place page's `robots` and `app/sitemap.js` both use it, so a page is either indexed and listed in the sitemap or neither. Every other place stays `noindex, follow` and out of the sitemap, as since 2026-08-18. First flags: `cucciolo-seoul` (6 `details` lines) and `monil2-house` (8), both filled only from published, judged sentences and dated visits.
- Rationale: The 2026-08-18 blanket noindex answered an AdSense thin-content rejection — 24 near-identical template pages made up most of the indexed set. The way back is per-place unique content (2026-09-29 `details`), so the switch has to be per place too. It is an explicit, human-set flag rather than a threshold on `details` length: a count can be met by padding, and what counts as "filled" for places with only shop-sourced information is still an open operator decision (`docs/PLAN-2026-12.md`, decision 1). Closed and unverified places are excluded regardless, so a stale flag cannot send search traffic to a shop we already know we cannot vouch for.

## 2026-12-07 — Direction: dated evidence instead of safety assurance; advertising as the revenue path
- Status: accepted (operator confirmed 2026-12-07, closing the 12-05~12-07 direction interview; code and data changes follow and are shown before/after ahead of each push)
- Decision: (1) The revenue path is advertising (AdSense re-approval). No own digital product, no money or free items from listed shops, no outreach pitches. No revenue number or deadline is set for now; the working metric stays organic search ×5 (2026-12-04). (2) The site reports evidence with dates and does not assert coeliac safety. The "Dedicated GF … safer for celiac visitors" banner and badge are replaced by a first-person sentence — "When we asked in the shop, we were told it is gluten-free (month). If you have celiac disease, please confirm again before you eat." — used only where the operator actually asked in the shop (today: monil2-house, ang-bear-bake, 237-pizza; 237 keeps its unverified-operation notice). (3) Places not visited (cafe-rebirths, sisemdal-atelier, feeke, and up to eight new places by 2027-01-31) are presented as "the shop's own posts, with date and link — not visited". (4) Assurance wording in the UI and place data ("safe/safer for celiacs", "verified places", "Celiac-friendly") is rewritten to match; warnings and negations stay.
- Open (deliberately not decided): edits to four published posts (pillar, restaurants, hidden-gluten, reading-labels — "safe" assurances and the KGFC correction; each edit costs a re-judge at zero margin), other acquisition channels, PLAN decisions 1–2.
- Rationale: AdSense's rejection reason, read 2026-12-07, is "Low value content" — unique value, ongoing maintenance, real user interest — which points at dated first-hand evidence and search growth, not a product. x-ake carried the dedicated badge while its own posts listed whole-wheat cookies: a badge that asserts safety is a claim we cannot keep true, a dated statement of what we were told is one we can. The 2026-12-05 sweep of shop Instagram captions showed sisemdal labelling a product "low gluten" and using misugaru and oats, and cafe-rebirths using oatmeal with no certified-oat statement. Field names for the new statement are recorded with the implementing change.

## 2026-12-07 — Data model: `askedInShop` replaces the "Dedicated GF" tag
- Status: accepted (implements the 2026-12-07 direction decision; pushed only after the operator sees before/after)
- Decision: `data/overrides.json` entries may carry `askedInShop` (English) and `askedInShop_ko`. They are set only where the site operator went to the shop and asked — `monil2-house`, `ang-bear-bake`, `237-pizza`, `cafe-rebirths` (operator's answers, 2026-12-07). The value is the parenthesis after the sentence "When we asked in the shop, we were told it is gluten-free (…)" and states the dated record we actually hold, which is not always the day of asking: monil2 "six visits, June 2025 – October 2026" (`visits`), ang-bear "noted September 2026" (the site operator's confirmation was recorded 2026-09-08; the month of asking is not on record), 237 "on-site menu photographed June 2025", cafe-rebirths "visit of 14 February 2026" (the originals under `public/images/NoGlutenSeoul_Assets/` carry that capture date and a GPS fix about 21 m from the shop; the operator first answered "not visited" and corrected it when shown the photos). A place without a dated record does not get the field, and the phrase is never filled from memory. `toldGlutenFreeInShop()` in `app/lib/places.js` is true when the field is a non-empty string and drives everything the tag used to drive in the app: card badge ("Told GF in shop" / "매장에서 GF라 들음"), the place-page sentence, the lightbox label, the `/places` filter (renamed "How we know": All · Told GF in shop · Other places), and the lead group of the six featured places on the home page. The two cover scripts (`scripts/generate-cover.mjs`, `generate-cover-v2.mjs`) repeat the same condition for the green badge, now "TOLD GLUTEN-FREE IN SHOP"; v1's `DEDICATED_SLUGS` list and its guess from the words "dedicated"/"100%" in `note` are removed. No cover was regenerated or posted. The `"Dedicated GF"` tag is removed from the six places that had it and from `TAG_PRIORITY`/`TAG_MAP`.
- Consequences: (1) The badge shows on three listed places (ang-bear-bake, cafe-rebirths, monil2-house); 237-pizza is `unverified` and therefore unlisted, so it carries the sentence only on its own page, under the closure notice. (2) `sisemdal-atelier` and `feeke` lose the badge; their `note` says "we have not visited" and reports the shop's own Instagram or website with dates. `cafe-rebirths` keeps a badge, and its `note` also reports what the shop's own posts say about oat flour and oatmeal desserts. The cited post URLs and read dates are recorded in `sources` (not rendered — the page links the shop's account only; rendering per-claim links belongs to the open PLAN decision 1). (3) `237-pizza` drops "the only GFCO-certified gluten-free pizza in Korea" from `note` and `statusNote`, matching the retraction already published in the pillar post (not re-verifiable in the GFCO directory, August 2026); the dated observation of the mark on the in-store menu stays. (4) Home featured order changes: ang-bear-bake, cafe-rebirths and monil2-house lead; the remaining three slots fill in file order. (5) The GA4 `filter_places` event keeps `filter_kind: "gf_level"` but its values change from "Dedicated GF"/"GF Friendly" to "Told in shop"/"Other". (6) `jihwaja` `details[0]` now reads "easier to keep gluten-free" while the published sentence it was taken from (`gluten-free-restaurants-seoul`) still says "easier to make safe" — a one-phrase departure from the 2026-09-29 rule that `details` copy published sentences. (7) Published posts still call several of these places "dedicated"; editing them is the open item of the direction decision, so until then posts and place pages disagree. (8) Site-wide copy no longer says "verified places", and does not claim every page carries dated evidence — 9 of the 21 listed places show neither a visit record nor a date on the page. For several of those the repository holds on-site photos with capture date and GPS (`public/images/NoGlutenSeoul_Assets/`), i.e. a visit that is not yet written up; the About page says so ("not every visit is written up yet").
- Not enforced by code: `scripts/validate_places.mjs` does not check that `askedInShop` has a `_ko` twin or a backing record; the rule is kept by review.
- Rationale: A tag is a standing claim about the shop; a dated field is a record of something that happened to us. An independent review of the first two commits (2026-12-07) found the first version of the date phrases claimed more than the records say — "September 2026" was when the confirmation was written down, "June 2025" when the menu was photographed — so the phrase now names the record instead of implying the day of asking.

## 2026-12-23 — Home page: a photo first, then places, then posts
- Status: accepted
- Decision: The home page opens with one of our own food photos (`HERO` in `app/page.js`), followed by the featured places and then the latest posts. This reverses the order set on 2026-07-29 (commit `90aa9a7`), which put text-only post cards first and removed photos from the top of the page. The photo links to the place it was taken at, its caption gives the month from that place's visit record, and it is not rendered when that place is off the public list. Phones show three of the six featured places; the other three stay in the HTML and are hidden with CSS.
- Consequences: (1) At 390 px wide the first place card moves up from 1685 px to 691 px, and the first post moves down from 481 px to 2303 px. (2) The July change was partly made for mobile LCP (about 9.4 s in PSI at the time, when the page was a grid of 24 cards). With one prioritised photo, a local before/after run (390 px, slow 4G, 4x CPU, four runs each, ads and analytics blocked) gave a median LCP of 2.43 s before and 2.50 s after. That is a lab comparison, not a PSI score of the live page. (3) `PlaceCard` is no longer one `<a>` around the whole card, because the map link inside it made invalid nested links and a hydration error (React #418) on `/` and `/places`. The card is a `<div>` with a link stretched over it; the map and copy buttons sit above that link.
- Rationale: On a phone, a visitor looking for somewhere to eat passed six text cards before seeing any food or any place.

## 2026-12-24 — Photos supplied by a shop may be used, with a credit
- Status: accepted (operator's answer, 2026-12-24)
- Decision: The site may use photos a shop sends free of charge, under these conditions: (1) the shop has given permission for us to use them; (2) each photo is labelled as supplied by the shop ("매장 제공" / "Photo: supplied by the shop"); (3) a listing, a mention or wording is never given in return; (4) a supplied photo is not evidence that food is gluten-free or that we visited, so it never supports `visits`, `askedInShop` or a "we visited" sentence. This narrows one point of the 2026-12-07 direction ("no money or free items from listed shops"): photo files are allowed, and money, free food and other free items stay excluded.
- Consequences: Places we have not visited can show a photo. No supplied photo is on the site yet, and place data has no field for a photo credit; that field gets its own entry when the first such photo is added.
- Rationale: On 2026-12-16 a reply to a reader's tip about a cafe raised the question, and the 2026-12-07 wording and the operator's comment that day pointed different ways. The operator was asked directly on 2026-12-24 and chose to accept photos with conditions.
