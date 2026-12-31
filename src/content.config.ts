import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const faqItem = z.object({
  q: z.string(),
  a: z.string(),
});

const seoFields = {
  title: z.string(),
  description: z.string(),
  /** Short answer-first paragraph shown at the top of the page. */
  answer: z.string().optional(),
  faq: z.array(faqItem).optional(),
  draft: z.boolean().optional(),
  updated: z.coerce.date().optional(),
  /** Newly drafted legal pages should stay true until an attorney reviews them. */
  attorneyReview: z.union([z.boolean(), z.literal('pending')]).optional(),
};

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    ...seoFields,
    hub: z.enum(['probate', 'estate-planning']),
    order: z.number().optional(),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    ...seoFields,
    region: z.string(),
    priority: z.number(),
    courthouse: z.string().optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    ...seoFields,
    publishDate: z.coerce.date(),
    category: z.enum(['probate', 'estate-planning', 'after-a-loss']),
    excerpt: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

const downloads = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/downloads' }),
  schema: z.object({
    ...seoFields,
    /** Path under public/, for example /downloads/first-steps-after-a-loss-idaho.pdf */
    file: z.string(),
    ctaLabel: z.string().optional(),
  }),
});

export const collections = { guides, locations, articles, downloads };
