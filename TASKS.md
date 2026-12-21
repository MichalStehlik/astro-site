# Úkoly (TASKS)

Rozpad práce na kroky podle metodiky v `dev_notes/agentic-engineering.md`
(kapitola 4.5). Nadpis úkolu obsahuje pouze neměnné `T-N` ID; první pole
`nazev` nese jeho popisný název. Úkoly odkazují na kritéria ve `SPEC.md` i
související nápady v `IDEAS.md`. Stavy: `[ ]` připraveno · `[~]`
rozpracováno · `[!]` blokováno · `[x]` hotovo.

**Hotové úkoly se nemažou, ale zkracují** na `Hotovo (datum): ...` +
`Stav`. Přechody stavů se automaticky zapisují do `LOGS.md`; záznam logu
není schválením ani důkazem splnění kritéria.

## T-1
Hotovo (2026-12-21): IDEA-001, AC-1–AC-5, D-1. Ve větvi `task/T-1-agentni-infrastruktura`. Z core-app převzaty metodika, skripty `scripts/*.mjs`, vstupní příkazy (Claude Code i obaly pro Copilot), `task-executor`, hooky Copilot/Codex; přepsány `AGENTS.md`, `CONVENTIONS.md`, `.claude/settings.json`, nový skill `astro-content-conventions`, mapa obsahu `dev_notes/pslib-cms-mapa.md`, záznamy ve fázi `priprava` s `Q-1`. Ověřeno: `node scripts/records.mjs check` (PASS), `npm run agent:skills:check`, `npm run agent:context` (vstupní příkazy 21–30 kB), `npm run build` (5 stránek), `scripts/log-task-status.mjs` zapsal přechod T-1 do `LOGS.md`, `guard-main-branch.mjs` se stejným vstupem vrací 0 ve větvi úkolu a 2 s hláškou na `main`. Neověřeno: hooky a oprávnění v běžícím Claude Code, Copilotu a Codexu; skripty nemají testy (IDEA-002). Čeká na schválení D-1 člověkem.
Stav: [~] akceptace
