const { chromium } = require('playwright');
const path = require('node:path');
const fs = require('node:fs/promises');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(pathToFileURL(path.join(__dirname, 'den-lange-vej-hjem.html')).href);
  await page.locator('.cover img').evaluate(img => img.decode());
  await fs.mkdir(path.join(__dirname, 'qa'), { recursive: true });
  await page.screenshot({ path: path.join(__dirname, 'qa', 'cover.png'), fullPage: true });
  await page.locator('#book').screenshot({ path: path.join(__dirname, 'cover-preview.png') });
  const checks = [];
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1050 });
    await page.goto(pathToFileURL(path.join(__dirname, 'den-lange-vej-hjem.html')).href + '#1');
    for (let index = 0; index < 8; index++) {
      const measure = await page.evaluate(() => {
        const visible = Array.from(document.querySelectorAll('.spread')).filter(e => !e.hidden);
        return {
          visible: visible.length,
          page: visible[0].dataset.label,
          overflow: document.documentElement.scrollWidth > innerWidth,
          images: Array.from(visible[0].querySelectorAll('img')).every(img => img.complete && img.naturalWidth > 0),
          font: getComputedStyle(visible[0].querySelector('.prose') || visible[0]).fontSize,
        };
      });
      if (measure.visible !== 1 || measure.overflow || !measure.images) throw new Error(JSON.stringify({ width, index, ...measure }));
      checks.push({ width, index, ...measure });
      if (width === 1440 && index === 3) await page.screenshot({ path: path.join(__dirname, 'qa', 'chapter.png'), fullPage: true });
      if (width === 390 && index === 3) await page.screenshot({ path: path.join(__dirname, 'qa', 'mobile.png'), fullPage: true });
      if (index < 7) await page.locator('#next').click();
    }
    if (!await page.locator('#next').isDisabled()) throw new Error('Last page must stop forward navigation');
    await page.keyboard.press('ArrowLeft');
    if (!(await page.locator('#status').textContent()).includes('Hjemme')) throw new Error('Keyboard navigation failed');
  }
  await page.setViewportSize({ width: 1440, height: 1050 });
  await page.emulateMedia({ media: 'print' });
  const printLayout = await page.evaluate(() => Array.from(document.querySelectorAll('.spread')).map(el => ({ label: el.dataset.label, display: getComputedStyle(el).display, height: el.getBoundingClientRect().height, content: el.scrollHeight })));
  if (printLayout.some(p => p.display === 'none' || p.content > p.height + 2)) throw new Error('Print overflow: ' + JSON.stringify(printLayout));
  const nojs = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 850 } });
  await nojs.goto(pathToFileURL(path.join(__dirname, 'den-lange-vej-hjem.html')).href);
  if (await nojs.locator('.spread:visible').count() !== 8) throw new Error('No-JavaScript fallback failed');
  if (errors.length) throw new Error(errors.join('\n'));
  await fs.writeFile(path.join(__dirname, 'qa', 'checks.json'), JSON.stringify({ checks, printLayout, errors, noJavaScriptPages: 8 }, null, 2));
  console.log(JSON.stringify({ responsivePageChecks: checks.length, printPages: printLayout.length, errors, noJavaScriptPages: 8 }));
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
