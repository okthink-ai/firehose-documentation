import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        description: z.string().min(20),
        verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        /** The title for search results and shared links, when it differs from the heading. */
        searchTitle: z.string().optional(),
        evidence: z.array(z.string()).min(1),
      }),
    }),
  }),
};
