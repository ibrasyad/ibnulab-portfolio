import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { createRequire } from 'node:module';
import { CONTENT_SECURITY_POLICY } from './security-headers.mjs';

const require = createRequire(new URL('../.browser-test/package.json', import.meta.url));
const { chromium, firefox, webkit } = require('playwright');
const axeModule = require('@axe-core/playwright');
const AxeBuilder = axeModule.default ?? axeModule;

const origin = 'http://127.0.0.1:4321';
// The local preview is HTTP. Exclude upgrade-insecure-requests here so WebKit
// does not rewrite same-origin CSS and scripts to an unavailable HTTPS endpoint.
// The HTTPS preview smoke test still verifies the complete production policy.
const browserContentSecurityPolicy = CONTENT_SECURITY_POLICY
  .split(';')
  .filter((directive) => directive.trim() !== 'upgrade-insecure-requests')
  .join(';');
const engines = [
  ['Chromium', chromium],
  ['Firefox', firefox],
  ['WebKit', webkit],
];
const viewports = [
  { width: 320, height: 740 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1000 },
];
const routes = ['/', '/writing/', '/about/', '/contact/'];
const embeddedRoute = '/writing/2025-11-20-gold-price-tracker/';

const server = spawn('node_modules/.bin/astro', ['preview', '--host', '127.0.0.1'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: process.env,
});
let serverOutput = '';
server.stdout.on('data', (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on('data', (chunk) => { serverOutput += chunk.toString(); });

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

  for (const [engineName, browserType] of engines) {
    const browser = await browserType.launch({ headless: true });
    try {
      for (const viewport of viewports) {
        const page = await browser.newPage({ viewport });
        await page.route('**/*', async (route) => {
          const request = route.request();
          if (request.resourceType() !== 'document' || !request.url().startsWith(origin)) return route.continue();
          const response = await route.fetch();
          await route.fulfill({
            response,
            headers: { ...response.headers(), 'content-security-policy': browserContentSecurityPolicy },
          });
        });
        await page.addInitScript(() => {
          const violations = [];
          Object.defineProperty(window, '__ibnulabCspViolations', { value: violations });
          document.addEventListener('securitypolicyviolation', (event) => {
            violations.push({ directive: event.violatedDirective, blockedURI: event.blockedURI, disposition: event.disposition });
          });
          const shifts = [];
          Object.defineProperty(window, '__ibnulabLayoutShifts', { value: shifts });
          try {
            const observer = new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (entry.hadRecentInput) continue;
                shifts.push({
                  value: entry.value,
                  sources: (entry.sources ?? []).map(({ node }) => node?.nodeName?.toLowerCase() ?? 'unknown'),
                });
              }
            });
            observer.observe({ type: 'layout-shift', buffered: true });
          } catch {}
        });
        const viewportRoutes = viewport.width === 1440 ? [...routes, embeddedRoute] : routes;
        for (const route of viewportRoutes) {
          await page.evaluate(() => window.__ibnulabLayoutShifts?.splice(0)).catch(() => {});
          const response = await page.goto(origin + route, { waitUntil: 'networkidle' });
          assert.equal(response?.status(), 200, `${engineName}: ${route} should return HTTP 200 at ${viewport.width}px`);
          await page.locator('main#main-content').waitFor();
          await page.evaluate(async () => {
            await document.fonts.ready;
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
          });
          const dimensions = await page.evaluate(() => ({
            cspViolations: window.__ibnulabCspViolations,
            inlineScripts: [...document.scripts].filter((script) => !script.src).map((script) => ({ type: script.type || 'classic', content: script.textContent.trim().slice(0, 240) })),
            layoutShift: {
              total: window.__ibnulabLayoutShifts.reduce((sum, entry) => sum + entry.value, 0),
              sources: [...new Set(window.__ibnulabLayoutShifts.flatMap((entry) => entry.sources))].slice(0, 8),
              entries: window.__ibnulabLayoutShifts.length,
            },
            documentWidth: document.documentElement.scrollWidth,
            viewportWidth: document.documentElement.clientWidth,
            featureDisplay: (() => { const feature = document.querySelector('.feature'); return feature ? getComputedStyle(feature).display : null; })(),
            featureDiagnostics: (() => {
              const feature = document.querySelector('.feature');
              if (!feature) return { found: false };
              const matches = [];
              const selectors = [];
              const inspectRules = (rules, href) => {
                for (const rule of rules) {
                  if (rule.selectorText && rule.selectorText.includes('feature')) {
                    const item = { selector: rule.selectorText, display: rule.style?.display ?? '', href };
                    selectors.push(item);
                    try { if (feature.matches(rule.selectorText)) matches.push(item); } catch {}
                  }
                  if (rule.cssRules) inspectRules([...rule.cssRules], href);
                }
              };
              for (const sheet of [...document.styleSheets]) {
                try { inspectRules([...sheet.cssRules], sheet.href ?? 'inline'); } catch {}
              }
              return { found: true, attributes: [...feature.attributes].map(({name,value}) => [name,value]), stylesheets: [...document.styleSheets].map(sheet => ({href:sheet.href ?? 'inline',disabled:sheet.disabled,media:sheet.media.mediaText})), selectors, matches };
            })(),
            layoutChain: (() => {
              const target = document.querySelector('.feature');
              const chain = [];
              for (let element = target; element && chain.length < 8; element = element.parentElement) {
                const rect = element.getBoundingClientRect();
                const style = getComputedStyle(element);
                chain.push({
                  node: element.tagName.toLowerCase(),
                  className: typeof element.className === 'string' ? element.className.slice(0, 100) : '',
                  width: Math.round(rect.width * 10) / 10,
                  left: Math.round(rect.left * 10) / 10,
                  right: Math.round(rect.right * 10) / 10,
                  display: style.display,
                  boxSizing: style.boxSizing,
                  minWidth: style.minWidth,
                  widthRule: style.width,
                  maxWidth: style.maxWidth,
                  gridColumns: style.gridTemplateColumns,
                  flex: style.flex,
                });
              }
              return chain;
            })(),
            overflowElements: [...document.querySelectorAll('body *')].map((element) => {
              const rect = element.getBoundingClientRect();
              const style = getComputedStyle(element);
              return {
                tag: element.tagName.toLowerCase(),
                className: typeof element.className === 'string' ? element.className.slice(0, 100) : '',
                id: element.id,
                left: Math.round(rect.left * 10) / 10,
                right: Math.round(rect.right * 10) / 10,
                width: Math.round(rect.width * 10) / 10,
                position: style.position,
                overflowX: style.overflowX,
              };
            }).filter((element) => element.right > document.documentElement.clientWidth + 1 || element.left < -1)
              .sort((a, b) => b.right - a.right).slice(0, 12),
            mainCount: document.querySelectorAll('main').length,
            headingCount: document.querySelectorAll('h1').length,
          }));
          assert.deepEqual(dimensions.cspViolations, [], `${engineName}: ${route} violated the enforced CSP; inline scripts: ${JSON.stringify(dimensions.inlineScripts)}`);
          assert.equal(dimensions.mainCount, 1, `${engineName}: ${route} should expose exactly one main landmark`);
          assert.ok(dimensions.headingCount >= 1, `${engineName}: ${route} should expose a primary heading`);
          if (dimensions.layoutShift.total > 0.001) {
            console.log(
              `DIAGNOSTIC ${engineName} ${route} at ${viewport.width}px: ` +
              `layout shift=${dimensions.layoutShift.total.toFixed(3)}, ` +
              `entries=${dimensions.layoutShift.entries}, sources=${dimensions.layoutShift.sources.join(', ') || 'not attributed'}`,
            );
          }
          assert.ok(
            dimensions.documentWidth <= dimensions.viewportWidth + 1,
            `${engineName}: ${route} overflows horizontally at ${viewport.width}px: ${JSON.stringify(dimensions)}`,
          );
        }
        await page.close();
        console.log(`${engineName}: responsive routes passed at ${viewport.width}×${viewport.height}`);
      }

      if (engineName === 'Chromium') {
        const fontPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
        await fontPage.goto(origin + '/about/', { waitUntil: 'networkidle' });
        await fontPage.evaluate(() => document.fonts.ready);
        const protocol = await fontPage.context().newCDPSession(fontPage);
        await protocol.send('DOM.enable');
        await protocol.send('CSS.enable');
        const { root } = await protocol.send('DOM.getDocument');
        const { nodeId: bodyNodeId } = await protocol.send('DOM.querySelector', {
          nodeId: root.nodeId,
          selector: '.about .body p',
        });
        const { nodeId: headingNodeId } = await protocol.send('DOM.querySelector', {
          nodeId: root.nodeId,
          selector: '.about h1',
        });
        assert.notEqual(bodyNodeId, 0, 'Chromium: About body paragraph should exist for rendered-font inspection');
        assert.notEqual(headingNodeId, 0, 'Chromium: About heading should exist for rendered-font inspection');
        const { fonts: bodyFonts } = await protocol.send('CSS.getPlatformFontsForNode', { nodeId: bodyNodeId });
        const { fonts: headingFonts } = await protocol.send('CSS.getPlatformFontsForNode', { nodeId: headingNodeId });
        assert.ok(
          bodyFonts.some((font) => font.familyName.toLowerCase().includes('lora') && font.isCustomFont && font.glyphCount > 0),
          `Chromium: About body must actually render with the Lora web font after a cold navigation; rendered fonts: ${JSON.stringify(bodyFonts)}`,
        );
        assert.ok(
          headingFonts.some((font) => font.familyName.toLowerCase().includes('playfair display') && font.isCustomFont && font.glyphCount > 0),
          `Chromium: About heading must actually render with the Playfair Display web font after a cold navigation; rendered fonts: ${JSON.stringify(headingFonts)}`,
        );
        await protocol.detach();
        await fontPage.close();
        console.log('Chromium: cold-navigation Lora and Playfair Display rendering passed');
      }

      const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await mobile.goto(origin, { waitUntil: 'networkidle' });
      const menuButton = mobile.locator('.menu-trigger');
      await menuButton.click();
      assert.equal(await menuButton.getAttribute('aria-expanded'), 'true', `${engineName}: mobile menu should open`);
      await mobile.keyboard.press('Escape');
      assert.equal(await menuButton.getAttribute('aria-expanded'), 'false', `${engineName}: Escape should close mobile menu`);
      assert.equal(
        await menuButton.evaluate((element) => element === document.activeElement),
        true,
        `${engineName}: focus should return to the mobile menu trigger`,
      );

      const searchButton = mobile.getByRole('button', { name: 'Open search' });
      await searchButton.click();
      const dialog = mobile.getByRole('dialog', { name: 'Search Ibnulab' });
      await dialog.waitFor({ state: 'visible' });
      const searchInput = mobile.getByRole('searchbox', { name: 'Search writing' });
      await searchInput.fill('gold price tracker');
      await dialog.getByRole('link', { name: /Gold Price Tracker/i }).waitFor();
      await mobile.getByRole('button', { name: 'Close search' }).click();
      assert.equal(
        await searchButton.evaluate((element) => element === document.activeElement),
        true,
        `${engineName}: focus should return to the search trigger`,
      );
      await mobile.close();
      console.log(`${engineName}: mobile navigation, search, Escape, and focus-return journeys passed`);

      const reducedMotion = await browser.newPage({
        viewport: { width: 390, height: 844 },
        reducedMotion: 'reduce',
      });
      await reducedMotion.goto(origin, { waitUntil: 'networkidle' });
      const motion = await reducedMotion.evaluate(() => ({
        preference: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
        headerTransitionDuration: getComputedStyle(document.querySelector('.site-header')).transitionDuration,
      }));
      assert.equal(motion.preference, true, `${engineName}: reduced-motion preference should be active`);
      assert.equal(motion.scrollBehavior, 'auto', `${engineName}: smooth scrolling should be disabled for reduced motion`);
      assert.ok(
        Number.parseFloat(motion.headerTransitionDuration) <= 0.001,
        `${engineName}: header transition should be effectively disabled for reduced motion: ${motion.headerTransitionDuration}`,
      );
      await reducedMotion.close();
      console.log(`${engineName}: reduced-motion preference passed`);

      for (const route of routes) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
        const page = await context.newPage();
        await page.goto(origin + route, { waitUntil: 'networkidle' });
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze();
        const serious = results.violations.filter((violation) =>
          violation.impact === 'critical' || violation.impact === 'serious');
        assert.deepEqual(
          serious.map(({ id, impact, description, nodes }) => ({
            id,
            impact,
            description,
            count: nodes.length,
            targets: nodes.slice(0, 5).map((node) => node.target),
          })),
          [],
          `${engineName}: serious accessibility violations found on ${route}`,
        );
        await context.close();
      }
      console.log(`${engineName}: automated WCAG 2.1 A/AA axe checks passed on primary routes`);
    } finally {
      await browser.close();
    }
  }
} finally {
  server.kill('SIGTERM');
}
