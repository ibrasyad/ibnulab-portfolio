import { normalizeTaxonomyList, normalizeTaxonomy } from './content.mjs';

export function parseArchiveFilterState(searchParams, categories = [], tags = []) {
  const categoryKeys = new Set(categories.map(normalizeTaxonomy));
  const tagKeys = new Set(tags.map(normalizeTaxonomy));
  const rawCategory = normalizeTaxonomy(searchParams.get('category'));
  const selectedTags = normalizeTaxonomyList(searchParams.getAll('tag')).filter((tag) => tagKeys.has(tag));
  const rawPage = Number(searchParams.get('page'));
  return {
    category: categoryKeys.has(rawCategory) ? rawCategory : '',
    tags: selectedTags,
    dateFrom: /^\d{4}-\d{2}-\d{2}$/.test(searchParams.get('from') || '') ? searchParams.get('from') : '',
    dateTo: /^\d{4}-\d{2}-\d{2}$/.test(searchParams.get('to') || '') ? searchParams.get('to') : '',
    page: Number.isSafeInteger(rawPage) && rawPage > 0 ? rawPage : 1,
  };
}

export function filterArchivePosts(posts, state) {
  return posts.filter((post) =>
    (!state.category || post.category === state.category) &&
    state.tags.every((tag) => post.tags.includes(tag)),
  );
}

export function buildArchiveSearch(state) {
  const params = new URLSearchParams();
  if (state.category) params.set('category', state.category);
  for (const tag of state.tags) params.append('tag', tag);
  if (state.dateFrom) params.set('from', state.dateFrom);
  if (state.dateTo) params.set('to', state.dateTo);
  if (state.page > 1) params.set('page', String(state.page));
  return params.toString();
}
