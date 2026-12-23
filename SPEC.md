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

Cíl (discovery, člověk, 2026-12-21): výsledkem je **šablona bez konkrétní
akce** s vymyšleným obsahem, určená kolegům, kteří z ní vytvoří web pro
svou akci.

## 2. Uživatelé a scénáře

Pozorovaný stav:

1. **Návštěvník** otevře úvod (`/`) se dvěma nejnovějšími aktualitami,
   výpis aktualit (`/aktuality/`), detail aktuality (`/aktuality/<id>/`)
   a stránku `/o-skole/`.
2. **Autor obsahu** přidá aktualitu jako soubor
   `src/content/aktuality/<id>.md`; po pushi do `main` ji workflow
   `deploy.yml` zveřejní na GitHub Pages.

Kdo jsou čtenáři a redaktoři cílového webu, je otázka pro discovery.

Cílový stav (discovery, člověk, 2026-12-21):

3. **Kolega (tvůrce webu akce)** si z šablony založí vlastní repozitář
   tlačítkem „Use this template“ na GitHubu.
4. **Kolega** upravuje obsah ve webovém editoru GitHubu (bez lokální
   instalace).

## 3. Data (hlavní entity)

| Kolekce | Pole | Popis |
|---|---|---|
| `aktuality` | `nadpis`, `datum`, `perex`, `koncept` | Zprávy školy, schéma v `src/content.config.ts`. |

Požadované typy obsahu (discovery, člověk, 2026-12-21):

| Typ | Co obsahuje |
|---|---|
| Stránka | Text, video z YouTube, obrázek, galerie, odkaz na stažení souboru. |
| Obrázek | Samostatný typ obsahu; použije se ve stránce. Pole zatím neurčena. |
| Galerie | Sada obrázků; návštěvník ji prochází jako v lightboxu. |
| Aktualita | Novinka k akci; dnešní kolekce `aktuality` zůstává (Q-2). |

Pořadí a kombinace prvků uvnitř stránky, ani pole jednotlivých typů zatím
nejsou určeny.

Prvky rozvržení (člověk, 2026-12-21): horní menu, zápatí, hero „a
podobně“. Kolega umí HTML a upravuje je přímo ve zdrojových souborech;
konfigurační soubor pro rozvržení by byl nutně neflexibilní. Konfigurace
tedy drží jen název akce (sekce 4).

Omezení (člověk, 2026-12-21): pro procházení galerie (lightbox) použít už
hotové řešení, ne psát vlastní od nuly. Výběr konkrétní knihovny je
technické rozhodnutí pro `/plan-increment` (nová závislost = třída C).

## 4. Pravidla a chybové stavy

- Záznam s `koncept: true` se nezobrazí ve výpisu ani nedostane vlastní adresu.
- Soubor, který neodpovídá schématu kolekce, shodí build s názvem souboru a pole.
- Interní odkazy počítají s `base` `/astro-site` (`src/odkaz.ts`).

Cílový stav (discovery, člověk, 2026-12-21):

- Web založený ze šablony získá správnou adresu na GitHub Pages **sám**
  (podle názvu repozitáře), bez úpravy kódu nebo konfigurace.
- **Název akce** se nastavuje v jednom konfiguračním souboru. Jiné
  nastavitelné údaje (barvy, logo…) člověk nezmínil.

## 5. Akceptační kritéria (na úrovni celku)

Agentní infrastruktura (T-1):

- [ ] AC-1: Repozitář má společné instrukce agentů (`AGENTS.md`, `CLAUDE.md`), konvence pro Astro (`CONVENTIONS.md`), metodiku a projektové záznamy (`PROJECT.md`, `SPEC.md`, `TASKS.md`, `DECISIONS.md`, `IDEAS.md`), které `node scripts/records.mjs check` uzná (`PASS`).
- [ ] AC-2: Vstupní příkazy `/discover-project`, `/plan-increment`, `/work-task`, `/accept-task` existují pro Claude Code i Copilot a nezmiňují stack, který projekt nemá (Next.js, Prisma, OAuth).
- [ ] AC-3: Skills mají kanonický zdroj v `.agents/skills` a zrcadlo v `.claude/skills`, které `npm run agent:skills:check` uzná.
- [ ] AC-4: V Claude Code je zakázán commit do `main` (hook `scripts/guard-main-branch.mjs`) a push, merge a přepis historie vyžadují potvrzení (`.claude/settings.json`).
- [ ] AC-5: Úprava stavu úkolu v `TASKS.md` zapíše řádek do `LOGS.md`.

Šablona webu akce (z discovery 2026-12-21, rozsah přírůstku 1 schválen v D-3):

- [x] AC-6: Stránka je soubor Markdownu v repozitáři, má vlastní adresu a kolega ji vytvoří i upraví ve webovém editoru GitHubu; soubor, který neodpovídá schématu, shodí build.
- [x] AC-7: Do stránky lze vložit text, video z YouTube, obrázek, galerii a odkaz na stažení souboru.
- [x] AC-8: Obrázek je samostatný typ obsahu, který lze použít ve stránce.
- [x] AC-9: Galerie je sada obrázků; návštěvník ji prochází jako v lightboxu, který zajišťuje hotové řešení (ne vlastní implementace).
- [x] AC-10: Aktuality zůstávají jako novinky k akci (výpis a detail; `koncept: true` se nezveřejní).
- [ ] AC-11: Repozitář založený tlačítkem „Use this template“ se po nasazení na GitHub Pages zobrazí s funkčními interními odkazy bez úpravy kódu nebo konfigurace.
- [x] AC-12: Název akce se mění v jednom konfiguračním souboru a změna se projeví na celém webu.
- [x] AC-13: Horní menu, zápatí a hero jsou samostatné zdrojové soubory, které kolega se znalostí HTML upraví bez zásahu jinam.
- [x] AC-14: Šablona obsahuje vymyšlený ukázkový obsah, který předvede každý typ obsahu a každý prvek stránky z AC-7.
- [x] AC-15: `README.md` popisuje kolegovi postup od „Use this template“ přes zapnutí GitHub Pages po úpravu obsahu, názvu akce a rozvržení. (návrh agenta, schváleno v D-3)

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
