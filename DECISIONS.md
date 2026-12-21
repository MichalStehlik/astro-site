# Rozhodnutí (DECISIONS)

Důležitá rozhodnutí a jejich důvod — proč je projekt takový, jaký je, ne co
dělá (to už říká kód sám). Podle metodiky v
`dev_notes/agentic-engineering.md` (kapitola 4.6).

Číslováno chronologicky podle data rozhodnutí, ne podle důležitosti.

## Index

Generuje `node scripts/records.mjs index --write`; ručně se neupravuje.
Jednotlivý záznam vypíše `node scripts/records.mjs show D-1`.

<!-- records:index:start -->
| ID | Název | Datum |
| --- | --- | --- |
| D-1 | Agentní infrastruktura převzatá z core-app | 2026-12-21 |
| D-2 | Skutečný web a obecný základ pro jednorázové školní weby | 2026-12-21 |
<!-- records:index:end -->

## D-1 Agentní infrastruktura převzatá z core-app (2026-12-21)

Kontext: Zadání je postavit ukázkový web s pomocí AI agentů a adaptovat k
tomu infrastrukturu z `core-app`. Ta je psaná pro Next.js, Prisma a OAuth.

Rozhodnutí: Převzít beze změny obecné části (metodiku
`dev_notes/agentic-engineering.md`, skripty `records.mjs`,
`log-task-status.mjs`, `guard-main-branch.mjs`, `sync-agent-skills.mjs`,
`context-budget.mjs`, vstupní příkazy, subagenta `task-executor`, hooky
pro Copilot a Codex). Přepsat části vázané na stack: `AGENTS.md`,
`CONVENTIONS.md`, třídy rizika, kontroly (`npm run build` místo `tsc`,
`vitest`, `lint`), `.claude/settings.json`. Next.js skills a recenzenta
`nextjs-app-reviewer` nepřebírat; místo nich skill
`astro-content-conventions`. Projekt se nezapisuje do `SISTER-REPOS.md`
v core-app, protože z něj kódově nevychází.

Důsledky: Testy skriptů z core-app (Vitest) tu nejsou (IDEA-002); chybu ve
sdíleném skriptu je třeba nahlásit i pro core-app ručně. Výjimky pro staré
záznamy bez bloku `Schválení:` jsou v `records.mjs` vynulované.

Schválení:
- Rozsah: D-1 v tomto znění a sloučení větve `task/T-1-agentni-infrastruktura`
- Revize: ffbc985
- Schválil: Michal Stehlík
- Datum: 2026-12-21

## D-2 Skutečný web a obecný základ pro jednorázové školní weby (2026-12-21)

Kontext: Otázka Q-1 - výuková ukázka s českými identifikátory, nebo
skutečný web. Projekt má podle člověka tři účely: technologii si
vyzkoušet a naučit se ji, získat obecný základ pro malé jednorázové školní
weby na speciální akce (výročí a podobně) a kolegům a studentům ukázat, že
to jde.

Rozhodnutí: Jde o skutečný web. Podle znění Q-1 z toho plyne, že nový kód
má anglické identifikátory jako `core-app` a `pslib-cms`. Komentáře
vysvětlují *proč*, ne *co* (jako v `core-app`); vysvětlení principů Astra
pro kolegy patří spíš do dokumentace než do kódu. Obsah webu zůstává česky.

Důsledky: Dnešní kód a pole frontmatteru jsou česky (`odkaz`, `nadpis`,
`perex`). Jejich převod je přejmenování polí schématu, tedy třída C, a
patří do vlastního úkolu (IDEA-004), ne mezi vedlejší úpravy. Požadavek
„obecný základ“ znamená, že věci specifické pro jednu akci (název, barvy,
adresa) mají být v konfiguraci, ne natvrdo v kódu - konkrétní podobu určí
discovery.

Schválení:
- Rozsah: odpověď na Q-1 „ano, půjde o skutečný web“ a tři účely projektu
- Revize: ve znění k 2026-12-21
- Schválil: Michal Stehlík
- Datum: 2026-12-21
