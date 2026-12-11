# Ibnulab Studio adapter

This guide documents the current Studio-to-Portfolio publishing boundary. The authoritative content model is [Content Model and Studio Integration Contract](../CONTENT-MODEL-AND-STUDIO-INTEGRATION.md).

## Responsibilities

- Convert supported Studio metadata into the Portfolio Post schema.
- Derive the post slug from a safe Markdown file path under `src/content/posts/`.
- Validate dates, draft state, type, category, tags, cover metadata, and independent `featured` / `pinned` flags.
- Preserve the original Markdown source, including frontmatter keys Portfolio does not consume.
- Report unsupported metadata rather than presenting it as an active Portfolio feature.
- Keep the Portfolio website buildable and deployable without Studio.

The adapter is a pure module. It has no network, GitHub, Cloudflare, or Studio runtime dependency.

## Source aliases

| Studio/source field | Portfolio field | Behavior |
|---|---|---|
| `publishedAt`, `published`, `pubDate` | `publishedAt` | Date-only; required for published posts. |
| `updatedAt`, `updated`, `updatedDate` | `updatedAt` | Date-only; cannot precede publication. |
| `coverImage`, `cover.image`, `image` | `coverImage` | Explicit precedence; source path retained. |
| `coverAlt`, `cover.alt`, `imageAlt` | `coverAlt` | Required whenever a cover image exists. |
| `featured` | `featured` | Boolean; defaults to false. |
| `pinned` | `pinned` | Boolean; defaults to false, independent of Featured. |

Other mapped fields follow the Portfolio schema: title, description, draft, type, category, tags, and optional reading time. See the full contract for limits and defaults.

## Unknown metadata and loss prevention

The adapter does not rewrite source Markdown or mutate frontmatter. It returns `unknownFields` and a warning for metadata outside its mapped contract. The publishing integration must retain the complete original source frontmatter and body; it must not serialize only the mapped `data` object.

Historical fields such as `series`, `seriesOrder`, `lang`, `toc`, and `relatedPosts` are not active Portfolio features. Preserve them if they exist in a source file, but do not expose them as supported controls or infer site behavior from them.

## Publishing target

Studio's Worker uses server-side configuration:

- `GITHUB_OWNER`
- `GITHUB_REPO`
- `GITHUB_BRANCH`
- `STUDIO_PENDING_BRANCH`
- `CONTENT_TARGET=portfolio`

Configure the active target to write to `ibrasyad/ibnulab-portfolio`, with production branch `main` and pending branch `studio-pending`. Keep the GitHub token in the Worker secret store; never put it in browser configuration.

In Portfolio target mode, Studio stores uploaded post media under `public/images/<post-slug>/`. The editor preview resolves these assets through the authenticated media endpoint. Changes are reviewed through the publishing pull request before they reach production.

Portfolio does not call Studio and does not need Studio to build or deploy. There is no active Shirone publishing target or dual-site compatibility mode.
