// Development verification for Eight Impossible Things.
// Build first:  node ../eight-impossible-things/build.cjs
// Run:          PLAYWRIGHT_MODULE=/path/to/playwright node eight-impossible-things.cjs
// Plays every star from start to finish, the ninth star, the book and the grown-ups page,
// in English and in Danish, in both colour themes, at several widths.
// Run only some of the runs with EIT_ONLY, for example EIT_ONLY=da (matches the run tags).
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const url = process.env.EIT_URL || 'file://' + path.join(__dirname, '..', 'eight-impossible-things', 'dev', 'index.html');
const shots = path.join(__dirname, 'screenshots', 'eight');
fs.mkdirSync(shots, { recursive: true });

// Everything the page says that the checks read, per language.
const T = {
  en: {
    long: 'The Sun is overhead in one town but makes a shadow in the other because the ground is curved, so the angle of the shadow shows the slice of the pump water evidence.',
    short: 'I believe the pump water is the cause.',
    question: 'How do birds know which way is south when they migrate?', questionSeen: /How do birds know/,
    firstStep: 'Watch the geese by the lake and note which way they fly.',
    earthTitle: /Measure the whole Earth/,
    toastNinth: /all eight/, shadow: /12\.6 cm/, flat: /vanish together/, revisit: /evidence points another way/,
    typeNumber: /Type a number/, zero: /zero on this scale/, answer50: /The answer is 50/, zeros: /zeros/, idea: /small thing/,
    lit: /lit/, around: '40,000', story: /librarian/,
    wheelZero: /changes nothing/, msg1: 'BRING THE MAPS TO THE HARBOUR AT SUNRISE', wrongPlace: 'library', place: 'Harbour',
    msg2: 'A SCHOLAR IN BAGHDAD CAN READ ANY SECRET LETTER', city: 'baghdad', taller: /taller/, msg3: /^DEAR READER, EVERY LANGUAGE/,
    twoThings: /Two things changed/, fair: /only the weight changed/, long225: /225 cm[\s\S]*15\.[01] s/,
    pattern: /25 cm\s+1\.0 s[\s\S]*100 cm\s+2\.0 s[\s\S]*225 cm\s+3\.0 s/, wide: /2\.01 s[\s\S]*2\.28 s/,
    io: /A\s+0 million km\s+on time[\s\S]*C\s+150 million km\s+500 s[\s\S]*E\s+300 million km\s+1,000 s/,
    stuck: /Stuck at Kneiphof island, with 1 bridge still uncrossed/, noTouch: /does not touch/, townStuck: /Stuck/, notQuite: /Not quite/,
    towns: /Three Isles\s+0\s+yes[\s\S]*Long Reach\s+2\s+yes[\s\S]*Starfish Quay\s+4\s+no[\s\S]*House Rock\s+2\s+yes[\s\S]*Crossways\s+4\s+no/,
    threeOfFour: /3 of 4/, mayor: /Every bridge crossed exactly once/,
    west45: /15:00[\s\S]*45° W/, east30: /10:00[\s\S]*30° E/, wrongSide: /wrong side/, hours: /number of hours/, minutes: /add the minutes/,
    allMade: /All made/, threeCards: /Three cards are enough/,
    blocks: /eight outlined blocks/, oldPump: /old does not make/,
    oneLeft: /One star is left/, answers: [20, 21, 5, 9, 15, 19, 17, 14], tiles: 'TUEIOSQN', wrongPass: 'quiet one', pass: 'Question',
    writeFirst: /Write your question first/, complete: /constellation is complete/,
    book: /The Book of Test Comet/, key: /40,000 km/,
    showCode: 'Show expedition code', addCode: 'Add explorer from code', badCode: /could not be read/, another: '+ Another explorer'
  },
  da: {
    long: 'Solen står lodret over den ene by, men giver en skygge i den anden, fordi jorden er krum, så vinklen på skyggen viser, hvor stort et udsnit af cirklen der er mellem byerne, pumpe, vand og bevis.',
    short: 'Jeg mener, at vandet fra pumpen er årsagen.',
    question: 'Hvordan ved fuglene, hvilken vej der er syd, når de trækker?', questionSeen: /Hvordan ved fuglene/,
    firstStep: 'Hold øje med gæssene ved søen, og skriv ned, hvilken vej de flyver.',
    earthTitle: /Mål hele Jorden/,
    toastNinth: /alle otte/, shadow: /12,6 cm/, flat: /forsvinder samtidig/, revisit: /Beviserne peger en anden vej/,
    typeNumber: /Skriv et tal/, zero: /nul på denne skala/, answer50: /Svaret er 50/, zeros: /nullerne/, idea: /det lille/,
    lit: /tændt/, around: '40.000', story: /Bibliotekaren/,
    wheelZero: /ændrer hjulet ingenting/, msg1: 'BRING KORTENE TIL HAVNEN VED SOLOPGANG', wrongPlace: 'biblioteket', place: 'Havnen',
    msg2: 'EN KLOG MAND I BAGDAD KAN TYDE ALLE HEMMELIGE BREVE', city: 'bagdad', taller: /højere/, msg3: /^TIL DIG, DER TYDER DETTE BREV/,
    twoThings: /To ting blev ændret/, fair: /Kun vægten blev ændret/, long225: /225 cm[\s\S]*15,[01] s/,
    pattern: /25 cm\s+1,0 s[\s\S]*100 cm\s+2,0 s[\s\S]*225 cm\s+3,0 s/, wide: /2,01 s[\s\S]*2,28 s/,
    io: /A\s+0 millioner km\s+til tiden[\s\S]*C\s+150 millioner km\s+500 s[\s\S]*E\s+300 millioner km\s+1\.000 s/,
    stuck: /Du sidder fast på øen Kneiphof, og der er 1 bro, du ikke har krydset/, noTouch: /går ikke fra/, townStuck: /Du sidder fast/, notQuite: /Ikke helt/,
    towns: /Treøerne\s+0\s+ja[\s\S]*Langstræk\s+2\s+ja[\s\S]*Søstjernekajen\s+4\s+nej[\s\S]*Husklippen\s+2\s+ja[\s\S]*Krydsvejen\s+4\s+nej/,
    threeOfFour: /3 af 4/, mayor: /Hver bro er krydset præcis én gang/,
    west45: /15:00[\s\S]*45° V/, east30: /10:00[\s\S]*30° Ø/, wrongSide: /forkert side/, hours: /antallet af timer/, minutes: /Læg nu minutterne til/,
    allMade: /Alle er lavet/, threeCards: /Tre kort er nok/,
    blocks: /otte indrammede husblokke/, oldPump: /ikke farlig af at være gammel/,
    oneLeft: /Der er én stjerne tilbage/, answers: [18, 21, 5, 9, 7, 19, 4, 14], tiles: 'RUEIGSDN', wrongPass: 'under sig', pass: 'Undre sig',
    writeFirst: /Skriv dit spørgsmål først/, complete: /Stjernebilledet er færdigt/,
    book: /Test Comets bog/, key: /40\.000 km/,
    showCode: 'Vis ekspeditionskode', addCode: 'Tilføj opdager fra kode', badCode: /kunne ikke læses/, another: '+ En opdager mere'
  }
};

// The Danish desktop run lets the page pick Danish from the browser language; the Danish phone run uses the EN/DA switch.
const RUNS = [
  { tag: 'dark-desktop', lang: 'en', viewport: { width: 1280, height: 1000 }, colorScheme: 'dark' },
  { tag: 'light-phone', lang: 'en', viewport: { width: 390, height: 844 }, colorScheme: 'light', deviceScaleFactor: 2, hasTouch: true },
  { tag: 'da-light-desktop', lang: 'da', locale: 'da-DK', viewport: { width: 1280, height: 1000 }, colorScheme: 'light' },
  { tag: 'da-dark-phone', lang: 'da', viewport: { width: 390, height: 844 }, colorScheme: 'dark', deviceScaleFactor: 2, hasTouch: true }
].filter(r => !process.env.EIT_ONLY || r.tag.includes(process.env.EIT_ONLY));

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const errors = [], external = [];
  let page, tag = '';
  try {
   for (const run of RUNS) {
    tag = run.tag;
    const t = T[run.lang], other = run.lang === 'da' ? 'en' : 'da';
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
    const pageLang = () => page.evaluate(() => document.documentElement.lang);
    let shotNo = 0;
    // shot(name): the current viewport. shot(name, selector): just that element (a lab or a figure).
    const shot = async (name, sel) => {
      const file = path.join(dir, String(++shotNo).padStart(2, '0') + '-' + name + '.png');
      if (sel) await $(sel).first().screenshot({ path: file }); else { await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(250); await page.screenshot({ path: file }); }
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
    async function num(q, ask, v) { await $(`#a-${q}-${ask}`).fill(String(v)); await click(`[data-ask="${ask}"] [data-act=check]`); }
    async function predict(k, c) { await $('.predict').nth(k).locator(`[data-choice="${c}"]`).click(); await $('.predict').nth(k).locator('[data-act=lock]').click(); }
    async function write(q, text) { await $(`#w-${q}-explain`).fill(text || t.long); }
    async function light(q) {
      await click('[data-act=light]');
      await page.waitForSelector('#view[data-route=sky]');
      assert(await $(`[data-star="${q}"].lit`).count(), `star ${q} should be lit`);
      assert(await $(`[data-thing="${q}"].lit`).count(), `list row ${q} should be lit`);
    }
    const open = async q => { await page.evaluate(h => { location.hash = h; }, q); await page.waitForSelector(`#view[data-route=${q}]`); };
    const range = async (sel, v) => $(sel).evaluate((el, val) => { el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    const punch = async (lab, rows) => { for (let i = 0; i < rows.length; i++) for (const v of [16, 8, 4, 2, 1]) if (rows[i] & v) await click(`[data-lab="${lab}"] [data-row="${i}"] [data-v="${v}"]`); };

    // ---------- language ----------
    assert.equal(await pageLang(), run.locale === 'da-DK' ? 'da' : 'en', 'the first visit follows the browser language');
    if (await pageLang() !== run.lang) await click(`[data-lang=${run.lang}]`);
    assert.equal(await pageLang(), run.lang);
    assert.equal(await $(`[data-lang=${run.lang}]`).getAttribute('aria-pressed'), 'true');
    assert.match(await $('[data-thing=earth]').innerText(), t.earthTitle);

    // ---------- welcome ----------
    assert.equal(await page.title(), 'Eight Impossible Things');
    assert.equal(await $('[data-thing]').count(), 9, 'eight things and the ninth');
    await fit('welcome');
    await shot('welcome');
    await click('[data-thing=earth]');                         // no explorer yet: stays on the sky
    assert.equal(await page.evaluate(() => location.hash), '');
    await click('[data-act=begin]');                           // empty codename is refused
    assert.equal(await $('.who').count(), 0);
    await $('#ex-name').fill('Test Comet');
    await click('[data-act=begin]');
    assert.match(await $('.who summary').innerText(), /Test Comet/);
    await click('[data-star=ninth]');
    assert.match(await $('#toast').innerText(), t.toastNinth);

    // ---------- 1 earth ----------
    await open('earth');
    await notReady();
    await shot('earth-story');
    await shot('earth-well', '.fig svg');
    await predict(0, 'none');
    await next();
    await click('[data-mode=flat]'); await range('#earth-d', 800);
    await notReady();
    await click('[data-mode=curve]'); await range('#earth-d', 800);
    assert.match(await $('[data-lab=shadow] .readout').innerText(), t.shadow);
    await shot('earth-shadow', '[data-lab=shadow]');
    await choice('shape', 'flat'); assert.match(await $('[data-ask=shape] .fb.try').innerText(), t.flat);
    await choice('shape', 'curve'); await solved('shape');
    assert.match(await $('.revisit').innerText(), t.revisit);
    await fit('earth lab');
    await next();
    await num('earth', 'angle', 'seven'); assert.match(await $('[data-ask=angle] .fb').innerText(), t.typeNumber);
    await num('earth', 'angle', '90'); assert.match(await $('[data-ask=angle] .fb.try').innerText(), t.zero);
    await num('earth', 'angle', '7,2'); await solved('angle');                    // Danish decimal comma, accepted in both languages
    await fit('earth angle');
    await shot('earth-protractor', '.fig >> nth=0'); await shot('earth-same-angle', '.fig >> nth=1'); await shot('earth-ask', '[data-ask=angle]');
    await next();
    for (let i = 0; i < 5; i++) await click('[data-act=stamp]');
    await shot('earth-stamp', '[data-lab=stamp]');
    await num('earth', 'slices', 40);
    await click('[data-ask=slices] [data-act=nudge]'); await click('[data-ask=slices] [data-act=nudge]'); await click('[data-ask=slices] [data-act=nudge]');
    await num('earth', 'slices', 45);
    await click('[data-ask=slices] [data-act=show]');
    assert.match(await $('[data-ask=slices] .nudges').innerText(), t.answer50);
    await num('earth', 'slices', 50); await solved('slices');
    await num('earth', 'around', 4000); assert.match(await $('[data-ask=around] .fb.try').innerText(), t.zeros);
    await num('earth', 'around', '40.000'); await solved('around');                // thousands separator
    await next();
    await notReady();
    await $('#w-earth-explain').fill('too short');
    await notReady();
    await write('earth');
    assert.equal(await $('.wordchips .chip.on').count(), 4, 'all four helper words light up, inflected forms included');
    await next();
    assert.match(await $('.idea').innerText(), t.idea);
    await click('details.stretch summary');
    await num('earth', 'xslices', 100); await num('earth', 'xmoon', '10 900 km'); await solved('xmoon');
    assert.match(await $('details.stretch summary').innerText(), /✓/);
    await fit('earth star');
    await shot('earth-star'); await shot('earth-star-cards', '.step');
    await light('earth');
    await shot('sky-one-lit');

    // reload keeps progress and the language
    await page.reload();
    assert.equal(await pageLang(), run.lang, 'the chosen language survives a reload');
    assert(await $('[data-star=earth].lit').count(), 'progress survives a reload');
    await open('earth');
    assert.match(await $('#step-title').innerText(), t.lit);
    await click('.rail button >> nth=3');
    assert.equal(await $('#a-earth-around').inputValue(), t.around);

    // the other language shows the same progress in its own words and number format; then back again
    await click(`[data-lang=${other}]`);
    assert.equal(await pageLang(), other);
    assert.equal(await $('#a-earth-around').inputValue(), T[other].around);
    await open('sky');
    assert.match(await $('[data-thing=earth]').innerText(), T[other].earthTitle);
    assert(await $('[data-star=earth].lit').count(), 'the star stays lit in the other language');
    await shot('sky-other-language');
    await click(`[data-lang=${run.lang}]`);
    assert.match(await $('[data-thing=earth]').innerText(), t.earthTitle);
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('eight-impossible-things-v1')).ex[0].lang), run.lang, 'the explorer remembers their language');

    // ---------- 2 code ----------
    await open('code');
    await click('[data-lab=wheel1] [data-act=readable]'); assert.match(await $('[data-lab=wheel1] .say.try').innerText(), t.wheelZero);
    for (let i = 0; i < 3; i++) await click('[data-lab=wheel1] [data-act=turn]');
    assert.equal(await $('[data-lab=wheel1] [data-out]').innerText(), t.msg1);
    await click('[data-lab=wheel1] [data-act=readable]');
    await num('code', 'where', t.wrongPlace); await num('code', 'where', t.place); await solved('where');
    await choice('wrap', 'wrap');
    await fit('code wheel');
    await shot('code-wheel', '[data-lab=wheel1]');
    await next();
    await predict(0, 'safe');
    for (let i = 0; i < 15; i++) await click('[data-lab=wheel2] [data-act=turn-back]');           // 26 - 15 = 11
    assert.equal(await $('[data-lab=wheel2] [data-out]').innerText(), t.msg2);
    await click('[data-lab=wheel2] [data-act=readable]');
    await num('code', 'city', t.city); await num('code', 'keys', 25);
    await next();
    await click('[data-bar=A]'); assert.match(await $('[data-lab=count] .say.try').innerText(), t.taller);
    await click('[data-bar=L]');
    await num('code', 'steps', 7);
    for (let i = 0; i < 7; i++) await click('[data-lab=wheel3] [data-act=turn]');
    assert.match(await $('[data-lab=wheel3] [data-out]').innerText(), t.msg3);
    await click('[data-lab=wheel3] [data-act=readable]');
    await fit('code count');
    await shot('code-count', '[data-lab=count]'); await shot('code-strip', '.fig');
    await next();
    await shot('code-short');
    await choice('short', 'small'); await num('code', 'h', 3);
    await next(); await write('code'); await next();
    await click('details.stretch summary');
    await $('#tool-text').fill('Meet me at noon');
    assert.equal(await $('[data-lab=tool] .msg.out').innerText(), 'RJJY RJ FY STTS');
    await shot('code-tool', '[data-lab=tool]');
    await light('code');

    // ---------- 3 swing ----------
    await open('swing');
    await predict(0, 'longer'); await predict(1, 'longer'); await predict(2, 'longer');
    await next();
    const rel = lab => click(`[data-lab=${lab}] [data-act=release]`);
    await rel('main');
    await click('[data-lab=main] [data-set=m2]'); await click('[data-lab=main] [data-set=a20]'); await rel('main');
    assert.match(await $('[data-lab=main] .say.try').innerText(), t.twoThings);
    await click('[data-lab=main] [data-set=m0]'); await rel('main');                      // only weight changed
    assert.match(await $('[data-lab=main] .say.good').innerText(), t.fair);
    await click('[data-lab=main] [data-set=a5]'); await rel('main');                      // only swing changed
    await notReady();
    await range('#pend-L-main', 225); await rel('main');                                   // only length changed
    assert.match(await $('[data-lab=main] table').innerText(), t.long225);
    await choice('m', 'same'); await choice('a', 'same'); await choice('l', 'longer');
    assert.equal(await $('.revisit').count(), 3);
    await fit('swing lab');
    await shot('swing-main', '[data-lab=main]'); await shot('swing-revisit', '.revisit >> nth=0');
    await next();
    for (const L of [25, 100, 225]) { await click(`[data-lab=pattern] [data-set=L${L}]`); await rel('pattern'); }
    assert.match(await $('[data-lab=pattern] table').innerText(), t.pattern);
    await shot('swing-pattern', '[data-lab=pattern]');
    await num('swing', 'four', 400); await num('swing', 'five', 625);
    await next(); await write('swing'); await next();
    await click('details.stretch summary');
    await click('[data-lab=wide] [data-set=a10]'); await rel('wide'); await click('[data-lab=wide] [data-set=a80]'); await rel('wide');
    assert.match(await $('[data-lab=wide] table').innerText(), t.wide);
    await choice('xwide', 'longer');
    await light('swing');

    // ---------- 4 light ----------
    await open('light');
    await shot('light-story');
    await predict(0, 'ontime'); await next();
    for (const i of [0, 2, 4]) { await click(`[data-lab=io] [data-set=post${i}]`); await click('[data-lab=io] [data-act=watch]'); }
    assert.match(await $('[data-lab=io] table').innerText(), t.io);
    await choice('why', 'light');
    await fit('light lab');
    await shot('light-io', '[data-lab=io]');
    await next();
    await num('light', 'speed', '300 000'); await solved('speed');
    await num('light', 'sun', 500); await choice('dark', 'later');
    await next(); await write('light'); await next();
    await click('details.stretch summary'); await num('light', 'xmoon', '1,3'); await num('light', 'xjup', 2100); await solved('xjup');
    await light('light');

    // ---------- 5 bridges ----------
    await open('bridges');
    const node = (lab, n) => $(`[data-lab=${lab}] [data-node="${n}"]`).first().dispatchEvent('click');
    const edge = (lab, e) => $(`[data-lab=${lab}] [data-edge="${e}"]`).first().dispatchEvent('click');
    for (let k = 0; k < 3; k++) {
      await node('walk', 'N');
      for (const e of ['b1', 'b3', 'b4', 'b2', 'b6', 'b5']) await edge('walk', e);
      assert.match(await $('[data-lab=walk] .say').innerText(), t.stuck);
      if (k < 2) { await notReady(); await click('[data-lab=walk] [data-act=again]'); }
    }
    await edge('walk', 'b7'); assert.match(await $('[data-lab=walk] .say').innerText(), t.noTouch);
    await click('[data-lab=walk] [data-act=undo]'); await edge('walk', 'b7');                // undo then a different way on
    await choice('fail', 'maybe');
    await fit('bridges walk');
    await shot('bridges-walk', '[data-lab=walk]');
    await next();
    const town = async (id, odd, start, edges, can) => {
      await click(`[data-town=${id}]`);
      await click(`[data-lab=towns] [data-odd="${odd}"]`);
      await node('towns', start);
      for (const e of edges) await edge('towns', e);
      if (!can) { assert.match(await $('[data-lab=towns] .say').innerText(), t.townStuck); await click('[data-lab=towns] [data-act=cant]'); }
    };
    await click('[data-lab=towns] [data-odd="3"]'); assert.match(await $('[data-lab=towns] .say.try').innerText(), t.notQuite);
    await town('A', 0, 'a', ['e0', 'e1', 'e2'], true);
    await town('B', 2, 'a', ['e0', 'e1'], true);
    await town('C', 4, 'a', ['e0', 'e1'], false);
    await town('D', 2, 'p', ['e1', 'e4', 'e5', 'e3', 'e7', 'e0', 'e6', 'e2'], true);
    await notReady();
    await town('E', 4, 'a', ['e0', 'e1', 'e2', 'e3', 'e4'], false);
    assert.match(await $('[data-lab=towns] table').innerText(), t.towns);
    await choice('rule', 'two');
    await fit('bridges towns');
    await shot('bridges-towns', '[data-lab=towns]');
    await next();
    await choice('ends', 'ends');
    await shot('bridges-map-fig', '.fig');
    for (const [f, v] of [['n', 3], ['k', 4], ['l', 3], ['s', 3]]) await $(`#a-bridges-counts-${f}`).fill(String(v));
    await click('[data-ask=counts] [data-act=check]'); assert.match(await $('[data-ask=counts] .fb.try').innerText(), t.threeOfFour);
    await $('#a-bridges-counts-k').fill('5'); await click('[data-ask=counts] [data-act=check]');
    await num('bridges', 'odd', 4);
    await next();
    await click('[data-plan=build-A]'); await click('[data-lab=mayor] [data-act=replan]');
    await click('[data-plan=close-b5]');
    await node('mayor', 'K'); await edge('mayor', 'b1'); await click('[data-lab=mayor] [data-act=again]');
    await node('mayor', 'N');
    for (const e of ['b1', 'b3', 'b4', 'b2', 'b6', 'b7']) await edge('mayor', e);
    assert.match(await $('[data-lab=mayor] .say.good').innerText(), t.mayor);
    await shot('bridges-mayor', '[data-lab=mayor]');
    await next(); await write('bridges'); await next();
    await click('details.stretch summary'); await choice('xstar', 'yes'); await choice('xwin', 'no');
    await shot('bridges-stretch', 'details.stretch');
    await light('bridges');

    // ---------- 6 ship ----------
    await open('ship');
    for (let i = 0; i < 3; i++) await click('[data-act=hour]');
    assert.match(await $('[data-lab=spin] .readout').innerText(), t.west45);
    for (let i = 0; i < 5; i++) await click('[data-act=hour-back]');
    assert.match(await $('[data-lab=spin] .readout').innerText(), t.east30);
    await num('ship', 'perhour', 15);
    await fit('ship spin');
    await shot('ship-spin', '[data-lab=spin]');
    await next();
    await predict(0, 'east'); await num('ship', 'two', 30);
    const mark = async (lab, id, deg, side) => { await $(`#fog-deg-${id}`).fill(String(deg)); await click(`[data-lab=${lab}] [data-side=${side}]`); await click(`[data-lab=${lab}] [data-act=mark]`); };
    await mark('fogA', 0, 15, 'E'); assert.match(await $('[data-lab=fogA] .say.try').innerText(), t.wrongSide);
    await mark('fogA', 0, 1, 'W'); assert.match(await $('[data-lab=fogA] .say.try').innerText(), t.hours);
    await mark('fogA', 0, 15, 'W'); await mark('fogA', 0, 45, 'W');
    await fit('ship fog');
    await shot('ship-fogA', '[data-lab=fogA]');
    await next();
    await num('ship', 'permin', 4);
    await mark('fogB', 2, 60, 'W'); assert.match(await $('[data-lab=fogB] .say.try').innerText(), t.minutes);
    await click('[data-lab=fogB] [data-act=fog-nudge]');
    await mark('fogB', 2, 65, 'W'); await mark('fogB', 2, 77, 'W');
    assert.match(await $('[data-lab=fogB] .readout').innerText(), /Jamaica/);
    await num('ship', 'err', 1);
    await shot('ship-fogB', '[data-lab=fogB]');
    await next(); await choice('five', 'two'); await write('ship'); await next();
    await click('details.stretch summary'); await choice('xside', 'east'); await num('ship', 'xdeg', 35);
    await light('ship');

    // ---------- 7 loom ----------
    await open('loom');
    await punch('copy', [4, 14, 31, 4, 4]);
    await fit('loom copy');
    await shot('loom-copy', '[data-lab=copy]');
    await next();
    const hole = v => click(`[data-lab=sum] [data-row="0"] [data-v="${v}"]`);
    for (const v of [4, 1, 1, 8, 8, 16, 1, 4, 2]) await hole(v);        // 5, then 12, then 21, then 19
    assert.match(await $('[data-lab=sum] .say.good').innerText(), t.allMade);
    await shot('loom-sum', '[data-lab=sum]'); await shot('loom-card-fig', '.fig');
    await num('loom', 'read', 21); await num('loom', 'max', 31);
    await next();
    await punch('pic', [10, 31, 31, 14]); await notReady(); await punch('pic', [0, 0, 0, 0, 4]);
    await choice('what', 'heart');
    await shot('loom-pic', '[data-lab=pic]');
    await next();
    await predict(0, 'twelve'); await punch('loop', [17, 10, 4]);
    assert.match(await $('.revisit').innerText(), t.threeCards);
    await fit('loom loop');
    await shot('loom-loop', '[data-lab=loop]');
    await next();
    await shot('loom-word-fig', '.fig');
    await num('loom', 'ada', 'ada'); await write('loom'); await shot('loom-write', '.write'); await next();
    await click('details.stretch summary'); await punch('design', [4, 14, 31]);
    assert.equal(await $('[data-nums]').innerText(), '4, 14, 31, 0, 0, 0, 0');
    await shot('loom-design', '[data-lab=design]');
    await light('loom');

    // ---------- 8 map ----------
    await open('map');
    await predict(0, 'pump'); await next();
    for (let i = 0; i < 10; i++) await click(`[data-block="${i % 6}-${Math.floor(i / 6)}"]`);
    await click('[data-act=helpers]');
    for (const [id, sum] of [['A', 13], ['B', 9], ['D', 14], ['E', 8]]) { await click(`[data-set=pump${id}]`); await $('#map-sum').fill(String(sum)); await click('[data-act=sum]'); }
    await notReady();
    await click('[data-pump=C]'); await $('#map-sum').fill('89'); await click('[data-act=sum]'); assert.match(await $('[data-lab=map] .say.try').innerText(), t.blocks);
    await $('#map-sum').fill('90'); await click('[data-act=sum]');
    await choice('which', 'broad'); await choice('proof', 'yes'); await choice('proof', 'notyet');
    await fit('map lab');
    await shot('map-lab', '[data-lab=map]');
    await next();
    await click('[data-case="0"] [data-q="0"]'); assert.equal(await $('[data-case="0"] [data-verdict]').count(), 0);
    await click('[data-case="0"] [data-q="1"]'); await click('[data-case="0"] [data-verdict=against]'); await click('[data-case="0"] [data-verdict=fits]');
    await click('[data-case="1"] [data-q="2"]'); await click('[data-case="1"] [data-verdict=fits]');
    await notReady();
    await click('[data-case="2"] [data-q="0"]'); await click('[data-case="2"] [data-verdict=fits]');
    await fit('map cases');
    await shot('map-cases', '[data-lab=cases]');
    await next();
    for (const e of ['map', 'old', 'brewery']) await click(`[data-ev=${e}]`);
    await click('[data-act=check-ev]'); assert.match(await $('[data-lab=evidence] .say.try').innerText(), t.oldPump);
    await click('[data-ev=old]'); await click('[data-ev=widow]'); await click('[data-act=check-ev]');
    await $('#w-map-explain').fill(t.short); await notReady();
    await write('map');
    await shot('map-evidence', '[data-lab=evidence]');
    await next();
    await click('details.stretch summary'); await choice('xfood', 'fruit'); await choice('xtwo', 'ask');
    await shot('map-stretch', 'details.stretch');
    await light('map');

    // ---------- the ninth star ----------
    assert.match(await $('.constellation figcaption').innerText(), t.oneLeft);
    await click('[data-thing=ninth]');
    await page.waitForSelector('#view[data-route=ninth]');
    assert.equal(await $('[data-ask=pass]').count(), 0, 'password hidden until all keys are found');
    for (let i = 0; i < 8; i++) await num('ninth', 'k' + (i + 1), t.answers[i]);
    assert.equal(await $('.tiles').innerText().then(x => x.replace(/\s/g, '')), t.tiles);
    await num('ninth', 'pass', t.wrongPass); await num('ninth', 'pass', t.pass); await solved('pass');
    await click('[data-act=light9]'); assert.match(await $('.page .count').last().innerText(), t.writeFirst);
    await $('#ninth-question').fill(t.question);
    await click('[data-way=map]'); await click('[data-way=swing]');
    await $('#ninth-step').fill(t.firstStep);
    await fit('ninth');
    await shot('ninth'); await shot('ninth-keys', '.page .keys >> nth=0'); await shot('ninth-own', '.page .keys >> nth=-1');
    await click('[data-act=light9]');
    const finale = await $('.finale').innerText();
    assert.match(finale, t.complete); assert.match(finale, t.questionSeen);
    await shot('finale', '.finale');
    await open('sky');
    assert.equal(await $('.star.lit').count(), 9);
    assert.equal(await $('.link.lit').count(), 8);
    await shot('sky-complete'); await shot('sky-constellation', '.constellation');

    // ---------- book, grown-ups, moving an explorer ----------
    await open('book');
    assert.equal(await $('.entry blockquote').count(), 9);
    assert.match(await $('.page h1').innerText(), t.book);
    await fit('book');
    await shot('book');
    await open('grownups');
    assert.equal(await $('details.key').count(), 8);
    await click('details.key >> nth=0');
    assert.match(await $('details.key').first().innerText(), t.key);
    await fit('grownups');
    await shot('grownups');
    await page.getByRole('button', { name: t.showCode }).click();
    const code = await $('.code-box').first().inputValue();
    assert(code.length > 200, 'expedition code present');
    await $('#import-code').fill('not a code');
    await page.getByRole('button', { name: t.addCode }).click();
    assert.match(await $('#toast').innerText(), t.badCode);
    await $('#import-code').fill(code);
    await page.getByRole('button', { name: t.addCode }).click();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('eight-impossible-things-v1')).ex.length), 2);
    assert.equal(await pageLang(), run.lang, 'an imported explorer brings their language along');
    await open('sky');
    assert.equal(await $('.star.lit').count(), 9, 'imported explorer keeps their stars');
    // a second, fresh explorer starts empty and does not see the first one's work
    await click('.who summary'); await page.getByRole('button', { name: t.another }).click();
    await $('#ex-name').fill('<b>Quiet Otter</b>'); await click('[data-act=begin]');
    assert.equal(await $('.star.lit').count(), 0);
    assert.equal(await $('.who summary b').count(), 0, 'names are shown as text, never as markup');
    // every explorer keeps their own language: the new one changes it, the first one does not follow
    await click(`[data-lang=${other}]`);
    await click('.who summary'); await $('.who-menu button').nth(0).click();
    assert.equal(await pageLang(), run.lang, 'the first explorer still has their own language');
    assert.equal(await $('.star.lit').count(), 9);
    await click('.who summary'); await $('.who-menu button').nth(2).click();
    assert.equal(await pageLang(), other, 'and the new explorer has theirs');
    assert.equal(await $('.star.lit').count(), 0);
    await open('book');
    assert.equal(await $('.entry blockquote').count(), 0);
    // Damaged storage is survivable; with nothing remembered, the language follows the browser again.
    // The page saves its own state as it unloads, so the damaged record is planted as the next load begins.
    await page.addInitScript(() => localStorage.setItem('eight-impossible-things-v1', '{"ex":[{"id":5,"q":{"earth":{"s":"x","a":7,"lab":[1,2]}}}],"cur":9}'));
    await page.reload();
    const fallback = run.locale === 'da-DK' ? 'da' : 'en';
    assert.equal(await pageLang(), fallback);
    assert.match(await $('.who summary').innerText(), /^\s*Explorer\s*$/, 'the damaged record becomes one nameless explorer');
    assert.equal(await $('.star.lit').count(), 0);
    await open('earth');
    assert.match(await $('#step-title').innerText(), T[fallback].story);
    await predict(0, 'none'); await next();                    // and that explorer can carry on from there
    assert.equal(await page.evaluate(() => typeof JSON.parse(localStorage.getItem('eight-impossible-things-v1')).ex[0].id), 'string', 'a damaged id is replaced');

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
