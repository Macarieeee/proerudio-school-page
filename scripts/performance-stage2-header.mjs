import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const [url, destination, copyOption] = process.argv.slice(2);
const copy = copyOption === '--source-label' ? (await readFile(new URL('../src/components/EnhancedHeader.tsx', import.meta.url), 'utf8')).match(/>\s*(Program cursuri:[^<]+)<\/span>/)?.[1] : undefined;
if (copyOption && !copy) throw Error('Expected the current header label in EnhancedHeader.tsx.');
if (!url || !destination) throw Error('Usage: node scripts/performance-stage2-header.mjs <page-url> <output.json>');
const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH, headless:true });
try {
  const context = await browser.newContext({ javaScriptEnabled:false, viewport:{ width:412, height:823 } });
  const page = await context.newPage();
  await page.goto(url, { waitUntil:'networkidle' });
  if (copy) await page.evaluate(value => {
    const label = document.querySelector('.school-header-contact > div > div:first-child > span');
    const text = [...label.childNodes].find(node => node.nodeType === 3);
    text.textContent = value;
  }, copy);
  const widths = [320, 360, 375, 390, 412, 430, 480, 600, 639, 640, 767, 768, 900, 1024, 1279, 1280, 1350, 1440, 1920, 2560];
  const rows = [];
  for (const width of widths) {
    await page.setViewportSize({ width, height:823 });
    rows.push(await page.evaluate(() => {
      const box = selector => Math.round(document.querySelector(selector).getBoundingClientRect().height);
      return { width:innerWidth, height:box('.site-header'), strip:box('.school-header-contact'), row:box('.school-header-row'),
        mainTopPadding:getComputedStyle(document.querySelector('main')).paddingTop,
        heroY:document.querySelector('.page-hero').getBoundingClientRect().top };
    }));
  }
  const breakpoints = [];
  for (let index = 1; index < rows.length; index++) {
    if (rows[index].height === rows[index - 1].height) continue;
    let low = rows[index - 1].width;
    let high = rows[index].width;
    while (high - low > 1) {
      const middle = Math.floor((high + low) / 2);
      await page.setViewportSize({ width:middle, height:823 });
      if (await page.locator('.site-header').evaluate(node => Math.round(node.getBoundingClientRect().height)) === rows[index - 1].height) low = middle;
      else high = middle;
    }
    breakpoints.push({ from:high, height:rows[index].height });
  }
  const enlarged = [];
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  for (const width of [320, 412, 1350]) {
    await page.setViewportSize({ width, height:823 });
    enlarged.push(await page.evaluate(() => ({ width:innerWidth, height:document.querySelector('.site-header').getBoundingClientRect().height,
      topPadding:getComputedStyle(document.querySelector('main')).paddingTop })));
  }
  await writeFile(destination, JSON.stringify({ url, version:browser.version(), javaScript:false, copy, rows, breakpoints, enlarged }, null, 2) + '\n');
  console.log(JSON.stringify(rows));
} finally {
  await browser.close();
}
