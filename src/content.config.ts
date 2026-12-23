import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Required on everything: it becomes the meta description, so the build fails without it. */
const description = z.string().min(1).max(155);

const pages = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description,
    /** The whole <title>, when the usual one says too little to search engines. */
    seoTitle: z.string().max(65).optional(),
    /** Under the name on the home page. */
    tagline: z.string().optional(),
    /** The page's h1, when it differs from `title`. */
    heading: z.string().optional(),
    /** Keeps the page out of search engines and the sitemap. */
    noindex: z.boolean().default(false),
  }),
});

export const collections = { pages };
