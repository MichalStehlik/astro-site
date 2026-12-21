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

Schválení: čeká
