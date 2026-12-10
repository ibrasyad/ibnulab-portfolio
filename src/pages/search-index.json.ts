import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPublishedPosts, sortPosts, getPostUrl } from '../lib/content.mjs';

export const GET: APIRoute = async () => {
  const posts = sortPosts(getPublishedPosts(await getCollection('posts')));
  const index = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags ?? [],
    url: getPostUrl(post),
    publishedAt: new Date(post.data.publishedAt).toISOString(),
    content: (post.body ?? '').replace(/<[^>]*>/g, ' ').replace(/[#*_\`>\[\]()]/g, ' ').replace(/\s+/g, ' ').trim(),
  }));
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
};
