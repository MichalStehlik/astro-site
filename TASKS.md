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

## T-2
Hotovo (2026-12-21): AC-11, D-7. Ve větvi `task/T-2-automaticka-adresa`. `astro.config.mjs` odvozuje `site` a `base` z `GITHUB_REPOSITORY` (repozitář `<vlastnik>.github.io` → `/`, bez proměnné `/astro-site`); `odkaz.ts` a `deploy.yml` beze změny; `CONVENTIONS.md`, `AGENTS.md` a skill `astro-content-conventions` popisují odvozený `base`. Ověřeno: `npm run build` bez proměnné → `href="/astro-site/aktuality/"`; s `GITHUB_REPOSITORY=nekdo/akce-2027` → `href="/akce-2027/aktuality/"` a 0 souborů v `dist` s `/astro-site/`; s `nekdo/nekdo.github.io` → `href="/aktuality/"`; vždy 5 stránek. `npm run agent:skills:sync` + `agent:skills:check` (exit 0). `npm run preview`: úvod, výpis, detail aktuality a O škole vrací 200, všech 5 odkazů z úvodu vrací 200 (ověřeno přes HTTP, ne vizuálně v prohlížeči). Neověřeno: skutečný build v GitHub Actions a nasazení repozitáře založeného ze šablony na GitHub Pages (dělá člověk); vlastní doména mimo rozsah.
Stav: [x]

## T-3
Hotovo (2026-12-21): AC-12. Ve větvi `task/T-3-nazev-akce`. Nový `src/site.config.ts` s jediným polem `eventName` a českým komentářem pro kolegu; `Layout.astro` (`<title>`), `Hlavicka.astro` (první položka menu místo „Úvod“) a `index.astro` (`<h1>`) ho používají. Implementoval `task-executor` (sonnet), diff a kontroly zopakoval hlavní agent. Ověřeno: `npm run build` (5 stránek); `grep -r "Ukázková škola" src dist` nic; s dočasným `eventName: 'Test 123'` vypíše `grep -L "Test 123" -r dist --include=*.html` nic (název je ve všech HTML), hodnota vrácena a znovu sestaveno; `npm run dev`: úvod, výpis a detail aktuality a O škole vrací 200, `<title>` končí „– Ukázková akce“, první položka menu i `<h1>` úvodu ukazují název akce. Neověřeno: vizuální vzhled v prohlížeči (kontrola přes HTTP).
Stav: [x]

## T-4
Hotovo (2026-12-21): AC-13. Ve větvi `task/T-4-zapati-hero`. Menu zůstává v `Hlavicka.astro` (nový komentář pro kolegu); nové `src/components/Footer.astro` (název školy, `site.eventName`, rok) v `Layout.astro` pod `<main>`; nové `src/components/Hero.astro` (props `subtitle`, `buttonLabel`, `buttonHref`, pozadí z `--hero-pozadi` v `global.css`) jen na úvodu přes pojmenovaný slot `hero` v `Layout.astro` (hero je přes celou šířku, `<main>` má max. šířku). Implementoval `task-executor` (sonnet); hlavní agent opravil nepravdivý komentář v `Footer.astro` a zopakoval kontroly. Ověřeno: `npm run build` (5 stránek); `<footer>` právě jednou ve všech 5 HTML; `class="hero` jen v `dist/index.html`; odkazy na úvodu jen `/astro-site/...`; `npm run dev`: všech 8 interních odkazů z úvodu a O škole vrací 200; headless Edge přes DevTools s emulací šířky 375 px: na úvodu, výpisu, detailu aktuality a O škole `scrollWidth` = 375 (bez vodorovného přetečení), zápatí na všech, hero jen na úvodu; snímky 375 a 1280 px prohlédnuty. Neověřeno: skutečný mobilní prohlížeč; drobnost - obsah hero a menu začíná o 1rem vlevo oproti textu v `<main>` (zarovnání, mimo rozsah).
Stav: [x]

## T-5
Hotovo (2026-12-22): AC-6, D-4. Ve větvi `task/T-5-mdx-stranky`. Přidána závislost `@astrojs/mdx` 8.2.1 a integrace v `astro.config.mjs`; kolekce `pages` (`src/content/pages/*.mdx`: `title`, `description?`, `draft`) v `src/content.config.ts`; `src/pages/[id].astro` vykreslí stránky bez `draft` s `<Content components={contentComponents} />` (prázdný registr `src/components/content/index.ts`) a při kolizi id s pevnou cestou v `src/pages` ukončí build českou chybou; `Layout.astro` má volitelný `description` → `<meta name="description">`; `o-skole.astro` nahrazen `src/content/pages/o-skole.mdx` (stejná adresa, věta o umístění souboru upravena); `CONVENTIONS.md` a skill doplněny. Ověřeno: `npm run build` 5 stránek včetně `dist/o-skole/index.html`; dočasná stránka s `draft: true` v `dist` není; dočasná `aktuality.mdx` → chyba „Stránka src/content/pages/aktuality.mdx má stejnou adresu /aktuality/…“; stránka bez `title` → `InvalidContentEntryDataError pages → bez-titulku … title: Required`; dočasná komponenta v registru se vykreslila značkou bez importu a neznámá značka `<Neexistuje />` shodí build (ověřuje předpoklad D-4); dočasné soubory smazány; `npm run agent:skills:check` exit 0; `npm run preview`: odkaz z menu `/astro-site/o-skole/` vrací 200, title, meta description, h1 a zápatí v pořádku, stránka bez description meta nemá. Neověřeno: vizuální kontrola v prohlížeči; úprava stránky ve webovém editoru GitHubu. `npm audit` hlásí 5 středně závažných zranitelností přes `astro` → `svgo` → `css-what` (existovaly už před změnou; „oprava“ by snížila Astro na v5). Smazání `o-skole.astro` je omylem v commitu `chore: add mdx integration`, ne ve `feat` commitu.
Stav: [x]

## T-6
Hotovo (2026-12-23): AC-7 (text, obrázek, video, soubor; galerie je T-7), AC-8, D-5. Ve větvi `task/T-6-obrazek-video-soubor`. Kolekce `images` (`src/content/images/<id>.yaml` se `src` přes `image()`, povinným `alt`, volitelným `caption`, obrázek vedle); značky `<Figure id>`, `<YouTube id title>` (iframe youtube-nocookie, lazy, 16:9, bez JS) a `<Download file label>` (soubor v `public/files/`, odkaz přes `odkaz()` s `download`) v `src/components/content/` a v registru `index.ts`; ukázka `src/content/pages/ukazka.mdx` s vlastním vygenerovaným obrázkem a vymyšleným `public/files/program-akce.txt`; skill doplněn. Implementoval `task-executor` (sonnet); hlavní agent doplnil mezeru před příponou souboru a zopakoval kontroly. Ověřeno: `npm run build` 6 stránek, obrázek 1600×1000 převeden na WebP 800×500 (8 kB) pod `/astro-site/_astro/`; prázdné `alt` → `InvalidContentEntryDataError … alt: Too small`; `<Figure id="neexistuje">` → „Obrázek "neexistuje" neexistuje…“; `<Download file="neexistuje.pdf">` → „Soubor ke stažení "neexistuje.pdf" neexistuje…“ (vše vráceno, build zase zelený); `npm run agent:skills:check` exit 0; `npm run preview`: `/astro-site/ukazka/`, obrázek (image/webp) a `/astro-site/files/program-akce.txt` vrací 200; headless Edge přes DevTools: na 375 px `scrollWidth` 375, obrázek načtený a zobrazený na 343 px, iframe 343×193 s načteným přehrávačem YouTube; na 1280 px obrázek 704 px, iframe 704×396; snímky prohlédnuty. Neověřeno: skutečné přehrání videa a stažení souboru kliknutím (atribut `download` je v HTML); `.txt` se servíruje jako `text/plain` bez `charset`, takže při otevření přímo v prohlížeči může být čeština rozbitá - při stažení ne.
Stav: [x]

## T-7
Hotovo (2026-12-23): AC-7 (galerie), AC-9, D-5, D-6. Ve větvi `task/T-7-galerie`. Závislost `photoswipe` 5.4.4 (MIT); kolekce `galleries` (`src/content/galleries/<id>.yaml`: `title`, `images` = seznam id obrázků přes `reference('images')`); `src/components/content/Gallery.astro` - mřížka náhledů 480 px (2 sloupce, od 40rem 3), každý náhled odkazuje na verzi 1600 px s `data-pswp-*`, PhotoSwipe lightbox s popiskem (`caption` nebo `alt`), hlavní modul se načítá až po kliknutí; registrace v `index.ts`; 4 vlastní vygenerované obrázky a galerie `ukazka` v `ukazka.mdx`; skill doplněn. Implementoval hlavní agent. Ověřeno: `npm run build` 6 stránek; neexistující obrázek v galerii → „Invalid content reference … references "neexistuje"“ a „Galerie "ukazka" odkazuje na neexistující obrázky: neexistuje“; neexistující galerie → „Galerie "neni" neexistuje…“ (vráceno); `npm run agent:skills:check` exit 0; `npm run preview` + headless Edge přes DevTools na 375 i 1280 px: klik na náhled otevře lightbox („1 / 4“, popisek „Hory…“), šipka vpravo → „2 / 4“, Esc zavře; `photoswipe.esm` se stáhne až po kliknutí; na `/astro-site/aktuality/` žádný požadavek na `_astro` skripty ani styly; s vypnutým JavaScriptem klik otevře velký WebP v nové kartě; na 375 px `scrollWidth` 375; snímky prohlédnuty. Neověřeno: gesta na skutečném telefonu. Poznámka: CSS PhotoSwipe (4,5 kB) se načítá na všech MDX stránkách (registr značek importuje `[id].astro`), JavaScript jen na stránce s galerií. `npm audit` nově hlásí i vysokou zranitelnost `domutils` přes `astro` → `svgo` (nesouvisí s photoswipe, jen build).
Stav: [x]

## T-8
- nazev: vymysleny ukazkovy obsah akce
Cíl: Šablona obsahuje vymyšlený obsah akce, který předvede každý typ obsahu (stránka, obrázek, galerie, aktualita) a každý prvek stránky.
Splňuje: AC-14, AC-10
Závisí na: T-4, T-7
Riziko: B
Model: stredni
Hotovo, když: `site.eventName` je zjevně vymyšlená akce; úvod = `Hero` (s obrázkem z kolekce `images`) + krátký úvodní text + 3 nejnovější aktuality; alespoň dvě obsahové stránky k akci (např. program, místo konání) v menu `Hlavicka.astro`; `ukazka.mdx` obsahuje text, YouTube, obrázek, galerii a soubor ke stažení. Aktuality jsou novinky k akci: text existujících souborů v `src/content/aktuality/` lze přepsat, ale soubory se nepřejmenovávají ani nemažou (změna adresy C, mazání D); koncept `pripravovana-akce.md` zůstává konceptem. Obrázky jen vlastní vygenerované, žádné fotografie osob, jména ani kontakty skutečných lidí. Ověřeno: `npm run build`; v `npm run preview` projít úvod, všechny položky menu, výpis a detail aktuality, `/astro-site/ukazka/` (lightbox), koncept není v `dist` (`grep -r "Připravovaná akce" dist` nic). Mimo rozsah: README (T-9).
Stav: [ ]

## T-9
- nazev: navod pro kolegu v readme
Cíl: `README.md` provede kolegu od „Use this template“ přes zapnutí GitHub Pages po úpravy obsahu, názvu akce a rozvržení ve webovém editoru GitHubu.
Splňuje: AC-15
Závisí na: T-2, T-3, T-4, T-5, T-6, T-7, T-8
Riziko: B
Model: stredni
Hotovo, když: `README.md` česky popisuje: založení repozitáře „Use this template“; Settings → Pages → Source „GitHub Actions“; adresu webu (odvozenou z názvu repozitáře, D-7); změnu `eventName` v `src/site.config.ts`; přidání stránky (`src/content/pages/<id>.mdx`, pole frontmatteru, všechny značky `<Figure>`, `<YouTube>`, `<Gallery>`, `<Download>` s příkladem); přidání obrázku (soubor + `<id>.yaml`), galerie a aktuality; koncept (`draft`, `koncept`); kde upravit menu, zápatí a hero; co dělat, když build selže (záložka Actions). Každá cesta a název pole v README existuje v kódu (ověřit proti `src/content.config.ts` a `src/components/`). Na konci poznámka pro správce, že repozitář musí být na GitHubu označen jako šablona (krok dělá člověk, třída D). Ověřeno: `npm run build`; ruční průchod příkladem „přidat stránku“ podle README v pracovní kopii (dočasný soubor pak smazat). Mimo rozsah: dokumentace agentní infrastruktury.
Stav: [ ]
