# Content authoring

Posts are the primary content type. Articles, notes, and project write-ups all live in the `src/content/posts/` collection. About and Contact are static pages in `src/content/pages/`.

## Create a post

Create a Markdown or MDX post under `src/content/posts/`. A standalone file such as `my-first-note.md` or a page bundle such as `my-first-note/index.md` determines the public URL `/writing/my-first-note/`. Do not add a frontmatter slug. Studio creates page bundles by default so post-local media can be managed alongside the post; standalone files remain supported when explicitly selected.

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

## Markdown extensions

The Portfolio supports standard Markdown first. A small compatibility layer also supports these block directives:

### Image grids

Use a grid to group related images. The `columns` value accepts an integer and is clamped between one and four (default `2`); `aspect` accepts a positive numeric ratio (default `16/9`); `fit` accepts `contain`, `cover`, `fill`, `none`, or `scale-down` (default `contain`).

```md
:::grid{columns="3" aspect="16/9" fit="cover"}
![First chart](/images/example/first.webp)
![Second chart](/images/example/second.webp)
![Third chart](/images/example/third.webp)
:::
```

### Callouts

Supported callout types are `tip`, `note`, `warning`, and `danger`.

```md
:::tip
A useful piece of advice.
:::
```

Unsupported or unclosed directives are left as authored rather than silently deleting content. More complex legacy components (tabs, interactive embeds, math, Mermaid, and collapsible panels) remain future compatibility work and should be added when migrated content needs them.

## Publishing behavior

- Production discovery must use `getPublishedPosts`; it excludes drafts and future-dated entries.
- `featured` and `pinned` are independent. A post may be either, both, or neither.
- Archive ordering uses pinned-first, then newest `publishedAt`.
- Category and tag comparisons use normalized keys, so capitalization and spacing differences do not create duplicate taxonomy routes.
- Drafts must not appear in public pages, feeds, search indexes, or sitemaps.

## Media

Place public media in `public/images/` and reference it relative to that directory, such as `coverImage: "writing/example.jpg"`. Studio's page-bundle workflow stores post-local media under `public/images/<post-slug>/` and inserts root-relative paths such as `/images/<post-slug>/cover.webp`. Use `getCoverMedia` to resolve a safe source and its alt text. Unsafe traversal and remote/data URLs are rejected; posts without a valid cover use the shared designed fallback illustration.

## Tests

Run `npm test` to exercise filename-derived URLs, taxonomy normalization, publication filtering, archive sorting, reading time, related posts, media safety, schema validation, and legacy Markdown directive conversion.
