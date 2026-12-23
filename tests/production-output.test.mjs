import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { normalizeTaxonomy } from '../src/lib/content.mjs';

const dist = path.resolve('dist');

async function exists(file) {
  try {
    await readFile(path.join(dist, file));
    return true;
  } catch {
    return false;
  }
}

async function read(file) {
  return readFile(path.join(dist, file), 'utf8');
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  }));
  return files.flat();
}

test('production output contains the required public routes and discovery files', async () => {
  for (const file of [
    'index.html',
    'writing/index.html',
    'about/index.html',
    'contact/index.html',
    '404.html',
    'robots.txt',
    'rss.xml',
    'sitemap.xml',
    'search-index.json',
  ]) {
    assert.equal(await exists(file), true, `Expected dist/${file} to exist`);
  }
});

test('production discovery surfaces exclude drafts and future-dated content', async () => {
  const [searchIndex, feed, sitemap, robots] = await Promise.all([
    read('search-index.json'),
    read('rss.xml'),
    read('sitemap.xml'),
    read('robots.txt'),
  ]);

  const indexedPosts = JSON.parse(searchIndex);
  assert.ok(Array.isArray(indexedPosts));
  assert.ok(indexedPosts.length > 0);
  assert.equal(indexedPosts.some((post) => post.title === 'A future draft'), false);
  assert.equal(indexedPosts.some((post) => post.title === 'A scheduled post'), false);
  assert.equal(feed.includes('A future draft'), false);
  assert.equal(feed.includes('A scheduled post'), false);
  assert.equal(sitemap.includes('/writing/future-draft/'), false);
  assert.equal(sitemap.includes('/writing/scheduled-post/'), false);
  assert.equal((await read('writing/index.html')).includes('A scheduled post'), false);
  assert.equal(await exists('writing/scheduled-post/index.html'), false);
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Sitemap: https://'));
});

test('writing archive renders the full collection and exposes enhanced pagination controls', async () => {
  const firstPage = await read('writing/index.html');
  const hasSecondPage = await exists('writing/page/2/index.html');
  const secondPage = hasSecondPage ? await read('writing/page/2/index.html') : '';

  assert.ok(firstPage.includes('data-archive-list'), 'Expected the complete archive list in static HTML');
  assert.ok(firstPage.includes('data-filter-pagination'), 'Expected client-side pagination controls');
  assert.ok(firstPage.includes('data-filter-category'), 'Expected the category filter control');
  assert.ok(firstPage.includes('data-filter-tags'), 'Expected the multi-tag filter control');
  if (hasSecondPage) {
    assert.ok(secondPage.includes('Page 2 of'), 'Expected the static page-two route to identify its page number');
    assert.ok(secondPage.includes('rel="prev"'), 'Expected the static page-two route to expose a previous-page link');
  } else {
    assert.ok(!firstPage.includes('href="/writing/page/2/"'), 'Do not link to a nonexistent second archive page');
  }
});

test('every published post is represented in the archive, search, RSS, sitemap, and its route', async () => {
  const [searchIndex, feed, sitemap] = await Promise.all([
    read('search-index.json'),
    read('rss.xml'),
    read('sitemap.xml'),
  ]);
  const posts = JSON.parse(searchIndex);
  const pageDirectory = path.join(dist, 'writing', 'page');
  const pageFiles = await exists('writing/page/2/index.html') ? await walk(pageDirectory) : [];
  const archiveFiles = [
    path.join(dist, 'writing', 'index.html'),
    ...pageFiles.filter((file) => /^\d+\/index\.html$/.test(path.relative(pageDirectory, file).split(path.sep).join('/'))),
  ];

  const archiveHtml = (await Promise.all(archiveFiles.map((file) => readFile(file, 'utf8')))).join('\n');

  assert.ok(posts.length > 0, 'Expected at least one published post in the search index');
  assert.ok(archiveFiles.length > 0, 'Expected generated Writing archive pages');

  const postUrls = posts.map((post) => post.url);
  assert.equal(
    new Set(postUrls).size,
    postUrls.length,
    'Every published post must have a unique canonical URL in the search index',
  );

  for (const post of posts) {
    const url = new URL(post.url, 'https://ibnulab.com').href;
    const route = post.url.split('/').filter(Boolean).join('/');
    const archiveLink = `href="${post.url}"`;

    assert.equal(await exists(`${route}/index.html`), true, `Expected a generated route for ${post.title}`);
    const articleHtml = await read(`${route}/index.html`);
    assert.ok(
      articleHtml.includes(`<link rel="canonical" href="${url}"`),
      `Expected ${post.title} to declare its own canonical URL (${url})`,
    );
    assert.ok(articleHtml.includes('"@type":"BreadcrumbList"'), `Expected ${post.title} to expose article breadcrumbs`);
    assert.ok(articleHtml.includes('"name":"M. Ibnu Rasyad"'), `Expected ${post.title} to identify its author in structured data`);
    assert.ok(articleHtml.includes('"sameAs":["https://www.linkedin.com/in/ibnu-rasyad/","https://github.com/ibrasyad"]'), `Expected ${post.title} to link the author's verified profiles`);
    assert.ok(archiveHtml.includes(archiveLink), `Expected a Writing archive page to link to ${post.title}`);
    assert.ok(feed.includes(url), `Expected RSS to include ${post.title}`);
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `Expected sitemap to include ${post.title}`);
  }
});

test('article category and tag links resolve to their generated archive routes', async () => {
  const searchIndex = JSON.parse(await read('search-index.json'));
  const taxonomyLinks = new Set();

  for (const post of searchIndex) {
    const route = post.url.split('/').filter(Boolean).join('/');
    const html = await read(`${route}/index.html`);
    for (const match of html.matchAll(/href="(\/writing\/(?:category|tag)\/[^"]+\/)"/g)) {
      taxonomyLinks.add(match[1]);
    }
  }

  assert.ok(taxonomyLinks.size > 0, 'Expected published articles to link to taxonomy archives');

  for (const url of taxonomyLinks) {
    const route = url.split('/').filter(Boolean).join('/');
    assert.equal(await exists(`${route}/index.html`), true, `Expected taxonomy link ${url} to resolve`);
  }
});

test('migrated MelonEats article image has descriptive alternative text', async () => {
  const html = await read('writing/2025-10-06-meloneats-recipe-finder/index.html');
  assert.match(
    html,
    /<img\b[^>]*alt="MelonEats - Recipe Finder"[^>]*>/,
    'Expected the MelonEats image to expose its descriptive alt text',
  );
});

test('About and Contact routes render their editable Pages collection content', async () => {
  const [about, contact] = await Promise.all([
    read('about/index.html'),
    read('contact/index.html'),
  ]);

  assert.ok(about.includes("M. Ibnu Rasyad"));
  assert.ok(about.includes('data analyst and tech educator'));
  assert.ok(about.includes('PT Health Today Indonesia'));
  assert.match(about, /more than(?:\s|<[^>]+>)*500 students/);
  assert.ok(about.includes('MelonEats, a recipe finder'));
  assert.ok(contact.includes('glad to hear from you'));
  assert.ok(contact.includes('data and automation'));
  assert.ok(!contact.includes('Have a question, an idea to share, or just want to say hello?'));
});

test('homepage About preview and footer RSS link follow the editorial layout', async () => {
  const html = await read('index.html');
  assert.ok(html.includes('A little more about me.'));
  assert.ok(html.includes('Learn more about me'));
  assert.ok(html.includes('class="about"'));
  assert.ok(html.includes('href="/rss.xml"'));
  assert.ok(html.includes('aria-label="RSS feed"'));
});

test('Gold Price Tracker article embeds its dashboard with an accessible direct-open fallback', async () => {
  const html = await read('writing/2025-11-20-gold-price-tracker/index.html');
  assert.ok(html.includes('title="Gold Price Tracker — Galeri 24 price history dashboard"'));
  assert.ok(html.includes('https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/page/p_ncx16zw10d'));
  assert.ok(html.includes('open the Gold Price Tracker directly in Looker Studio'));
  assert.ok(html.includes('class="dashboard-embed"'));
});

test('priority case studies explain their dataset context and distinguish projections from measured outcomes', async () => {
  const customer = await read('writing/2025-10-06-customer-growth-through-profiling/index.html');
  assert.ok(customer.includes('public TheLook Ecommerce dataset'));
  assert.ok(customer.includes('modeled projections from the analysis'));
  assert.ok(customer.includes('not measured results from campaigns'));

  const passenger = await read('writing/2025-10-06-passenger-satisfaction-analysis/index.html');
  assert.ok(passenger.includes('Revo Air passenger survey data'));
  assert.ok(passenger.includes('Passenger satisfaction analysis for Revo Air'));
});

test('recently unpublished learning and project drafts stay out of production routes', async () => {
  for (const slug of ['learning-in-public', 'quiet-project']) {
    assert.equal(await exists(`writing/${slug}/index.html`), false, `Draft route ${slug} must not be generated`);
  }
});

test('Project category consolidates legacy Projects entries into one archive', async () => {
  assert.equal(await exists('writing/category/project/index.html'), true);
  assert.equal(await exists('writing/category/projects/index.html'), false);

  const projectArchive = await read('writing/category/project/index.html');
  assert.equal(projectArchive.includes('A quiet project in progress'), false, 'Draft project content must not appear in the public archive');
  assert.ok(projectArchive.includes('Comment System in Static Website Like Hugo'));
});

test('the unpublished Studio testbench stays out of public discovery and routes', async () => {
  const posts = JSON.parse(await read('search-index.json'));
  assert.equal(posts.some((post) => post.url === '/writing/testing-new-post/'), false);
  assert.equal(await exists('writing/testing-new-post/index.html'), false);
});

const migratedPostSlugs = [
  '2025-10-06-comment-system-in-static-website-like-hugo',
  '2025-10-06-customer-growth-through-profiling',
  '2025-10-06-guest-speaker-revou-masterclass-data-analytics',
  '2025-10-06-meloneats-recipe-finder',
  '2025-10-06-passenger-satisfaction-analysis',
  '2025-10-06-welcome-to-my-world',
  '2025-11-20-gold-price-tracker',
  '2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice',
];

const migratedAssets = [
  '2025-10-06-comment-system-in-static-website-like-hugo/cover comment.png',
  '2025-10-06-customer-growth-through-profiling/cover profiling.jpg',
  '2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png',
  '2025-10-06-meloneats-recipe-finder/cover meloneats.png',
  '2025-10-06-passenger-satisfaction-analysis/average-score.webp',
  '2025-10-06-passenger-satisfaction-analysis/clustering-result.webp',
  '2025-10-06-passenger-satisfaction-analysis/correlation-score.webp',
  '2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg',
  '2025-10-06-passenger-satisfaction-analysis/current-situation-passenger.webp',
  '2025-10-06-welcome-to-my-world/cover.jpg',
  '2025-11-20-gold-price-tracker/screenshot-2025-11-20-145215.png',
  '2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice/pasted-image-1783568863550.png',
];

test('all migrated posts generate their public routes and canonical URLs', async () => {
  for (const slug of migratedPostSlugs) {
    const route = `writing/${slug}/index.html`;
    assert.equal(await exists(route), true, `Expected migrated route dist/${route}`);
    const html = await read(route);
    assert.ok(
      html.includes(`<link rel="canonical" href="https://ibnulab.com/writing/${slug}/"`),
      `Expected production canonical URL for ${slug}`,
    );
  }
});

test('all migrated cover and inline image assets are copied to production output', async () => {
  for (const asset of migratedAssets) {
    assert.equal(await exists(`images/${asset}`), true, `Expected migrated asset dist/images/${asset}`);
  }
});

test('all migrated legacy post URLs retain their permanent redirects', async () => {
  const redirects = await read('_redirects');
  for (const slug of migratedPostSlugs) {
    assert.ok(
      redirects.includes(`/posts/${slug}/ /writing/${slug}/ 301`),
      `Expected a 301 redirect for legacy post ${slug}`,
    );
  }
});

test('generated HTML includes canonical and social metadata', async () => {
  const html = await read('index.html');
  assert.ok(html.includes('<link rel="canonical" href="https://ibnulab.com/"'));
  assert.ok(html.includes('property="og:title"'));
  assert.ok(html.includes('name="twitter:card"'));
  assert.ok(html.includes('application/ld+json'));
});

test('article structured data emits dateModified only for posts with updatedAt', async () => {
  const [updatedHtml, neverUpdatedHtml] = await Promise.all([
    read('writing/2025-11-20-gold-price-tracker/index.html'),
    read('writing/2025-10-06-guest-speaker-revou-masterclass-data-analytics/index.html'),
  ]);
  const parseArticle = (html, label) => {
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, `Expected structured data for ${label}`);
    return JSON.parse(match[1]);
  };
  const articleEntity = (data) => data['@graph'].find((entity) => entity['@type'] === 'Article');
  const updated = articleEntity(parseArticle(updatedHtml, 'Gold Price Tracker'));
  const neverUpdated = articleEntity(parseArticle(neverUpdatedHtml, 'Guest Speaker'));

  assert.ok(updated, 'Expected an Article entity in the structured-data graph');
  assert.ok(neverUpdated, 'Expected an Article entity in the structured-data graph');
  assert.equal(updated.datePublished, new Date('2026-01-28').toISOString());
  assert.equal(updated.dateModified, new Date('2026-12-16').toISOString());
  assert.equal(neverUpdated.datePublished, new Date('2025-06-17').toISOString());
  assert.equal(Object.hasOwn(neverUpdated, 'dateModified'), false);

  for (const html of [updatedHtml, neverUpdatedHtml]) {
    const graph = parseArticle(html, 'article');
    assert.ok(graph['@graph'].some((entity) => entity['@type'] === 'BreadcrumbList'), 'Expected BreadcrumbList as a separate graph entity');
    assert.ok(!graph['@graph'].find((entity) => entity['@type'] === 'Article')?.breadcrumb, 'Article must not contain an unsupported breadcrumb property');
  }
});

test('draft-only source text does not leak into generated public files', async () => {
  const files = await walk(dist);
  const publicText = (await Promise.all(files.map(async (file) => {
    if (!['.html', '.json', '.xml', '.txt'].includes(path.extname(file))) return '';
    return readFile(file, 'utf8');
  }))).join('\n');

  assert.equal(publicText.includes('This content is intentionally not public.'), false);
  assert.equal(publicText.includes('SCHEDULED_POST_PRIVATE_SENTINEL'), false);
});

test('unpublished Studio testbench content does not leak into production output', async () => {
  const files = await walk(dist);
  const publicText = (await Promise.all(files.map(async (file) => {
    if (!['.html', '.json', '.xml', '.txt'].includes(path.extname(file))) return '';
    return readFile(file, 'utf8');
  }))).join('\\n');
  assert.equal(publicText.includes('Lorem ipsum dolor sit amet, consectetur adipiscing elit'), false);
  assert.equal(publicText.includes('testing new post'), false);
});

test('unpublished MDX content stays out of production discovery surfaces', async () => {
  const archive = await read('writing/index.html');
  assert.equal(archive.includes('A small note about curiosity'), false);
  assert.equal(archive.includes('/writing/a-small-note/'), false);
  assert.equal(await exists('writing/a-small-note/index.html'), false);
  const [searchIndex, feed, sitemap] = await Promise.all([read('search-index.json'), read('rss.xml'), read('sitemap.xml')]);
  assert.equal(JSON.parse(searchIndex).some((post) => post.url === '/writing/a-small-note/'), false);
  assert.equal(feed.includes('/writing/a-small-note/'), false);
  assert.equal(sitemap.includes('/writing/a-small-note/'), false);
});

test('all generated same-site links and asset references resolve in production output', async () => {
  const files = await walk(dist);
  const filePaths = new Set(files.map((file) => path.relative(dist, file).split(path.sep).join('/')));
  const htmlFiles = files.filter((file) => path.extname(file) === '.html');
  const references = [];

  for (const file of htmlFiles) {
    const relativeFile = path.relative(dist, file).split(path.sep).join('/');
    const pagePath = relativeFile === 'index.html'
      ? '/'
      : relativeFile.endsWith('/index.html')
        ? `/${relativeFile.slice(0, -'index.html'.length)}`
        : `/${relativeFile}`;
    const html = await readFile(file, 'utf8');
    const attribute = /<(?:a|link|script|img|source)\b[^>]*?\b(href|src)=(?:"([^"]+)"|'([^']+)')[^>]*>/gi;
    let match;

    while ((match = attribute.exec(html))) {
      const value = match[2] ?? match[3];
      if (match[0].startsWith('<link') && /\brel=["']canonical["']/i.test(match[0])) continue;
      if (!value || value.startsWith('#') || /^(?:data:|mailto:|tel:|javascript:)/i.test(value)) continue;

      let url;
      try {
        url = new URL(value, `https://ibnulab.com${pagePath}`);
      } catch {
        assert.fail(`Invalid URL "${value}" in dist/${relativeFile}`);
      }
      if (url.origin !== 'https://ibnulab.com' || url.pathname.startsWith('/cf-fonts/')) continue;

      let pathname;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        assert.fail(`Invalid URL encoding in "${value}" in dist/${relativeFile}`);
      }
      let target = pathname.replace(/^\/+/, '');
      if (!target || target.endsWith('/')) target += 'index.html';
      else if (!path.posix.extname(target)) target += '/index.html';

      references.push({ source: value, page: relativeFile, target });
    }
  }

  assert.ok(references.length > 0, 'Expected generated HTML to contain same-site links or asset references');

  for (const reference of references) {
    assert.equal(
      filePaths.has(reference.target),
      true,
      `Expected "${reference.source}" in dist/${reference.page} to resolve to dist/${reference.target}`,
    );
  }
});

test('every rendered image exposes an alt attribute', async () => {
  const htmlFiles = (await walk(dist)).filter((file) => path.extname(file) === '.html');
  let imageCount = 0;

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const images = html.match(/<img\b[^>]*>/gi) ?? [];
    imageCount += images.length;

    for (const image of images) {
      assert.match(
        image,
        /\balt=(?:"[^"]*"|'[^']*')/i,
        `Expected every rendered image in ${path.relative(dist, file)} to include an alt attribute: ${image}`,
      );
    }
  }

  assert.ok(imageCount > 0, 'Expected generated pages to contain rendered images');
});

test('every rendered local image reference resolves to a production asset', async () => {
  const htmlFiles = (await walk(dist)).filter((file) => path.extname(file) === '.html');
  const imageReferences = [];

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const imageTag = /<img\b[^>]*\bsrc=(?:"([^"]+)"|'([^']+)')/gi;
    let match;

    while ((match = imageTag.exec(html))) {
      const source = match[1] ?? match[2];
      const pathname = new URL(source, 'https://ibnulab.com').pathname;
      if (!pathname.startsWith('/images/') && !pathname.startsWith('/uploads/')) continue;

      const assetPath = decodeURIComponent(pathname).replace(/^\/+/, '');
      imageReferences.push({ file, source, assetPath });
    }
  }

  assert.ok(imageReferences.length > 0, 'Expected generated pages to contain local image references');

  for (const reference of imageReferences) {
    assert.equal(
      await exists(reference.assetPath),
      true,
      `Expected ${reference.source} in ${path.relative(dist, reference.file)} to resolve to dist/${reference.assetPath}`,
    );
  }
});

test('main Writing archive exposes exactly the published search-index post URL set', async () => {
  const indexedUrls = JSON.parse(await read('search-index.json')).map((post) => post.url);
  const archiveHtml = await read('writing/index.html');
  const archiveRows = [...archiveHtml.matchAll(/<article\b[^>]*class="[^"]*post-row[^"]*"[^>]*>([\s\S]*?)<\/article>/g)];
  const archiveUrls = archiveRows.map((match) => {
    const link = match[1].match(/href="(\/writing\/[^"]+\/)"/);
    assert.ok(link, 'Every Writing archive row must link to a post');
    return link[1];
  });

  assert.equal(new Set(archiveUrls).size, archiveUrls.length, 'The main Writing archive must not duplicate post entries');
  assert.deepEqual(
    [...archiveUrls].sort(),
    [...indexedUrls].sort(),
    'The main Writing archive must contain exactly the published search-index posts',
  );
});

test('search index, RSS, and sitemap expose the same published post URL set', async () => {
  const [searchIndex, feed, sitemap] = await Promise.all([
    read('search-index.json'),
    read('rss.xml'),
    read('sitemap.xml'),
  ]);
  const indexedUrls = JSON.parse(searchIndex).map((post) => post.url);
  const rssUrls = [...feed.matchAll(/<guid\s+isPermaLink="true">([^<]+)<\/guid>/g)].map((match) => new URL(match[1]).pathname);
  const sitemapUrls = [...sitemap.matchAll(/<loc>(https:\/\/ibnulab\.com\/writing\/[^<]*)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .filter((pathname) => pathname !== '/writing/' && !/^\/writing\/(?:category|tag|page)\//.test(pathname));

  for (const [name, urls] of [['search index', indexedUrls], ['RSS', rssUrls], ['sitemap', sitemapUrls]]) {
    assert.equal(new Set(urls).size, urls.length, `Expected ${name} to contain no duplicate post URLs`);
  }

  const expected = [...indexedUrls].sort();
  assert.deepEqual([...rssUrls].sort(), expected, 'RSS must contain exactly the published search-index posts');
  assert.deepEqual([...sitemapUrls].sort(), expected, 'Sitemap must contain exactly the published search-index posts');
});


test('legacy Projects category URL redirects permanently to the canonical Project archive', async () => {
  const redirects = await read('_redirects');
  assert.ok(redirects.includes('/writing/category/projects/ /writing/category/project/ 301'));
});

test('homepage featured writing places its cover before editorial text', async () => {
  const html = await read('index.html');
  const feature = html.match(/<a class="feature[^"]*"[^>]*>([\s\S]*?)<\/a>/);
  assert.ok(feature, 'Expected the homepage featured-writing link');
  const imageIndex = feature[1].indexOf('<img');
  const textIndex = feature[1].indexOf('feature-meta');
  assert.ok(imageIndex >= 0, 'Expected the featured post cover image');
  assert.ok(textIndex >= 0, 'Expected featured editorial metadata');
  assert.ok(imageIndex < textIndex, 'Expected the featured cover to appear before the editorial text');
});

test('RSS entries are newest-first by publication date regardless of pinned status', async () => {
  const feed = await read('rss.xml');
  const dates = [...feed.matchAll(/<pubDate>([^<]+)<\/pubDate>/g)].map((match) => Date.parse(match[1]));
  assert.ok(dates.length > 1, 'Expected multiple RSS entries for ordering verification');
  assert.ok(dates.every(Number.isFinite), 'Every RSS publication date should parse');
  for (let index = 1; index < dates.length; index += 1) {
    assert.ok(dates[index - 1] >= dates[index], 'RSS entries must be ordered newest-first');
  }
});

test('sitemap contains every category, tag, and paginated archive with a self canonical', async () => {
  const [searchIndex, sitemap] = await Promise.all([read('search-index.json'), read('sitemap.xml')]);
  const posts = JSON.parse(searchIndex);
  const urls = [...sitemap.matchAll(/<loc>(https:\/\/ibnulab\.com[^<]*)<\/loc>/g)].map((match) => new URL(match[1]));
  const archiveUrls = urls.filter(({ pathname }) => pathname === '/writing/' || /^\/writing\/(?:page\/\d+\/|category\/|tag\/)/.test(pathname));
  const expected = new Set(['/writing/']);
  const counts = new Map();
  for (const post of posts) {
    const category = normalizeTaxonomy(post.category);
    const categoryKey = 'category:' + category;
    counts.set(categoryKey, (counts.get(categoryKey) ?? 0) + 1);
    expected.add('/writing/category/' + category + '/');
    for (const value of post.tags ?? []) {
      const tag = normalizeTaxonomy(value);
      const key = 'tag:' + tag;
      counts.set(key, (counts.get(key) ?? 0) + 1);
      expected.add('/writing/tag/' + tag + '/');
    }
  }
  for (const [key, count] of counts) {
    if (count <= 10) continue;
    const [type, slug] = key.split(':');
    for (let page = 2; page <= Math.ceil(count / 10); page += 1) {
      expected.add('/writing/' + type + '/' + slug + '/page/' + page + '/');
    }
  }
  for (let page = 2; page <= Math.ceil(posts.length / 10); page += 1) expected.add('/writing/page/' + page + '/');
  for (const pathname of expected) {
    assert.ok(urls.some((url) => url.pathname === pathname), 'Expected sitemap URL ' + pathname);
  }
  assert.ok(archiveUrls.length >= expected.size, 'Expected all archive routes to be represented in sitemap');
  for (const url of archiveUrls) {
    const route = url.pathname.replace(/^\/+|\/+$/g, '');
    const file = route ? route + '/index.html' : 'index.html';
    assert.equal(await exists(file), true, 'Expected generated archive route ' + url.pathname);
    const html = await read(file);
    assert.ok(html.includes('<link rel="canonical" href="' + url.href + '"'), 'Expected self canonical for ' + url.pathname);
  }
});

test('404 output declares its own canonical URL and is excluded from indexing', async () => {
  const [notFound, homepage] = await Promise.all([read('404.html'), read('index.html')]);
  assert.ok(notFound.includes('<link rel="canonical" href="https://ibnulab.com/404.html"'));
  assert.ok(notFound.includes('<meta name="robots" content="noindex,follow"'));
  assert.equal(homepage.includes('name="robots" content="noindex'), false);
});

test('article social metadata uses its cover image and descriptive alternative text', async () => {
  const posts = JSON.parse(await read('search-index.json'));
  const article = posts.find((post) => post.url !== '/writing/testing-new-post/');
  assert.ok(article, 'Expected a published article for social metadata verification');
  const route = article.url.split('/').filter(Boolean).join('/');
  const html = await read(route + '/index.html');
  assert.ok(html.includes('property="og:image"'), 'Expected article Open Graph image metadata');
  assert.ok(html.includes('property="og:image:alt"'), 'Expected descriptive Open Graph image alternative text');
  assert.ok(html.includes('name="twitter:image:alt"'), 'Expected descriptive Twitter image alternative text');
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
});

test('writing archive uses generated responsive WebP variants for large raster covers', async () => {
  const html = await read('writing/index.html');
  const image = html.match(/<img\b[^>]*srcset="([^"]*cover%20masterclass\.png\.480\.webp[^"]*)"[^>]*>/);
  assert.ok(image, 'Expected the large Masterclass cover to expose responsive WebP candidates');
  assert.ok(image[1].includes('480w'));
  assert.ok(image[1].includes('960w'));
  assert.equal(
    await exists('media/optimized/2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png.480.webp'),
    true,
    'Expected the generated 480px WebP variant in production output',
  );
  assert.equal(
    await exists('media/optimized/2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png.960.webp'),
    true,
    'Expected the generated 960px WebP variant in production output',
  );
});


test('article covers and inline Markdown images expose responsive sources and intrinsic dimensions', async () => {
  const html = await read('writing/2025-10-06-passenger-satisfaction-analysis/index.html');
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  const cover = images.find((image) => image.includes('src="/images/2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg"'));
  assert.ok(cover, 'Expected the passenger article cover');
  assert.ok(cover.includes('cover%20passenger.jpg.480.webp 480w'), 'Expected responsive cover candidates');
  assert.ok(cover.includes('width="') && cover.includes('height="'), 'Expected intrinsic cover dimensions');

  const inline = images.find((image) => image.includes('src="/images/2025-10-06-passenger-satisfaction-analysis/current-situation-passenger.webp"'));
  assert.ok(inline, 'Expected the passenger article inline image');
  assert.ok(inline.includes('current-situation-passenger.webp.480.webp 480w'), 'Expected responsive inline candidates');
  assert.ok(inline.includes('width="') && inline.includes('height="'), 'Expected intrinsic inline dimensions');

  for (const filename of ['average-score.webp', 'clustering-result.webp', 'correlation-score.webp']) {
    const chart = images.find((image) => image.includes(`src="/images/2025-10-06-passenger-satisfaction-analysis/${filename}"`));
    assert.ok(chart, `Expected the ${filename} chart image`);
    assert.ok(chart.includes(`${filename}.480.webp 480w`), `Expected responsive candidates for ${filename}`);
    assert.ok(chart.includes('width="') && chart.includes('height="'), `Expected intrinsic dimensions for ${filename}`);
  }

  const homepage = await read('index.html');
  const hero = [...homepage.matchAll(/<img\b[^>]*>/g)].map((match) => match[0])
    .find((image) => image.includes('src="/images/library/ibnulab-editorial-hero.webp"'));
  assert.ok(hero, 'Expected the homepage hero artwork');
  assert.ok(hero.includes('ibnulab-editorial-hero.webp.480.webp 480w'), 'Expected responsive hero candidates');
  assert.ok(hero.includes('width="') && hero.includes('height="'), 'Expected intrinsic hero dimensions');
});


test('homepage hero preload uses the same responsive candidates and sizing as its image', async () => {
  const html = await read('index.html');
  const preload = html.match(/<link\b(?=[^>]*\brel="preload")(?=[^>]*\bas="image")[^>]*>/)?.[0];
  assert.ok(preload, 'Expected the homepage hero image preload');
  assert.ok(preload.includes('imagesrcset='), 'Expected the preload to select from responsive image candidates');
  assert.ok(preload.includes('imagesizes="100vw"'), 'Expected preload sizing to match the hero image');
  assert.ok(preload.includes('ibnulab-editorial-hero.webp.480.webp 480w'));
  assert.ok(preload.includes('ibnulab-editorial-hero.webp.960.webp 960w'));
});

test('GroceryLab case study links readers to related portfolio projects', async () => {
  const html = await read('writing/2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice/index.html');
  for (const path of [
    '/writing/2025-11-20-gold-price-tracker/',
    '/writing/2025-10-06-customer-growth-through-profiling/',
    '/writing/2025-10-06-passenger-satisfaction-analysis/',
  ]) {
    assert.ok(html.includes(`href="${path}"`), `Expected GroceryLab to link to ${path}`);
  }
});


test('every generated document preserves its primary landmark and heading structure', async () => {
  const htmlFiles = (await walk(dist)).filter((file) => path.extname(file) === '.html');

  assert.ok(htmlFiles.length > 0, 'Expected generated HTML documents');

  for (const file of htmlFiles) {
    const relative = path.relative(dist, file);
    const html = await readFile(file, 'utf8');
    assert.match(html, /<html\b[^>]*\blang=["'][^"']+["']/i, `Expected a document language in ${relative}`);
    assert.equal((html.match(/<main\b/gi) ?? []).length, 1, `Expected exactly one main landmark in ${relative}`);
    assert.match(html, /<main\b[^>]*\bid=["']main-content["']/i, `Expected the shared main-content landmark in ${relative}`);
    assert.ok((html.match(/<h1\b/gi) ?? []).length >= 1, `Expected a primary page heading in ${relative}`);

    const ids = [...html.matchAll(/\bid=(["'])(.*?)\1/gi)].map((match) => match[2]);
    assert.equal(new Set(ids).size, ids.length, `Expected unique HTML IDs in ${relative}`);
  }
});

test('every local responsive image candidate resolves to a production asset', async () => {
  const htmlFiles = (await walk(dist)).filter((file) => path.extname(file) === '.html');
  const candidates = [];

  for (const file of htmlFiles) {
    const relative = path.relative(dist, file);
    const html = await readFile(file, 'utf8');
    const elements = html.match(/<(?:img|source|link)\b[^>]*>/gi) ?? [];

    for (const element of elements) {
      const attribute = element.match(/\b(?:srcset|imagesrcset)=(["'])(.*?)\1/i);
      if (!attribute) continue;

      for (const candidate of attribute[2].split(',')) {
        const source = candidate.trim().split(/\s+/)[0];
        if (!source) continue;

        let url;
        try {
          url = new URL(source, 'https://ibnulab.com/');
        } catch {
          assert.fail(`Invalid responsive image URL "${source}" in dist/${relative}`);
        }
        if (url.origin !== 'https://ibnulab.com') continue;
        const pathname = decodeURIComponent(url.pathname);
        if (!/^\/(?:images|media|uploads)\//.test(pathname)) continue;
        candidates.push({ source, file: relative, target: pathname.replace(/^\/+/, '') });
      }
    }
  }

  assert.ok(candidates.length > 0, 'Expected generated responsive image candidates');

  for (const candidate of candidates) {
    assert.equal(
      await exists(candidate.target),
      true,
      `Expected responsive image candidate "${candidate.source}" in dist/${candidate.file} to resolve to dist/${candidate.target}`,
    );
  }
});
