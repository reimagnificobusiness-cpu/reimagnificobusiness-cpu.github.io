import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORY_IDS } from './site';

const blog = defineCollection({
  // Posts can live in subfolders (e.g. games/). Files starting with _ are templates, never posts.
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(CATEGORY_IDS),
    rating: z.number().min(0).max(10).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
