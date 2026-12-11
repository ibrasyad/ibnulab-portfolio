export function extractPostSitemapPaths(xml, expectedOrigin) {
  const paths = [...String(xml).matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/gi)].map((match) => {
    const url = new URL(match[1]);
    if (url.origin !== expectedOrigin) {
      throw new Error('Sitemap URLs must use the expected production origin.');
    }
    return url.pathname;
  });
  return paths.filter((pathname) => pathname.startsWith('/writing/') && pathname !== '/writing/');
}
