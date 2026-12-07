// Development verification for Seven Smart Plays.
// Build first:  node ../seven-smart-plays/build.cjs
// Run:          PLAYWRIGHT_MODULE=/path/to/playwright node seven-smart-plays.cjs
// Plays every play from the first step to the notebook, the eighth stop, the notebook and the grown-ups page,
// in English, Danish and Spanish, in both colour themes, at several widths.
// Run only some of the runs with SSP_ONLY, for example SSP_ONLY=es (matches the run tags).
// The page carries its own fonts and must ask the internet for nothing. SSP_OFFLINE=1 runs with the browser's network switched off,
// which is the saved file opened with no internet. SSP_SHOTS=/some/folder sends the screenshots somewhere else, for comparing two runs.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const url = process.env.SSP_URL || 'file://' + path.join(__dirname, '..', 'seven-smart-plays', 'dev', 'index.html');
const OFFLINE = !!process.env.SSP_OFFLINE;
const shots = process.env.SSP_SHOTS || path.join(__dirname, 'screenshots', 'plays');
fs.mkdirSync(shots, { recursive: true });
const STORE = 'seven-smart-plays-v1';

// What the page says that the checks read, per language. Most checks use data attributes and do not depend on language.
const T = {
  en: { title: 'Seven Smart Plays', bounce: /Why does a ball never bounce/, look: /Let go and watch/, needName: /First pick a shirt name/, book: /Test Lynx’s notebook/, noName: /No name/,
    ownNext: /take your own shot/, all8: /All eight plays found/, numbersFirst: /at least three numbers/, writeFirst: /Write what you found first/, badCode: /could not be read/, arrived: /has arrived/,
    long: 'The ball hits the floor and half of the height turns into warmth and sound.', found: 'My numbers went up after three days of practice.', ask: 'Why was day two lower?',
    earlier: /earlier bounce/, newWay: /A new way/, have: /already have/, every: /every way: 4 in all/, only3: /Only 3 shots/, clean: /8 clean baskets out of 10/, cannot: /cannot get through/,
    star: /drew a star/, never: /never touched it/, cup: /wins the cup/, work: /Work the others out/,
    showAnswer: 'Show the answer', chooseFirst: /Choose one first/, guessed: /never marked wrong here/, different: /Your guess was different/, guessRight: /Your guess is right/, lock: /\block(ed)?\b/i },
  da: { title: 'Syv smarte træk', bounce: /Hvorfor hopper en bold aldrig/, look: /Slip, og kig/, needName: /Vælg først et navn til din trøje/, book: /Test Lynx’ notesbog/, noName: /Uden navn/,
    ownNext: /Nu er det dit skud/, all8: /Alle otte træk er fundet/, numbersFirst: /mindst tre tal/, writeFirst: /Skriv først, hvad du fandt/, badCode: /kunne ikke læses/, arrived: /er ankommet/,
    long: 'Bolden rammer gulvet, og det halve af højden bliver til varme og lyd.', found: 'Mine tal blev højere efter tre dages øvelse.', ask: 'Hvorfor var dag to lavere?',
    earlier: /tidligere hop/, newWay: /En ny måde/, have: /har allerede/, every: /alle måderne: 4 i alt/, only3: /Kun 3 skud/, clean: /8 rene scoringer ud af 10/, cannot: /kan ikke komme igennem/,
    star: /tegnede en stjerne/, never: /rørte den aldrig/, cup: /vinder turneringen/, work: /Regn de andre ud/,
    showAnswer: 'Vis svaret', chooseFirst: /Giv dit bud først/, guessed: /aldrig en fejl for et bud/, different: /Du havde et andet bud/, guessRight: /Dit bud er rigtigt/, lock: /(^|\s)lås/i },
  es: { title: 'Siete jugadas maestras', bounce: /¿Por qué un balón nunca rebota/, look: /Suelta y mira/, needName: /Primero elige un nombre para tu camiseta/, book: /Cuaderno de Test Lynx/, noName: /Sin nombre/,
    ownNext: /te toca tirar a ti/, all8: /Ya tienes las ocho jugadas/, numbersFirst: /al menos tres números/, writeFirst: /Primero escribe lo que has descubierto/, badCode: /No se ha podido leer/, arrived: /ha llegado/,
    long: 'El balón toca el suelo y la mitad de la altura se convierte en calor y sonido.', found: 'Mis números subieron después de tres días de práctica.', ask: '¿Por qué bajó el segundo día?',
    earlier: /rebote anterior/, newWay: /Una manera nueva/, have: /Ya tienes/, every: /todas las maneras: 4 en total/, only3: /solo 3 tiros/, clean: /8 canastas limpias de 10/, cannot: /No puede pasar/,
    star: /dibujado una estrella/, never: /no lo han tocado nunca/, cup: /gana el torneo/, work: /Vuelve a calcular/,
    showAnswer: 'Ver la respuesta', chooseFirst: /Primero elige una/, guessed: /nunca se marca como error/, different: /Tu idea era otra/, guessRight: /Tu idea es correcta/, lock: /Guardar mi idea|Guardada/ }
};
const NEXT = { en: 'da', da: 'es', es: 'en' };

const RUNS = [
  { tag: 'en-dark-desktop', lang: 'en', viewport: { width: 1280, height: 1000 }, colorScheme: 'dark' },
  { tag: 'da-light-phone', lang: 'da', locale: 'da-DK', viewport: { width: 390, height: 844 }, colorScheme: 'light', deviceScaleFactor: 2, hasTouch: true },
  { tag: 'es-light-desktop', lang: 'es', locale: 'es-ES', viewport: { width: 1280, height: 1000 }, colorScheme: 'light' },
  { tag: 'es-dark-phone', lang: 'es', viewport: { width: 390, height: 844 }, colorScheme: 'dark', deviceScaleFactor: 2, hasTouch: true }
].filter(r => !process.env.SSP_ONLY || r.tag.includes(process.env.SSP_ONLY));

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
    fs.rmSync(path.join(shots, 'FAIL-' + tag + '.png'), { force: true });   // a failure picture left by an earlier run would mislead
    const context = await browser.newContext({ viewport: run.viewport, reducedMotion: 'reduce', colorScheme: run.colorScheme, deviceScaleFactor: run.deviceScaleFactor || 1, hasTouch: !!run.hasTouch, locale: run.locale || 'en-GB' });
    if (OFFLINE) await context.setOffline(true);
    page = await context.newPage();
    page.on('pageerror', e => errors.push(tag + ': ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(tag + ' console: ' + m.text()); });
    page.on('request', r => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:') && !u.startsWith(new URL('.', url).href)) external.push(u); });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    // the two typefaces come from inside the file, also with the network off
    const faces = await page.evaluate(() => [...document.fonts].map(f => `${f.family.replace(/["']/g, '')} ${f.weight} ${f.status}`));
    assert.equal(faces.length, 3, 'three font faces are built in: ' + faces.join(', '));
    assert(faces.includes('Andika 400 loaded') && faces.includes('Baloo 2 600 800 loaded'), 'the built-in fonts are in use: ' + faces.join(', '));
    assert(!faces.some(x => /error/.test(x)), 'no built-in font failed to load: ' + faces.join(', '));
    if (OFFLINE) assert.equal(await page.evaluate(() => navigator.onLine), false, 'this run has no network');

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
        // The top bar: name and language switch on one row, sections and player on the next; a single row when it is wide.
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
    async function predict(k, c) { await $('.predict').nth(k).locator(`[data-choice="${c}"]`).click(); }       // one tap is the guess: nothing to lock in
    const guessSays = () => $('.predict .said').innerText();
    async function write(q) { await $(`#w-${q}-explain`).fill(t.long); }
    const labDone = async id => assert(await $(`[data-lab="${id}"] .goal.done`).count(), `lab ${id} should be done`);
    const labOpen = async id => assert.equal(await $(`[data-lab="${id}"] .goal.done`).count(), 0, `lab ${id} should not be done yet`);
    async function keep(q) {
      await click('[data-act=keep]');
      await page.waitForSelector('#view[data-route=court]');
      assert(await $(`[data-stop="${q}"].found`).count(), `stop ${q} should be marked found`);
      assert(await $(`[data-thing="${q}"].lit`).count(), `list row ${q} should be marked found`);
    }
    const open = async q => { await page.evaluate(h => { location.hash = h; }, q); await page.waitForSelector(`#view[data-route=${q}]`); };
    const range = async (sel, v) => $(sel).evaluate((el, val) => { el.value = val; el.dispatchEvent(new Event('input', { bubbles: true })); }, v);
    const say = lab => $(`[data-lab="${lab}"] .say`).first().innerText();
    const sayClass = lab => $(`[data-lab="${lab}"] .say`).first().getAttribute('class');
    const extra = () => click('details.stretch summary');
    const inLab = (lab, sel) => click(`[data-lab="${lab}"] ${sel}`);
    const tell = async q => { await next(); await notReady(); await write(q); await next(); };   // the writing step, then on to the smart play

    // ---------- language ----------
    assert.equal(await pageLang(), ['da', 'es'].includes(browserLang) ? browserLang : 'en', 'the first visit follows the browser language');
    if (await pageLang() !== run.lang) await click(`[data-lang=${run.lang}]`);
    assert.equal(await pageLang(), run.lang);
    assert.equal(await $(`[data-lang=${run.lang}]`).getAttribute('aria-pressed'), 'true');
    assert.equal(await $('[data-lang]').count(), 3);

    // ---------- welcome ----------
    assert.equal(await page.title(), 'Seven Smart Plays');
    assert.equal(await $('.hero h1').innerText(), t.title);
    assert.match(await $('[data-thing=bounce]').innerText(), t.bounce);
    assert.equal(await $('[data-thing]').count(), 8, 'seven plays and the eighth');
    assert.equal(await $('[data-stop]').count(), 8);
    await fit('welcome');
    await shot('welcome'); await shot('court', '.court');
    await click('[data-thing=bounce]');                        // no player yet: stays on the court
    assert.equal(await page.evaluate(() => location.hash), '');
    await tap('[data-stop=own]');
    assert.match(await $('#toast').innerText(), t.needName);
    await click('[data-act=begin]');                           // an empty shirt name is refused
    assert.equal(await $('.who').count(), 0);
    await click('[data-act=suggest]');
    assert((await $('#ex-name').inputValue()).split(' ').length === 2, 'a suggested shirt name has two words');
    await $('#ex-name').fill('Test Lynx');
    await click('[data-act=begin]');
    assert.match(await $('.who summary').innerText(), /Test Lynx/);
    await tap('[data-stop=own]');                              // the eighth stop is open from the start
    await page.waitForSelector('#view[data-route=own]');
    await open('court');

    // ---------- 1 bounce ----------
    await open('bounce');
    assert.match(await $('#step-title').innerText(), t.look);
    await notReady();
    await shot('bounce-look');
    // the guess: nothing is locked in, it can be changed, and the answer can be shown
    assert.equal(await $('[data-act=lock]').count(), 0, 'there is no lock button');
    assert.doesNotMatch(await $('#view').innerText(), t.lock, 'the step does not speak of locking');
    assert.equal(await $('.predict [data-act=answer]').innerText(), t.showAnswer);
    await click('.predict [data-act=answer]');                 // asking for the answer before guessing
    assert.match(await guessSays(), t.chooseFirst);
    assert.equal(await $('.predict .opt.right').count(), 0);
    await notReady();
    await predict(0, 'none');
    assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'false', 'one tap on a guess opens the step');
    assert.match(await guessSays(), t.guessed);
    await predict(0, 'all');                                    // a guess can be changed
    assert.equal(await $('.predict [data-choice=all]').getAttribute('aria-pressed'), 'true');
    assert.equal(await $('.predict [data-choice=none]').getAttribute('aria-pressed'), 'false');
    assert.equal(await $('.predict .opt:disabled').count(), 0, 'no option is locked after a guess');
    assert.equal(await $('.predict .opt.right').count(), 0, 'the answer stays hidden until it is asked for');
    await page.waitForTimeout(400);                             // the page saves a moment after a change
    assert.equal((await stored()).ex[0].q.bounce.a.p1, 'all', 'the changed guess is the one that is saved');
    await read('bounce-guess');
    await click('.predict [data-act=answer]');
    assert.deepEqual(await $('.predict .opt.right').evaluateAll(ns => ns.map(n => n.dataset.choice)), ['half'], 'the correct option is marked');
    assert.deepEqual(await $('.predict .opt.sel').evaluateAll(ns => ns.map(n => n.dataset.choice)), ['all'], 'the guess stays marked as the guess');
    assert.equal(await $('.predict .opt.wrong').count(), 0, 'a guess is never marked wrong');
    assert.match(await guessSays(), t.different);
    assert(await $('.predict [data-act=answer]').isHidden(), 'the button goes once the answer is shown');
    assert.doesNotMatch(await $('#view').innerText(), t.lock);
    await fit('bounce guess');
    await read('bounce-answer');
    await next();
    await inLab('drop', '[data-act=drop]');
    await shot('bounce-drop-question', '[data-lab=drop]');
    await $('#drop-n-bounce-2').fill('70'); await inLab('drop', '[data-act=drop-check]'); assert.match(await sayClass('drop'), /try/);
    await $('#drop-n-bounce-2').fill('80'); await inLab('drop', '[data-act=drop-check]'); assert.match(await sayClass('drop'), /good/);
    await labOpen('drop');
    await inLab('drop', '[data-act=drop]'); await $('#drop-n-bounce-2').fill('60 cm'); await inLab('drop', '[data-act=drop-check]');
    await inLab('drop', '[data-act=drop]'); await $('#drop-n-bounce-2').fill('40'); await inLab('drop', '[data-act=drop-check]');
    await labDone('drop');
    assert.match(await $('[data-lab=drop] tbody').innerText(), /160 cm\s+80 cm\s+40 cm\s+20 cm[\s\S]*120 cm\s+60 cm\s+30 cm\s+15 cm[\s\S]*80 cm\s+40 cm\s+20 cm\s+10 cm/);
    await shot('bounce-drop', '[data-lab=drop]');
    assert.equal(await $('.revisit').count(), 1);
    await choice('rule', 'ten'); await missed('rule'); await choice('rule', 'half'); await solved('rule');
    await fit('bounce lab');
    await read('bounce-try');
    await next();
    await num('bounce', 'b100', 'fifty'); assert.equal(await $('[data-ask=b100] .fb.info').count(), 1);
    await num('bounce', 'b100', 50); await solved('b100');
    await num('bounce', 'b200', 100); await missed('b200'); assert.match(await $('[data-ask=b200] .fb.try').innerText(), t.earlier);
    await num('bounce', 'b200', 25);
    await num('bounce', 'back', 100); await missed('back');
    await click('[data-ask=back] [data-act=nudge]'); await num('bounce', 'back', 35);
    await click('[data-ask=back] [data-act=show]'); assert.equal(await $('[data-ask=back] .nudge').count(), 2);
    await num('bounce', 'back', '140 cm'); await solved('back');
    await inLab('soft', '[data-act=drop]'); await $('#drop-n-bounce-4').fill('40'); await inLab('soft', '[data-act=drop-check]');
    await labOpen('soft');
    await inLab('soft', '[data-act=drop]'); await $('#drop-n-bounce-4').fill('20'); await inLab('soft', '[data-act=drop-check]');
    await labDone('soft');
    await shot('bounce-soft', '[data-lab=soft]');
    await num('bounce', 'soft120', 30);
    await fit('bounce solve');
    await read('bounce-solve');
    await next();
    await notReady();
    await $('#w-bounce-explain').fill('zzz');
    await notReady();
    await write('bounce');
    assert.equal(await $('.wordchips .chip.on').count(), 4, 'all four helper words light up');
    await read('bounce-tell');
    await next();
    assert.equal(await $('.idea').count(), 1);
    assert.equal(await $('.w3i').count(), 3, 'the word card shows three languages');
    assert.equal(await $('.w3i b').allInnerTexts().then(a => a.join(' ')), 'bounce hop rebote');
    await extra();
    await num('bounce', 'xfar', 200); await choice('xzero', 'yes'); await choice('xzero', 'no');
    assert.match(await $('details.stretch summary').innerText(), /✓/);
    await fit('bounce play');
    await shot('bounce-play'); await read('bounce-play');
    await keep('bounce');
    await shot('court-one-found', '.court');

    // reload keeps progress and the language
    await page.reload();
    assert.equal(await pageLang(), run.lang, 'the chosen language survives a reload');
    assert(await $('[data-stop=bounce].found').count(), 'progress survives a reload');
    await open('bounce');
    await click('.rail button >> nth=0');
    assert.deepEqual(await $('.predict .opt.right').evaluateAll(ns => ns.map(n => n.dataset.choice)), ['half'], 'a shown answer is still shown after a reload');
    assert.match(await guessSays(), t.different);
    await click('.rail button >> nth=2');
    assert.equal(await $('#a-bounce-b100').inputValue(), '50');
    // the other language shows the same progress in its own words; then back again
    await click(`[data-lang=${other}]`);
    assert.equal(await pageLang(), other);
    assert.equal(await $('#a-bounce-b100').inputValue(), '50');
    await labDone('soft');
    await open('court');
    assert.equal(await $('.hero h1').innerText(), T[other].title);
    assert.match(await $('[data-thing=bounce]').innerText(), T[other].bounce);
    assert(await $('[data-stop=bounce].found').count(), 'the stop stays found in the other language');
    await shot('court-other-language');
    await click(`[data-lang=${run.lang}]`);
    assert.match(await $('[data-thing=bounce]').innerText(), t.bounce);
    assert.equal((await stored()).ex[0].lang, run.lang, 'the player remembers their language');

    // ---------- 2 score ----------
    await open('score');
    await shot('score-zones', '.fig');
    await read('score-look');
    await predict(0, 'two'); await next();                     // going on without looking at the answer
    const add = async (lab, ...vs) => { for (const v of vs) await inLab(lab, `[data-add="${v}"]`); };
    await add('four', 3, 1); assert.match(await say('four'), t.newWay);
    await add('four', 1, 3); assert.match(await say('four'), t.have);
    await add('four', 3, 2); assert.match(await sayClass('four'), /try/);          // 3 + 2 is too many
    await inLab('four', '[data-act=undo]');
    await add('four', 2, 2); await add('four', 2, 1, 1);
    await labOpen('four');
    await inLab('four', '[data-act=more]');
    await shot('score-four', '[data-lab=four]');
    await add('four', 1, 1, 1, 1);
    await labDone('four');
    assert.match(await say('four'), t.every);
    assert.equal(await $('[data-lab=four] .waylist li').count(), 4);
    assert.equal(await $('.revisit').count(), 1);
    await fit('score lab');
    await read('score-try');
    await next();
    await num('score', 'w3', 3); await num('score', 'w5', 4); await missed('w5'); await num('score', 'w5', 5);
    await add('seven', 2, 2, 2); assert.match(await sayClass('seven'), /try/);       // three shots, but only 6 points
    await add('seven', 1); assert.match(await say('seven'), t.only3);
    await inLab('seven', '[data-act=clear]');
    await add('seven', 3, 3, 1); await labOpen('seven'); await add('seven', 2, 3, 2);
    await labDone('seven');
    await shot('score-seven', '[data-lab=seven]');
    await num('score', 'few', 4);
    await fit('score solve');
    await read('score-solve');
    await tell('score');
    await extra();
    assert.equal(await $('[data-lab=six] [data-add="1"]').count(), 0, 'no free throws in the extra lab');
    await add('six', 3, 3); await add('six', 2, 2, 2);
    await labDone('six');
    await choice('xnever', 'five'); await missed('xnever'); await choice('xnever', 'one');
    await keep('score');

    // ---------- 3 heart ----------
    await open('heart');
    await shot('heart-pulse', '.fig');
    await predict(0, 'faster');
    await click('.predict [data-act=answer]');                 // the guess is the answer
    assert.match(await guessSays(), t.guessRight);
    assert.deepEqual(await $('.predict .opt.right.sel').evaluateAll(ns => ns.map(n => n.dataset.choice)), ['faster']);
    await read('heart-answer');
    await next();
    await inLab('pulse', '[data-act=beep]');                    // sound off for the test
    await inLab('pulse', '[data-act=timer]');
    await page.waitForTimeout(700);
    assert.match(await $('[data-lab=pulse] .clock').innerText(), /^1[45]$/);
    await $('#pulse-rest').fill('5'); await inLab('pulse', '[data-act=pulse-ok]'); assert.match(await sayClass('pulse'), /try/);
    await $('#pulse-rest').fill('21'); await inLab('pulse', '[data-act=pulse-ok]');
    await shot('heart-move', '[data-lab=pulse]');
    await inLab('pulse', '[data-act=moved]');
    await $('#pulse-after').fill('20'); await inLab('pulse', '[data-act=pulse-ok]'); assert.match(await sayClass('pulse'), /try/);   // lower than at rest
    await $('#pulse-after').fill('36'); await inLab('pulse', '[data-act=pulse-ok]');
    await $('#pulse-s1').fill('84'); await inLab('pulse', '[data-act=sum-s1]');
    await $('#pulse-s2').fill('143'); await inLab('pulse', '[data-act=sum-s2]'); await labOpen('pulse');
    await $('#pulse-s2').fill('144'); await inLab('pulse', '[data-act=sum-s2]');
    await $('#pulse-s3').fill('60'); await inLab('pulse', '[data-act=sum-s3]');
    await labDone('pulse');
    assert.equal(await $('[data-lab=pulse] .hbar').count(), 2);
    assert.match(await $('[data-lab=pulse] .pcard[data-card=sums] .readout').innerText(), /84[\s\S]*144[\s\S]*60/);
    await shot('heart-own-numbers', '[data-lab=pulse]');
    await inLab('pulse', '[data-act=again]');                   // measuring again clears the numbers, not the finished lab
    assert.equal(await $('[data-lab=pulse] .pcard').count(), 1);
    await labDone('pulse');
    await inLab('pulse', '[data-act=sample]');
    await $('#pulse-s1').fill('80'); await inLab('pulse', '[data-act=sum-s1]');
    await $('#pulse-s2').fill('140'); await inLab('pulse', '[data-act=sum-s2]');
    await $('#pulse-s3').fill('60'); await inLab('pulse', '[data-act=sum-s3]');
    assert.match(await $('[data-lab=pulse] .pcard[data-card=sums] .readout').innerText(), /80[\s\S]*140[\s\S]*60/);
    assert.equal(await $('.revisit').count(), 1);
    await fit('heart lab');
    await read('heart-try');
    await next();
    await shot('heart-recovery', '.fig');
    await num('heart', 'drop1', 20); await choice('when', 'even'); await missed('when'); await choice('when', 'first'); await num('heart', 'rest', 4);
    await fit('heart solve');
    await read('heart-solve');
    await tell('heart');
    await extra(); await num('heart', 'xmouse', 20); await num('heart', 'xten', 300);
    await keep('heart');

    // ---------- 4 arc ----------
    await open('arc');
    await shot('arc-ring-and-ball', '.fig');
    await predict(0, 'same'); await next();
    await shot('arc-before', '[data-lab=shots]');
    await inLab('shots', '[data-act=shoot]');
    assert.equal(await $('[data-lab=shots] .fanline').count(), 10);
    assert.equal(await $('[data-lab=shots] .mark').count(), 10);
    await $('#shot-n').fill('2'); await inLab('shots', '[data-act=shot-check]'); assert.match(await sayClass('shots'), /try/);
    await $('#shot-n').fill('0'); await inLab('shots', '[data-act=shot-check]');
    await inLab('shots', '[data-act=shoot]');
    await shot('arc-medium', '[data-lab=shots]');
    await $('#shot-n').fill('4'); await inLab('shots', '[data-act=shot-check]');
    await labOpen('shots');
    await inLab('shots', '[data-act=shoot]'); await $('#shot-n').fill('8'); await inLab('shots', '[data-act=shot-check]');
    await labDone('shots');
    assert.match(await say('shots'), t.clean);
    assert.match(await $('[data-lab=shots] tbody').innerText(), /0 \S+ 10[\s\S]*4 \S+ 10[\s\S]*8 \S+ 10/);
    await shot('arc-high', '[data-lab=shots]');
    await num('arc', 'more', 4);
    await fit('arc shots');
    await read('arc-try');
    await next();
    await labOpen('view');
    await range('#hv-range', 0);
    assert.match(await $('[data-lab=view] .readout').innerText(), /23 cm/);
    assert.match(await $('[data-lab=view] .readout').innerText(), t.cannot);
    await shot('arc-view-flat', '[data-lab=view]');
    await range('#hv-range', 1); await labOpen('view'); await range('#hv-range', 2);
    await labDone('view');
    assert.equal(await $('[data-lab=view] tbody tr').count(), 4);
    await shot('arc-view-high', '[data-lab=view]');
    for (const [f, v] of [['down', 21], ['high', 12], ['mid', 5]]) await $(`#a-arc-room-${f}`).fill(String(v));
    await click('[data-ask=room] [data-act=check]'); await missed('room'); assert.match(await $('[data-ask=room] .fb.try').innerText(), t.work);
    await $('#a-arc-room-high').fill('11'); await click('[data-ask=room] [data-act=check]'); await solved('room');
    await choice('flat', 'fit'); await missed('flat'); await choice('flat', 'hit');
    await fit('arc view');
    await read('arc-solve');
    await tell('arc');
    await extra(); await shot('arc-two-balls', 'details.stretch .fig'); await num('arc', 'xtwo', 48); await num('arc', 'xkid', 44);
    await keep('arc');

    // ---------- 5 first game ----------
    await open('first');
    await shot('first-gym', '.fig');
    await read('first-look');
    await predict(0, 'falls'); await next();
    await inLab('fix', '[data-fix=stick]');
    assert.equal(await $('[data-lab=fix] .fb.info').count(), 1, 'another idea than the real one is welcomed, not marked wrong');
    await shot('first-fix-one', '[data-lab=fix]');
    await inLab('fix', '[data-act=next-fix]');
    await inLab('fix', '[data-fix=board]'); assert.equal(await $('[data-lab=fix] .fb.good').count(), 1); await inLab('fix', '[data-act=next-fix]');
    await inLab('fix', '[data-fix=fewer]'); await inLab('fix', '[data-act=next-fix]');
    await inLab('fix', '[data-fix=clock]');
    await labOpen('fix');
    await inLab('fix', '[data-act=next-fix]');
    await labDone('fix');
    assert.equal(await $('[data-lab=fix] tbody tr').count(), 4);
    assert.equal(await $('[data-lab=fix] .tlamp').count(), 1, 'the picture shows the clock in the end');
    await shot('first-today', '[data-lab=fix]');
    assert.equal(await $('.revisit').count(), 1);
    await fit('first lab');
    await read('first-try');
    await next();
    await num('first', 'teams', 9); await num('first', 'fives', 3); await num('first', 'reach', 65); await num('first', 'years', 63);
    await fit('first solve');
    await read('first-solve');
    await tell('first');
    await extra(); await num('first', 'xatt', 5); await num('first', 'xmin', 40);
    await keep('first');

    // ---------- 6 star ----------
    await open('star');
    await predict(0, 'three'); await next();
    const pass = async n => { for (let i = 0; i < n; i++) await inLab('ring', '[data-act=pass]'); };
    await pass(2);
    await shot('star-under-way', '[data-lab=ring]');
    await pass(3);
    assert.match(await say('ring'), t.star);
    assert(await $('[data-lab=ring] [data-act=pass]').isDisabled(), 'no more passes once the ball is back');
    await shot('star-five', '[data-lab=ring]');
    await inLab('ring', '[data-n="6"]'); await pass(3);
    assert.match(await say('ring'), t.never);
    assert.equal(await $('[data-lab=ring] .pl.out').count(), 3);
    await shot('star-six', '[data-lab=ring]');
    await labOpen('ring');
    await inLab('ring', '[data-n="7"]'); await inLab('ring', '[data-k="3"]'); await pass(7);
    await labOpen('ring');
    await inLab('ring', '[data-n="8"]'); await inLab('ring', '[data-k="2"]'); await pass(4);
    await labDone('ring');
    assert.equal(await $('[data-lab=ring] tbody tr').count(), 4);
    assert.equal(await $('[data-lab=ring] .pl.out').count(), 4);
    await num('star', 'six', 3);
    await fit('star lab');
    await read('star-try');
    await next();
    await choice('e8', 'yes'); await missed('e8'); await choice('e8', 'no'); await num('star', 'n9', 3);
    await choice('p7', 'two'); await missed('p7'); await choice('p7', 'both'); await num('star', 'n10', 2);
    await fit('star solve');
    await read('star-solve');
    await tell('star');
    await extra(); await num('star', 'x4', 3); await num('star', 'x5', 12);
    await keep('star');

    // ---------- 7 the cup ----------
    await open('champ');
    await predict(0, 'g8'); await next();
    const win = async (lab, ...slots) => { for (const sl of slots) await tap(`[data-lab="${lab}"] [data-slot="${sl}"].play`); };
    assert.equal(await $('[data-lab=cup8] .slot.play').count(), 8);
    await win('cup8', '0-0', '0-3', '0-4');
    await shot('cup-under-way', '[data-lab=cup8]');
    await win('cup8', '0-7', '1-1', '1-2');
    await labOpen('cup8');
    await win('cup8', '2-1');
    await labDone('cup8');
    assert.match(await say('cup8'), t.cup);
    assert.match(await $('[data-lab=cup8] .readout').innerText(), /7\D+7\D+1\D*$/);
    assert.equal(await $('[data-lab=cup8] .slot.lost').count(), 7);
    await shot('cup-eight', '[data-lab=cup8]');
    await inLab('cup8', '[data-act=cup-again]');
    assert.equal(await $('[data-lab=cup8] .slot.play').count(), 8);
    await labDone('cup8');
    await win('cup8', '0-1', '0-2', '0-5', '0-6', '1-0', '1-3', '2-0');
    await num('champ', 'home', 7);
    assert.equal(await $('.revisit').count(), 1);
    await fit('cup lab');
    await read('cup-try');
    await next();
    await num('champ', 'c16', 16); await missed('c16'); await num('champ', 'c16', 15); await num('champ', 'c100', 99);
    assert.equal(await $('[data-lab=cup6] .slot').count(), 11);
    assert.equal(await $('[data-lab=cup6] .slot.play').count(), 4, 'two teams wait in the second round');
    await win('cup6', '0-2', '0-5', '1-0', '1-3');
    await labOpen('cup6');
    await win('cup6', '2-0');
    await labDone('cup6');
    assert.match(await $('[data-lab=cup6] .readout').innerText(), /5\D+5\D+1\D*$/);
    await shot('cup-six', '[data-lab=cup6]');
    await num('champ', 'c6', 5);
    await fit('cup solve');
    await read('cup-solve');
    await tell('champ');
    await extra(); await shot('cup-league', 'details.stretch .fig'); await num('champ', 'x5', 10); await num('champ', 'x6', 15);
    await read('cup-play');
    await keep('champ');

    // ---------- the eighth stop ----------
    assert.match(await $('.court figcaption').innerText(), t.ownNext);
    await click('[data-thing=own]');
    await page.waitForSelector('#view[data-route=own]');
    await click('[data-act=keep8]'); assert.match(await $('.page .count').last().innerText(), t.numbersFirst);
    await click('[data-pick=skill-shots]'); await click('[data-pick=count-ten]'); await click('[data-pick=count-row]'); await click('[data-pick=count-row]');
    await $('#own-try-1').fill('3'); await $('#own-try-2').fill('5'); await $('#own-try-3').fill('4');
    assert.equal(await $('.bars > div:not(.none)').count(), 3);
    await click('[data-act=keep8]'); assert.match(await $('.page .count').last().innerText(), t.writeFirst);
    await $('#own-found').fill(t.found); await $('#own-ask').fill(t.ask);
    await fit('own');
    await shot('own'); await read('own');
    await click('[data-act=keep8]');
    assert.match(await $('.finale').innerText(), t.all8);
    assert.match(await $('.finale blockquote').innerText(), new RegExp(t.found.slice(0, 12)));
    assert.equal(await $('.finale .medal.found').count(), 8);
    await shot('finale', '.finale');
    await open('court');
    assert.equal(await $('.stop.found').count(), 8);
    assert.match(await $('.court figcaption').innerText(), t.all8);
    await shot('court-complete'); await shot('court-map-complete', '.court');

    // ---------- notebook, grown-ups, moving a player ----------
    await open('book');
    assert.equal(await $('.entry blockquote').count(), 8);
    assert.match(await $('.page h1').innerText(), t.book);
    assert.equal(await $('.entry .w3').count(), 7);
    await fit('notebook');
    await shot('notebook');
    await open('grownups');
    assert.equal(await $('details.key').count(), 7);
    await click('details.key >> nth=3');
    assert.match(await $('details.key').nth(3).innerText(), /48/);
    assert.equal(await $('details.key').nth(3).locator('li').count(), 5, 'the answer key lists every question of the play');
    assert.equal(await $('.plain-list').nth(1).locator('li').count(), 7, 'one note on simplifications for each play');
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
    assert.equal(await pageLang(), run.lang, 'an imported player brings their language along');
    await open('court');
    assert.equal(await $('.stop.found').count(), 8, 'an imported player keeps their plays');
    // a second, fresh player starts empty and does not see the first one's work
    await click('.who summary'); await click('[data-act=another]');
    await $('#ex-name').fill('<b>Quiet Otter</b>'); await click('[data-act=begin]');
    assert.equal(await $('.stop.found').count(), 0);
    assert.equal(await $('.who summary b').count(), 0, 'names are shown as text, never as markup');
    // every player keeps their own language: the new one changes it, the first one does not follow
    await click(`[data-lang=${other}]`);
    await click('.who summary'); await $('.who-menu button').nth(0).click();
    assert.equal(await pageLang(), run.lang, 'the first player still has their own language');
    assert.equal(await $('.stop.found').count(), 8);
    await click('.who summary'); await $('.who-menu button').nth(2).click();
    assert.equal(await pageLang(), other, 'and the new player has theirs');
    assert.equal(await $('.stop.found').count(), 0);
    await open('book');
    assert.equal(await $('.entry blockquote').count(), 0);
    // Damaged storage is survivable; with nothing remembered, the language follows the browser again.
    // The page saves its own state as it unloads, so the damaged record is planted as the next load begins.
    await page.addInitScript(k => localStorage.setItem(k, '{"ex":[{"id":5,"q":{"bounce":{"s":"x","a":7,"lab":[1,2]}}}],"cur":9}'), STORE);
    await page.reload();
    const fallback = ['da', 'es'].includes(browserLang) ? browserLang : 'en';
    assert.equal(await pageLang(), fallback);
    assert.match(await $('.who summary').innerText(), T[fallback].noName, 'the damaged record becomes one nameless player');
    assert.equal(await $('.stop.found').count(), 0);
    await open('bounce');
    assert.match(await $('#step-title').innerText(), T[fallback].look);
    await predict(0, 'half'); await next();                    // and that player can carry on from there
    assert.equal(typeof (await stored()).ex[0].id, 'string', 'a damaged id is replaced');

    await context.close();
    console.log(`${tag}: passed in ${Math.round((Date.now() - started) / 1000)} s`);
   }

    assert.deepEqual(errors, [], 'no page errors');
    assert.deepEqual(external, [], 'no requests beyond the page itself');
    console.log((OFFLINE ? 'All checks passed with the network switched off. Screenshots in ' : 'All checks passed. Screenshots in ') + shots);
  } catch (e) {
    if (page) await page.screenshot({ path: path.join(shots, 'FAIL-' + tag + '.png') }).catch(() => {});
    console.error(`FAILED (${tag}):`, e.message);
    if (e.stack) console.error(e.stack.split('\n').slice(1, 4).join('\n'));
    if (errors.length) console.error('page errors:', errors);
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
