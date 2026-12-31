import { getCollection, type CollectionEntry } from 'astro:content';

export const articleCategories = ['probate', 'estate-planning', 'after-a-loss'] as const;
export type ArticleCategory = (typeof articleCategories)[number];

export const categoryLabels: Record<ArticleCategory, string> = {
  probate: 'Probate',
  'estate-planning': 'Estate planning',
  'after-a-loss': 'After a loss',
};

/** Filename may be `slug.md` or `YYYY-MM-DD-slug.md`. The date prefix is not part of the URL. */
export function articleSlug(id: string) {
  return id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function isPublishedArticle(data: { draft?: boolean; publishDate: Date }, now = new Date()) {
  if (data.draft) return false;
  return data.publishDate.getTime() <= now.getTime();
}

export async function getPublishedArticles() {
  const articles = await getCollection('articles', ({ data }) => isPublishedArticle(data));
  return articles.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

export function articlePath(entry: CollectionEntry<'articles'>) {
  return `/resources/${articleSlug(entry.id)}/`;
}
