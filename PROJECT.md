# Stav projektu (PROJECT)

Fáze projektu, aktivní přírůstek a otevřené otázky. Stav úkolů je jen v
`TASKS.md`, znění kritérií jen ve `SPEC.md`, rozhodnutí jen v
`DECISIONS.md` - sem se nekopírují, jen se na ně odkazuje. **Bod
pokračování** (kde práce skončila) patří do záznamu úkolu v `TASKS.md`, ne
sem.

## Fáze

- Fáze: `akceptace`
- Od: 2026-12-23 (úkoly T-2 až T-9 přírůstku 1 jsou ověřené a sloučené do `main`)

Fáze jsou navigace, ne oprávnění ani důkaz splnění:

| Fáze | Co se děje | Další krok |
| --- | --- | --- |
| `priprava` | Infrastruktura připravena, nic se nespecifikovalo. | Člověk spustí `/discover-project`. |
| `discovery` | Rozhovor o potřebě, zápis do `SPEC.md`. | Člověk schválí rozsah přírůstku (`D-N`). |
| `navrh` | Technická rozhodnutí přírůstku. | Člověk schválí rozhodnutí třídy C/D. |
| `planovani` | Rozpad na úkoly `T-N`. | `/work-task T-N`. |
| `realizace` | Práce na úkolech ve větvích. | Merge po souhlasu člověka. |
| `akceptace` | Člověk přijímá výsledek přírůstku. | Další přírůstek nebo uzavření. |

## Aktivní přírůstek

Přírůstek 1 - šablona webu akce: AC-6 až AC-15 (rozsah schválen v [D-3](DECISIONS.md#d-3)). Technická rozhodnutí D-4 až D-7, úkoly T-2 až T-9. Přijat s výhradou v [D-8](DECISIONS.md#d-8) (2026-12-23): AC-11 zůstává otevřené do ověření nasazení skutečného repozitáře ze šablony. Další krok (nový přírůstek přes `/discover-project`, pauza, uzavření) volí člověk.

## Otevřené otázky

Formát (nadpis jen s ID, aby byla kotva stabilní):

```markdown
### Q-N
- Otázka: konkrétní nejasnost.
- Blokuje: co nelze bez odpovědi správně udělat (AC-N, T-N, nebo „nic“).
- Rozhodne: osoba nebo role.
- Stav: otevřeno | vyřešeno | odloženo
- Výsledek: po vyřešení odkaz na D-N / AC-N, ne kopie.
```

Odložená otázka neruší svůj blokující dopad. Číslo `Q-N` se nepřiděluje znovu.

### Q-1
- Otázka: Zůstává web výukovou ukázkou (české identifikátory a vysvětlující komentáře v kódu jako dnes), nebo má být podkladem skutečného školního webu (anglické identifikátory jako v core-app a pslib-cms)?
- Blokuje: konvence nového kódu v `CONVENTIONS.md`; zatím platí dnešní stav (česky).
- Rozhodne: Michal Stehlík
- Stav: vyřešeno
- Výsledek: [D-2](DECISIONS.md#d-2)

### Q-2
- Otázka: Požadované typy obsahu jsou stránka, obrázek a galerie; web ale dnes má kolekci aktualit (výpis, detail, dvě nejnovější na úvodu). Zůstávají aktuality v šabloně, nebo se odstraní?
- Blokuje: rozsah prvního přírůstku (úvodní stránka, kolekce `aktuality`); odstranění obsahu je třída D.
- Rozhodne: Michal Stehlík
- Stav: vyřešeno
- Výsledek: aktuality zůstávají jako novinky k akci (SPEC.md, sekce 3).

### Q-3
- Otázka: Repozitář založený přes „Use this template“ bude mít jiný název, a tedy jinou adresu na GitHub Pages; dnes je `base` `/astro-site` natvrdo v `astro.config.mjs`. Má nový web fungovat bez zásahu do kódu (jen nastavení, nebo úplně samo), a co přesně musí kolega nastavit (název akce, barvy, logo…)?
- Blokuje: kritéria pro konfiguraci šablony; případná změna `site`/`base` je třída C.
- Rozhodne: Michal Stehlík
- Stav: vyřešeno
- Výsledek: SPEC.md, sekce 4 „Cílový stav“ (adresa sama, název akce v jednom konfiguračním souboru); kritéria AC-N doplní discovery.
