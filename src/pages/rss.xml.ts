import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';
import { getPublishedPosts, sortPostsByDate, getPostUrl } from '../lib/content.mjs';

const escapeXml = (value: unknown) => String(value ?? '').replace(/[<>&'"]/g, (char) => ({
  '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;',
}[char] ?? char));

export const GET: APIRoute = async ({ site }) => {
  // RSS is chronological: pinned priority belongs to the on-site archive only.
  const posts = sortPostsByDate(getPublishedPosts(await getCollection('posts')));
  const origin = site?.toString() ?? siteConfig.url;
  const items = posts.map((post) => {
    const url = new URL(getPostUrl(post), origin).href;
    const date = new Date(post.data.updatedAt ?? post.data.publishedAt).toUTCString();
    return `<item><title>${escapeXml(post.data.title)}</title><link>${escapeXml(url)}</link><guid isPermaLink="true">${escapeXml(url)}</guid><description>${escapeXml(post.data.description)}</description><pubDate>${date}</pubDate></item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(siteConfig.name)}</title><link>${escapeXml(origin)}</link><description>${escapeXml(siteConfig.description)}</description><language>${escapeXml(siteConfig.language)}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
