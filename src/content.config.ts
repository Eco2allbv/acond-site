import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Bron van een gegeven. Iedere specificatie en iedere claim op de site
 * moet terug te voeren zijn op een officieel document. Zonder bron bouwt
 * de site niet (zie CLAUDE.md, regel "bronplicht").
 */
const bron = z.object({
  document: z.string().min(3),           // bijv. "ACOND Pro-N datasheet NL v2025-03"
  pagina: z.union([z.number(), z.string()]).optional(),
  url: z.string().url().optional(),
  peildatum: z.coerce.date(),            // wanneer de bron is gecontroleerd
});

const spec = z.object({
  label: z.string(),                     // bijv. "Max. aanvoertemperatuur"
  waarde: z.union([z.string(), z.number()]),
  eenheid: z.string().optional(),        // bijv. "°C", "kW", "dB(A)"
  conditie: z.string().optional(),       // bijv. "bij -22 °C buitentemperatuur"
  bron,
});

const series = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/series' }),
  schema: z.object({
    naam: z.string(),                    // exacte productnaam, bijv. "ACOND Grandis"
    volgorde: z.number(),
    kort: z.string().max(160),
    intro: z.string(),
    vermogensbereik: z.string(),
    geschiktVoor: z.array(z.string()),
    kenmerken: z.array(z.object({ tekst: z.string(), bron })),
  }),
});

const producten = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/producten' }),
  schema: z
    .object({
      naam: z.string(),                  // exacte modelnaam, bijv. "ACOND Grandis PR"
      serie: reference('series'),
      status: z.enum(['concept', 'gepubliceerd']),
      kort: z.string().max(160),
      specs: z.array(spec).default([]),
      downloads: z
        .array(z.object({ titel: z.string(), bestand: z.string(), type: z.enum(['datasheet', 'handleiding', 'certificaat', 'tekening', 'overig']) }))
        .default([]),
      foto: z.string().optional(),
    })
    .refine((p) => p.status === 'concept' || p.specs.length >= 5, {
      message: 'Een gepubliceerd product heeft minimaal 5 specificaties met bron nodig.',
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    titel: z.string().max(90),
    samenvatting: z.string().max(200),
    datum: z.coerce.date(),
    doelgroep: z.enum(['installateur', 'woningeigenaar', 'beide']),
    concept: z.boolean().default(true),  // concept = nog niet goedgekeurd
    auteur: z.string().default('Redactie ACOND Nederland'),
    bronnen: z.array(z.object({ titel: z.string(), url: z.string().url().optional() })).default([]),
  }),
});

export const collections = { series, producten, blog };
