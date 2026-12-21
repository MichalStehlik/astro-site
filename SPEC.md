# astro-site — SPEC

Popis webu podle metodiky v `dev_notes/agentic-engineering.md`. Sekce 1–4
zatím popisují **pozorovaný stav** ukázkového webu ke 2026-12-21, ne cílový
návrh - ten vznikne v `/discover-project`. Podklad pro discovery je mapa
obsahu zdrojového projektu v `dev_notes/pslib-cms-mapa.md`.

## 1. Účel

Demonstrační školní web postavený na Astru s obsahem v Markdownu na
GitHubu. Obsahově má vycházet z projektu `pslib-cms` (Strapi + Next.js +
PostgreSQL), jen bez databáze, a tedy jednodušší. Agentní infrastruktura
je převzatá z `core-app`. (Zadání člověka, 2026-12-21.)

Účely projektu (člověk, 2026-12-21):

1. Celou technologii si vyzkoušet, poznat a naučit se ji.
2. Získat obecný základ pro tvorbu malých jednorázových školních webů na
   speciální akce - výročí a podobně.
3. Udělat web, který kolegům a studentům ukáže, že to je možné.

Jde o skutečný web, ne jen výukovou ukázku (D-2).

## 2. Uživatelé a scénáře

Pozorovaný stav:

1. **Návštěvník** otevře úvod (`/`) se dvěma nejnovějšími aktualitami,
   výpis aktualit (`/aktuality/`), detail aktuality (`/aktuality/<id>/`)
   a stránku `/o-skole/`.
2. **Autor obsahu** přidá aktualitu jako soubor
   `src/content/aktuality/<id>.md`; po pushi do `main` ji workflow
   `deploy.yml` zveřejní na GitHub Pages.

Kdo jsou čtenáři a redaktoři cílového webu, je otázka pro discovery.

## 3. Data (hlavní entity)

| Kolekce | Pole | Popis |
|---|---|---|
| `aktuality` | `nadpis`, `datum`, `perex`, `koncept` | Zprávy školy, schéma v `src/content.config.ts`. |

## 4. Pravidla a chybové stavy

- Záznam s `koncept: true` se nezobrazí ve výpisu ani nedostane vlastní adresu.
- Soubor, který neodpovídá schématu kolekce, shodí build s názvem souboru a pole.
- Interní odkazy počítají s `base` `/astro-site` (`src/odkaz.ts`).

## 5. Akceptační kritéria (na úrovni celku)

Agentní infrastruktura (T-1):

- [ ] AC-1: Repozitář má společné instrukce agentů (`AGENTS.md`, `CLAUDE.md`), konvence pro Astro (`CONVENTIONS.md`), metodiku a projektové záznamy (`PROJECT.md`, `SPEC.md`, `TASKS.md`, `DECISIONS.md`, `IDEAS.md`), které `node scripts/records.mjs check` uzná (`PASS`).
- [ ] AC-2: Vstupní příkazy `/discover-project`, `/plan-increment`, `/work-task`, `/accept-task` existují pro Claude Code i Copilot a nezmiňují stack, který projekt nemá (Next.js, Prisma, OAuth).
- [ ] AC-3: Skills mají kanonický zdroj v `.agents/skills` a zrcadlo v `.claude/skills`, které `npm run agent:skills:check` uzná.
- [ ] AC-4: V Claude Code je zakázán commit do `main` (hook `scripts/guard-main-branch.mjs`) a push, merge a přepis historie vyžadují potvrzení (`.claude/settings.json`).
- [ ] AC-5: Úprava stavu úkolu v `TASKS.md` zapíše řádek do `LOGS.md`.

## 6. Mimo rozsah

- Databáze, serverový kód, přihlašování, webový editor obsahu (zadání: „bez
  databáze bude jednodušší“).

## 7. Ověření od začátku do konce

`npm run build` → `npm run preview` → projít úvod, výpis a detail aktuality
a stránku O škole pod `http://localhost:4321/astro-site/`.

## 8. Agentní workflow

Společná pravidla jsou v `AGENTS.md`; `CLAUDE.md` ho importuje. Skills mají
kanonický zdroj v `.agents/skills`, zrcadlo `.claude/skills` se generuje
skriptem. Copilot a Codex spouštějí společný `scripts/log-task-status.mjs`
svými hooky. Důvody převzetí jsou v D-1.
