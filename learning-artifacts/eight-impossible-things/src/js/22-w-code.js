/* Thing 2: cipher wheel, letter counting, and a tool for writing in code. */
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const caesar = (text, k) => String(text).toUpperCase().replace(/[A-Z]/g, ch => AZ[(AZ.indexOf(ch) + k + 2600) % 26]);

function cipherDisk() {
  const C = 170, step = 360 / 26;
  const ring = (r, cls) => [...AZ].map((ch, i) => s('text', { x: C, y: C - r, dy: '.35em', class: cls + ' mid', transform: `rotate(${R2(i * step)} ${C} ${C})` }, ch));
  const spokes = (r1, r2, cls) => [...AZ].map((_, i) => { const a = (i + .5) * step * DEG; return line(R2(C + r1 * Math.sin(a)), R2(C - r1 * Math.cos(a)), R2(C + r2 * Math.sin(a)), R2(C - r2 * Math.cos(a)), cls); });
  const inner = s('g', { class: 'disk-inner' }, s('circle', { cx: C, cy: C, r: 117, class: 'f-q s-edge w2' }), spokes(77, 117, 's-ink w1 o4'), ring(97, 'tm tink'));
  const pair = s('text', { x: C, y: C - 4, class: 'mid td tl' });
  const setting = s('text', { x: C, y: C + 22, class: 'mid ts tsoft' });
  const svg = s('svg', { viewBox: '0 0 340 340', class: 'stage disk', role: 'img', 'aria-label': L('A cipher wheel with real letters on the outer ring and secret letters on the inner ring', 'Et kodehjul med de rigtige bogstaver på den ydre ring og de hemmelige bogstaver på den indre ring') },
    s('circle', { cx: C, cy: C, r: 161, class: 'f-card2 s-line w2' }), spokes(117, 161, 's-line w1'), ring(139, 'tm'), inner,
    s('circle', { cx: C, cy: C, r: 76, class: 'f-card s-line w2' }), pair, setting,
    s('rect', { x: C - 19, y: 12, width: 38, height: 82, rx: 12, class: 'f-none s-gold w3' }));
  let rot = 0, k = 0;
  return { svg, set(n) {
    let d = ((n - k) % 26 + 26) % 26; if (d > 13) d -= 26;
    rot -= d * step; k = n;
    inner.style.transform = `rotate(${rot}deg)`;
    pair.textContent = `A → ${AZ[k]}`; setting.textContent = L('wheel setting ', 'indstilling ') + k;
  } };
}

W.cipherWheel = (host, api, o) => {
  const st = api.st;
  st.k = clamp(st.k | 0, 0, 25);
  st.tried = Array.isArray(st.tried) ? st.tried.filter(n => Number.isInteger(n)).slice(0, 26) : [];
  const secret = caesar(o.plain, o.shift);
  const disk = cipherDisk();
  const out = h('p', { class: 'msg out', 'aria-live': 'polite', 'data-out': '' });
  const real = h('span'), code = h('span');
  const info = h('p', { class: 'count' });
  const say = h('p', { class: 'say', 'aria-live': 'polite', text: o.intro || L('Turn the wheel and watch the bottom line.', 'Drej hjulet, og hold øje med den nederste linje.') });
  function draw() {
    disk.set(st.k);
    out.textContent = caesar(secret, -st.k);
    real.textContent = AZ; code.textContent = caesar(AZ, st.k);
    info.textContent = L('Wheel setting ', 'Indstilling ') + st.k + (o.count ? L(` · different settings tried: ${st.tried.length}`, ` · forskellige indstillinger prøvet: ${st.tried.length}`) : '');
  }
  const turn = d => { st.k = (st.k + d + 26) % 26; if (st.k && !st.tried.includes(st.k)) st.tried.push(st.k); api.save(); draw(); };
  put(host, disk.svg,
    h('div', { class: 'strip', 'aria-hidden': 'true' }, h('small', { text: L('real', 'rigtig') }), real, h('small', { text: L('secret', 'hemmelig') }), code),
    h('div', { class: 'row' },
      h('button', { type: 'button', class: 'btn ghost small', 'data-act': 'turn-back', text: L('◀ Turn back', '◀ Drej tilbage'), onclick: () => turn(-1) }),
      h('button', { type: 'button', class: 'btn q small', 'data-act': 'turn', text: L('Turn ▶', 'Drej ▶'), onclick: () => turn(1) }), info),
    h('div', { class: 'msgbox' }, h('small', { text: L('Secret message', 'Hemmelig besked') }), h('p', { class: 'msg', text: secret }), h('small', { text: L('The wheel reads it as', 'Hjulet læser den som') }), out),
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn q small', 'data-act': 'readable', text: L('I can read it!', 'Jeg kan læse den!'), onclick: () => {
      if (st.k === o.shift) { say.className = 'say good'; say.textContent = L('You can. That is the right setting.', 'Ja, det kan du. Det er den rigtige indstilling.'); api.done(); }
      else { say.className = 'say try'; say.textContent = st.k === 0 ? L('At setting 0 the wheel changes nothing. Turn it.', 'Ved indstilling 0 ændrer hjulet ingenting. Drej det.') : L('The wheel still shows gibberish. Keep turning.', 'Hjulet viser stadig volapyk. Drej videre.'); }
    } })), say);
  draw();
};

W.freqCount = (host, api, o) => {
  const st = api.st;
  const secret = caesar(o.plain, o.shift);
  const counts = {}; for (const ch of secret.replace(/[^A-Z]/g, '')) counts[ch] = (counts[ch] || 0) + 1;
  const max = Math.max(...Object.values(counts)), top = Object.keys(counts).find(k => counts[k] === max);
  const svg = stage(420, 250, L('Bar chart of how often each letter appears in the secret message', 'Søjlediagram over, hvor tit hvert bogstav optræder i den hemmelige besked'));
  svg.setAttribute('role', 'group');
  const say = h('p', { class: 'say', 'aria-live': 'polite', text: L('Tap the bar of the busiest letter.', 'Tryk på søjlen for det bogstav, der er flest af.') });
  function draw() {
    swap(svg, );
    [...AZ].forEach((ch, i) => {
      const x = 15 + (i % 13) * 30, base = i < 13 ? 112 : 232, n = counts[ch] || 0, hgt = R2(n / max * 72);
      const g = s('g', { 'data-bar': ch },
        s('rect', { x, y: base - 88, width: 30, height: 108, class: 'f-none' }),
        line(x + 2, base, x + 28, base, 's-line w1'),
        s('rect', { x: x + 4, y: base - hgt, width: 22, height: hgt, rx: 3, class: st.pick === ch ? 'f-gold s-edge w15' : 'f-q s-edge w15' }),
        txt(x + 15, base + 16, ch, 'tm mid ts'), n ? txt(x + 15, base - hgt - 4, String(n), 'ts mid tsoft') : null);
      g.style.pointerEvents = 'all';
      hit(g, `${ch}: ${n}`, () => {
        st.pick = ch; api.save(); draw();
        if (ch === top) { say.className = 'say good'; say.textContent = L(`${ch} appears ${n} times, far more than any other letter.`, `${ch} optræder ${n} gange, langt oftere end noget andet bogstav.`); api.done(); }
        else { say.className = 'say try'; say.textContent = L(`${ch} appears ${n === 1 ? 'once' : n + ' times'}. Is any bar taller?`, `${ch} optræder ${n === 1 ? 'én gang' : n + ' gange'}. Er der en søjle, der er højere?`); }
      });
      put(svg, g);
    });
  }
  put(host, h('div', { class: 'msgbox' }, h('small', { text: L('Secret message', 'Hemmelig besked') }), h('p', { class: 'msg', text: secret })), svg,
    h('p', { class: 'cap', text: L('In ordinary English, out of every 100 letters about 13 are E, 9 are T and 8 are A.', 'I almindelig dansk tekst er omkring 15 ud af 100 bogstaver et E. Derefter kommer R og N.') }), say);
  draw();
  if (api.isDone()) { say.className = 'say good'; say.textContent = L(`${top} is the busiest letter: ${max} times.`, `${top} er det bogstav, der er flest af: ${max} gange.`); }
};

W.cipherTool = (host, api) => {
  const st = api.st; st.k = Number.isInteger(st.k) && st.k >= 1 && st.k <= 25 ? st.k : 5; st.read = !!st.read;
  const ta = h('textarea', { id: 'tool-text', rows: 3, maxlength: 160, placeholder: L('Type a short message', 'Skriv en kort besked'), 'aria-label': L('Your message', 'Din besked') });
  const out = h('p', { class: 'msg out', 'aria-live': 'polite' });
  const kv = h('b');
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': L('Direction', 'Retning') },
    [[false, L('Write in code', 'skrive i kode')], [true, L('Read a coded note', 'læse en kodet besked')]].map(([r, label]) => h('button', { type: 'button', text: label, onclick: () => { st.read = r; api.save(); draw(); } })));
  function draw() {
    kv.textContent = String(st.k);
    [...seg.children].forEach((b, i) => b.setAttribute('aria-pressed', (i === 1) === st.read ? 'true' : 'false'));
    const res = caesar(ta.value, st.read ? -st.k : st.k);
    out.textContent = res || '…';
    if (!st.read && res.replace(/[^A-Z]/g, '').length >= 3) api.done();
  }
  ta.addEventListener('input', draw);
  const stepK = d => { st.k = clamp(st.k + d, 1, 25); api.save(); draw(); };
  put(host, h('div', { class: 'ctl' }, h('span', { text: L('I want to', 'Jeg vil') }), seg),
    h('div', { class: 'ctl' }, h('label', { for: 'tool-text', text: L('Message', 'Besked') }), ta),
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost small', 'aria-label': L('Lower wheel setting', 'Lavere indstilling'), text: '−', onclick: () => stepK(-1) }),
      h('span', { class: 'readout' }, L('Wheel setting ', 'Indstilling '), kv), h('button', { type: 'button', class: 'btn ghost small', 'aria-label': L('Higher wheel setting', 'Højere indstilling'), text: '+', onclick: () => stepK(1) })),
    h('div', { class: 'msgbox' }, h('small', { text: L('Result', 'Resultat') }), out),
    h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn ghost small', text: L('Copy the result', 'Kopiér resultatet'), onclick: () => {
      try { navigator.clipboard.writeText(out.textContent).then(() => toast(L('Copied.', 'Kopieret.')), () => toast(L('Select the result and copy it by hand.', 'Markér resultatet, og kopiér det selv.'))); } catch (e) { toast(L('Select the result and copy it by hand.', 'Markér resultatet, og kopiér det selv.')); }
    } })),
    h('p', { class: 'cap', text: L('Nothing typed here is saved. Write the result on paper, and tell your partner the wheel setting only when they have earned it.', 'Intet af det, du skriver her, bliver gemt. Skriv resultatet på papir, og fortæl først din makker indstillingen, når makkeren har gjort sig fortjent til den. Bogstaverne æ, ø og å bliver stående, som de er.') }));
  draw();
};

FIG.alphaStrip = () => {
  const kids = [];
  [...'ABCDEFGHIJKLMN'].forEach((ch, i) => {
    const x = 14 + i * 28, key = ch === 'E' || ch === 'L';
    kids.push(s('rect', { x, y: 44, width: 24, height: 30, rx: 6, class: key ? (ch === 'E' ? 'f-gold s-edge w15' : 'f-q s-edge w15') : 'f-card2 s-line w1' }), txt(x + 12, 65, ch, 'tm mid' + (key ? ' tink' : '')));
    if (i >= 4 && i < 11) kids.push(s('path', { d: `M${x + 12} 42 q14 -22 28 0`, class: 'f-none s-fg w15 rc' }));
  });
  kids.push(txt(138, 14, L('real E', 'rigtigt E'), 'ts mid tsoft'), line(138, 18, 138, 40, 's-soft w1'), txt(334, 14, L('secret L', 'hemmeligt L'), 'ts mid tsoft'), line(334, 18, 334, 40, 's-soft w1'));
  return stage(420, 86, L('The alphabet from A to N, with hops from E to L', 'Alfabetet fra A til N med hop fra E til L'), kids);
};
