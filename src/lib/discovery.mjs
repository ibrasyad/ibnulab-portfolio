import { normalizeTaxonomy } from './content.mjs';

/** Return all crawlable Writing, category, tag, and pagination routes. */
export function getArchivePaths(posts, pageSize = 10) {
  if (!Number.isInteger(pageSize) || pageSize < 1) throw new RangeError('pageSize must be a positive integer');
  const paths = new Set(['/writing/']);
  const addPages = (basePath, count) => {
    const totalPages = Math.ceil(count / pageSize);
    for (let page = 2; page <= totalPages; page += 1) paths.add(basePath + 'page/' + page + '/');
  };
  addPages('/writing/', posts.length);
  const categories = new Map();
  const tags = new Map();
  for (const post of posts) {
    const category = normalizeTaxonomy(post.data.category);
    if (category) categories.set(category, (categories.get(category) ?? 0) + 1);
    const postTags = new Set((post.data.tags ?? []).map(normalizeTaxonomy).filter(Boolean));
    for (const tag of postTags) tags.set(tag, (tags.get(tag) ?? 0) + 1);
  }
  for (const [slug, count] of categories) {
    const basePath = '/writing/category/' + slug + '/';
    paths.add(basePath);
    addPages(basePath, count);
  }
  for (const [slug, count] of tags) {
    const basePath = '/writing/tag/' + slug + '/';
    paths.add(basePath);
    addPages(basePath, count);
  }
  return [...paths];
}
