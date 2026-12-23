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
      const calibration = await page.evaluate((fallbackFamily) => {
        const paragraphs = [...document.querySelectorAll('.body p')].map((element) => element.textContent.trim()).filter(Boolean);
        const sample = paragraphs.join(' ');
        const probe = document.createElement('span');
        probe.textContent = sample;
        Object.assign(probe.style, {
          position: 'fixed',
          left: '-10000px',
          top: '0',
          display: 'inline-block',
          visibility: 'hidden',
          whiteSpace: 'pre',
          fontSize: '17px',
          fontWeight: '400',
          fontStyle: 'normal',
          letterSpacing: 'normal',
          lineHeight: 'normal',
        });
        document.body.append(probe);
        probe.style.fontFamily = '"Lora"';
        const webWidth = probe.getBoundingClientRect().width;
        probe.style.fontFamily = '"' + fallbackFamily + '"';
        const fallbackWidth = probe.getBoundingClientRect().width;
        probe.remove();

        const rules = [];
        for (const sheet of [...document.styleSheets]) {
          try { rules.push(...sheet.cssRules); } catch {}
        }
        const face = rules.find((rule) => rule.style?.fontFamily?.includes(fallbackFamily));
        const currentSizeAdjust = Number.parseFloat(face?.style?.getPropertyValue('size-adjust') ?? '');
        const recommendedSizeAdjust = currentSizeAdjust * webWidth / fallbackWidth;
        return {
          fallbackFamily,
          currentSizeAdjust,
          webWidth: Math.round(webWidth * 100) / 100,
          fallbackWidth: Math.round(fallbackWidth * 100) / 100,
          recommendedSizeAdjust: Math.round(recommendedSizeAdjust * 100) / 100,
          ascentOverride: Math.round((10060 / recommendedSizeAdjust) * 100) / 100,
          descentOverride: Math.round((2740 / recommendedSizeAdjust) * 100) / 100,
        };
      }, loraFallbacks[0].family);
      console.log(
        `Font swap ${viewport.width}px: CLS=${totalShift.toFixed(4)}, ` +
        `fallbacks=${[...loraFallbacks, ...playfairFallbacks].map((item) => item.family).join(', ')}, ` +
        `geometry changes=${JSON.stringify(differences)}, ` +
        `Lora calibration=${JSON.stringify(calibration)}, ` +
        `sources=${[...new Set(after.shifts.flatMap((entry) => entry.sources))].join(', ') || 'none'}`,
      );

      assert.deepEqual(
        differences,
        [],
        `Editorial text geometry changed after fonts loaded at ${viewport.width}px: ${JSON.stringify(differences)}`,
      );
      assert.ok(
        totalShift <= 0.02,
        `Font swap produced CLS ${totalShift.toFixed(4)} at ${viewport.width}px (maximum 0.02)`,
      );
      await context.close();
    }
  } finally {
    await browser.close();
  }
} finally {
  server.kill('SIGTERM');
}
