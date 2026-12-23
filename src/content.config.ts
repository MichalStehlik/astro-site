import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Kolekce = typ obsahu. Loader říká, ODKUD se data berou (zde: soubory .md).
// Schema říká, JAKÝ TVAR mají mít. Když soubor schématu neodpovídá, build selže
// a řekne vám, který soubor a které pole je špatně.
const aktuality = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/aktuality' }),
  schema: z.object({
    nadpis: z.string(),
    datum: z.coerce.date(),
    perex: z.string(),
    koncept: z.boolean().default(false),
  }),
});

// Pages are MDX so that embedded elements (video, gallery...) can be written as tags (D-4).
const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Images are a separate content type (yaml + image file next to it) so pages reference them by id (D-5).
const images = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/images' }),
  schema: ({ image }) =>
    z.object({
      src: image(),
      alt: z.string().min(1),
      caption: z.string().optional(),
    }),
});

// A gallery lists image ids; a missing image fails the build (D-5).
const galleries = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/galleries' }),
  schema: z.object({
    title: z.string(),
    images: z.array(reference('images')).min(1),
  }),
});

export const collections = { aktuality, pages, images, galleries };
