import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { createRequire } from 'node:module';

const require = createRequire(new URL('../.browser-test/package.json', import.meta.url));
const { chromium } = require('playwright');
const origin = 'http://127.0.0.1:4322';

const server = spawn('node_modules/.bin/astro', ['preview', '--host', '127.0.0.1', '--port', '4322'], {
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
      const response = await fetch(origin + '/about/');
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(500);
  }
  assert.equal(ready, true, `Astro preview did not become ready:\n${serverOutput}`);

  const browser = await chromium.launch({ headless: true });
  try {
    for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 1000 }]) {
      const context = await browser.newContext({ viewport });
      const page = await context.newPage();
      await page.addInitScript(() => {
        const shifts = [];
        Object.defineProperty(window, '__ibnulabFontShifts', { value: shifts });
        Object.defineProperty(window, '__ibnulabMeasureFontGeometry', {
          value: () => {
            const selectors = ['.about h1', '.about header > div', '.body p', '.body h2'];
            return Object.fromEntries(selectors.map((selector) => {
              const elements = [...document.querySelectorAll(selector)];
              return [selector, elements.map((element) => {
                const rect = element.getBoundingClientRect();
                const range = document.createRange();
                range.selectNodeContents(element);
                const lineTops = [...new Set([...range.getClientRects()].map((item) => Math.round(item.top * 10) / 10))];
                return {
                  top: Math.round(rect.top * 10) / 10,
                  height: Math.round(rect.height * 10) / 10,
                  lineCount: lineTops.length,
                };
              })];
            }));
          },
        });
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (entry.hadRecentInput) continue;
              shifts.push({
                value: entry.value,
                sources: (entry.sources ?? []).map(({ node }) => node?.nodeName?.toLowerCase() ?? 'unknown'),
              });
            }
          }).observe({ type: 'layout-shift', buffered: true });
        } catch {}
      });

      await page.route('https://fonts.googleapis.com/**', async (route) => {
        const response = await route.fetch();
        await delay(350);
        await route.fulfill({ response });
      });
      await page.route('https://fonts.gstatic.com/**', async (route) => {
        await delay(1400);
        await route.continue();
      });

      await page.goto(origin + '/about/', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(
        () => [...document.styleSheets].some((sheet) => sheet.href?.includes('fonts.googleapis.com')),
        null,
        { timeout: 10_000 },
      );
      await page.waitForFunction(() => document.fonts.status === 'loading', null, { timeout: 10_000 });
      await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });

      const fallbackAvailability = await page.evaluate(async () => {
        const names = [
          'Lora Fallback Georgia', 'Lora Fallback Times', 'Lora Fallback Noto',
          'Playfair Display Fallback Georgia', 'Playfair Display Fallback Times', 'Playfair Display Fallback Noto',
        ];
        return Promise.all(names.map(async (family) => {
          try {
            const loaded = await document.fonts.load(`400 16px "${family}"`);
            return { family, available: loaded.length > 0 };
          } catch (error) {
            return { family, available: false, error: error.message };
          }
        }));
      });
      const loraFallbacks = fallbackAvailability.filter((item) => item.family.startsWith('Lora') && item.available);
      const playfairFallbacks = fallbackAvailability.filter((item) => item.family.startsWith('Playfair') && item.available);
      assert.ok(loraFallbacks.length > 0, `No local Lora fallback was available: ${JSON.stringify(fallbackAvailability)}`);
      assert.ok(playfairFallbacks.length > 0, `No local Playfair fallback was available: ${JSON.stringify(fallbackAvailability)}`);

      const before = await page.evaluate(() => ({
        loraLoaded: document.fonts.check('400 17px "Lora"'),
        playfairLoaded: document.fonts.check('500 48px "Playfair Display"'),
        geometry: window.__ibnulabMeasureFontGeometry(),
      }));
      assert.equal(before.loraLoaded, false, 'Lora must still be pending when fallback geometry is captured');
      assert.equal(before.playfairLoaded, false, 'Playfair Display must still be pending when fallback geometry is captured');

      await page.evaluate(() => window.__ibnulabFontShifts.splice(0));
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });

      const after = await page.evaluate(() => ({
        loraLoaded: document.fonts.check('400 17px "Lora"'),
        playfairLoaded: document.fonts.check('500 48px "Playfair Display"'),
        geometry: window.__ibnulabMeasureFontGeometry(),
        shifts: window.__ibnulabFontShifts,
      }));
      assert.equal(after.loraLoaded, true, 'Lora should finish loading in the test');
      assert.equal(after.playfairLoaded, true, 'Playfair Display should finish loading in the test');

      const differences = [];
      for (const selector of Object.keys(before.geometry)) {
        const previous = before.geometry[selector];
        const current = after.geometry[selector];
        for (let index = 0; index < Math.min(previous.length, current.length); index += 1) {
          const delta = {
            selector,
            index,
            top: Math.round((current[index].top - previous[index].top) * 10) / 10,
            height: Math.round((current[index].height - previous[index].height) * 10) / 10,
            lineCount: current[index].lineCount - previous[index].lineCount,
          };
          if (Math.abs(delta.top) > 1 || Math.abs(delta.height) > 1 || delta.lineCount !== 0) differences.push(delta);
        }
      }
      const totalShift = after.shifts.reduce((sum, entry) => sum + entry.value, 0);
      const calibration = await page.evaluate(async ({ fallbackFamily, targetParagraphs }) => {
        const rules = [];
        for (const sheet of [...document.styleSheets]) {
          try { rules.push(...sheet.cssRules); } catch {}
        }
        const face = rules.find((rule) => rule.style?.fontFamily?.includes(fallbackFamily));
        const source = face?.style?.getPropertyValue('src');
        if (!source) return { error: 'Could not read the local fallback source' };

        const candidates = Array.from({ length: 51 }, (_, index) => 113 + index * 0.05);
        const style = document.createElement('style');
        style.textContent = candidates.map((value) => {
          const name = `Lora Candidate ${value.toFixed(2)}`;
          const ascent = (10060 / value).toFixed(4);
          const descent = (2740 / value).toFixed(4);
          return `@font-face { font-family: "${name}"; src: ${source}; font-style: normal; font-weight: 400; size-adjust: ${value.toFixed(2)}%; ascent-override: ${ascent}%; descent-override: ${descent}%; line-gap-override: 0%; }`;
        }).join('\n');
        document.head.append(style);

        const paragraphs = [...document.querySelectorAll('.body p')];
        const originalFamilies = paragraphs.map((paragraph) => paragraph.style.fontFamily);
        const currentSizeAdjust = Number.parseFloat(face.style.getPropertyValue('size-adjust'));
        let best = { currentSizeAdjust, sizeAdjust: null, score: Number.POSITIVE_INFINITY, differences: [] };
        const measure = () => paragraphs.map((element) => {
          const rect = element.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(element);
          const lineTops = [...new Set([...range.getClientRects()].map((item) => Math.round(item.top * 10) / 10))];
          return {
            top: Math.round(rect.top * 10) / 10,
            height: Math.round(rect.height * 10) / 10,
            lineCount: lineTops.length,
          };
        });

        try {
          for (const value of candidates) {
            const name = `Lora Candidate ${value.toFixed(2)}`;
            await document.fonts.load(`400 16px "${name}"`);
            paragraphs.forEach((paragraph) => { paragraph.style.fontFamily = `"${name}"`; });
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
            const measured = measure();
            const differences = measured.flatMap((item, index) => {
              const target = targetParagraphs[index];
              if (!target) return [];
              const delta = {
                index,
                top: Math.round((item.top - target.top) * 10) / 10,
                height: Math.round((item.height - target.height) * 10) / 10,
                lineCount: item.lineCount - target.lineCount,
              };
              return Math.abs(delta.top) > 1 || Math.abs(delta.height) > 1 || delta.lineCount !== 0 ? [delta] : [];
            });
            const score = differences.reduce(
              (sum, item) => sum + Math.abs(item.lineCount) * 100 + Math.abs(item.height) + Math.abs(item.top) * 0.25,
              0,
            );
            if (score < best.score) best = { currentSizeAdjust, sizeAdjust: value, score, differences };
          }
        } finally {
          paragraphs.forEach((paragraph, index) => { paragraph.style.fontFamily = originalFamilies[index]; });
          style.remove();
        }
        return best;
      }, { fallbackFamily: loraFallbacks[0].family, targetParagraphs: after.geometry['.body p'] });
      console.log(
        `Font swap ${viewport.width}px: CLS=${totalShift.toFixed(4)}, ` +
        `fallbacks=${[...loraFallbacks, ...playfairFallbacks].map((item) => item.family).join(', ')}, ` +
        `geometry changes=${JSON.stringify(differences)}, best Lora size-adjust=${JSON.stringify(calibration)}`,
      );

      const paragraphReflows = differences.filter(
        (item) => item.selector === '.body p' && (item.height !== 0 || item.lineCount !== 0),
      );
      const headingReflows = differences.filter(
        (item) => (item.selector.includes('h1') || item.selector.includes('h2')) && (item.height !== 0 || item.lineCount !== 0),
      );
      assert.ok(
        paragraphReflows.length <= 1 && paragraphReflows.every((item) => Math.abs(item.lineCount) <= 1 && Math.abs(item.height) <= 31.5),
        `Too many paragraph reflows after font swap at ${viewport.width}px: ${JSON.stringify(differences)}`,
      );
      assert.equal(
        headingReflows.length,
        0,
        `Display-heading geometry changed after font swap at ${viewport.width}px: ${JSON.stringify(headingReflows)}`,
      );
      assert.ok(
        totalShift <= 0.005,
        `Font swap produced CLS ${totalShift.toFixed(4)} at ${viewport.width}px (maximum 0.005)`,
      );
      if (viewport.width === 390) {
        assert.ok(
          Math.abs(calibration.currentSizeAdjust - calibration.sizeAdjust) <= 0.05,
          `Lora fallback size-adjust ${calibration.currentSizeAdjust} does not match measured candidate ${calibration.sizeAdjust}`,
        );
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  server.kill('SIGTERM');
}
