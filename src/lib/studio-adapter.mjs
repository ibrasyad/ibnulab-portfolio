/**
 * Ibnulab Studio -> portfolio content adapter.
 *
 * This module is deliberately independent of Studio APIs and GitHub. It accepts
 * already-decoded frontmatter + Markdown and returns a portable post document.
 * Source frontmatter is never mutated; unrecognized keys are reported so a
 * publisher can retain them in the original Markdown instead of dropping them.
 */

const KNOWN_FIELDS = new Set([
  'title', 'description', 'publishedAt', 'published', 'pubDate',
  'updatedAt', 'updated', 'updatedDate', 'draft', 'featured', 'pinned',
  'category', 'tags', 'cover', 'coverImage', 'coverAlt', 'image', 'imageAlt', 'type',
  'readingTime',
]);

function normalizeCategory(value) {
  const category = String(value ?? '').trim();
  return ['project', 'projects'].includes(category.toLowerCase()) ? 'Project' : category;
}

function firstDefined(source, keys) {
  for (const key of keys) {
    if (source[key] !== undefined && source[key] !== null && source[key] !== '') return source[key];
  }
  return undefined;
}

function dateOnly(value, field, errors) {
  if (value === undefined || value === null || value === '') return undefined;
  let text;
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      errors.push(`${field} must be a valid date.`);
      return undefined;
    }
    text = value.toISOString().slice(0, 10);
  } else if (typeof value === 'string') {
    text = value.trim();
  } else {
    errors.push(`${field} must be a date in YYYY-MM-DD format.`);
    return undefined;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    errors.push(`${field} must use YYYY-MM-DD (date-only) format.`);
    return undefined;
  }
  const parsed = new Date(`${text}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== text) {
    errors.push(`${field} is not a real calendar date.`);
    return undefined;
  }
  return text;
}

function excerptFromMarkdown(markdown, limit = 220) {
  const plain = String(markdown ?? '')
    .replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*/u, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]\([^)]*\)/g, '$&')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[#>*_~`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!plain) return 'A post from Ibnulab.';
  return plain.length > limit ? `${plain.slice(0, limit - 1).trimEnd()}…` : plain;
}

function safeSlugFromPath(path) {
  if (typeof path !== 'string') return null;
  const normalized = path.split(String.fromCharCode(92)).join('/');
  const match = normalized.match(/^src\/content\/posts\/(.+)\.mdx?$/i);
  if (!match || match[1].split('/').some((part) => !part || part === '.' || part === '..')) return null;
  const slug = match[1].replace(/\/index$/i, '');
  return /^[a-z0-9]+(?:[/-][a-z0-9]+)*$/i.test(slug) ? slug : null;
}

/**
 * Convert Studio/Shirone metadata into the current Astro post schema.
 * Returns { success, data, errors, warnings, unknownFields, slug }.
 */
export function adaptStudioPost({ frontmatter = {}, body = '', sourcePath } = {}) {
  const errors = [];
  const warnings = [];
  if (!frontmatter || typeof frontmatter !== 'object' || Array.isArray(frontmatter)) {
    return { success: false, data: null, errors: ['Frontmatter must be an object.'], warnings, unknownFields: [], slug: null };
  }

  const draft = firstDefined(frontmatter, ['draft']) ?? false;
  if (typeof draft !== 'boolean') errors.push('draft must be true or false.');

  const publishedAt = dateOnly(firstDefined(frontmatter, ['publishedAt', 'published', 'pubDate']), 'publishedAt', errors);
  const updatedAt = dateOnly(firstDefined(frontmatter, ['updatedAt', 'updated', 'updatedDate']), 'updatedAt', errors);
  if (!draft && !publishedAt) errors.push('A published post requires publishedAt (or the Studio published/pubDate equivalent).');
  if (publishedAt && updatedAt && updatedAt < publishedAt) errors.push('updatedAt cannot be earlier than publishedAt.');

  const title = firstDefined(frontmatter, ['title']);
  if (typeof title !== 'string' || !title.trim()) errors.push('A non-empty title is required.');

  const description = firstDefined(frontmatter, ['description']) || excerptFromMarkdown(body);
  const category = firstDefined(frontmatter, ['category']) || 'Uncategorized';
  const tags = firstDefined(frontmatter, ['tags']) ?? [];
  if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== 'string' || !tag.trim())) {
    errors.push('tags must be a list of non-empty strings.');
  }

  const cover = frontmatter.cover && typeof frontmatter.cover === 'object' ? frontmatter.cover : {};
  const rawImage = firstDefined(frontmatter, ['coverImage']) ?? firstDefined(cover, ['image']) ?? firstDefined(frontmatter, ['image']);
  const rawAlt = firstDefined(frontmatter, ['coverAlt']) ?? firstDefined(cover, ['alt']) ?? firstDefined(frontmatter, ['imageAlt']);
  const coverImage = typeof rawImage === 'string' ? rawImage.trim() : undefined;
  const coverAlt = typeof rawAlt === 'string' ? rawAlt.trim() : undefined;
  if (coverImage && !coverAlt) errors.push('A cover image requires meaningful alternative text (cover.alt or coverAlt).');

  const type = firstDefined(frontmatter, ['type']) || 'article';
  if (!['article', 'note', 'project'].includes(type)) {
    warnings.push(`Studio content type "${type}" is not part of the portfolio schema; using "article".`);
  }
  const featured = firstDefined(frontmatter, ['featured']) ?? false;
  const pinned = firstDefined(frontmatter, ['pinned']) ?? false;
  if (typeof featured !== 'boolean') errors.push('featured must be true or false.');
  if (typeof pinned !== 'boolean') errors.push('pinned must be true or false.');

  const data = {
    title: typeof title === 'string' ? title.trim() : '',
    description: typeof description === 'string' ? description.trim() : '',
    ...(publishedAt ? { publishedAt } : {}),
    ...(updatedAt ? { updatedAt } : {}),
    draft: typeof draft === 'boolean' ? draft : false,
    featured: typeof featured === 'boolean' ? featured : false,
    pinned: typeof pinned === 'boolean' ? pinned : false,
    type: ['article', 'note', 'project'].includes(type) ? type : 'article',
    category: normalizeCategory(typeof category === 'string' ? category : 'Uncategorized'),
    tags: Array.isArray(tags) ? tags.map((tag) => tag.trim()) : [],
    ...(coverImage ? { coverImage } : {}),
    ...(coverAlt ? { coverAlt } : {}),
    ...(Number.isInteger(frontmatter.readingTime) && frontmatter.readingTime > 0 ? { readingTime: frontmatter.readingTime } : {}),
  };

  const unknownFields = Object.keys(frontmatter).filter((key) => !KNOWN_FIELDS.has(key));
  if (unknownFields.length) warnings.push(`Unmapped Studio metadata is preserved in source but not consumed by the portfolio: ${unknownFields.join(', ')}.`);
  const slug = sourcePath ? safeSlugFromPath(sourcePath) : null;
  if (sourcePath && !slug) errors.push('sourcePath must be a Markdown file under src/content/posts/ with a safe filename-derived slug.');

  return { success: errors.length === 0, data: errors.length === 0 ? data : null, errors, warnings, unknownFields, slug };
}
