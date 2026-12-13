export function getSocialImage({ pageImage, defaultImage, homepageImage } = {}) {
  return pageImage || defaultImage || homepageImage || undefined;
}
