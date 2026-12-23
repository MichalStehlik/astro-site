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
| D-3 | Schválení rozsahu přírůstku 1: šablona webu akce | 2026-12-21 |
| D-4 | Stránky jako MDX s komponentami pro vložené prvky | 2026-12-21 |
| D-5 | Obrázek a galerie jako datové kolekce | 2026-12-21 |
| D-6 | Lightbox galerie: PhotoSwipe | 2026-12-21 |
| D-7 | Adresa webu odvozená z názvu repozitáře | 2026-12-21 |
| D-8 | Akceptace přírůstku 1: šablona webu akce | 2026-12-23 |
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

## D-3 Schválení rozsahu přírůstku 1: šablona webu akce (2026-12-21)

Kontext: Discovery 2026-12-21 určila, že výsledkem je šablona bez konkrétní
akce s vymyšleným obsahem; kolegové si z ní webem GitHubu („Use this
template“) založí web své akce a obsah upravují ve webovém editoru GitHubu.
Typy obsahu jsou stránka, obrázek, galerie a aktualita; adresa se nastaví
sama, název akce je v jednom konfiguračním souboru a rozvržení (menu,
zápatí, hero) kolega upravuje přímo ve zdrojových souborech.

Rozhodnutí: Rozsah prvního přírůstku tvoří kritéria AC-6, AC-7, AC-8,
AC-9, AC-10, AC-11, AC-12, AC-13, AC-14 a AC-15 ze `SPEC.md`.

Důsledky: Technická rozhodnutí (knihovna lightboxu, způsob vkládání prvků
do stránky, automatický `base`) patří do `/plan-increment`; nová závislost
a změna `site`/`base` jsou třída C. Označení repozitáře jako šablony na
GitHubu je nastavení repozitáře (třída D) a provede ho člověk.

Schválení:
- Rozsah: AC-6, AC-7, AC-8, AC-9, AC-10, AC-11, AC-12, AC-13, AC-14, AC-15
- Revize: SPEC.md ve znění k 2026-12-21
- Schválil: Michal Stehlík
- Datum: 2026-12-21

## D-4 Stránky jako MDX s komponentami pro vložené prvky (2026-12-21)

Kontext: AC-6 a AC-7 - stránka je soubor v repozitáři, upravuje se ve
webovém editoru GitHubu a vkládá se do ní text, video z YouTube, obrázek,
galerie a soubor ke stažení. Kolega umí HTML (SPEC.md, sekce 3). Varianty:

1. **MDX** (`@astrojs/mdx`, oficiální integrace Astra): text je Markdown,
   prvky se vkládají značkou `<YouTube id="..." />`, `<Gallery id="..." />`.
   Komponenty předá stránka přes `<Content components={...} />`, takže
   soubor obsahu nic neimportuje. Neznámá nebo chybně zapsaná značka shodí
   build. Nevýhody: nová integrace; MDX je přísnější na znaky `<` a `{`
   v textu; náhled ve webovém editoru GitHubu značky nevykreslí.
2. **Pole `sections` ve frontmatteru** (obdoba dynamické zóny `pslib-cms`):
   bez závislosti, každá sekce typově hlídaná schématem. Nevýhoda: delší
   text se píše v YAML, kde rozhoduje odsazení - ve webovém editoru snadná
   chyba a špatně čitelné.
3. **Prostý Markdown a vlastní remark plugin** (např. odkaz na YouTube na
   samostatném řádku se změní v přehrávač): nejjednodušší zápis, ale vlastní
   nestandardní kód, pro galerii a soubory vymyšlená syntaxe.

Rozhodnutí (návrh agenta): varianta 1. Stránky jsou kolekce `pages`
v `src/content/pages/<id>.mdx` s poli `title`, `description` (volitelné)
a `draft` (výchozí `false`), na adrese `/<id>/` jako stránky v `pslib-cms`.
Dnešní `o-skole.astro` se převede na obsahovou stránku se stejnou adresou.

Důsledky: Nová integrace = třída C. Adresa stránky nesmí kolidovat
s existujícími cestami (`aktuality`); kolize se hlídá při buildu. Nová pole
jsou anglicky (D-2), kolekce `aktuality` drží svá česká pole do IDEA-004.

Schválení:
- Rozsah: D-4 ve znění návrhu agenta (varianta 1)
- Revize: DECISIONS.md ve znění k 2026-12-21
- Schválil: Michal Stehlík
- Datum: 2026-12-21

## D-5 Obrázek a galerie jako datové kolekce (2026-12-21)

Kontext: AC-8 - obrázek je samostatný typ obsahu použitelný ve stránce;
AC-9 - galerie je sada obrázků. Kolega pracuje jen ve webovém editoru
GitHubu (nahrání souboru, úprava textu). Varianty:

1. **Kolekce `images`**: obrázek se nahraje do `src/content/images/` a vedle
   něj `<id>.yaml` s poli `src` (helper `image()`), `alt` (povinné) a
   `caption` (volitelné). **Kolekce `galleries`**: `<id>.yaml` s `title`
   a seznamem `images` (odkazy `reference('images')`). Astro vyrobí
   zmenšeniny a zná rozměry; chybějící alt nebo neexistující obrázek shodí
   build. Nevýhoda: ke každému obrázku jeden malý soubor navíc.
2. **Galerie = složka obrázků** bez metadat: nejméně práce, ale obrázek pak
   není samostatný typ obsahu (AC-8) a chybí alternativní text, který
   konvence vyžadují.
3. **Obrázky v `public/`**: bez zmenšenin a bez kontroly při buildu.

Rozhodnutí (návrh agenta): varianta 1. Ve stránce se obrázek vloží
`<Figure id="..." />`, galerie `<Gallery id="..." />`. Galerie zatím nemá
vlastní adresu (AC ji nevyžaduje).

Důsledky: Nové kolekce nemění existující obsah (třída B), ale určují, jak
bude kolega obrázky přidávat, proto vlastní rozhodnutí. Zmenšeniny dělá
vestavěné zpracování obrázků Astra, bez nové závislosti.

Schválení:
- Rozsah: D-5 ve znění návrhu agenta (varianta 1)
- Revize: DECISIONS.md ve znění k 2026-12-21
- Schválil: Michal Stehlík
- Datum: 2026-12-21

## D-6 Lightbox galerie: PhotoSwipe (2026-12-21)

Kontext: AC-9 - galerie se prochází jako v lightboxu hotovým řešením, ne
vlastní implementací (požadavek člověka). Varianty:

1. **PhotoSwipe** (licence MIT, bez dalších závislostí): ovládání
   klávesnicí, gesty i na mobilu, zoom; potřebuje rozměry obrázků, které
   Astro zná z D-5. Bez JavaScriptu zůstanou náhledy odkazy na velký
   obrázek.
2. **GLightbox** (MIT): jednodušší nasazení, umí i video; méně rozšířený.
3. **Fancybox**: bohatý, ale licence GPLv3 nebo komerční - pro šablonu,
   kterou budou kopírovat další, nevhodné.

Rozhodnutí (návrh agenta): varianta 1, balíček `photoswipe` v
`dependencies`, načtený jen na stránkách s galerií.

Důsledky: Nová závislost = třída C. JavaScript v prohlížeči je tu oprávněný
(funkce bez něj nejde) a stránka bez něj dává smysl, jak žádá
`CONVENTIONS.md`.

Schválení:
- Rozsah: D-6 ve znění návrhu agenta (varianta 1)
- Revize: DECISIONS.md ve znění k 2026-12-21
- Schválil: Michal Stehlík
- Datum: 2026-12-21

## D-7 Adresa webu odvozená z názvu repozitáře (2026-12-21)

Kontext: AC-11 - web založený přes „Use this template“ má mít správnou
adresu na GitHub Pages bez úprav. Dnes jsou `site` a `base` natvrdo
v `astro.config.mjs`. Varianty:

1. **`astro.config.mjs` čte proměnnou `GITHUB_REPOSITORY`** (`vlastnik/repo`,
   GitHub Actions ji nastavuje vždy): `site` = `https://<vlastnik>.github.io`,
   `base` = `/<repo>`; repozitář `<vlastnik>.github.io` dostane `base` `/`.
   Mimo Actions (lokálně) zůstává dnešní `/astro-site`. Workflow se nemění.
2. **Krok `actions/configure-pages` v `deploy.yml`** předá skutečnou adresu
   Pages (umí i vlastní doménu). Nevýhoda: změna workflow = třída D.
3. **Kolega upraví `astro.config.mjs` ručně**: v rozporu s požadavkem
   „adresa sama“.

Rozhodnutí (návrh agenta): varianta 1. Vlastní doména je mimo rozsah
přírůstku; pokud bude potřeba, je to varianta 2.

Důsledky: Změna `site`/`base` = třída C. Lokální vývoj dál běží na
`/astro-site/`; `odkaz()` se nemění. Úplné ověření vyžaduje repozitář
založený ze šablony a nasazený na GitHub Pages - to dělá člověk.

Schválení:
- Rozsah: D-7 ve znění návrhu agenta (varianta 1)
- Revize: DECISIONS.md ve znění k 2026-12-21
- Schválil: Michal Stehlík
- Datum: 2026-12-21

## D-8 Akceptace přírůstku 1: šablona webu akce (2026-12-23)

Kontext: Úkoly T-2 až T-9 přírůstku 1 (rozsah D-3) jsou ověřené
a sloučené do `main`. Kritérium AC-11 je ověřené jen místně (build
s nasimulovaným `GITHUB_REPOSITORY`); skutečné nasazení repozitáře
založeného tlačítkem „Use this template“ na GitHub Pages neproběhlo.

Rozhodnutí: Přírůstek 1 je přijat s výhradou. Splněna jsou kritéria AC-6,
AC-7, AC-8, AC-9, AC-10, AC-12, AC-13, AC-14 a AC-15. AC-11 zůstává
otevřené, dokud člověk neověří nasazení skutečného repozitáře ze šablony.

Důsledky: Známé nedostatky zůstávají (nebrání použití): CSS PhotoSwipe na
všech MDX stránkách, obrázek hero 1600 px i na mobilu, `.txt` bez
`charset`, odsazení hero a menu o 1rem, zranitelnosti přes Astro
(IDEA-005). Kroky člověka: označit repozitář jako Template repository
(třída D), ověřit AC-11. Neověřeno: skutečný mobil, webový editor GitHubu,
srozumitelnost README pro kolegy.

Schválení:
- Rozsah: přírůstek 1 (T-2 až T-9); přijato AC-6, AC-7, AC-8, AC-9, AC-10, AC-12, AC-13, AC-14, AC-15; AC-11 otevřené (výhrada)
- Revize: eafb1b9
- Schválil: Michal Stehlík
- Datum: 2026-12-23
