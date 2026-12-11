# Portfolio Content Model and Studio Integration Contract

**Status:** Current implementation contract — Portfolio v1.

## 1. Product boundaries

- Ibnulab Portfolio is the website and source of truth for the published content model.
- The website builds and deploys independently; Ibnulab Studio is optional and is not a runtime or build dependency.
- Studio publishes to `ibrasyad/ibnulab-portfolio` through its server-side GitHub integration and pending-branch workflow.
- The supported content collections are **Posts** and **Pages** only.
- There are no Series or Moments collections, routes, publishing APIs, or authoring workflows in the active product.
- Historical metadata may remain in migrated Markdown. It is not automatically a supported Portfolio feature.

## 2. Content collections

### Posts

Projects, case studies, technical write-ups, notes, and articles share one post collection and one detail route:

`/writing/<filename-derived-slug>/`

Posts live under `src/content/posts/` as Markdown (`.md`) by default. MDX (`.mdx`) is supported where a post genuinely needs it. Studio creates page bundles by default at `src/content/posts/<slug>/index.md` (or `index.mdx` when MDX is selected) so post-local media is available; standalone files such as `src/content/posts/<slug>.md` remain an explicit option. The filename/path still determines identity.

The current Astro schema in `src/content/schema.mjs` is authoritative:

| Field | Contract |
|---|---|
| `title` | Required, trimmed non-empty string, maximum 160 characters. |
| `description` | Required, trimmed non-empty string, maximum 320 characters. Studio may generate an excerpt when the source omits it. |
| `publishedAt` | Optional date; required when `draft: false`. |
| `updatedAt` | Optional date; cannot precede `publishedAt`. |
| `draft` | Boolean, defaults to `false`. Production discovery surfaces exclude drafts. |
| `featured` | Boolean, defaults to `false`; controls homepage featured eligibility. |
| `pinned` | Boolean, defaults to `false`; controls priority in supported listings. |
| `type` | `article`, `note`, or `project`; defaults to `article`. |
| `category` | Required non-empty string in Portfolio content. Studio supplies `Uncategorized` when absent. |
| `tags` | Array of non-empty strings; defaults to an empty array. |
| `coverImage` | Optional image path. |
| `coverAlt` | Required whenever `coverImage` is present. |
| `readingTime` | Optional positive integer. |

The schema currently permits unknown frontmatter keys through Zod passthrough. Unknown keys do not affect Portfolio rendering or routing. Studio's adapter reports metadata it does not map and must preserve the original source Markdown during an edit/publish round trip.

### Pages

Pages live under `src/content/pages/` as Markdown. The current page schema supports:

- `title`: required non-empty string, maximum 120 characters.
- `description`: required non-empty string, maximum 320 characters.
- `draft`: Boolean, defaults to `false`.
- `updatedAt`: optional date.

About and Contact are static pages, not Posts. Keep their content separate from layout code and from the post collection.

## 3. Filename, media, and URL rules

- The post filename or page-bundle directory determines the slug. Do not add a second frontmatter slug.
- Do not use custom permalink overrides in the active Portfolio content model.
- Store post media under `public/images/<post-slug>/`.
- Keep meaningful alternative text with cover images and inline Markdown images.
- Use root-relative public paths in content, for example `/images/my-post/cover.webp`.
- A missing optional cover uses the shared designed fallback; a supplied cover must have alt text.
- Preserve legacy URL redirects in `public/_redirects` when a migrated URL changes.

## 4. Studio adapter behavior

The pure adapter in `src/lib/studio-adapter.mjs` maps Studio source metadata into the current Portfolio schema. It does not call Studio APIs, GitHub, or Cloudflare.

Supported source aliases include:

| Studio/source field | Portfolio field |
|---|---|
| `published`, `pubDate` | `publishedAt` |
| `updated`, `updatedDate` | `updatedAt` |
| `image`, `cover.image`, `coverImage` | `coverImage` |
| `imageAlt`, `cover.alt`, `coverAlt` | `coverAlt` |
| `featured` | `featured` |
| `pinned` | `pinned` |

The adapter validates real calendar dates, required publication dates for non-drafts, date ordering, cover alt text, Boolean flags, supported post types, and safe filename-derived paths. Unsupported post types fall back to `article` with a warning.

The adapter must never mutate or serialize away the original source Markdown. The publishing layer retains the complete original frontmatter and body, even when Portfolio does not consume every field. Unsupported keys are reported in `unknownFields` and warnings so authors can distinguish preserved legacy metadata from active features.

Legacy aliases are retained only where they help read and edit migrated content. They do not create a second publishing target or require the old website to remain operational.

## 5. Markdown and preview compatibility

- Markdown is the default authoring format.
- The current shared Portfolio-specific extensions include callout directives (`tip`, `note`, `warning`, `danger`) and responsive image-grid directives.
- Studio's preview implements a safe static subset. It must not execute arbitrary MDX, client-side components, or untrusted scripts.
- Source values for image-grid fit modes are preserved; the Studio preview is not a pixel-perfect simulator of every fit mode. Confirm final presentation on the built Portfolio site.
- Unsupported directives should remain visible as source or degrade safely; do not invent Shirone-only renderers for features Portfolio does not support.

## 6. Publishing workflow and independence

- Studio's server-side Worker writes to the configured Portfolio repository and pending branch. Credentials remain in Worker secrets, never browser configuration.
- Publishing changes are reviewed through the repository's pull-request workflow before production updates.
- Shared post media is stored with the post under `public/images/<post-slug>/`.
- Portfolio does not call Studio. A Studio outage must not prevent the website from building or serving.
- Keep the active Studio workspace limited to Dashboard, Posts, Media, Publishing, and Settings.

## 7. Explicitly unsupported or retired metadata

The following are not active Portfolio features and must not be represented as supported editor controls or publishing APIs:

- Series and `seriesOrder`.
- Moments, Moment mood/location metadata, and Moment-specific media libraries.
- Password-protected/encrypted posts.
- Per-post comment controls or a comment backend.
- Custom aliases/permalinks and manual previous/next navigation overrides.
- Shirone-specific components, collections, routes, and publishing targets.
- Legacy `lang`, `language`, `toc`, and `relatedPosts` values are not currently mapped into Portfolio behavior; preserve them in source when present and report them as unsupported metadata.

This list describes the active Portfolio contract, not a deletion instruction for historical content. Do not bulk-delete old frontmatter or repository files merely because Portfolio does not consume them.

## 8. Acceptance checks

A Studio-to-Portfolio publishing change is acceptable when:

1. A representative Post can be created or edited in Studio.
2. Featured and Pinned load, save, and reload independently.
3. Unknown frontmatter remains intact after supported fields are edited.
4. Uploaded media is stored under the correct post folder and resolves in preview and production.
5. The Portfolio production build succeeds and renders the post correctly.
6. Drafts remain excluded from production archive, homepage, feed, sitemap, and search output.
7. Portfolio remains buildable and deployable without Studio.
