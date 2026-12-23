# Nápady (IDEAS)

Nápady si ponechávají neměnná ID i po převedení na úkol, aby šlo dohledat,
proč práce vznikla. Každý záznam má právě čtyři pole: `Nazev`, `Navrh`,
`Stav` a `Vazby`. Rozsah implementace ani souhlas člověka se z nápadu
neodvozují.

## IDEA-001
- Nazev: Agentní infrastruktura z core-app
- Navrh: Převzít z core-app metodiku, projektové záznamy, vstupní příkazy, skills, log stavů úkolů a pojistky Claude Code a upravit je pro statický Astro web.
- Stav: hotovo
- Vazby: [T-1](TASKS.md#t-1), [D-1](DECISIONS.md#d-1)

## IDEA-002
- Nazev: Automatické testy skriptů agentní infrastruktury
- Navrh: core-app má na skripty `scripts/*.mjs` testy ve Vitestu. Tady zatím nejsou, protože Vitest je nová závislost (třída C). Zvážit testy přes vestavěný `node --test` bez závislosti.
- Stav: nový
- Vazby: –

## IDEA-003
- Nazev: Typová kontrola `astro check`
- Navrh: `npm run build` nekontroluje typy tak důsledně jako `astro check`; ten ale potřebuje závislosti `@astrojs/check` a `typescript` (třída C).
- Stav: nový
- Vazby: –

## IDEA-004
- Nazev: Převod dnešního kódu na anglické identifikátory
- Navrh: Podle D-2 přejmenovat české identifikátory a pole frontmatteru (`odkaz`, `nadpis`, `datum`, `perex`, `koncept`, kolekce `aktuality` a jejich adresy?) na anglické najednou v jednom úkolu. Přejmenování polí schématu je třída C; zda se mění i adresy (`/aktuality/`), rozhodne člověk.
- Stav: nový
- Vazby: [D-2](DECISIONS.md#d-2)

## IDEA-005
- Nazev: Zranitelnosti závislostí Astra hlášené `npm audit`
- Navrh: `npm audit` (2026-12-23) hlásí 4 středně závažné (`css-what`, `css-select`, `svgo`) a 2 vysoké (`domutils`) zranitelnosti přes `astro` → `svgo`; používají se jen při buildu, ne ve webu v prohlížeči. `npm audit fix --force` by Astro snížil na v5, proto ne. Sledovat nové verze Astra a aktualizovat, až budou závislosti opravené (aktualizace = vlastní úkol).
- Stav: nový
- Vazby: [T-5](TASKS.md#t-5), [T-7](TASKS.md#t-7)

## IDEA-006
- Nazev: `LOGS.md` nezapisuje všechny přechody stavů úkolů
- Navrh: Hook se `scripts/log-task-status.mjs` zapsal přechody jen do T-2 done (2026-12-21 22:00); přechody T-3 až T-9 v `TASKS.md` (stav `[~]`, `[x]`) v `LOGS.md` chybí. Při akceptaci T-1 (2026-12-23, úprava `TASKS.md` nástrojem Edit) hook řádek zapsal, takže nejde o úplné selhání. Zjistit příčinu (zda se hook spouští při každé úpravě `TASKS.md`, zda skript rozpozná všechny změny stavu), opravit a přidat test. Skript pochází z `core-app`, chyba se ho nejspíš týká také - nahlásit tam ručně.
- Stav: nový
- Vazby: [T-1](TASKS.md#t-1), AC-5
