import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const script = new URL('../scripts/performance-baseline-summary.mjs', import.meta.url).pathname;

test('performance summary fails when no Lighthouse reports exist', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'ibnulab-lighthouse-empty-'));
  try {
    const result = spawnSync(process.execPath, [script, directory], { encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.match(result.stdout, /No Lighthouse JSON reports/);
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('performance summary includes LCP phase and element diagnostics', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'ibnulab-lighthouse-valid-'));
  try {
    const report = { categories: { performance: { score: 0.9 } }, audits: {
      'largest-contentful-paint': { numericValue: 2400 },
      'lcp-breakdown-insight': { details: { items: [{ items: [{ phase: 'render delay', duration: 700 }] }] } },
      'largest-contentful-paint-element': { details: { items: [{ node: { nodeLabel: 'img.hero-artwork' } }] } },
    } };
    await writeFile(path.join(directory, 'mobile-1-_.json'), JSON.stringify(report));
    const result = spawnSync(process.execPath, [script, directory], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /render delay: 700 ms/);
    assert.match(result.stdout, /img\.hero-artwork/);
  } finally { await rm(directory, { recursive: true, force: true }); }
});
