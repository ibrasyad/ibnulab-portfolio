const EXTENSION = /\.(?:md|mdx)$/i;

/** Convert a category or tag into a stable, URL-safe taxonomy key. */
export function normalizeTaxonomy(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

/** Normalize a list while preserving its first-seen order. */
export function normalizeTaxonomyList(values = []) {
  return [...new Set(values.map(normalizeTaxonomy).filter(Boolean))];
}

/** Derive a public slug from the content filename; frontmatter cannot override it. */
export function getPostSlug(id) {
  return String(id ?? '')
    .replaceAll('\\', '/')
    .replace(EXTENSION, '')
    .replace(/\/index$/i, '')
    .replace(/^\/+|\/+$/g, '');
}

/** Build a stable post URL from the filename-derived slug. */
export function getPostUrl(post) {
  const slug = getPostSlug(post.id ?? post.slug);
  return slug ? `/writing/${slug}/` : '/writing/';
}

/** Return only public posts; drafts and scheduled future posts stay private. */
export function getPublishedPosts(posts, { now = new Date(), includeDrafts = false } = {}) {
  return posts.filter(({ data }) => {
    if (!includeDrafts && data.draft) return false;
    if (!includeDrafts && data.publishedAt && new Date(data.publishedAt) > now) return false;
    return true;
  });
}

/** Sort posts newest-first without applying the archive's independent pinned priority. */
export function sortPostsByDate(posts) {
  return [...posts].sort((a, b) =>
    new Date(b.data.publishedAt).getTime() - new Date(a.data.publishedAt).getTime(),
  );
}

/** Pinned posts lead the archive; all remaining ordering is newest publication first. */
export function sortPosts(posts) {
  return sortPostsByDate(posts).sort((a, b) =>
    Number(Boolean(b.data.pinned)) - Number(Boolean(a.data.pinned)),
  );
}

/** Slice an already-filtered, already-sorted collection for a crawlable archive page. */
export function paginatePosts(posts, currentPage = 1, pageSize = 10) {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError('pageSize must be a positive integer');
  }
  const totalPages = Math.max(1, Math.ceil(posts.length / pageSize));
  if (!Number.isInteger(currentPage) || currentPage < 1 || currentPage > totalPages) {
    throw new RangeError(`currentPage must be between 1 and ${totalPages}`);
  }
  return {
    items: posts.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    currentPage,
    totalPages,
  };
}

export function getPostsByTaxonomy(posts, field, value) {
  const key = normalizeTaxonomy(value);
  if (!key || !['category', 'tags'].includes(field)) return [];
  return posts.filter(({ data }) => {
    const values = field === 'category' ? [data.category] : data.tags ?? [];
    return values.some((item) => normalizeTaxonomy(item) === key);
  });
}

export function getReadingTime(content, wordsPerMinute = 220) {
  const words = String(content ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function getRelatedPosts(posts, currentPost, limit = 3) {
  const currentTags = new Set(normalizeTaxonomyList(currentPost.data.tags));
  return posts
    .filter((post) => post.id !== currentPost.id)
    .map((post) => ({
      post,
      score: (currentTags.size
        ? normalizeTaxonomyList(post.data.tags).filter((tag) => currentTags.has(tag)).length
        : 0) + (normalizeTaxonomy(post.data.category) === normalizeTaxonomy(currentPost.data.category) ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.post.data.publishedAt) - new Date(a.post.data.publishedAt))
    .slice(0, limit)
    .map(({ post }) => post);
}
