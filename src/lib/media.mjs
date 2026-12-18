import path from 'node:path';
import sharp from 'sharp';

const ROOT = '/images/';
const RASTER_EXTENSIONS = /\.(?:avif|jpe?g|png|webp)$/i;

export function resolvePublicMediaPath(path, fallback = null) {
  if (typeof path !== 'string' || !path.trim()) return fallback;
  const value = path.trim().split(String.fromCharCode(92)).join('/');
  if (/^(?:https?:)?\/\//i.test(value) || value.startsWith('data:')) return fallback;
  const segments = value.replace(/^\/+/, '').split('/');
  const hasUnsafeSegment = (segment) => {
    let decoded = segment;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      let next;
      try { next = decodeURIComponent(decoded); } catch { return true; }
      if (next === '.' || next === '..' || next.includes('/') || next.includes(String.fromCharCode(92))) return true;
      if (next === decoded) return false;
      decoded = next;
    }
    return true;
  };
  if (segments.some((segment) => segment === '..' || segment === '.' || hasUnsafeSegment(segment))) return fallback;
  const normalized = segments.filter(Boolean).join('/');
  if (!normalized || normalized.startsWith('public/')) {
    return normalized.startsWith('public/') ? '/' + normalized.slice(7) : fallback;
  }
  return value.startsWith('/') ? '/' + normalized : ROOT + normalized;
}

export function getResponsiveImageSources(source) {
  const original = resolvePublicMediaPath(source);
  if (!original?.startsWith(ROOT) || !RASTER_EXTENSIONS.test(original)) return null;
  let decodedPath;
  try {
    decodedPath = original.slice(ROOT.length).split('/').map((segment) => decodeURIComponent(segment)).join('/');
  } catch {
    return null;
  }
  const encoded = decodedPath.split('/').map(encodeURIComponent).join('/');
  return {
    srcSet: [480, 960].map((width) => '/media/optimized/' + encoded + '.' + width + '.webp ' + width + 'w').join(', '),
  };
}

export async function getPublicImageDimensions(source) {
  const original = resolvePublicMediaPath(source);
  if (!original?.startsWith(ROOT) || !RASTER_EXTENSIONS.test(original)) return null;
  const filePath = path.resolve('public', decodeURIComponent(original.slice(1)));
  try {
    const metadata = await sharp(filePath).metadata();
    return metadata.width && metadata.height ? { width: metadata.width, height: metadata.height } : null;
  } catch {
    return null;
  }
}

export function getCoverMedia(post, fallback = '/images/learning/desk-notes.svg') {
  const src = resolvePublicMediaPath(post?.data?.coverImage, fallback);
  if (!src) return null;
  const responsive = getResponsiveImageSources(post?.data?.coverImage);
  return {
    src,
    srcSet: responsive?.srcSet ?? null,
    alt: post?.data?.coverAlt?.trim() || (src === fallback ? 'Illustration of a notebook and desk' : post?.data?.title || 'Post cover image'),
  };
}
