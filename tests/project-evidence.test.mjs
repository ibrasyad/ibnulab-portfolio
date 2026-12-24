import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readPost = (filename) => readFile(new URL('../src/content/posts/' + filename, import.meta.url), 'utf8');

function extractExternalUrls(markdown) {
  return [...markdown.matchAll(/https?:\/\/[^\s)"'<>]+/g)]
    .map(([url]) => url.replace(/[.,;]+$/, ''));
}

test('public project case studies retain their primary evidence destinations', async () => {
  const cases = [
    {
      file: '2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice.md',
      resources: [
        ['live simulator', 'https://sim.ibnulab.com/'],
        ['source repository', 'https://github.com/ibrasyad/grocerylab-simulator'],
      ],
    },
    {
      file: '2025-11-20-gold-price-tracker.md',
      resources: [
        ['source repository', 'https://github.com/ibrasyad/galeri24-mining'],
        ['public dataset', 'https://docs.google.com/spreadsheets/d/1BCR_IbhFWSIR1faz9UJXItLHSOicaSWofymvDCSuq_E/'],
        ['interactive dashboard', 'https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/'],
      ],
    },
    {
      file: '2025-10-06-customer-growth-through-profiling.md',
      resources: [
        ['full analysis presentation', 'https://docs.google.com/presentation/d/1G_4Q6J5wm3tIFckUGJes5LKb_MupIr_t71eNmy4eQmM/'],
      ],
    },
    {
      file: '2025-10-06-passenger-satisfaction-analysis.md',
      resources: [
        ['project presentation', 'https://www.canva.com/design/DAFBZzawX7Y/'],
      ],
    },
    {
      file: '2025-10-06-meloneats-recipe-finder.md',
      resources: [
        ['live application', 'https://meloneats.streamlit.app/'],
      ],
    },
  ];

  for (const project of cases) {
    const content = await readPost(project.file);
    const urls = extractExternalUrls(content);
    assert.ok(urls.length > 0, project.file + ' should retain at least one external evidence link');

    for (const [kind, expected] of project.resources) {
      assert.ok(
        urls.some((url) => url.startsWith(expected)),
        project.file + ' is missing its ' + kind + ' destination (' + expected + ')',
      );
    }

    for (const url of urls) {
      assert.equal(new URL(url).protocol, 'https:', project.file + ' contains a non-HTTPS external link: ' + url);
    }
  }
});

test('project case studies keep modeled outcomes distinct from measured results', async () => {
  const [customer, passenger] = await Promise.all([
    readPost('2025-10-06-customer-growth-through-profiling.md'),
    readPost('2025-10-06-passenger-satisfaction-analysis.md'),
  ]);

  assert.match(customer, /modeled projections from the analysis—not measured results from campaigns/i);
  assert.match(passenger, /recommendations from the survey analysis, rather than evidence that subsequent service changes were implemented/i);
});

test('GroceryLab and Gold Tracker state their data boundaries and collection limitations', async () => {
  const [groceryLab, goldTracker] = await Promise.all([
    readPost('2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice.md'),
    readPost('2025-11-20-gold-price-tracker.md'),
  ]);

  assert.match(groceryLab, /All generated records are synthetic/i);
  assert.match(goldTracker, /noon as the collection time/i);
  assert.match(goldTracker, /not a claim about when Galeri 24 updates its website/i);
  assert.match(goldTracker, /not guaranteed to match the price offered in a store or at the moment of purchase/i);
});
