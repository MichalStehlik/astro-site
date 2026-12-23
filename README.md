# Šablona webu pro školní akci

## Co to je

Statický web pro školní akci. Obsah (texty, obrázky, galerie, aktuality) jsou soubory v tomto repozitáři na GitHubu, nepotřebujete databázi ani server. Po každé změně se web sám znovu sestaví a zveřejní.

Ukázková akce „Festival techniky 2027“ je vymyšlená a je určena k tomu, abyste ji nahradili svou vlastní.

## Založení webu

1. Na stránce šablony na GitHubu klikněte na **Use this template** → **Create a new repository**.
2. Zvolte vlastníka a **název repozitáře**. Název se stane součástí adresy webu.
3. V novém repozitáři otevřete **Settings** → **Pages** → **Build and deployment** → **Source** a vyberte **GitHub Actions**.
4. Otevřete záložku **Actions**. Workflow **Deploy to GitHub Pages** se spouští po každé změně. Pokud proběhl dřív, než jste zapnuli Pages, a skončil chybou, otevřete ho a klikněte na **Run workflow** (případně **Re-run all jobs**).
5. Po zeleném doběhnutí je web na adrese:

```
https://<uživatel>.github.io/<název-repozitáře>/
```

Adresa se odvodí sama z názvu repozitáře, nic nastavovat nemusíte. Repozitář pojmenovaný `<uživatel>.github.io` běží přímo v kořeni (`https://<uživatel>.github.io/`).

## Jak upravovat soubory na GitHubu

- **Upravit soubor:** otevřete ho v repozitáři, klikněte na ikonu tužky (**Edit**), upravte a dole zvolte **Commit changes**.
- **Nový soubor:** **Add file** → **Create new file**. Do pole názvu napište cestu včetně složek, např. `src/content/pages/program-sobota.mdx`, složky se vytvoří samy.
- **Obrázek nebo PDF:** přejděte do správné složky, **Add file** → **Upload files**, nahrajte a dejte **Commit changes**.

Každá změna uložená do větve `main` zveřejní web za zhruba 1–2 minuty. Průběh vidíte v záložce **Actions**.

## Název akce

Název se mění v souboru `src/site.config.ts`. Upravte text mezi apostrofy:

```ts
export const site = { eventName: 'Festival techniky 2027' };
```

Změní se na celém webu (menu, úvodní banner, zápatí).

## Stránka

Stránky jsou soubory `src/content/pages/<id>.mdx`. Název souboru je adresa stránky: `program.mdx` je na `/program/`. Používejte malá písmena bez diakritiky a slova spojujte pomlčkou (`misto-konani`).

Na začátku souboru je hlavička mezi `---`:

- `title` – nadpis stránky (povinný),
- `description` – krátký popis (nepovinný),
- `draft: true` – stránka se nezveřejní.

Název, který koliduje s existující částí webu (např. `aktuality`), zastaví sestavení webu.

Příklad celé stránky (zkrácená verze `src/content/pages/ukazka.mdx`):

```mdx
---
title: Ukázka prvků stránky
description: Ukázka obrázku, videa a souboru ke stažení na obsahové stránce.
---
Text stránky píšete jako v Markdownu.

## Nadpis druhé úrovně

- odrážka,
- další odrážka.

<Figure id="ukazka-krajina" />

<YouTube id="jNQXAC9IVRw" title="Ukázkové video" />

<Gallery id="ukazka" />

<Download file="program-akce.txt" label="Stáhnout program akce" />
```

Značky, které můžete do textu vložit:

- `<Figure id="ukazka-krajina" />` – obrázek z kolekce obrázků (viz Obrázek),
- `<YouTube id="jNQXAC9IVRw" title="Ukázkové video" />` – video; `id` je část adresy YouTube za `v=`,
- `<Gallery id="ukazka" />` – galerie (viz Galerie),
- `<Download file="program-akce.txt" label="Stáhnout program akce" />` – odkaz ke stažení; soubor musí ležet ve složce `public/files/`.

Pozor:

- V MDX mají znaky `<` a `{` v běžném textu zvláštní význam. Nepište je do textu přímo (přeformulujte větu).
- Neznámá nebo špatně napsaná značka zastaví sestavení webu.
- Nová stránka se **nezobrazí v menu sama**, odkaz přidejte podle části Rozvržení.

## Obrázek

1. Nahrajte obrázek do složky `src/content/images/` (**Add file** → **Upload files**).
2. Vedle něj vytvořte soubor `<id>.yaml`, např. `src/content/images/galerie-hory.yaml`:

```yaml
src: ./galerie-hory.jpg
alt: Stylizované zasněžené hory pod modrou oblohou
caption: Hory - ukázkový obrázek galerie.
```

`src` je název nahraného souboru, `alt` je povinný popis pro nevidomé návštěvníky, `caption` (popisek pod obrázkem) je nepovinný. Obrázek pak na stránce vložíte přes `id` (název yaml souboru bez přípony), např. `<Figure id="galerie-hory" />`.

## Galerie

Galerie je soubor `src/content/galleries/<id>.yaml`. Příklad `src/content/galleries/ukazka.yaml`:

```yaml
title: Ukázková galerie
images:
  - galerie-hory
  - galerie-more
  - galerie-les
  - galerie-mesto
```

`images` je seznam `id` obrázků (názvy yaml souborů bez přípony). Na stránce ji vložíte jako `<Gallery id="ukazka" />`.

## Aktualita

Aktuality jsou soubory `src/content/aktuality/<id>.md`. Příklad `src/content/aktuality/zahajeni-registrace.md`:

```md
---
nadpis: Zahájili jsme registraci vystavovatelů
datum: 2026-12-18
perex: Týmy a školní kroužky se mohou přihlásit s vlastním projektem na Festival techniky 2027.
---
Text aktuality.
```

- `nadpis`, `datum` (ve tvaru RRRR-MM-DD) a `perex` jsou povinné,
- `koncept: true` – aktualita se nezveřejní.

Úvodní stránka zobrazuje 3 nejnovější aktuality, všechny jsou na `/aktuality/`.

## Rozvržení (HTML)

**Menu** je seznam `polozky` v `src/components/Hlavicka.astro`. Novou položku přidáte jedním řádkem:

```js
{ text: 'Program', href: odkaz('/program/') },
```

Interní odkazy vždy zapisujte přes `odkaz()`, nikdy `href="/..."`, protože web běží v podsložce (`/<název-repozitáře>/`) a odkaz začínající lomítkem by vedl vedle.

**Zápatí** je v `src/components/Footer.astro` (obyčejné HTML, např. název školy).

**Úvodní banner (hero)** je `src/components/Hero.astro`; použití je v `src/pages/index.astro`:

```astro
<Hero slot="hero" imageId="hero-festival" subtitle="15.–16. května 2027 v areálu školy (vymyšlená ukázková akce)" buttonLabel="Program" buttonHref="/program/" />
```

- `imageId` – id obrázku z `src/content/images/`,
- `subtitle` – podtitulek,
- `buttonLabel` a `buttonHref` – text a cíl tlačítka.

**Barvy** jsou proměnné `--barva`, `--pozadi` a `--hero-pozadi` na začátku souboru `src/styles/global.css`:

```css
:root { --barva: #1d4e89; --pozadi: #f6f7f9; --hero-pozadi: linear-gradient(135deg, var(--barva), #0f2c4f); }
```

## Když se web neaktualizuje

1. Otevřete záložku **Actions** a klikněte na poslední běh s červeným křížkem.
2. Otevřete neúspěšnou úlohu (obvykle **build**) a v ní červený krok. Chyba uvádí soubor a pole, např. chybějící `alt`, chybějící `title`, neexistující `id` obrázku nebo neznámou značku.
3. Opravte uvedený soubor a uložte (**Commit changes**). Sestavení se spustí znovu.

Dokud sestavení neprojde, zůstává online předchozí funkční verze webu.

## Pro správce šablony

- Repozitář šablony musí být v **Settings** → **General** označen jako **Template repository**. Dělá to správce, ne kolegové.
- Lokální vývoj (nepovinný): `npm install`, `npm run dev` (web na `http://localhost:4321/astro-site/`), `npm run build` (ověření celého webu).
- Soubory `AGENTS.md`, `SPEC.md`, `TASKS.md` a podobné záznamy slouží správcům šablony; kolegové je mohou ignorovat (nebo ve své kopii smazat).
