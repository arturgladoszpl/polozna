import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import fallbackCennik from './content/cennik/uslugi.fallback.json';

const pozycja = z.object({
  name: z.string(),
  price: z.union([z.number(), z.string()]),
  nfz: z.boolean().optional(),
  note: z.string().optional(),
});

const cennikSchema = z.object({
  kategorie: z.array(
    z.object({
      nazwa: z.string(),
      pozycje: z.array(pozycja),
    })
  ),
});

// Cennik jest wspólny z medi3.pl - ten sam cennik, ta sama cena w obu miejscach.
// Przy każdym builda strony pobieramy świeże dane z https://medi3.pl/cennik.json
// (endpoint generowany z src/content/cennik/uslugi.yaml w repo medi3).
// Jeśli medi3.pl jest niedostępne w momencie builda (np. brak internetu lokalnie,
// serwer chwilowo padł), używamy lokalnej kopii zapasowej, żeby build się nie wysypał.
const MEDI3_CENNIK_URL = process.env.MEDI3_CENNIK_URL ?? 'https://medi3.pl/cennik.json';

const cennik = defineCollection({
  loader: async () => {
    try {
      const res = await fetch(MEDI3_CENNIK_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = cennikSchema.parse(await res.json());
      return [{ id: 'uslugi', ...data }];
    } catch (err) {
      console.warn(
        `[cennik] Nie udało się pobrać cennika z ${MEDI3_CENNIK_URL} - używam lokalnej kopii zapasowej (src/content/cennik/uslugi.fallback.json). Powód:`,
        err instanceof Error ? err.message : err
      );
      return [{ id: 'uslugi', ...fallbackCennik }];
    }
  },
  schema: cennikSchema,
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
