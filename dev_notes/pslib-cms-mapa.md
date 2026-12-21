# Obsahový model pslib-cms a jeho obdoba v Astru

Podklad pro `/discover-project`. Popisuje, **co má zdrojový projekt**
`pslib-cms` (Strapi v5 + Next.js web + React editor + PostgreSQL), a
navrhuje, jak by šla každá část vyjádřit souborem v gitu. Sloupec „Návrh
v Astru“ je **návrh agenta**, ne požadavek: co se převezme, rozhoduje
discovery a zapisuje se do `SPEC.md`.

Stav zdroje: `pslib-cms` ke commitu `4bdf247` (schémata v
`apps/cms/src/api/*/content-types/*/schema.json` a
`apps/cms/src/components/**`, popis v `dev_notes/content-system.md`).

## Co v Astru odpadá samo

| pslib-cms | Proč v Astru není potřeba |
| --- | --- |
| PostgreSQL, Strapi REST API, API token | Obsah jsou soubory v repozitáři, čtou se při buildu. |
| React editor, přihlášení redaktorů, role | Redakce = commit/pull request na GitHubu (webový editor GitHubu, VS Code). |
| `owner` a policy `is-owner` | Kdo co změnil, říká historie gitu; kdo smí, říká oprávnění k repozitáři a pravidla větví. |
| `draftAndPublish` | Pole `koncept: true` ve frontmatteru (už použito u aktualit) nebo neslitá větev. |
| Služby na IIS, `web.config`, skripty `scripts/*.ps1` | Statický web na GitHub Pages (`.github/workflows/deploy.yml`). |

## Kolekce

| pslib-cms | Pole ve zdroji | Návrh v Astru |
| --- | --- | --- |
| Stránka (`page`), URL `/{slug}` | title, slug, description, seo, cover, tags, segments | Kolekce `stranky`, soubor `src/content/stranky/<slug>.md`; slug = název souboru. |
| Projekt (`project`), URL `/projects/{slug}` | jako stránka + author, year, grade, type, exhibit | Kolekce `prace` (studentské práce), frontmatter `autor`, `rok`, `trida`, `druh`, `vystavit`. |
| Titulka (`homepage`, single type) | heroImage, heroTitle, heroSubtitle, heroButtons, heroParallax, seo, segments | Jeden datový soubor (např. `src/content/titulka.yaml`) nebo frontmatter `index.md`. |
| Tag (`tag`) | name, slug, color, textColor | Seznam v `src/content/tagy.yaml` + `reference()` ze stránek/prací. |
| Menu, položka menu (`menu`, `menu-item`) | label, identifier, maxDepth; položky s parent/children a odkazem na stránku/galerii/video/soubor/URL | Datový soubor `src/content/menu.yaml` se stromem položek. |
| Galerie (`gallery`) | title, slug, media[], tags | Složka obrázků + `index.md` s metadaty; Astro `<Image>` vyrobí náhledy. |
| Video (`video`) | title, youtubeUrl, youtubeId, description, thumbnail, tags | Záznam v YAML nebo jen sekce „video“ s URL; náhled z YouTube. |
| Soubor (`file`) | title, description, file, fileType, tags | Soubory v `public/soubory/` + metadata v YAML. |
| — (ve zdroji není) | — | **Aktuality** — v Astro webu už existují (`src/content/aktuality`). Ve zdroji obdoba chybí. |

## Dynamická zóna (`segments`)

Stránka, projekt i titulka se ve zdroji skládají z libovolného pořadí sekcí.
V Markdownu jsou dvě cesty (rozhodnutí patří do návrhu, ne sem):

1. **Text Markdownu + komponenty v MDX** — sekce, které nejsou jen text
   (galerie, video, soubory), se vloží jako komponenta `<Galerie id="..." />`.
   Potřebuje integraci `@astrojs/mdx` (nová závislost).
2. **Pole `sekce` ve frontmatteru** — seznam objektů s `typ`, který vykreslí
   `SegmentsRenderer` obdoba. Blíž zdroji, ale delší text v YAML se píše hůř.

| Sekce ve zdroji | Pole | Poznámka k Markdownu |
| --- | --- | --- |
| `sections.text` | anchor, title, body (richtext) | Běžný Markdown; `anchor` = nadpis s `{#kotva}` nebo automatické id nadpisu. |
| `sections.image` | anchor, image, altText, caption, layout (default/fullWidth/centered/parallax) | `![alt](obrazek.jpg)` nebo komponenta kvůli layoutu a popisku. |
| `sections.gallery` | anchor, title, gallery, layout (grid2/grid3/aspect2/aspect3/carousel) | Komponenta s odkazem na galerii. |
| `sections.video` | anchor, title, youtubeUrl, description | Komponenta (iframe YouTube). |
| `sections.file-download` | anchor, title, files[] | Komponenta nebo prostý seznam odkazů. |
| `sections.text-media` | anchor, title, body, media, mediaPosition (left/right), button | Komponenta. |
| `sections.menu` | anchor, menu | Komponenta s odkazem na menu. |
| `sections.link` | anchor, label, url, openInNewTab, glyph, icon | Odkaz v Markdownu; ikona/glyph jen přes komponentu. |
| `shared.button` | label, url, variant | Součást titulky a `text-media`. |
| `shared.seo` | metaTitle, metaDescription, ogImage | Volitelná pole ve frontmatteru, použije `Layout.astro`. |

## Funkce webu ve zdroji

| Adresa ve zdroji | Co dělá | Poznámka pro statický web |
| --- | --- | --- |
| `/` | Hero, dynamická zóna, 6 **náhodných** vystavených prací | Náhoda by se losovala jen při buildu, nebo v prohlížeči skriptem. |
| `/[slug]` | Stránka | Statická stránka. |
| `/projects`, `/projects/[slug]` | Výpis prací s řazením, detail | Řazení předem při buildu nebo skriptem v prohlížeči. |
| `/gallery/[slug]` | Galerie | Statická stránka. |
| `/find` | Vyhledávání ve stránkách, pracích a galeriích se stránkováním | Bez serveru: index vyrobený při buildu (např. Pagefind) — nová závislost. |
| — | Parallax titulky a obrázků, tmavý režim | Čisté CSS. |

## Otázky, které z mapy plynou (k rozhodnutí v discovery)

- Které kolekce první přírůstek potřebuje (stránky, práce, aktuality, galerie…)?
- Kdo bude obsah upravovat a jak (webové rozhraní GitHubu, pull requesty
  studentů, správce)?
- Dynamická zóna: MDX komponenty, nebo sekce ve frontmatteru?
- Je potřeba vyhledávání, a smí se kvůli němu přidat závislost?
- Zůstává web výukovou ukázkou (české identifikátory a vysvětlující komentáře
  v kódu, jak je to dnes), nebo se z něj stává podklad pro skutečný web?
