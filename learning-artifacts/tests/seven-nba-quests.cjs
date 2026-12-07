// Offline end-to-end checks for the standalone Seven NBA Quests file.
// Build: node learning-artifacts/seven-nba-quests/build.cjs
// Run: PLAYWRIGHT_MODULE=/path/to/playwright node learning-artifacts/tests/seven-nba-quests.cjs
// Optional: NBA_ONLY=da-light, NBA_SHOTS=/path/to/screenshots, NBA_URL=file:///path/to/file.html
// Uses isolated, synthetic browser profiles. No personal browser profile is opened.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const URL = process.env.NBA_URL || pathToFileURL(path.join(__dirname, '../seven-nba-quests.html')).href;
const SHOTS = process.env.NBA_SHOTS || path.join(__dirname, 'screenshots/nba');
const KEY = 'seven-nba-quests-v1';
const TITLES = { en: 'Seven NBA Quests', da: 'Syv NBA-gåder', es: 'Siete retos NBA' };
const RUNS = [
  { tag: 'en-dark-desktop', lang: 'en', locale: 'en-GB', colorScheme: 'dark', viewport: { width: 1280, height: 1000 } },
  { tag: 'da-light-phone', lang: 'da', locale: 'da-DK', colorScheme: 'light', viewport: { width: 390, height: 844 }, hasTouch: true },
  { tag: 'es-light-desktop', lang: 'es', locale: 'es-ES', colorScheme: 'light', viewport: { width: 1280, height: 1000 } },
  { tag: 'es-dark-phone', lang: 'es', locale: 'es-ES', colorScheme: 'dark', viewport: { width: 390, height: 844 }, hasTouch: true }
].filter(run => !process.env.NBA_ONLY || run.tag.includes(process.env.NBA_ONLY));
assert(RUNS.length, 'NBA_ONLY must select at least one run');

// Independent answer fixtures, rather than deriving the expected answers from application code.
const QUESTS = [
  { id: 'league', guess: 'thirty', truth: 'fifteen', lab: 'teams', try: [['conference', 15]], solve: [['all', 30], ['losses', 32]], extra: [['season', 1230]] },
  { id: 'points', guess: 'no', truth: 'yes', lab: 'shots', try: [], solve: [['curry', 15], ['jokic', 12], ['gap', 3], ['eight', 16]], extra: [['free', 20]] },
  { id: 'record', guess: 'yes', truth: 'no', lab: 'records', try: [], solve: [['losses', 4], ['double', 12], ['gap', 4]], extra: [['same', 'equal']] },
  { id: 'clock', guess: 'no', truth: 'yes', lab: 'minutes', try: [], solve: [['regular', 48], ['one', 53], ['two', 58]], extra: [['three', 63]] },
  { id: 'playin', guess: 'no', truth: 'yes', lab: 'entry', try: [['places', 2]], solve: [['games', 3], ['ninth', 'no']], extra: [['both', 6], ['allplaces', 16]] },
  { id: 'series', guess: 'yes', truth: 'no', lab: 'finals', try: [['fewest', 4]], solve: [['most', 7], ['titlewins', 16]], extra: [['shortpath', 16], ['longpath', 28]] },
  { id: 'cup', guess: 'twenty', truth: 'ten', lab: 'group', try: [['perteam', 4]], solve: [['unique', 10], ['advance', 8], ['knockoutwins', 3]], extra: [['allgroups', 60], ['wholecup', 67]] }
];
const WRITING = {
  en: 'I checked the whole example and explained how the numbers fit together.',
  da: 'Jeg tjekkede hele eksemplet og forklarede hvordan tallene passer sammen.',
  es: 'Comprobé todo el ejemplo y expliqué cómo encajan los números.'
};

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const errors = [], external = [];
  let page, currentTag = '';
  try {
    for (const run of RUNS) {
      currentTag = run.tag;
      const start = Date.now();
      const folder = path.join(SHOTS, run.tag); fs.mkdirSync(folder, { recursive: true });
      const context = await browser.newContext({ viewport: run.viewport, locale: run.locale, colorScheme: run.colorScheme, hasTouch: !!run.hasTouch, reducedMotion: 'reduce', offline: true });
      page = await context.newPage();
      page.setDefaultTimeout(7000);
      page.on('pageerror', error => errors.push(run.tag + ': ' + error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(run.tag + ': ' + message.text()); });
      page.on('request', request => { if (!/^(file|data):/.test(request.url())) external.push(run.tag + ': ' + request.url()); });
      const $ = selector => page.locator(selector);
      const click = selector => $(selector).first().click();
      const open = async id => { await page.evaluate(id => { location.hash = id; }, id); await page.waitForSelector('#view[data-route="' + id + '"]'); };
      const stored = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
      const language = () => page.evaluate(() => document.documentElement.lang);
      const shot = async (name, selector) => {
        if (selector) await $(selector).first().screenshot({ path: path.join(folder, name + '.png') });
        else { await page.evaluate(() => scrollTo(0, 0)); await page.screenshot({ path: path.join(folder, name + '.png') }); }
      };
      const fit = async label => {
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), run.tag + ' has sideways page overflow: ' + label);
        const clipped = await $('button:visible, input:visible, textarea:visible').evaluateAll(nodes => nodes.filter(node => {
          if (node.closest('.scroll-x')) return false;
          const r = node.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1;
        }).map(node => node.id || node.textContent.slice(0, 35)));
        assert.deepEqual(clipped, [], 'controls outside the viewport: ' + label);
      };
      const next = async () => { assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'false', 'step must be ready: ' + await $('#step-title').innerText()); await click('[data-act=next]'); };
      const answer = async (qid, id, value) => {
        if (typeof value === 'string') await click('[data-ask="' + id + '"] [data-choice="' + value + '"]');
        else { await $('#a-' + qid + '-' + id).fill(String(value)); await click('[data-ask="' + id + '"] [data-act=check]'); }
        assert.equal(await $('[data-ask="' + id + '"] .fb.good').count(), 1, qid + '/' + id + ' accepts the independent expected answer');
      };
      const range = (selector, value) => $(selector).evaluate((element, value) => { element.value = value; element.dispatchEvent(new Event('input', { bubbles: true })); }, value);
      const labDone = async lab => assert.equal(await $('[data-lab="' + lab + '"] .goal.done').count(), 1, lab + ' is complete');
      const labOpen = async lab => assert.equal(await $('[data-lab="' + lab + '"] .goal.done').count(), 0, lab + ' must not be complete yet');
      const embeddedPortraits = async (selector, expectedIds) => {
        const images = await $(selector).evaluateAll(async elements => {
          await Promise.all(elements.map(image => image.decode()));
          return elements.map(image => ({
            id: image.dataset.playerImage,
            embedded: image.currentSrc.startsWith('data:image/webp;base64,'),
            size: [image.naturalWidth, image.naturalHeight],
            visible: image.getBoundingClientRect().width > 0 && image.getBoundingClientRect().height > 0
          }));
        });
        assert.deepEqual(images.map(image => image.id), expectedIds, 'the expected player portraits are present');
        for (const image of images) {
          assert(image.embedded, image.id + ' travels inside the standalone file');
          assert.deepEqual(image.size, [640, 960], image.id + ' decodes at its intended source size');
          assert(image.visible, image.id + ' has a visible image box');
        }
      };

      await page.goto(URL);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.title(), TITLES[run.lang]);
      assert.equal(await language(), run.lang, 'browser language is respected');
      assert.equal(await page.evaluate(() => navigator.onLine), false);
      const fonts = await page.evaluate(() => [...document.fonts].map(face => [face.family.replace(/["']/g, ''), face.weight, face.status]));
      assert.equal(fonts.length, 3, 'all three bundled font faces are present');
      assert(fonts.some(face => face[0] === 'Andika' && face[1] === '400' && face[2] === 'loaded'));
      assert(fonts.some(face => face[0] === 'Baloo 2' && face[2] === 'loaded'));
      assert(fonts.every(face => face[2] !== 'error'));
      assert.equal(await $('[data-thing]').count(), 8);
      assert.equal(await $('[data-player-card]').count(), 4, 'four illustrated player cards introduce the NBA quests');
      assert.deepEqual(await $('[data-player-card] h3').allTextContents(), ['Stephen Curry', 'Nikola Jokić', 'Shai Gilgeous-Alexander', 'Jalen Brunson']);
      await embeddedPortraits('[data-player-card] [data-player-image]', ['curry', 'jokic', 'shai', 'brunson']);
      await fit('welcome'); await shot('01-welcome');
      await click('[data-player-card=curry]');
      assert.equal(await $('#view').getAttribute('data-route'), 'court', 'gallery waits for a player profile');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'ex-name', 'gallery focuses the name entry before starting');
      await $('#ex-name').fill('Test NBA'); await click('[data-act=begin]');
      const firstId = (await stored()).cur;
      for (const [player, quest] of [['curry', 'points'], ['jokic', 'cup'], ['shai', 'series'], ['brunson', 'clock']]) {
        await click('[data-player-card=' + player + ']');
        await page.waitForSelector('#view[data-route="' + quest + '"]');
        await open('court');
      }

      for (const [index, q] of QUESTS.entries()) {
        await click('[data-thing="' + q.id + '"]');
        await page.waitForSelector('#view[data-route="' + q.id + '"]');
        assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'true', 'a new quest waits for a guess');
        await click('.predict [data-choice="' + q.guess + '"]');
        await click('.predict [data-act=answer]');
        assert.equal(await $('.predict .opt.right').getAttribute('data-choice'), q.truth, q.id + ' reveals the correct guess');
        assert.equal(await $('.predict .opt.sel').getAttribute('data-choice'), q.guess, 'the original guess is preserved');
        await next(); await labOpen(q.lab);

        if (q.id === 'league') {
          const teams = new Set();
          for (const division of ['Atlantic', 'Central', 'Southeast', 'Northwest', 'Pacific', 'Southwest']) {
            await click('[data-division="' + division + '"]');
            const names = await $('.team-grid .team-label strong').allTextContents();
            assert.equal(names.length, 5); names.forEach(name => teams.add(name));
          }
          assert.equal(teams.size, 30, 'six disjoint divisions contain all 30 teams');
          assert(teams.has('Toronto Raptors') && teams.has('Boston Celtics') && teams.has('Golden State Warriors'));
          assert.equal(await $('.conference').count(), 2);
          for (let n = 0; n < 2; n++) assert.equal(await $('.conference').nth(n).locator('[data-division]').count(), 3);
          await $('#a-league-conference').fill('14'); await click('[data-ask=conference] [data-act=check]');
          assert.equal(await $('[data-ask=conference] .fb.try').count(), 1);
          await click('[data-ask=conference] [data-act=nudge]');
          assert.equal(await $('[data-ask=conference] .nudge').count(), 1, 'a useful hint is revealed');
        } else if (q.id === 'points') {
          await embeddedPortraits('[data-lab=shots] [data-player-image]', ['curry', 'jokic']);
          await range('#shots-c', 4);
          assert.deepEqual(await $('.duel-score strong').allTextContents(), ['12', '12']); await labOpen('shots');
          await range('#shots-c', 5);
          assert.deepEqual(await $('.duel-score strong').allTextContents(), ['15', '12']);
          assert.equal(await $('#shots-j').inputValue(), '6', 'five threes beat six twos with fewer baskets');
        } else if (q.id === 'record') {
          assert.equal(await $('.record-team').nth(0).locator('.record-chips span').count(), 10);
          assert.equal(await $('.record-team').nth(0).locator('.win').count(), 6);
          assert.equal(await $('.record-team').nth(1).locator('.win').count(), 8);
          await click('[data-act=equal-games]');
          for (let i = 0; i < 2; i++) assert.equal(await $('.record-team').nth(i).locator('.record-chips span').count(), 20);
          assert.equal(await $('.record-team').nth(0).locator('.win').count(), 12);
          const otherLang = run.lang === 'en' ? 'da' : 'en';
          await click('[data-lang=' + otherLang + ']');
          assert.equal(await $('[data-act=equal-games]').getAttribute('aria-pressed'), 'true', 'language change preserves lab state');
          await click('[data-lang=' + run.lang + ']');
        } else if (q.id === 'clock') {
          assert.match(await $('.time-total').innerText(), /= 48 min$/);
          await click('[data-ot="1"]'); assert.match(await $('.time-total').innerText(), /= 53 min$/); await labOpen('minutes');
          await click('[data-ot="2"]'); assert.match(await $('.time-total').innerText(), /= 58 min$/);
          assert.equal(await $('.time-quarter').count(), 4); assert.equal(await $('.time-ot').count(), 2);
        } else if (q.id === 'playin') {
          // A seventh-place team can lose game one and still take seed eight.
          await click('[data-winner=MEM]'); await click('[data-winner=SAC]');
          assert.deepEqual(await $('[data-winner]').evaluateAll(nodes => nodes.map(n => n.dataset.winner)), ['GSW', 'SAC']);
          await click('[data-winner=GSW]');
          assert.deepEqual(await $('.path-result .team-badge').allTextContents(), ['MEM', 'GSW']);
          await click('[data-act=reset-playin]');
          await click('[data-winner=GSW]'); await click('[data-winner=DAL]');
          assert.deepEqual(await $('[data-winner]').evaluateAll(nodes => nodes.map(n => n.dataset.winner)), ['MEM', 'DAL']);
          await click('[data-winner=DAL]');
          assert.deepEqual(await $('.path-result .team-badge').allTextContents(), ['GSW', 'DAL']);
        } else if (q.id === 'series') {
          for (let game = 0; game < 4; game++) await click('[data-series-win=OKC]');
          assert.equal(await $('.game-cell.played').count(), 4, 'a sweep needs only four games');
          for (const id of ['OKC', 'IND']) assert(await $('[data-series-win=' + id + ']').isDisabled(), 'series ends at four wins');
          await click('[data-act=reset-series]');
          for (const id of ['OKC', 'IND', 'OKC', 'IND', 'OKC', 'IND']) await click('[data-series-win=' + id + ']');
          assert.equal(await $('.game-cell.played').count(), 6);
          assert(!(await $('[data-series-win=IND]').isDisabled()), '3–3 requires a seventh game');
          await click('[data-series-win=IND]');
          assert.equal(await $('.game-cell.played').count(), 7);
          assert(await $('[data-series-win=OKC]').isDisabled()); assert(await $('[data-series-win=IND]').isDisabled());
        } else if (q.id === 'cup') {
          const teams = ['DEN', 'GSW', 'DAL', 'MEM', 'NOP'];
          const pair = async (a, b) => { await click('[data-pair-team=' + a + ']'); await click('[data-pair-team=' + b + ']'); };
          await pair('DEN', 'DEN'); assert.equal(await $('.fixture').count(), 0, 'a team cannot play itself');
          await pair('DEN', 'GSW'); await pair('GSW', 'DEN');
          assert.equal(await $('.fixture').count(), 1, 'reversing a pair does not count it twice');
          for (let i = 0; i < teams.length; i++) for (let j = i + 1; j < teams.length; j++) await pair(teams[i], teams[j]);
          assert.equal(await $('.fixture').count(), 10, 'five teams yield ten unique unordered pairs');
          assert.deepEqual(await $('[data-lab=group] tbody tr td:last-child').allTextContents(), ['4 / 4', '4 / 4', '4 / 4', '4 / 4', '4 / 4']);
        }
        await labDone(q.lab);
        for (const [id, value] of q.try) await answer(q.id, id, value);
        await fit(q.id + ' lab'); await shot(String(index + 2).padStart(2, '0') + '-' + q.id + '-lab', '[data-lab="' + q.lab + '"]');
        await next();
        for (const [id, value] of q.solve) await answer(q.id, id, value);
        await next();
        await $('#w-' + q.id + '-explain').fill('One word');
        assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'true', 'writing has not yet reached the minimum');
        await $('#w-' + q.id + '-explain').fill(WRITING[run.lang]); await next();
        await click('details.stretch summary');
        for (const [id, value] of q.extra) await answer(q.id, id, value);
        await click('[data-act=keep]'); await page.waitForSelector('#view[data-route=court]');
        assert.equal(await $('[data-thing="' + q.id + '"].lit').count(), 1);
        assert.equal(await $('[data-stop="' + q.id + '"].found').count(), 1);
      }

      // The eighth stop is tested with synthetic observations, not a child progress record.
      await open('own'); await click('[data-act=keep8]'); assert.equal(await $('.finale').count(), 0);
      await click('[data-pick=skill-shots]'); await click('[data-pick=count-ten]');
      for (const [i, n] of [3, 5, 4].entries()) await $('#own-try-' + (i + 1)).fill(String(n));
      await click('[data-act=keep8]'); assert.equal(await $('.finale').count(), 0, 'numbers alone do not finish the explanation');
      await $('#own-found').fill(WRITING[run.lang]); await click('[data-act=keep8]');
      assert.equal(await $('.finale .medal.found').count(), 8);
      await open('book'); assert.equal(await $('.entry blockquote').count(), 8);
      await fit('notebook'); await shot('09-notebook');
      await page.reload();
      assert.equal(await $('.entry blockquote').count(), 8, 'all writing survives reload');
      assert.equal(await language(), run.lang);
      let db = await stored();
      assert.equal(Object.values(db.ex.find(p => p.id === firstId).q).filter(p => p.done).length, 8);
      assert(QUESTS.every(q => db.ex[0].q[q.id].x.stretch), 'all optional questions are complete');
      assert.equal(await page.evaluate(() => localStorage.getItem('seven-smart-plays-v1')), null, 'the original application storage is untouched');

      await open('grownups');
      assert.equal(await $('details.key').count(), 7);
      assert((await $('.source-list a').count()) >= 5, 'adult guide includes NBA sources');
      await click('[data-act=show-code]');
      const exportCode = await $('textarea.code-box[readonly]:visible').first().inputValue();
      assert(exportCode.length > 100, 'notebook export includes saved progress');

      // A new player gets independent answers and language, then importing restores the full notebook.
      await click('.who summary'); await click('[data-act=another]');
      await $('#ex-name').fill('Second NBA'); await click('[data-act=begin]');
      const otherLang = run.lang === 'en' ? 'es' : 'en';
      await click('[data-lang=' + otherLang + ']');
      assert.equal(await $('.stop.found').count(), 0, 'new player has no inherited progress');
      await click('[data-thing=league]');
      assert.equal(await $('[data-act=next]').getAttribute('aria-disabled'), 'true');
      await click('.predict [data-choice=fifteen]');
      await click('.who summary'); await $('.who-menu button').filter({ hasText: 'Test NBA' }).click();
      await page.waitForSelector('#view[data-route=court]');
      assert.equal(await language(), run.lang, 'switching players restores their chosen language');
      assert.equal(await $('.stop.found').count(), 8);
      await open('grownups');
      await $('#import-code').fill(exportCode); await click('[data-act=add-code]');
      db = await stored(); assert.equal(db.ex.length, 3);
      const imported = db.ex.find(p => p.id === db.cur);
      assert.notEqual(imported.id, firstId, 'import creates a distinct local profile');
      assert.equal(imported.name, 'Test NBA');
      assert.deepEqual(imported.q, db.ex.find(p => p.id === firstId).q, 'notebook import preserves all quest data');
      assert.equal(Object.values(db.ex.find(p => p.name === 'Second NBA').q).filter(q => q.done).length, 0);
      await fit('grown-ups');

      assert.deepEqual(errors, [], 'no browser runtime or console errors');
      assert.deepEqual(external, [], 'the standalone page makes no network requests');
      fs.rmSync(path.join(SHOTS, 'FAIL-' + run.tag + '.png'), { force: true });
      console.log(run.tag + ': passed seven quests, seven stretches, experiment, persistence, languages, player separation, export/import, layout, fonts, embedded player images and offline checks (' + ((Date.now() - start) / 1000).toFixed(1) + 's)');
      await context.close();
    }
  } catch (error) {
    if (page && !page.isClosed()) { fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, 'FAIL-' + currentTag + '.png'), fullPage: true }).catch(() => {}); }
    throw error;
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
