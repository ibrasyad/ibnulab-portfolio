import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';
import { getPublishedPosts, getPostUrl } from '../lib/content.mjs';
import { getArchivePaths } from '../lib/discovery.mjs';

const escapeXml = (value: string) => value.replace(/[<>&'"]/g, (char) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;',
}[char] ?? char));

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString() ?? siteConfig.url;
  const posts = getPublishedPosts(await getCollection('posts'));
  const paths = ['/', '/about/', '/contact/', ...getArchivePaths(posts), ...posts.map(getPostUrl)];
  const urls = [...new Set(paths)].map((path) => {
    const loc = new URL(path, origin).href;
    return `<url><loc>${escapeXml(loc)}</loc></url>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
