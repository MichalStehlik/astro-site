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
- nazev: automaticka adresa webu z nazvu repozitare
Cíl: Web sestavený v GitHub Actions má `site` a `base` odvozené z názvu repozitáře, takže kopie ze šablony má funkční odkazy bez úprav; lokálně dál běží na `/astro-site/`.
Splňuje: AC-11
Závisí na: –
Riziko: C
Model: silny
Hotovo, když: `astro.config.mjs` podle D-7 čte `process.env.GITHUB_REPOSITORY` (`vlastnik/repo`): `site` = `https://<vlastnik malými písmeny>.github.io`, `base` = `/<repo>`, pro repozitář `<vlastnik>.github.io` `base` `/`; bez proměnné `https://michalstehlik.github.io` a `/astro-site`. `src/odkaz.ts` se nemění. `.github/workflows/deploy.yml` se nemění (jinak třída D). Ověřeno v PowerShellu: (1) `npm run build` bez proměnné → `dist/index.html` obsahuje `href="/astro-site/aktuality/"`; (2) `$env:GITHUB_REPOSITORY='nekdo/akce-2027'; npm run build` → `href="/akce-2027/aktuality/"` a žádné `/astro-site/` v `dist`; (3) `$env:GITHUB_REPOSITORY='nekdo/nekdo.github.io'; npm run build` → `href="/aktuality/"`; po každém běhu proměnnou odstranit. `CONVENTIONS.md` (sekce Odkazy, Struktura) a skill `.agents/skills/astro-content-conventions` popisují odvozený `base` místo pevného `/astro-site`; `npm run agent:skills:sync` a `npm run agent:skills:check` projdou. `npm run preview` - úvod, aktuality a detail fungují pod `/astro-site/`. Mimo rozsah: vlastní doména.
Stav: [ ]

## T-3
- nazev: konfiguracni soubor s nazvem akce
Cíl: Název akce je na jednom místě a změna se projeví na celém webu.
Splňuje: AC-12
Závisí na: –
Riziko: B
Model: stredni
Hotovo, když: Nový soubor `src/site.config.ts` exportuje `export const site = { eventName: 'Ukázková akce' }` (jediné pole; komentář nahoře česky říká kolegovi, co tu změnit). `src/layouts/Layout.astro` skládá `<title>` jako `{titulek} – {site.eventName}` místo natvrdo „Ukázková škola“; `src/components/Hlavicka.astro` zobrazí `site.eventName` jako první prvek (odkaz na úvod) a `src/pages/index.astro` ho použije v `<h1>`. Identifikátory nové části anglicky (D-2), existující české názvy (`Hlavicka`, `titulek`, `odkaz`) se nepřejmenovávají (IDEA-004). Ověřeno: `npm run build` projde; `grep -r "Ukázková škola" src dist` nic nenajde; po dočasné změně `eventName` na `Test 123` a novém buildu je `Test 123` v `<title>` každého HTML v `dist` (`grep -L "Test 123" -r dist --include=*.html` nic nevypíše), pak hodnotu vrátit. Kontrola v `npm run dev` na `http://localhost:4321/astro-site/`. Mimo rozsah: barvy, logo, další pole konfigurace.
Stav: [ ]

## T-4
- nazev: zapati a hero jako samostatne komponenty
Cíl: Horní menu, zápatí a hero jsou samostatné zdrojové soubory, které kolega upraví v HTML bez zásahu jinam.
Splňuje: AC-13
Závisí na: T-3
Riziko: B
Model: stredni
Hotovo, když: Menu zůstává v `src/components/Hlavicka.astro` (nepřejmenovává se, IDEA-004). Nové `src/components/Footer.astro` (název školy SPŠSE a VOŠ Liberec, `site.eventName`, rok z `new Date().getFullYear()`; žádné osobní údaje ani vymyšlené kontakty) je vložené v `src/layouts/Layout.astro` pod `<main>`. Nové `src/components/Hero.astro` (nadpis `site.eventName`, podtitul a volitelné tlačítko jako props, pozadí z CSS proměnné v `src/styles/global.css`) je použité jen v `src/pages/index.astro` místo dnešního `<h1>`. Styl každé komponenty v jejím `<style>`, interní odkazy přes `odkaz()`. Každý ze tří souborů má nahoře jednu větu komentáře, co v něm kolega mění. Ověřeno: `npm run build`; v `npm run dev` má každá stránka hlavičku i zápatí, hero jen úvod, odkazy fungují pod `/astro-site/`, stránka je použitelná na šířce 375 px. Mimo rozsah: obrázek v hero (T-8), změna obsahu stránek.
Stav: [ ]

## T-5
- nazev: mdx a kolekce stranek
Cíl: Stránka je soubor MDX v `src/content/pages/` s vlastní adresou `/<id>/`; „O škole“ je obsahová stránka na stejné adrese.
Splňuje: AC-6
Závisí na: –
Riziko: C
Model: silny
Hotovo, když: Podle D-4: `@astrojs/mdx` v `dependencies` (`npm install @astrojs/mdx`), integrace v `astro.config.mjs`. V `src/content.config.ts` kolekce `pages` (`glob({ pattern: '**/*.mdx', base: './src/content/pages' })`, schéma `title: z.string()`, `description: z.string().optional()`, `draft: z.boolean().default(false)`). `src/pages/[id].astro` vygeneruje stránky bez `draft` a vykreslí `<Content components={contentComponents} />`, kde `contentComponents` je export ze `src/components/content/index.ts` (zatím prázdný objekt; T-6 a T-7 ho plní). Id, které koliduje s pevnou cestou (`aktuality`), shodí build srozumitelnou chybou. `src/pages/o-skole.astro` nahrazen `src/content/pages/o-skole.mdx` se stejným textem; `description` se použije v `<meta name="description">` v `Layout.astro` (nový volitelný prop). Ověřeno: `npm run build`; existuje `dist/o-skole/index.html`; dočasná stránka s `draft: true` v `dist` není; dočasná stránka `aktuality.mdx` shodí build; stránka bez `title` shodí build s názvem souboru (dočasné soubory smazat). `npm run preview` - `/astro-site/o-skole/` z menu funguje. `npm run build` vypíše stejný počet stránek jako před změnou.
Stav: [ ]

## T-6
- nazev: obrazek, video a soubor ke stazeni ve strance
Cíl: Do stránky lze vložit obrázek z kolekce obrázků, video z YouTube a odkaz na stažení souboru.
Splňuje: AC-7, AC-8
Závisí na: T-5
Riziko: B
Model: stredni
Hotovo, když: Podle D-5: kolekce `images` v `src/content.config.ts` (`glob({ pattern: '**/*.yaml', base: './src/content/images' })`, schéma `({ image }) => z.object({ src: image(), alt: z.string().min(1), caption: z.string().optional() })`); obrázek leží vedle svého `<id>.yaml`. Komponenty v `src/components/content/`: `Figure.astro` (prop `id`; `getEntry('images', id)`, neexistující id = chyba buildu; `<figure>` s `<Image>` z `astro:assets` a `<figcaption>`), `YouTube.astro` (props `id` a `title`; `<iframe>` na `https://www.youtube-nocookie.com/embed/<id>`, `loading="lazy"`, poměr 16:9, bez JavaScriptu), `Download.astro` (props `file` a `label`; soubor v `public/files/`, odkaz `odkaz('/files/<file>')` s atributem `download`; neexistující soubor = chyba buildu). Všechny tři zaregistrované v `src/components/content/index.ts`. Ukázková stránka `src/content/pages/ukazka.mdx` použije každý prvek; obrázek vlastní vygenerovaný (např. skriptem se `sharp` ve scratchpadu), soubor ke stažení vlastní malý soubor - žádný cizí ani osobní obsah. Ověřeno: `npm run build`; prázdné `alt`, neexistující id obrázku a neexistující soubor každé shodí build (zkusit a vrátit); v `npm run preview` na `/astro-site/ukazka/` se obrázek zobrazí zmenšený, video se přehraje, soubor se stáhne. Mimo rozsah: galerie (T-7).
Stav: [ ]

## T-7
- nazev: galerie s lightboxem photoswipe
Cíl: Do stránky lze vložit galerii, kterou návštěvník prochází v lightboxu PhotoSwipe.
Splňuje: AC-7, AC-9
Závisí na: T-6
Riziko: C
Model: silny
Hotovo, když: Podle D-5 a D-6: `photoswipe` v `dependencies`. Kolekce `galleries` (`src/content/galleries/<id>.yaml`, schéma `title: z.string()`, `images: z.array(reference('images')).min(1)`). `src/components/content/Gallery.astro` (prop `id`) vykreslí mřížku náhledů (`<Image>`), každý náhled je odkaz na větší verzi z `getImage()` s `data-pswp-width`/`data-pswp-height`; skript v komponentě inicializuje `PhotoSwipeLightbox` z `photoswipe/lightbox` s `pswpModule: () => import('photoswipe')` a stylem `photoswipe/style.css`; popisek = `caption` nebo `alt`. Zaregistrovaná v `src/components/content/index.ts`, použitá v `src/content/pages/ukazka.mdx` s alespoň 4 vlastními vygenerovanými obrázky. Ověřeno: `npm run build`; neexistující obrázek v galerii shodí build; v `npm run preview` klik na náhled otevře lightbox, šipky/klávesy přepínají, Esc zavře, funguje na šířce 375 px; s vypnutým JavaScriptem náhled otevře velký obrázek; skript PhotoSwipe se nenačítá na stránce bez galerie (např. `/astro-site/aktuality/`, záložka Network). Mimo rozsah: vlastní adresa galerie.
Stav: [ ]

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
