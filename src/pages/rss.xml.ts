import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { articlePath, getPublishedArticles } from '~/utils/articles';
import { site } from '~/data/site';

export const GET: APIRoute = async () => {
  const articles = await getPublishedArticles();
  return rss({
    title: `${site.name} articles`,
    description: 'Articles on Idaho probate and estate planning from J. West Law Firm.',
    site: site.url,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.excerpt,
      pubDate: article.data.publishDate,
      link: articlePath(article),
    })),
  });
};
