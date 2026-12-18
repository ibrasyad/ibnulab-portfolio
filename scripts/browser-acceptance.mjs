import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../.browser-test/package.json', import.meta.url));
const { chromium } = require('playwright');
const axeModule = require('@axe-core/playwright');
const AxeBuilder = axeModule.default ?? axeModule;

const origin = 'http://127.0.0.1:4321';
const server = spawn('node_modules/.bin/astro', ['preview', '--host', '127.0.0.1'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: process.env,
});
let serverOutput = '';
server.stdout.on('data', (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on('data', (chunk) => { serverOutput += chunk.toString(); });

let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) throw new Error(`Astro preview exited early:\n${serverOutput}`);
    try {
      const response = await fetch(origin);
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(500);
  }
  assert.equal(ready, true, `Astro preview did not become ready:\n${serverOutput}`);

  browser = await chromium.launch({ headless: true });
  const viewports = [
    { width: 320, height: 740 },
    { width: 375, height: 812 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1024, height: 900 },
    { width: 1440, height: 1000 },
  ];
  const routes = ['/', '/writing/', '/about/', '/contact/'];
  const failures = [];

  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    for (const route of routes) {
      const response = await page.goto(origin + route, { waitUntil: 'networkidle' });
      assert.equal(response?.status(), 200, `${route} should return HTTP 200 at ${viewport.width}px`);
      await page.locator('main#main-content').waitFor();
      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        mainCount: document.querySelectorAll('main').length,
        headingCount: document.querySelectorAll('h1').length,
      }));
      assert.equal(dimensions.mainCount, 1, `${route} should expose exactly one main landmark`);
      assert.ok(dimensions.headingCount >= 1, `${route} should expose a primary heading`);
      assert.ok(
        dimensions.documentWidth <= dimensions.viewportWidth + 1,
        `${route} overflows horizontally at ${viewport.width}px: ${JSON.stringify(dimensions)}`,
      );
    }
    await page.close();
    console.log(`Responsive routes passed at ${viewport.width}×${viewport.height}`);
  }

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(origin, { waitUntil: 'networkidle' });
  const menuButton = mobile.locator('.menu-trigger');
  await menuButton.click();
  assert.equal(await menuButton.getAttribute('aria-expanded'), 'true');
  await mobile.keyboard.press('Escape');
  assert.equal(await menuButton.getAttribute('aria-expanded'), 'false');
  assert.equal(await menuButton.evaluate((element) => element === document.activeElement), true);

  const searchButton = mobile.getByRole('button', { name: 'Open search' });
  await searchButton.click();
  const dialog = mobile.getByRole('dialog', { name: 'Search Ibnulab' });
  await dialog.waitFor({ state: 'visible' });
  const searchInput = mobile.getByRole('searchbox', { name: 'Search writing' });
  await searchInput.fill('gold price tracker');
  await dialog.getByRole('link', { name: /Gold Price Tracker/i }).waitFor();
  await mobile.getByRole('button', { name: 'Close search' }).click();
  assert.equal(await searchButton.evaluate((element) => element === document.activeElement), true);
  await mobile.close();
  console.log('Mobile navigation and search keyboard journeys passed');

  for (const route of ['/', '/writing/', '/about/', '/contact/']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    await page.goto(origin + route, { waitUntil: 'networkidle' });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter((violation) =>
      violation.impact === 'critical' || violation.impact === 'serious');
    if (serious.length) {
      failures.push({
        route,
        violations: serious.map(({ id, impact, description, nodes }) => ({
          id, impact, description, count: nodes.length,
          targets: nodes.slice(0, 5).map((node) => node.target),
        })),
      });
    }
    await context.close();
  }
  assert.deepEqual(failures, [], `Serious accessibility violations found:\n${JSON.stringify(failures, null, 2)}`);
  console.log('Automated WCAG 2.1 A/AA axe checks passed on primary routes');
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
