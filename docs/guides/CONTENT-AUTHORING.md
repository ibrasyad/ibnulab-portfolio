# Content authoring

Posts are the primary content type. Articles, notes, and project write-ups all live in the same `src/content/posts/` collection. About and Contact are static pages in `src/content/pages/`.

## Create a post

Create a Markdown file in `src/content/posts/`. The filename determines the public URL; for example, `my-first-note.md` becomes `/writing/my-first-note/`. Do not add a frontmatter slug.

Markdown (`.md`) is the default. Use `.mdx` only when a post genuinely needs an imported component or JSX expression.

```yaml
---
title: "A clear, descriptive title"
description: "A concise summary for listings and search."
publishedAt: 2026-12-10
type: article
category: "Learning"
tags:
  - Experiments
  - Learning
featured: false
pinned: false
draft: false
---
```

## Post fields

| Field | Requirement | Meaning |
|---|---|---|
| `title` | Required | Post title, 1–160 characters. |
| `description` | Required | Summary, 1–320 characters. |
| `publishedAt` | Required | Publication date. |
| `updatedAt` | Optional | Must not be earlier than `publishedAt`. |
| `type` | Optional | `article`, `note`, or `project`; defaults to `article`. |
| `category` | Required | One primary category. |
| `tags` | Optional | Zero or more tags; defaults to an empty list. |
| `featured` | Optional | Independent homepage/editorial feature flag. |
| `pinned` | Optional | Independent archive ordering flag. |
| `draft` | Optional | Excludes the post from public discovery; defaults to `false`. |
| `coverImage` | Optional | Path under `public/images/`, or another safe public-root path. |
| `coverAlt` | Required with cover | Meaningful alternative text whenever a cover is supplied. |
| `readingTime` | Optional | Manual override in whole minutes; otherwise derive from content. |

Frontmatter is validated strictly. Unknown fields, missing required values, invalid dates, an `updatedAt` earlier than `publishedAt`, and a cover without alternative text fail validation with an actionable schema error.

## Publishing behavior

- Production discovery must use `getPublishedPosts`; it excludes drafts and future-dated entries.
- `featured` and `pinned` are independent. A post may be either, both, or neither.
- Archive ordering uses pinned-first, then newest `publishedAt`.
- Category and tag comparisons use normalized keys, so capitalization and spacing differences do not create duplicate taxonomy routes.
- Drafts must not appear in public pages, feeds, search indexes, or sitemaps.

## Media

Place public media in `public/images/` and reference it relative to that directory, such as `coverImage: "writing/example.jpg"`. Use `getCoverMedia` to resolve a safe source and its alt text. Unsafe traversal and remote/data URLs are rejected; no cover is represented as `null`, not as a broken image.

## Tests

Run `npm test` to exercise filename-derived URLs, taxonomy normalization, publication filtering, archive sorting, reading time, related posts, media safety, and schema validation. Intentionally malformed examples live under `tests/fixtures/invalid/` and are kept outside the Astro collection loader paths.
