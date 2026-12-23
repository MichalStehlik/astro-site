---
name: astro-content-conventions
description: "Use when adding or changing a content collection, a Markdown content file, a page generated from content, or any internal link in this Astro site."
---

# Astro content conventions

Rules that the build does not always catch. New identifiers and frontmatter fields are English (D-2); existing Czech ones stay until IDEA-004 converts them in one task.

## Collections

- A collection is defined in `src/content.config.ts`: `defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/<name>' }), schema: z.object({...}) })` and exported in `collections`.
- Import `z` from `astro/zod` (as the existing file does), `glob` from `astro/loaders`.
- Dates: `z.coerce.date()`. Drafts: `koncept: z.boolean().default(false)` and filter `(x) => !x.data.koncept` in **every** `getCollection` call that feeds a page, including `getStaticPaths`; otherwise a draft gets its own URL.
- A new optional field is class B; a new required field, a rename or a type change breaks existing files and is class C - update all content files in the same task.
- Relations between collections: `reference('<collection>')` in the schema, resolved with `getEntry`.

## Pages from content

- Listing: `src/pages/<collection>/index.astro`; detail: `src/pages/<collection>/[id].astro` with `getStaticPaths` returning `{ params: { id: entry.id }, props: { entry } }` and `const { Content } = await render(entry)`.
- `entry.id` is the file name without extension; it is the URL. Do not derive URLs from the title.
- Sort in code (`b.data.datum.getTime() - a.data.datum.getTime()`); `getCollection` order is not guaranteed.
- Content pages (D-4): collection `pages`, files `src/content/pages/<id>.mdx` (fields `title`, `description?`, `draft`), rendered by `src/pages/[id].astro` at `/<id>/`. An id equal to a top-level name in `src/pages` fails the build. New fields use `draft`, not `koncept`.
- Tags usable in MDX pages (`<Gallery id="..." />`) are registered in `src/components/content/index.ts` (`contentComponents`), passed as `<Content components={contentComponents} />`; content files import nothing. An unknown tag fails the build.
- Available tags: `<Figure id="..." />` (collection `images` = `src/content/images/<id>.yaml` with `src`, `alt`, `caption?` plus the image file next to it), `<YouTube id="..." title="..." />`, `<Download file="..." label="..." />` (file in `public/files/`; a missing file fails the build), `<Gallery id="..." />` (collection `galleries` = `src/content/galleries/<id>.yaml` with `title` and `images` = list of image ids; lightbox PhotoSwipe, D-6, loads only on pages with a gallery).

## Links and assets

- The site is served under a `base` path: `astro.config.mjs` derives `site` and `base` from `GITHUB_REPOSITORY` in GitHub Actions (D-7), so a template copy gets its own path; locally it is `/astro-site`. Never hardcode the base. Every internal `href`/`src` goes through `odkaz()` from `src/odkaz.ts`. Markdown links inside content files are not rewritten by Astro: use relative links between content or note it in the task.
- Files in `public/` are served from the base too: `odkaz('/soubory/x.pdf')`.

## Verify

1. `npm run build` - fails on a schema mismatch with the file and field.
2. `npm run preview` (or `npm run dev`) and open `http://localhost:4321/astro-site/`; click the new links. A link that works only without the base is the most common bug.
3. A draft (`koncept: true`) must not appear in any listing nor in `dist/`.
