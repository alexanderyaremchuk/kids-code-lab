// Contrast of HTML text against its nearest painted background, on several views, in both themes.
// Disabled controls are left out, except answer options: once a guess's answer is shown the options are disabled but still have to be read.
// The round badge in front of an option (its letter, or the tick on the correct one) is drawn by CSS, so it is measured separately.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE);
const path = require('node:path');
const url = 'file://' + path.resolve(process.argv[2]);
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.fill('#ex-name', 'Test Lynx'); await page.click('[data-act=begin]');
    const worst = new Map(); let count = 0, low = { ratio: 99 };
    const scan = async label => {
      const rows = await page.evaluate(() => {
        const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
        const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
        const over = (top, under) => ({ r: top.r * top.a + under.r * (1 - top.a), g: top.g * top.a + under.g * (1 - top.a), b: top.b * top.a + under.b * (1 - top.a), a: 1 });
        const bgOf = el => { const stack = []; for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); const c = parse(cs.backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a === 1) break; } if (cs.backgroundImage && cs.backgroundImage !== 'none' && !c) {} } let base = { r: 255, g: 255, b: 255, a: 1 }; const root = parse(getComputedStyle(document.documentElement).backgroundColor); if (root && root.a > 0) base = root; let out = stack.length && stack[stack.length - 1].a === 1 ? stack.pop() : base; while (stack.length) out = over(stack.pop(), out); return out; };
        const out = [];
        const walker = document.createTreeWalker(document.querySelector('body'), NodeFilter.SHOW_TEXT);
        const seen = new Set();
        while (walker.nextNode()) {
          const n = walker.currentNode, t = n.textContent.trim(); if (!t) continue;
          const el = n.parentElement; if (!el || seen.has(el) || el.closest('svg') || el.closest('[hidden]')) continue; seen.add(el);
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          let fg = parse(cs.color); if (!fg) continue;
          const bg = bgOf(el); if (fg.a < 1) fg = over(fg, bg);
          let op = 1; for (let e = el; e; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
          if (op < 1) fg = over({ ...fg, a: op }, bg);
          const L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
          const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700, large = size >= 24 || (bold && size >= 18.66);
          const disabled = !!el.closest('[disabled],[aria-disabled=true]') && !el.closest('.opt:not(.wrong)');
          out.push({ cls: (el.tagName.toLowerCase() + '.' + (el.className && el.className.baseVal === undefined ? el.className : '')).slice(0, 40), text: t.slice(0, 30), ratio: Math.round(ratio * 100) / 100, need: large ? 3 : 4.5, disabled });
        }
        for (const el of document.querySelectorAll('.opt:not(.wrong)')) {
          const cs = getComputedStyle(el, '::before'); const fg = parse(cs.color), b0 = parse(cs.backgroundColor); if (!fg || !b0) continue;
          const bg = b0.a < 1 ? over(b0, bgOf(el)) : b0;
          const L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
          out.push({ cls: 'badge of ' + el.className, text: cs.content.replace(/"/g, '') === 'attr(data-k)' ? el.dataset.k : cs.content.replace(/"/g, ''), ratio: Math.round(ratio * 100) / 100, need: 4.5, disabled: false });
        }
        return out;
      });
      for (const r of rows) { if (r.disabled) continue; count++; if (r.ratio < low.ratio) low = { ...r, where: label }; if (r.ratio < r.need) { const k = r.cls; const w = worst.get(k); if (!w || r.ratio < w.ratio) worst.set(k, { ...r, where: label }); } }
    };
    await scan('court');
    for (const q of ['league', 'points', 'record', 'clock', 'playin', 'series', 'cup', 'own', 'book', 'grownups']) {
      await page.evaluate(h => { location.hash = h; }, q); await page.waitForSelector(`#view[data-route=${q}]`); await scan(q);
      if (!['own', 'book', 'grownups'].includes(q)) {     // make a guess, show its answer, and look at the lab step too
        await page.locator('.predict [data-choice]').first().click(); await scan(q + ' guess');
        await page.locator('.predict [data-act=answer]').click(); await scan(q + ' answer');
        await page.click('[data-act=next]'); await scan(q + ' try');
      }
    }
    console.log(`== ${scheme}: ${count} texts read, lowest contrast ${low.ratio} ("${low.text}", ${low.cls}, on ${low.where}); ${worst.size} kinds of text below the AA contrast level`);
    for (const [k, v] of worst) console.log(`  ${v.ratio} (needs ${v.need})  ${k}  "${v.text}"  on ${v.where}`);
    await ctx.close();
  }
  await browser.close();
})();
