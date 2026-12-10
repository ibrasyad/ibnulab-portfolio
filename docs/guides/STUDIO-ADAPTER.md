# Ibnulab Studio adapter

This module is the explicit boundary between Studio/Shirone post frontmatter and
the portfolio's Astro post schema. It has no network, GitHub, Cloudflare, or
Studio runtime dependency.

## Supported mapping

| Studio/Shirone source | Portfolio field | Behavior |
|---|---|---|
| `title` | `title` | Required, trimmed |
| `description` | `description` | Preserved; generated from Markdown body when absent |
| `published`, `publishedAt`, `pubDate` | `publishedAt` | Date-only `YYYY-MM-DD`; required unless draft |
| `updated`, `updatedAt`, `updatedDate` | `updatedAt` | Date-only; cannot precede publication |
| `draft` | `draft` | Boolean; defaults to false |
| `featured`, `pinned` | same | Independent Booleans |
| `category`, `tags` | same | Missing category becomes `Uncategorized`; tags default empty |
| `cover.image`, `image`, `coverImage` | `coverImage` | Explicit precedence, source path retained |
| `cover.alt`, `coverAlt`, `imageAlt` | `coverAlt` | Required whenever a cover image exists |
| `type` | `type` | `article`, `note`, `project`; unsupported values safely fall back to article with warning |
| `readingTime` | `readingTime` | Positive integer only |

The filename remains the post identity. A safe `src/content/posts/<slug>.md`
or `src/content/posts/<slug>/index.md` path produces the slug; frontmatter
cannot override it.

## Unknown metadata and loss prevention

The adapter does not rewrite source Markdown or mutate frontmatter. It returns
`unknownFields` and a warning for metadata outside the portfolio's recognized
contract. A publishing integration must retain the original source frontmatter
and body when writing the target file; it must not serialize only the mapped
`data` object. Unknown metadata is therefore preserved in source even though
the portfolio does not consume it.

## Publishing target

Studio's existing Worker already supports a configurable GitHub destination
through its server-side `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`,
`STUDIO_PENDING_BRANCH`, and `CONTENT_TARGET=portfolio` environment variables. To keep the current Shirone
installation untouched, connect a separate Studio deployment/configuration to
`ibrasyad/ibnulab-portfolio` with production branch `main` and pending branch
`studio-pending`. Keep the GitHub token in the Worker secret store; never put
it in browser configuration. The portfolio does not call Studio and does not
need Studio to build or deploy.

In portfolio target mode, Studio maps legacy metadata on save, preserves
unrecognized frontmatter, and stores uploaded media under
`public/images/<post-slug>/`. Its editor preview resolves those assets through
the authenticated media endpoint. Keep the existing Shirone Studio deployment
on its current configuration; use a separate Worker deployment or environment
for the portfolio target.
