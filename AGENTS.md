# AGENTS.md — ذكر ونور (Dhikr wa Nur)

Instructions for any AI tool or developer (Claude, ChatGPT/Codex, Copilot, Cursor, Gemini, …).

## Single source of truth
- This GitHub repository, branch `main`, is the ONLY source of the project.
- Every push to `main` is deployed automatically to GitHub Pages (`.github/workflows/pages.yml`) at the SAME site URL.
- Never create copies, forks, extra repos, extra sites, or "v2" files. Edit files in place.
- Always pull the latest `main` before editing. Keep commits small (one concern each).

## Official GitHub Pages build
- The owner chose to retain the current free GitHub Pages link and public repository. Do not switch hosting or repository visibility.
- The production build is `npm run build:pages` (Terser, pinned lockfile; uses `site.json`). It copies only explicitly listed runtime files into `dist/`, without source maps, and adds integrity checks for scripts and the stylesheet. For future files, update the allowlist in `tools/build-public.cjs` too; do not commit generated output or dependencies.
- Test the generated deployment with `node tests/public-build.cjs` and Chromium. Original source remains readable in the public repository; minification does not prevent copying. See the terms and README for the original-code rights notice.

## What this is
A static multilingual (Arabic RTL / English and Dutch LTR) adhkar app. Plain HTML + CSS + JS. No framework, no runtime dependencies or backend, no analytics/cookies. The production build uses a development-only minifier. Only external request: Google Fonts (Amiri, Noto Naskh Arabic).

## Files
- `index.html` – page skeleton (header, main, nav) and script/style tags.
- `read.html` – self-contained read-only fallback for slow connections. Keep its exact Arabic texts, displayed counts, notes, and sources in sync with the rendered morning/evening cards; no external runtime dependencies.
- `style.css` – all styles (glass design, themes, splash, home, stats). Image variables `--hday --hnight --hui --hlogo` point to `assets/`. The only selectable photo backgrounds are `assets/interface-valley.jpg` (day) and `assets/evening-desert.jpg` (night); auto mode switches using the device local clock (06:00–17:59 day, 18:00–05:59 night).
- `app.js` – all app logic and data (see `docs/ARCHITECTURE.md`).
- `language.js` – local interface translations, bilingual search labels, language preference, and RTL protection for Arabic recitations.
- `meanings.js` – Published QuranEnc, HadeethEnc and IslamHouse records only, matched to existing Arabic texts; distinguish full source context from direct translations, never guess missing translations. Verify before every release using tools/check-published-content.py. Arabic publisher provenance must cover all built-in cards/tasbih options, distinguish wording/verse/excerpt/related reference, and never imply verification of counts, occasions or virtues.
- `splash.js` – animated logo intro (logo only, mandatory, no settings). Must load first.
- `sw.js` + `pwa.js` + `manifest.webmanifest` + `icons/` – offline/installable PWA. Bump `CACHE` in `sw.js` on every release; add any new file to `CORE` in `sw.js` and to the `cp` line in `.github/workflows/pages.yml`.
- `privacy.html`, `terms.html`, `404.html`, `robots.txt`, `sitemap.xml`, `site.json`, `tools/set-domain.py` – official-site files. Change the public address only with `python3 tools/set-domain.py <https-url>`. Preserve the owner-provided contact email in privacy and terms.
- `assets/` – images (`logo.jpg`, `interface-valley.jpg`, `evening-desert.jpg`, `morning-sunrise.svg`, `favicon.jpg`).

## Features that MUST be preserved
Splash (logo only, always shown, no options) · Home (streak ring, week strip, today's progress card, quick tiles, daily dhikr) · Morning / Evening lists with tap counters and a reset button in the header · Adhkar tab (category grid → category list, live diacritics-insensitive category search (title, text and English meaning; category tiles only)) · "Wird" (user-built list: add / reorder / counts / own text) · Tasbih counter · Progress tab (streak, best streak, heatmap, badges) · Settings (6 colour themes, light / sepia / dark / black / auto, font, text size, vibration, background mode, splash style, notification reminders with explicit permission (foreground/browser-open reminders only; never promise delivery after the app/browser is fully closed without a push backend)) · Share-as-image card (canvas) · Copy button · Day/evening background images per tab · Quran verse numbers ﴿n﴾.

## Content rules (owner decisions — do not undo)
- Keep the evidence disclosure limited to concise, direct source citations. Do not render editorial notes as standalone warnings or inside evidence. Preserve the underlying review data, distinguish excerpts/related references in labels, and identify optional or disputed count targets with a compact counter label. Keep translation credits within the translation panel. Never link to source-code repositories from any citation; use the approved publishers or direct Quran/hadith references.
- Arabic text with full tashkeel. Quran verses must match the Uthmani text exactly.
- The interface may be Arabic, English or Dutch; Quran and dhikr recitations always remain Arabic. Published English or Dutch translations may be displayed separately according to the reader’s settings; do not present them as an authoritative replacement for the Arabic. Published benefits are off by default; direct source links are on by default. Each has an independent setting; preserve the publisher credit for displayed quotations.
- Do not add or delete adhkar unless asked. Morning-only / evening-only items use `only:'m'|'e'`. Tasbih (100) and istighfar (100) stay last in the morning/evening list.
- Do not add tracking, ads, accounts, or network calls.

## Technical rules
- Always use the full official design on every device; do not reintroduce a performance mode or automatically switch to a simplified UI. Keep accessibility/compatibility fallbacks and the separate backup reader for initialization failure.
- Keep RTL, mobile-first layout (phone ≈ 390px wide), and light/dark support via CSS variables.
- Browser storage keys (do not rename): `adhkar-set`, `adhkar-v1`, `adhkar-days`, `adhkar-stats`, `adhkar-wird`, `adhkar-tz`. Always wrap storage access in try/catch.
- `app.js` is built in layers (later code wraps earlier `render`/`viewS`). Add features by editing in place; avoid rewriting the whole file.
- Before committing: `node --check app.js && node --check splash.js`, then open locally (`python3 -m http.server 8000`) and check Home, Morning, Evening, Adhkar search, Wird, Tasbih, Progress, Settings, splash preview, share card.
- Commit messages: short imperative sentence (English or Arabic).

## Version
Current public release: 1.0.27 (minified GitHub Pages delivery and runtime integrity checks). Asset/cache revision: 1.0.27-official.
- Morning/evening list: at most 30 famous adhkar per tab (current rendered cards: 28 morning, 26 evening). Do not exceed 30.
- Official site: see `docs/OFFICIAL-SITE-AR.md`. Never add trackers/ads; if any data collection is added, update `privacy.html` first. Add new pages to `sitemap.xml`.

