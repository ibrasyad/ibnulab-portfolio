import { z } from 'astro/zod';

const date = z.coerce.date();

export const postSchema = z.object({
  title: z.string().trim().min(1, 'A post title is required.').max(160),
  description: z.string().trim().min(1).max(320),
  publishedAt: date.optional(),
  updatedAt: date.optional(),
  toc: z.boolean().optional(),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  pinned: z.boolean().default(false),
  type: z.enum(['article', 'note', 'project']).default('article'),
  category: z.string().trim().min(1, 'A category is required.'),
  tags: z.array(z.string().trim().min(1)).default([]),
  coverImage: z.string().trim().min(1).optional(),
  coverAlt: z.string().trim().min(1).optional(),
  readingTime: z.number().int().positive().optional(),
}).passthrough().superRefine((post, context) => {
  if (Object.hasOwn(post, 'slug')) {
    context.addIssue({ code: 'custom', path: ['slug'], message: 'Post slugs come from filenames, not frontmatter.' });
  }
  if (!post.draft && !post.publishedAt) {
    context.addIssue({
      code: 'custom',
      path: ['publishedAt'],
      message: 'A published post requires publishedAt; drafts may omit it.',
    });
  }
  if (post.updatedAt && post.publishedAt && post.updatedAt < post.publishedAt) {
    context.addIssue({
      code: 'custom',
      path: ['updatedAt'],
      message: 'updatedAt must be the same as or later than publishedAt.',
    });
  }
  if (post.coverImage && !post.coverAlt) {
    context.addIssue({
      code: 'custom',
      path: ['coverAlt'],
      message: 'coverAlt is required when coverImage is provided.',
    });
  }
  if (post.tags.some((tag) => !tag.trim())) {
    context.addIssue({
      code: 'custom',
      path: ['tags'],
      message: 'Tags cannot be empty.',
    });
  }
});

export const pageSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(320),
  draft: z.boolean().default(false),
  updatedAt: date.optional(),
}).strict();

export const contentSchemas = { posts: postSchema, pages: pageSchema };
