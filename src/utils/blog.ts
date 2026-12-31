import type { PaginateFunction } from 'astro';
import type { Post } from '~/types';
import { APP_BLOG } from 'astrowind:config';

/** The public site no longer uses the AstroWind blog collection. */
export const isBlogEnabled = false;
export const isRelatedPostsEnabled = APP_BLOG.isRelatedPostsEnabled;
export const isBlogListRouteEnabled = false;
export const isBlogPostRouteEnabled = false;
export const isBlogCategoryRouteEnabled = false;
export const isBlogTagRouteEnabled = false;

export const blogListRobots = APP_BLOG.list.robots;
export const blogPostRobots = APP_BLOG.post.robots;
export const blogCategoryRobots = APP_BLOG.category.robots;
export const blogTagRobots = APP_BLOG.tag.robots;

export const blogPostsPerPage = APP_BLOG?.postsPerPage;

export const fetchPosts = async (): Promise<Array<Post>> => [];

export const findPostsBySlugs = async (slugs: Array<string>): Promise<Array<Post>> => {
  void slugs;
  return [];
};

export const findPostsByIds = async (ids: Array<string>): Promise<Array<Post>> => {
  void ids;
  return [];
};

export const findLatestPosts = async ({ count }: { count?: number } = {}): Promise<Array<Post>> => {
  void count;
  return [];
};

export const getStaticPathsBlogList = async ({ paginate }: { paginate: PaginateFunction }) => {
  void paginate;
  return [];
};

export const getStaticPathsBlogPost = async () => [];

export const getStaticPathsBlogCategory = async ({ paginate }: { paginate: PaginateFunction }) => {
  void paginate;
  return [];
};

export const getStaticPathsBlogTag = async ({ paginate }: { paginate: PaginateFunction }) => {
  void paginate;
  return [];
};

export async function getRelatedPosts(originalPost: Post, maxResults = 4): Promise<Post[]> {
  void originalPost;
  void maxResults;
  return [];
}
