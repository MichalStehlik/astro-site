# Agent working notes

Notes written by agents for the next agent (any tool). Purpose: save
rediscovery - gotchas, commands that worked, dead ends, where things really
are. English on purpose (shorter, cheaper to load); the human-facing record
stays Czech in `TASKS.md`, `DECISIONS.md` and the handover.

Rules:

- Append-only: add a new entry at the end; never rewrite another entry
  (`.gitattributes` merges this file with `merge=union`, so parallel branches
  do not conflict).
- Entry = heading `## YYYY-MM-DD T-N <tool>` + at most 5 terse bullets.
  Facts only, each checkable in the repo or by a command. No opinions, no
  plans, no chat.
- This file is **not** evidence, a decision, an approval or a requirement.
  Anything durable and binding belongs in `CONVENTIONS.md`, a skill or
  `DECISIONS.md` (Czech) - promote it there in a task and say so in the entry.
- Never store prompts, transcripts, credentials, personal data or tool output.
- Read it when a task touches the same area: `grep -n -i <topic>
  AGENT-NOTES.md`; do not load the whole file once it grows past ~150 lines.
- Pruning (removing stale or promoted entries) is a dedicated task on a
  branch from the main branch, never a side effect of other work.

## 2026-12-21 T-1 claude-code

- Infra copied from core-app; scripts unchanged except records.mjs approval exceptions set to 0.
- Task fields in TASKS.md are bare lines (`Riziko: C`), only `- nazev:` is a bullet; records check rejects other forms.
- No vitest/tsc/lint here: the check is `npm run build`.

## 2026-12-21 T-2 claude-code
- `site`/`base` come from `GITHUB_REPOSITORY` in `astro.config.mjs`; locally `/astro-site`. To test another base on Windows: `$env:GITHUB_REPOSITORY='x/y'; npm run build`, then `Remove-Item Env:GITHUB_REPOSITORY`.
- Stopping `npm run preview` via the background task leaves the child `node ... astro.mjs preview` listening on 4321; check `netstat -ano` and kill that PID.

## 2026-12-21 T-3 claude-code
- Event name lives in `src/site.config.ts` (`site.eventName`); import it with a relative path, not a duplicate string.
- `astro dev` HTML carries `data-astro-source-*` attributes; grep for text content, not exact tag markup.

## 2026-12-21 T-4 claude-code
- Full-width blocks go into `<slot name="hero" />` in `Layout.astro` (before `<main>`, which has max-width 46rem).
- Headless Edge `--window-size=375,...` does not give a 375 px layout viewport (screenshot is clipped); use CDP `Emulation.setDeviceMetricsOverride` and compare `document.documentElement.scrollWidth`.
- Headless Edge with a `--user-data-dir` in the scratchpad leaves processes that lock the profile; `proc.kill()` on the spawned launcher does not stop them.

## 2026-12-22 T-5 claude-code
- MDX tags resolve from `<Content components={...} />` without imports in the .mdx file; an unknown tag fails the build ("Expected component `X` to be defined").
- `[id].astro` derives taken top-level names via `import.meta.glob('./**/*.astro')`, so new static routes are protected automatically.
- `git rm` stages immediately: commit it together with the related change, not before an unrelated `git commit`.
- `npm audit` moderate findings come from astro -> svgo -> css-what; `audit fix --force` would downgrade astro to v5.

## 2026-12-23 T-6 claude-code
- `image()` works with the yaml `glob` loader; `src: ./file.jpg` is relative to the yaml.
- Scratch scripts load sharp via `createRequire('<repo>/package.json')('sharp')` (no install needed).
- Astro drops whitespace between a closing `</a>` and a following `{expr && <tag>}` on the next line; use `&nbsp;` inside the tag.
- Headless Edge leaves the `--user-data-dir` locked even after `taskkill /T` of the spawned PID; use a fresh profile dir per run and do not rely on deleting it.

## 2026-12-23 T-7 claude-code
- `reference()` to a missing entry already fails content sync ("Invalid content reference"); `getEntries` then returns undefined for it.
- CSS of every component in `contentComponents` is linked on every MDX page via `[id].astro`; component `<script>` is only on pages that render the component.
- `getImage({ src, width })` gives `src` and `attributes.width/height` for PhotoSwipe `data-pswp-*`.
- CDP checks: `Input.dispatchMouseEvent` on the thumb, `Input.dispatchKeyEvent` ArrowRight/Escape, `.pswp--open` and `.pswp__counter` show the state; `Emulation.setScriptExecutionDisabled` for the no-JS path.

## 2026-12-23 T-8 claude-code
- Built HTML is minified to one line: count elements with `grep -o ... | wc -l`, not `grep -c`.
- Demo event is "Festival techniky 2027"; news files keep their original names (renaming = URL change, class C).
- A small CDP crawler from `/astro-site/` (fetch + `href="/astro-site/..."` regex) is a quick way to prove every internal link returns 200.
