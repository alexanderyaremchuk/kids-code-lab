// Development verification for Seven Wild Secrets.
// Build first:  node ../seven-wild-secrets/build.cjs
// Run:          PLAYWRIGHT_MODULE=/path/to/playwright node seven-wild-secrets.cjs
// Plays every secret from the first step to the notebook, the eighth stop, the notebook and the grown-ups page,
// in English, Danish and Spanish, in both colour themes, at several widths.
// Run only some of the runs with SWS_ONLY, for example SWS_ONLY=es (matches the run tags).
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const url = process.env.SWS_URL || 'file://' + path.join(__dirname, '..', 'seven-wild-secrets', 'dev', 'index.html');
const shots = path.join(__dirname, 'screenshots', 'seven');
fs.mkdirSync(shots, { recursive: true });
const STORE = 'seven-wild-secrets-v1';

// What the page says that the checks read, per language. Most checks use data attributes and do not depend on language.
const T = {
  en: { title: 'Seven Wild Secrets', bees: /How does a bee say/, look: /A bee comes home/, locked: /all seven/, book: /Test Lynx’s notebook/, noName: /No name/,
    oneMore: /One more is waiting/, all8: /All eight secrets found/, writeFirst: /Write what you found first/, badCode: /could not be read/, arrived: /has arrived/,
    long: 'The bee does a dance and the Sun shows the way and how far it is.', found: 'I saw a spider web with drops on it.', ask: 'Why is the web round?',
    wiggle: /Wiggle: 2 s/, grass: /Only grass/, rounds: /9 of 10 ants/, thin: /One ring is thinner/, hawk: /hawk/, noPartner: /no partner/, chart: /robin column/ },
  da: { title: 'Syv vilde hemmeligheder', bees: /Hvordan fortæller en bi/, look: /En bi kommer hjem/, locked: /alle syv/, book: /Test Lynx’ notesbog/, noName: /Uden navn/,
    oneMore: /Der venter én til/, all8: /Alle otte hemmeligheder er fundet/, writeFirst: /Skriv først, hvad du fandt/, badCode: /kunne ikke læses/, arrived: /er ankommet/,
    long: 'Bien laver en dans, og Solen viser vejen, og hvor langt der er.', found: 'Jeg så et edderkoppespind med dråber på.', ask: 'Hvorfor er spindet rundt?',
    wiggle: /Vrik: 2 s/, grass: /kun græs/, rounds: /9 ud af 10 myrer/, thin: /Én årring er smallere/, hawk: /høg/, noPartner: /ingen makker/, chart: /kolonnen med rødhals/ },
  es: { title: 'Siete secretos salvajes', bees: /¿Cómo dice una abeja/, look: /Una abeja vuelve a casa/, locked: /los siete/, book: /Cuaderno de Test Lynx/, noName: /Sin nombre/,
    oneMore: /Queda uno más/, all8: /Ya tienes los ocho secretos/, writeFirst: /Primero escribe lo que has encontrado/, badCode: /No se ha podido leer/, arrived: /ha llegado/,
    long: 'La abeja hace un baile y el Sol marca el camino y lo lejos que está.', found: 'He visto una telaraña con gotas de agua.', ask: '¿Por qué es redonda la telaraña?',
    wiggle: /Meneo: 2 s/, grass: /solo hay hierba/, rounds: /9 de 10 hormigas/, thin: /Hay uno más fino/, hawk: /gavilán/, noPartner: /pareja/, chart: /columna del petirrojo/ }
};
const NEXT = { en: 'da', da: 'es', es: 'en' };

const RUNS = [
  { tag: 'en-dark-desktop', lang: 'en', viewport: { width: 1280, height: 1000 }, colorScheme: 'dark' },
  { tag: 'da-light-phone', lang: 'da', locale: 'da-DK', viewport: { width: 390, height: 844 }, colorScheme: 'light', deviceScaleFactor: 2, hasTouch: true },
  { tag: 'es-light-desktop', lang: 'es', locale: 'es-ES', viewport: { width: 1280, height: 1000 }, colorScheme: 'light' },
  { tag: 'es-dark-phone', lang: 'es', viewport: { width: 390, height: 844 }, colorScheme: 'dark', deviceScaleFactor: 2, hasTouch: true }
].filter(r => !process.env.SWS_ONLY || r.tag.includes(process.env.SWS_ONLY));

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const errors = [], external = [];
  let page, tag = '';
  try {
   for (const run of RUNS) {
    tag = run.tag;
    const t = T[run.lang], other = NEXT[run.lang], browserLang = (run.locale || 'en-GB').slice(0, 2);
    const started = Date.now();
    const dir = path.join(shots, tag);
    fs.mkdirSync(dir, { recursive: true });
    const context = await browser.newContext({ viewport: run.viewport, reducedMotion: 'reduce', colorScheme: run.colorScheme, deviceScaleFactor: run.deviceScaleFactor || 1, hasTouch: !!run.hasTouch, locale: run.locale || 'en-GB' });
    page = await context.newPage();
    page.on('pageerror', e => errors.push(tag + ': ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(tag + ' console: ' + m.text()); });
    page.on('request', r => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:') && !u.startsWith(new URL('.', url).href) && !/fonts\.(googleapis|gstatic)\.com/.test(u)) external.push(u); });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);

    const $ = sel => page.locator(sel);
    const click = sel => $(sel).first().click();
    const tap = sel => $(sel).first().dispatchEvent('click');         // for small targets inside drawings
    const pageLang = () => page.evaluate(() => document.documentElement.lang);
    const stored = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), STORE);
    let shotNo = 0;
    // shot(name): the current viewport. shot(name, selector): just that element (a lab or a figure).
    const shot = async (name, sel) => {
      const file = path.join(dir, String(++shotNo).padStart(2, '0') + '-' + name + '.png');
      await page.evaluate(() => { const toast = document.querySelector('#toast'); if (toast) toast.hidden = true; });
      if (sel) await $(sel).first().screenshot({ path: file }); else { await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(250); await page.screenshot({ path: file }); }
    };
    // read(name): the whole step as the child reads it, running text included. Not numbered, so adding one renames nothing.
    const read = async name => {
      await page.evaluate(() => { const toast = document.querySelector('#toast'); if (toast) toast.hidden = true; });
      await $('#view').screenshot({ path: path.join(dir, 'read-' + name + '.png') });
    };
    async function fit(label) {
      for (const width of [320, 390, 768, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert(over <= 0, `${label}: page scrolls sideways by ${over}px at ${width}`);
        const clipped = await $('button:visible, input:visible, textarea:visible').evaluateAll(ns => ns.filter(n => { if (n.closest('.scroll-x')) return false; const r = n.getBoundingClientRect(); return r.left < -0.5 || r.right > innerWidth + 0.5; }).map(n => (n.textContent || n.id).slice(0, 30)));
        assert.deepEqual(clipped, [], `${label}: clipped controls at ${width}`);
        // The top bar: name and language switch on one row, sections and explorer on the next; a single row when it is wide.
        const rows = await page.evaluate(() => {
          const ys = [...document.querySelectorAll('.top > a, .top > nav, #lang-slot > *, #who-slot > *')].map(e => e.getBoundingClientRect()).filter(b => b.width).map(b => b.top + b.height / 2).sort((a, b) => a - b);
          let n = 0, last = -1e9; for (const y of ys) { if (y - last > 14) n++; last = y; } return n;
        });
        assert.equal(rows, width > 900 ? 1 : 2, `${label}: the top bar should take ${width > 900 ? 'one row' : 'two rows'} at ${width}`);
      }
      await page.setViewportSize(run.viewport);
    }
    const next = async () => { assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'false', 'Continue should be ready on step: ' + await $('#step-title').innerText()); await click('[data-act=next]'); };
    const notReady = async () => assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'true', 'Continue should not be ready yet on: ' + await $('#step-title').innerText());
    const choice = (ask, c) => click(`[data-ask="${ask}"] [data-choice="${c}"]`);
    const solved = async ask => assert(await $(`[data-ask="${ask}"] .fb.good`).count(), `ask ${ask} should be solved`);
    const missed = async ask => assert(await $(`[data-ask="${ask}"] .fb.try`).count(), `ask ${ask} should say not yet`);
    async function num(q, ask, v) { await $(`#a-${q}-${ask}`).fill(String(v)); await click(`[data-ask="${ask}"] [data-act=check]`); }
    async function predict(k, c) { await $('.predict').nth(k).locator(`[data-choice="${c}"]`).click(); await $('.predict').nth(k).locator('[data-act=lock]').click(); }
    async function write(q) { await $(`#w-${q}-explain`).fill(t.long); }
    const labDone = async id => assert(await $(`[data-lab="${id}"] .goal.done`).count(), `lab ${id} should be done`);
    const labOpen = async id => assert.equal(await $(`[data-lab="${id}"] .goal.done`).count(), 0, `lab ${id} should not be done yet`);
    async function keep(q) {
      await click('[data-act=keep]');
      await page.waitForSelector('#view[data-route=trail]');
      assert(await $(`[data-stop="${q}"].found`).count(), `stop ${q} should be marked found`);
      assert(await $(`[data-thing="${q}"].lit`).count(), `list row ${q} should be marked found`);
    }
    const open = async q => { await page.evaluate(h => { location.hash = h; }, q); await page.waitForSelector(`#view[data-route=${q}]`); };
    const range = async (sel, v) => $(sel).evaluate((el, val) => { el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    const say = lab => $(`[data-lab="${lab}"] .say`).first().innerText();
    const sayClass = lab => $(`[data-lab="${lab}"] .say`).first().getAttribute('class');
    const extra = () => click('details.stretch summary');

    // ---------- language ----------
    assert.equal(await pageLang(), ['da', 'es'].includes(browserLang) ? browserLang : 'en', 'the first visit follows the browser language');
    if (await pageLang() !== run.lang) await click(`[data-lang=${run.lang}]`);
    assert.equal(await pageLang(), run.lang);
    assert.equal(await $(`[data-lang=${run.lang}]`).getAttribute('aria-pressed'), 'true');
    assert.equal(await $('[data-lang]').count(), 3);

    // ---------- welcome ----------
    assert.equal(await page.title(), 'Seven Wild Secrets');
    assert.equal(await $('.hero h1').innerText(), t.title);
    assert.match(await $('[data-thing=bees]').innerText(), t.bees);
    assert.equal(await $('[data-thing]').count(), 8, 'seven secrets and the eighth');
    assert.equal(await $('[data-stop]').count(), 8);
    await fit('welcome');
    await shot('welcome'); await shot('trail', '.trail');
    await click('[data-thing=bees]');                          // no explorer yet: stays on the trail
    assert.equal(await page.evaluate(() => location.hash), '');
    await click('[data-act=begin]');                           // empty codename is refused
    assert.equal(await $('.who').count(), 0);
    await click('[data-act=suggest]');
    assert((await $('#ex-name').inputValue()).split(' ').length === 2, 'a suggested codename has two words');
    await $('#ex-name').fill('Test Lynx');
    await click('[data-act=begin]');
    assert.match(await $('.who summary').innerText(), /Test Lynx/);
    await tap('[data-stop=own]');
    assert.match(await $('#toast').innerText(), t.locked);

    // ---------- 1 bees ----------
    await open('bees');
    assert.match(await $('#step-title').innerText(), t.look);
    await notReady();
    await shot('bees-look');
    await predict(0, 'fun');
    await next();
    assert.match(await $('[data-lab=decode] .comb').textContent(), t.wiggle);
    await tap('[data-lab=decode] [data-patch="2-2"]'); assert.match(await sayClass('decode'), /try/);
    await tap('[data-lab=decode] [data-patch="0-2"]'); assert.match(await sayClass('decode'), /good/);
    await labOpen('decode');
    await shot('bees-decode', '[data-lab=decode]');
    await click('[data-act=next-dance]'); await tap('[data-lab=decode] [data-patch="2-1"]');
    await click('[data-act=next-dance]'); await tap('[data-lab=decode] [data-patch="6-3"]');
    await labDone('decode');
    assert.equal(await $('[data-lab=decode] .spot.won').count(), 3);
    assert.equal(await $('.revisit').count(), 1);
    await choice('down', 'one'); await missed('down'); await choice('down', 'away'); await solved('down');
    await fit('bees decode');
    await read('bees-try');
    await next();
    await click('[data-lab=encode] [data-secs="2"]'); await click('[data-lab=encode] [data-act=dance]');      // up for 2 s: wrong place
    assert.match(await say('encode'), t.grass);
    assert.equal(await $('[data-lab=encode] [data-miss]').count(), 1);
    await click('[data-lab=encode] [data-dir="2"]'); await click('[data-lab=encode] [data-act=dance]');
    await labOpen('encode');
    await click('[data-lab=encode] [data-dir="4"]'); await click('[data-lab=encode] [data-secs="3"]');
    await shot('bees-encode', '[data-lab=encode]');
    await click('[data-lab=encode] [data-act=dance]');
    await labDone('encode');
    await num('bees', 'trip', 'four'); assert.equal(await $('[data-ask=trip] .fb.info').count(), 1);
    await num('bees', 'trip', 6); await missed('trip');
    await click('[data-ask=trip] [data-act=nudge]'); await num('bees', 'trip', 5);
    await click('[data-ask=trip] [data-act=show]'); assert.equal(await $('[data-ask=trip] .nudge').count(), 2);
    await num('bees', 'trip', '4 km'); await solved('trip');
    await choice('moved', 'no'); await choice('moved', 'yes'); await solved('moved');
    await next();
    await notReady();
    await $('#w-bees-explain').fill('zzz');
    await notReady();
    await write('bees');
    assert.equal(await $('.wordchips .chip.on').count(), 3, 'all three helper words light up');
    await next();
    assert.equal(await $('.idea').count(), 1);
    assert.equal(await $('.w3i').count(), 3, 'the word card shows three languages');
    assert.equal(await $('.w3i b').allInnerTexts().then(a => a.join(' ')), 'bee bi abeja');
    await extra();
    await tap('[data-lab=decode2] [data-patch="2-2"]'); await click('[data-lab=decode2] [data-act=next-dance]'); await tap('[data-lab=decode2] [data-patch="0-1"]');
    await labDone('decode2');
    assert.match(await $('details.stretch summary').innerText(), /✓/);
    await fit('bees secret');
    await shot('bees-secret'); await shot('bees-extra', '[data-lab=decode2]');
    await keep('bees');
    await shot('trail-one-found', '.trail');

    // reload keeps progress and the language
    await page.reload();
    assert.equal(await pageLang(), run.lang, 'the chosen language survives a reload');
    assert(await $('[data-stop=bees].found').count(), 'progress survives a reload');
    await open('bees');
    await click('.rail button >> nth=2');
    assert.equal(await $('#a-bees-trip').inputValue(), '4');
    // the other language shows the same progress in its own words; then back again
    await click(`[data-lang=${other}]`);
    assert.equal(await pageLang(), other);
    assert.equal(await $('#a-bees-trip').inputValue(), '4');
    await labDone('encode');
    await open('trail');
    assert.equal(await $('.hero h1').innerText(), T[other].title);
    assert.match(await $('[data-thing=bees]').innerText(), T[other].bees);
    assert(await $('[data-stop=bees].found').count(), 'the stop stays found in the other language');
    await shot('trail-other-language');
    await click(`[data-lang=${run.lang}]`);
    assert.match(await $('[data-thing=bees]').innerText(), t.bees);
    assert.equal((await stored()).ex[0].lang, run.lang, 'the explorer remembers their language');

    // ---------- 2 ants ----------
    await open('ants');
    await predict(0, 'long'); await next();
    for (let i = 0; i < 5; i++) { await labOpen('trails'); await click('[data-act=send]'); }
    await labDone('trails');
    assert.match(await say('trails'), t.rounds);
    assert.equal(await $('[data-lab=trails] tbody tr').count(), 5);
    assert.match(await $('[data-lab=trails] tbody').innerText(), /5[\s\S]*5[\s\S]*7[\s\S]*3[\s\S]*8[\s\S]*2[\s\S]*8[\s\S]*2[\s\S]*9[\s\S]*1/);
    await shot('ants-trails', '[data-lab=trails]');
    await choice('why', 'queen'); await missed('why'); await choice('why', 'faster');
    await fit('ants lab');
    await read('ants-try');
    await next();
    await shot('ants-map', '.fig');
    for (const [f, v] of [['a', 9], ['b', 7], ['c', 10]]) await $(`#a-ants-sums-${f}`).fill(String(v));
    await click('[data-ask=sums] [data-act=check]'); await missed('sums');
    await $('#a-ants-sums-b').fill('8'); await click('[data-ask=sums] [data-act=check]'); await solved('sums');
    await choice('best', 'p2'); await choice('stone', 'new');
    await next(); await write('ants'); await next();
    await extra(); await shot('ants-web', 'details.stretch .fig'); await num('ants', 'xweb', 6);
    await keep('ants');

    // ---------- 3 crickets ----------
    await open('cricket');
    await predict(0, 'slower'); await next();
    for (const n of [10, 15, 20]) {
      await click('[data-lab=rec] [data-act=record]');
      if (n === 10) { await $('#chirp-n').fill('9'); await click('[data-act=chirp-check]'); assert.match(await sayClass('rec'), /try/); }
      if (n === 15) await shot('cricket-rec', '[data-lab=rec]');
      await $('#chirp-n').fill(String(n)); await click('[data-act=chirp-check]');
    }
    await labDone('rec');
    assert.match(await $('[data-lab=rec] table').innerText(), /10\s+15 °C[\s\S]*15\s+20 °C[\s\S]*20\s+25 °C/);
    assert.equal(await $('[data-lab=rec] .tick').count(), 20, 'the tape keeps the marks of the last recording');
    await num('cricket', 'plus', 5);
    await fit('cricket lab');
    await next();
    await num('cricket', 't17', 17); await num('cricket', 'back', 18); await choice('cold', 'slow');
    await read('cricket-solve');
    await next(); await write('cricket'); await next();
    await extra(); await num('cricket', 'xin', 15); await num('cricket', 'xout', 10);
    await keep('cricket');

    // ---------- 4 trees ----------
    await open('tree');
    await predict(0, 'middle'); await next();
    await range('#ring-pin', 5); await click('[data-act=thin]'); assert.match(await say('rings'), t.thin);
    await range('#ring-pin', 8);
    assert.match(await $('[data-lab=rings] .readout').innerText(), /8[\s\S]*2018[\s\S]*3 mm/);
    await click('[data-act=thin]'); assert.match(await sayClass('rings'), /good/);
    await labOpen('rings');                                  // every ring has to be visited as well
    await shot('tree-rings', '[data-lab=rings]');
    await range('#ring-pin', 14);
    await labDone('rings');
    await num('tree', 'age', 14); await choice('dry', 'y2014'); await missed('dry'); await choice('dry', 'y2018');
    await fit('tree rings');
    await next();
    await range('#plank-slide', 3); await labOpen('match');
    await shot('tree-plank-off', '[data-lab=match]');
    await click('[data-act=plank-on]'); await click('[data-act=plank-back]');
    await range('#plank-slide', 7); await labDone('match');
    assert.match(await $('[data-lab=match] .readout').innerText(), /6[\s\S]*1042/);
    await shot('tree-plank', '[data-lab=match]');
    await num('tree', 'cut', 1042); await num('tree', 'k1000', 2042);
    await fit('tree plank');
    await read('tree-solve');
    await next(); await write('tree'); await next();
    await extra(); await num('tree', 'xold', 1991); await solved('xold');
    await keep('tree');

    // ---------- 5 birds ----------
    await open('birds');
    await predict(0, 'sum'); await next();
    for (let look = 0; look < 5; look++) {
      if (look === 3) assert.match(await say('watch'), t.hawk);
      if (look === 1) await shot('birds-watch', '[data-lab=watch]');
      for (let guard = 0; guard < 12 && await $('[data-lab=watch] [data-bird]').count(); guard++) await tap('[data-lab=watch] [data-bird]');
      await labOpen('watch');
      await click('[data-act=next-look]');
    }
    await labDone('watch');
    assert.match(await $('[data-lab=watch] tbody').innerText(), /1\s+2\s+1\s+1\s+0[\s\S]*2\s+4\s+2\s+0\s+1[\s\S]*3\s+1\s+2\s+1\s+2[\s\S]*4\s+0\s+0\s+0\s+0[\s\S]*5\s+3\s+3\s+1\s+1/);
    await choice('robin', 'three'); await missed('robin'); await choice('robin', 'one');
    await num('birds', 'safe', 10); await missed('safe'); await num('birds', 'safe', 4);
    await fit('birds watch');
    await next();
    const bar = async (k, ups) => { for (let i = 0; i < ups; i++) await click(`[data-bar=${k}] [data-act=up]`); };
    await bar('sparrow', 4); await bar('tit', 3); await bar('robin', 2); await bar('black', 2);
    await click('[data-act=check-chart]'); assert.match(await say('chart'), t.chart);
    await click('[data-bar=robin] [data-act=down]'); await click('[data-act=check-chart]');
    await labDone('chart');
    await shot('birds-chart', '[data-lab=chart]');
    await num('birds', 'total', 10); await num('birds', 'more', 2);
    await fit('birds chart');
    await read('birds-solve');
    await next(); await write('birds'); await next();
    await read('birds-secret');
    await extra(); await num('birds', 'xless', 2); await num('birds', 'xgone', 2);
    await keep('birds');

    // ---------- 6 tracks ----------
    await open('tracks');
    await predict(0, 'under'); await next();
    const ans = a => click(`[data-lab=key] [data-ans=${a}]`), nextTrack = () => click('[data-lab=key] [data-act=next-track]');
    await ans('yes'); assert.match(await sayClass('key'), /try/);          // the fox print has no gap down the middle
    await ans('no'); await ans('no'); await shot('tracks-key', '[data-lab=key]'); await ans('yes'); await nextTrack();
    await ans('yes'); await nextTrack();                                    // deer
    await ans('no'); await ans('no'); await ans('no'); await nextTrack();   // cat
    await ans('no'); await ans('yes'); await labOpen('key'); await nextTrack();   // duck
    await labDone('key');
    assert.equal(await $('[data-lab=key] .keylist span').count(), 3);
    await choice('dog', 'dog');
    await fit('tracks key');
    await next();
    await shot('tracks-story', '.fig');
    await choice('run', 'eat'); await missed('run'); await choice('run', 'run');
    await choice('last', 'fox');
    await choice('end', 'caught'); await choice('end', 'safe');
    await fit('tracks story');
    await next(); await write('tracks'); await next();
    await extra(); await num('tracks', 'x8', 8); await num('tracks', 'x16', 16);
    await keep('tracks');

    // ---------- 7 snow ----------
    await open('snow');
    await read('snow-look');
    await predict(0, 'eight'); await next();
    await tap('[data-lab=flake] [data-site="0"]'); await labOpen('flake');
    await tap('[data-lab=flake] [data-site="2"]'); await tap('[data-lab=flake] [data-site="2"]');
    await labDone('flake');
    assert.match(await $('[data-lab=flake] .readout').innerText(), /4[\s\S]*24/);
    await click('[data-lab=flake] [data-act=plate]');
    await shot('snow-flake', '[data-lab=flake]');
    await num('snow', 'twigs', 12);
    await fit('snow flake');
    await read('snow-try');
    await next();
    const cell = (lab, k) => click(`[data-lab=${lab}] [data-cell="${k}"]`);
    for (const k of ['0-3', '1-4', '1-3', '2-5', '2-4', '2-3', '3-4', '0-5']) await cell('mirror', k);
    assert.match(await say('mirror'), t.noPartner);
    await cell('mirror', '0-5'); await labOpen('mirror');
    await cell('mirror', '4-3'); await labDone('mirror');
    await shot('snow-mirror', '[data-lab=mirror]');
    await num('snow', 'all', 24);
    await fit('snow mirror');
    await read('snow-solve');
    await next(); await write('snow'); await read('snow-tell'); await next();
    await read('snow-secret');
    await extra();
    for (const k of ['5-2', '4-1', '4-3', '3-0', '3-2', '3-4']) await cell('mirror2', k);
    await labDone('mirror2');
    await shot('snow-mirror2', '[data-lab=mirror2]');
    await keep('snow');

    // ---------- the eighth stop ----------
    assert.match(await $('.trail figcaption').innerText(), t.oneMore);
    await click('[data-thing=own]');
    await page.waitForSelector('#view[data-route=own]');
    await click('[data-act=keep8]'); assert.match(await $('.page .count').last().innerText(), t.writeFirst);
    await click('[data-pick=where-garden]'); await click('[data-pick=what-pattern]'); await click('[data-pick=what-count]'); await click('[data-pick=what-count]');
    await $('#own-found').fill(t.found); await $('#own-ask').fill(t.ask);
    await fit('own');
    await shot('own');
    await click('[data-act=keep8]');
    assert.match(await $('.finale').innerText(), t.all8);
    assert.match(await $('.finale blockquote').innerText(), new RegExp(t.found.slice(0, 12)));
    assert.equal(await $('.finale .medal.found').count(), 8);
    await shot('finale', '.finale');
    await open('trail');
    assert.equal(await $('.stop.found').count(), 8);
    assert.match(await $('.trail figcaption').innerText(), t.all8);
    await shot('trail-complete'); await shot('trail-map-complete', '.trail');

    // ---------- notebook, grown-ups, moving an explorer ----------
    await open('book');
    assert.equal(await $('.entry blockquote').count(), 8);
    assert.match(await $('.page h1').innerText(), t.book);
    assert.equal(await $('.entry .w3').count(), 7);
    await fit('notebook');
    await shot('notebook');
    await open('grownups');
    assert.equal(await $('details.key').count(), 7);
    await click('details.key >> nth=3');
    assert.match(await $('details.key').nth(3).innerText(), /1042/);
    assert.equal(await $('details.key').nth(3).locator('li').count(), 5, 'the answer key lists every question of the secret');
    await fit('grownups');
    await shot('grownups');
    await read('grownups');
    await click('[data-act=show-code]');
    const code = await $('.code-box').first().inputValue();
    assert(code.length > 200, 'notebook code present');
    await $('#import-code').fill('not a code');
    await click('[data-act=add-code]');
    assert.match(await $('#toast').innerText(), t.badCode);
    await $('#import-code').fill(code);
    await click('[data-act=add-code]');
    assert.match(await $('#toast').innerText(), t.arrived);
    assert.equal((await stored()).ex.length, 2);
    assert.equal(await pageLang(), run.lang, 'an imported explorer brings their language along');
    await open('trail');
    assert.equal(await $('.stop.found').count(), 8, 'imported explorer keeps their secrets');
    // a second, fresh explorer starts empty and does not see the first one's work
    await click('.who summary'); await click('[data-act=another]');
    await $('#ex-name').fill('<b>Quiet Otter</b>'); await click('[data-act=begin]');
    assert.equal(await $('.stop.found').count(), 0);
    assert.equal(await $('.who summary b').count(), 0, 'names are shown as text, never as markup');
    // every explorer keeps their own language: the new one changes it, the first one does not follow
    await click(`[data-lang=${other}]`);
    await click('.who summary'); await $('.who-menu button').nth(0).click();
    assert.equal(await pageLang(), run.lang, 'the first explorer still has their own language');
    assert.equal(await $('.stop.found').count(), 8);
    await click('.who summary'); await $('.who-menu button').nth(2).click();
    assert.equal(await pageLang(), other, 'and the new explorer has theirs');
    assert.equal(await $('.stop.found').count(), 0);
    await open('book');
    assert.equal(await $('.entry blockquote').count(), 0);
    // Damaged storage is survivable; with nothing remembered, the language follows the browser again.
    // The page saves its own state as it unloads, so the damaged record is planted as the next load begins.
    await page.addInitScript(k => localStorage.setItem(k, '{"ex":[{"id":5,"q":{"bees":{"s":"x","a":7,"lab":[1,2]}}}],"cur":9}'), STORE);
    await page.reload();
    const fallback = ['da', 'es'].includes(browserLang) ? browserLang : 'en';
    assert.equal(await pageLang(), fallback);
    assert.match(await $('.who summary').innerText(), T[fallback].noName, 'the damaged record becomes one nameless explorer');
    assert.equal(await $('.stop.found').count(), 0);
    await open('bees');
    assert.match(await $('#step-title').innerText(), T[fallback].look);
    await predict(0, 'where'); await next();                   // and that explorer can carry on from there
    assert.equal(typeof (await stored()).ex[0].id, 'string', 'a damaged id is replaced');

    await context.close();
    console.log(`${tag}: passed in ${Math.round((Date.now() - started) / 1000)} s`);
   }

    assert.deepEqual(errors, [], 'no page errors');
    assert.deepEqual(external, [], 'no requests beyond the page and its fonts');
    console.log('All checks passed. Screenshots in', shots);
  } catch (e) {
    if (page) await page.screenshot({ path: path.join(shots, 'FAIL-' + tag + '.png') }).catch(() => {});
    console.error(`FAILED (${tag}):`, e.message);
    if (errors.length) console.error('page errors:', errors);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
