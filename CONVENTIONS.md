# Konvence projektu

Tento soubor popisuje, jak je `astro-site` postavený a jak se do něj má
psát nový kód a obsah, aby zůstal předvídatelný — pro člověka i pro AI
agenta bez historie konverzace. Vychází z metodiky v
`dev_notes/agentic-engineering.md`.

Pravidla zde jsou **doporučení**, ne vynucení — agent je může v dlouhé
konverzaci přehlédnout. Cokoli, co musí platit bezvýjimečně, patří do hooku
nebo do schématu kolekce (build pak selže), ne jen sem.

Úzká témata mají vlastní skill:
- kolekce obsahu, odkazy s `base`, stránky z obsahu →
  `.agents/skills/astro-content-conventions`

## Agentní workflow

Pravidla spolupráce agentů (zdroj instrukcí, skills a jejich zrcadlo, log
stavů, vstupní příkazy, úrovně modelů, jazyk) jsou jen v `AGENTS.md`; tady
se neopakují. Skills se mění v `.agents/skills` a zrcadlo ověří
`npm run agent:skills:check`.

## Třída rizika

Třídy A–D a postup pro ně jsou v `AGENTS.md`, sekce „Risk class“ a
„Constraints“. Typické příklady v tomto projektu:

- **A** — překlep v textu aktuality nebo dokumentace, úprava komentáře.
- **B** — nová stránka, komponenta, nový obsahový soubor, úprava stylu,
  nové volitelné pole schématu.
- **C** — nová závislost nebo integrace Astra (MDX, vyhledávání, obrázky
  z externích zdrojů), povinné pole nebo přejmenování pole ve schématu
  kolekce, změna už zveřejněných adres, změna `site`/`base`.
- **D** — úprava `.github/workflows/deploy.yml`, nastavení GitHub Pages
  nebo repozitáře, hromadné mazání obsahu, force-push.

## Obecná pravidla

- Identifikátory v kódu (proměnné, funkce, komponenty, soubory, pole
  frontmatteru) jsou anglicky (D-2). Dnešní kód je ještě česky (`odkaz`,
  `nadpis`, `perex`); převádí se celý v jednom úkolu (IDEA-004), ne
  po kouscích - do té doby se v existující kolekci drží její pole.
- Komentáře jen tam, kde kód sám nevysvětlí *proč*. Výklad principů Astra
  pro kolegy patří do dokumentace, ne do kódu.
- Věci specifické pro jednu akci (název webu, barvy, adresa) patří do
  konfigurace, ne natvrdo do komponent - web je základ pro další akce (D-2).
- Uživatelský text je česky a píše se přímo do stránek a obsahu (web je
  jednojazyčný, žádný slovník).
- Žádná databáze, žádné API, žádný kód běžící na serveru. Co se dá spočítat
  při buildu, počítá se při buildu; JavaScript v prohlížeči jen tam, kde
  bez něj funkce nejde (a stránka musí dávat smysl i bez něj).

## Struktura projektu

```
src/
├── content.config.ts    kolekce obsahu a jejich schémata (Zod)
├── content/<kolekce>/   obsah: jeden .md soubor = jeden záznam, id = název souboru
├── content/pages/       obsahové stránky .mdx (D-4); o-skole.mdx → /o-skole/
├── pages/               stránky; cesta souboru = adresa; [id].astro vykreslí content/pages
│   └── <kolekce>/       index.astro (výpis) a [id].astro (detail přes getStaticPaths)
├── layouts/             kostra stránky (Layout.astro: <head>, hlavička, <main>)
├── components/          znovupoužitelné kusy stránky (.astro)
│   └── content/         značky pro MDX stránky; registrují se v content/index.ts
├── styles/global.css    globální proměnné a základní styl
└── odkaz.ts             odkaz s ohledem na base (odvozený z názvu repozitáře)
public/                  soubory kopírované beze změny (obrázky, PDF)
dev_notes/               metodika a podklady (mapa obsahu pslib-cms)
scripts/                 skripty agentní infrastruktury (převzaté z core-app)
```

## Obsah (Markdown)

- Název souboru je adresa: malá písmena bez diakritiky, slova spojená
  pomlčkou (`den-otevrenych-dveri.md`). Přejmenování zveřejněného souboru
  mění adresu (třída C).
- Frontmatter musí odpovídat schématu v `src/content.config.ts`; nová pole
  se jmenují anglicky (D-2).
- Datum ve tvaru `RRRR-MM-DD`.
- Nehotový záznam má `koncept: true` — build ho do webu nedá.
- Obrázky: alternativní text vždy vyplněný.

## Odkazy

Web běží v podsložce pojmenované podle repozitáře: `astro.config.mjs` odvodí
`site` a `base` z proměnné `GITHUB_REPOSITORY`, kterou nastavuje GitHub
Actions (D-7); lokálně, bez proměnné, je `base` `/astro-site`. Kopie ze
šablony tak dostane vlastní adresu bez úprav. Interní odkaz se proto vždy
skládá přes `odkaz('/cesta/')` ze `src/odkaz.ts`, nikdy natvrdo
`href="/cesta/"` — lokálně by fungoval, po nasazení ne. Adresy končí
lomítkem.

## Styl

- Globální proměnné (barvy, šířka obsahu) v `src/styles/global.css`.
- Styl jedné komponenty v jejím `<style>` (Astro ho omezí jen na ni).
- Bez CSS frameworku, dokud se nerozhodne jinak (závislost = třída C).

## Kontroly

- `npm run build` — nejsilnější jednotlivá kontrola (schémata obsahu,
  TypeScript, chybějící importy).
- Změna stránky se ověřuje v prohlížeči přes `npm run dev` nebo
  `npm run preview`, včetně kliknutí na odkazy.
- Záznamy: `node scripts/records.mjs check` musí končit `PASS`.

## Commit zprávy

Formát `typ: krátký popis v angličtině`, malá písmena u typu:

```
feat: add news archive page
fix: correct link to news detail under base path
content: add open day announcement
chore: update astro
```

Nejčastější typy: `feat`, `fix`, `content`, `chore`, `refactor`, `docs`.

Větev úkolu: `task/T-N-kratky-popis` (bez diakritiky, s pomlčkami),
slučuje se `git merge --no-ff` až po souhlasu uživatele — postup v
`AGENTS.md`, sekce „Task branch“.

## Co preferovat / co nepoužívat

Používej:
```
href={odkaz('/aktuality/')}
getCollection('aktuality', (a) => !a.data.koncept)
z.coerce.date()                     // datum z frontmatteru
```

Nepoužívej:
```
href="/aktuality/"                  // rozbije se pod base (např. /astro-site)
fetch('https://...') při buildu      // obsah patří do repozitáře
<script> pro věc, která jde spočítat při buildu
```
