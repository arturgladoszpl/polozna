import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pozycja = z.object({
  name: z.string(),
  price: z.union([z.number(), z.string()]),
  nfz: z.boolean().optional(),
  note: z.string().optional(),
});

const cennik = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/cennik' }),
  schema: z.object({
    kategorie: z.array(
      z.object({
        nazwa: z.string(),
        pozycje: z.array(pozycja),
      })
    ),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.string().optional(),
    categories: z.array(z.string()).default([]),
    source: z.string().optional(),
  }),
});

export const collections = { cennik, blog };
