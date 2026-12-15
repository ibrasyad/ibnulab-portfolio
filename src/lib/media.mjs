const ROOT = '/images/';

/** Resolve a public media path without allowing protocol URLs or path traversal. */
export function resolvePublicMediaPath(path, fallback = null) {
  if (typeof path !== 'string' || !path.trim()) return fallback;
  const value = path.trim().replaceAll('\\', '/');
  if (/^(?:https?:)?\/\//i.test(value) || value.startsWith('data:')) return fallback;
  const segments = value.replace(/^\/+/, '').split('/');
  const hasUnsafeSegment = (segment) => {
    let decoded = segment;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      let next;
      try {
        next = decodeURIComponent(decoded);
      } catch {
        return true;
      }
      if (next === '.' || next === '..' || next.includes('/') || next.includes(String.fromCharCode(92))) return true;
      if (next === decoded) return false;
      decoded = next;
    }
    return true;
  };
  if (segments.some((segment) => segment === '..' || segment === '.' || hasUnsafeSegment(segment))) return fallback;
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
  const original = resolvePublicMediaPath(post?.data?.coverImage);
  const supportsResponsiveVariants = original && /\.(?:avif|jpe?g|png|webp)$/i.test(original);
  const encodedOriginal = supportsResponsiveVariants ? encodeURI(original.replace(/^\/images\//, '')) : null;
  const srcSet = encodedOriginal
    ? [480, 960].map((width) => `/media/optimized/${encodedOriginal}.${width}.webp ${width}w`).join(', ')
    : null;
  return {
    src,
    ...(srcSet ? { srcSet } : {}),
    alt: post?.data?.coverAlt?.trim() || (src === fallback ? 'Illustration of a notebook and desk' : post?.data?.title || 'Post cover image'),
  };
}
