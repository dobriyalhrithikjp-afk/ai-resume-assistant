# AI Resume & Cover-Letter Assistant

A local-first web app that tailors a candidate profile to a Japan IT job posting: it extracts required skills/keywords from the posting (English, Japanese, or mixed), scores the match, shows matched vs. missing skills with concrete suggestions, and generates ready-to-edit application documents — a professional summary, an English cover letter, a Japanese 自己PR (職務経歴書-style), and improved resume bullets.

**No API key, no account, no network calls.** Everything runs in the browser, and the profile is stored only in `localStorage`.

> **Honest tech note:** despite the name, this demo does **not** call an LLM or any external AI API. The "intelligence" is a deterministic local analyzer: a curated EN/JA skill dictionary, weighted keyword matching, and template-based document generation. The code is architected behind a provider interface (see [Architecture](#architecture)) so a real LLM backend can be plugged in later without UI changes. Generated text is a draft — always edit it, and never claim skills or metrics you don't have.

## Screenshots

<!-- TODO: add screenshots before publishing, e.g. docs/screenshot-analysis.png -->
_Placeholder — screenshots to be added._

## Features

- **Editable candidate profile** — name, target role, years of experience, location, Japanese level (JLPT), skills list, experience highlights. Seeded with demo data and auto-saved to `localStorage`; one-click reset to the demo profile.
- **Job posting input** — paste any posting, or load one of three built-in samples (Frontend Engineer, Tokyo, EN · Webアプリケーションエンジニア, Osaka, JA · Full-Stack Engineer, remote Japan, EN).
- **Local skill extraction** — a curated dictionary of ~45 skills for Japan IT/web roles, each with English **and** Japanese aliases (e.g. `React / リアクト`, `requirements definition / 要件定義`, `client-facing / 顧客折衝`), so EN, JA, and mixed postings all work. ASCII aliases use word-boundary matching, so "Java" never matches inside "JavaScript".
- **Weighted match score** — skills mentioned repeatedly weigh more; skills that only appear under a "Nice to have / 歓迎スキル" heading weigh less than required skills. JLPT requirements are level-aware: an N4 profile does not match an N2 requirement, while N2 satisfies N3.
- **Matched vs. missing skills** — missing skills come with a specific, honest next step (in EN and JA), not just a red chip.
- **Generated documents (tabs)** — tailored professional summary, English cover letter, Japanese 自己PR / 志望動機 draft, and suggested resume bullets that weave in matched keywords and prompt for real metrics (`[reduced load time by X%]`) instead of inventing them.
- **Copy & download** — copy any document to the clipboard, download it as `.txt`, or download everything as one Markdown file.
- **EN / 日本語 UI toggle** — full UI strings in both languages; documents are generated in both regardless of UI language.
- **Responsive, polished UI** — two-column layout on desktop, single column on mobile, score ring, empty states, and an analyzing state. Custom CSS, no UI framework.

## Tech stack

- **React 19 + TypeScript + Vite** (strict TS, `tsc -b` in the build)
- **lucide-react** for icons — the only runtime dependency besides React
- **Prettier** for formatting, **oxlint** for linting
- No backend, no database, no API keys

## Getting started

Requires Node.js 20+ (developed on Node 24 / npm 10).

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build into dist/
npm run preview  # preview the production build
npm run lint     # oxlint
npm run format   # prettier
```

Try it in 30 seconds: open the app → click **"Frontend Engineer — Tokyo (EN)"** (or the Japanese sample) → **Analyze & generate** → explore the score, missing-skill suggestions, and the four document tabs. Toggle **日本語** in the header to see the Japanese UI.

## Architecture

```
src/
  App.tsx            UI: profile form, posting input, results, document tabs
  App.css            Custom responsive styling (no UI library)
  lib/
    types.ts         CandidateProfile, SkillDefinition, AnalysisResult, …
    skills.ts        Curated EN/JA skill dictionary + per-skill suggestions
    analyzer.ts      ResumeAssistantProvider interface + LocalAnalyzerProvider
    samples.ts       Demo profile + 3 sample job postings
    i18n.ts          EN/JA UI strings
```

The UI depends only on the `ResumeAssistantProvider` interface:

```ts
export interface ResumeAssistantProvider {
  readonly id: string;
  readonly label: string;
  analyze(profile: CandidateProfile, jobPosting: string): Promise<AnalysisResult>;
}
```

`LocalAnalyzerProvider` implements it offline. To add a real LLM later, implement the same interface (e.g. an `LlmProvider` calling **your own backend proxy**, so the API key never ships to the browser) and return it from `createProvider()` in `src/lib/analyzer.ts` — no UI changes needed. A sensible hybrid: keep the local analyzer for instant, explainable keyword scoring, and use the LLM only to polish document drafts.

### How the local analyzer works

1. **Extract** — scan the posting against the skill dictionary (EN/JA aliases, boundary-aware), counting mentions per skill.
2. **Weight** — `weight = (1 + 0.25 × extra mentions, capped) × section factor` (1.0 for required sections, 0.4 for nice-to-have sections).
3. **Match** — scan the profile (skills + highlights + target role + JLPT level) the same way; score = weighted matched ÷ weighted extracted.
4. **Generate** — fill EN/JA templates with the profile, top matched skills, detected company/role, and honest gap language for missing skills.

## What this demonstrates

- Building a complete, usable product feature end-to-end (forms, state, persistence, file download, clipboard) in React + TypeScript
- Domain modeling for a real use case: bilingual (EN/JA) job-market data, JLPT level logic, Japanese application-document conventions (自己PR・志望動機)
- Clean architecture: a provider interface that separates UI from analysis strategy, making the "AI" part swappable and testable
- Honest product thinking: no fake AI claims, no invented metrics, suggestions that help the user genuinely close gaps
- Attention to UX details: empty/loading states, responsive layout, accessible labels, score visualization

## Future improvements

- Optional LLM provider (via a small backend proxy) for document polishing, keeping local scoring for explainability
- More skills/aliases and section detection （必須 vs 歓迎 within the same list), plus synonym handling for profile skills
- Multiple saved profiles and an application history (posting + score + documents per company)
- PDF export of the 職務経歴書-style document
- Unit tests for the analyzer (matching boundaries, JLPT logic, weighting) with Vitest
- Highlight extracted keywords inline in the pasted posting

## Privacy

All data stays in your browser (`localStorage`). The demo profile contains sample data only. Nothing is uploaded anywhere.
