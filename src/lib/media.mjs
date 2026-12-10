const ROOT = '/images/';

/** Resolve a public media path without allowing protocol URLs or path traversal. */
export function resolvePublicMediaPath(path, fallback = null) {
  if (typeof path !== 'string' || !path.trim()) return fallback;
  const value = path.trim().replaceAll('\\', '/');
  if (/^(?:https?:)?\/\//i.test(value) || value.startsWith('data:')) return fallback;
  const segments = value.replace(/^\/+/, '').split('/');
  if (segments.some((segment) => segment === '..' || segment === '.')) return fallback;
  const normalized = segments.filter(Boolean).join('/');
  if (!normalized || normalized.startsWith('public/')) {
    return normalized.startsWith('public/') ? `/${normalized.slice(7)}` : fallback;
  }
  return value.startsWith('/') ? `/${normalized}` : `${ROOT}${normalized}`;
}

/** Return a safe, render-ready cover object or null when no valid image exists. */
export function getCoverMedia(post, fallback = '/images/learning/desk-notes.svg') {
  const src = resolvePublicMediaPath(post?.data?.coverImage, fallback);
  if (!src) return null;
  return {
    src,
    alt: post?.data?.coverAlt?.trim() || (src === fallback ? 'Illustration of a notebook and desk' : post?.data?.title || 'Post cover image'),
  };
}
