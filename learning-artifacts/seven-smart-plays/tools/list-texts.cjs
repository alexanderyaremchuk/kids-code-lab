// Lists every text of the page as an English/other-language pair, for proofreading one language.
//   node tools/list-texts.cjs da            prints English/Danish pairs
//   node tools/list-texts.cjs es out.txt    writes English/Spanish pairs to a file
// It reads the L(en, da, es) calls in src/js. Texts are shown as they stand in the source: with quotes, ${...} placeholders and HTML.
// With "count" in place of a language it prints how many English words a child reads in each stop.
const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, '..', 'src', 'js');
const mode = process.argv[2] || 'da', out = process.argv[3];
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();

function skipQuote(s, i) { const q = s[i++]; while (i < s.length && s[i] !== q) { if (s[i] === '\\') i++; i++; } return i + 1; }
function skipTemplate(s, i) {
  i++;
  while (i < s.length && s[i] !== '`') {
    if (s[i] === '\\') { i += 2; continue; }
    if (s[i] === '$' && s[i + 1] === '{') { i += 2; let d = 1; while (i < s.length && d) { const c = s[i]; if (c === "'" || c === '"') { i = skipQuote(s, i); continue; } if (c === '`') { i = skipTemplate(s, i); continue; } if (c === '{') d++; else if (c === '}') d--; i++; } continue; }
    i++;
  }
  return i + 1;
}
// Returns the index just after the argument that starts at i (stops at a top-level ',' or ')').
function skipArg(s, i) {
  let depth = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === "'" || c === '"') { i = skipQuote(s, i); continue; }
    if (c === '`') { i = skipTemplate(s, i); continue; }
    if (c === '(' || c === '[' || c === '{') depth++;
    else if (c === ')' || c === ']' || c === '}') { if (depth === 0) return i; depth--; }
    else if (c === ',' && depth === 0) return i;
    i++;
  }
  return i;
}
// Every L(a, b, c) call in a source text: [line, a, b, c].
function calls(s) {
  const found = [], re = /(^|[^\w.$])L\(/g; let m;
  while ((m = re.exec(s))) {
    let a = m.index + m[0].length; const args = [];
    for (let k = 0; k < 3; k++) { while (/\s/.test(s[a])) a++; const e = skipArg(s, a); args.push(s.slice(a, e).trim().replace(/\s*\n\s*/g, ' ')); if (s[e] !== ',') break; a = e + 1; }
    if (args.length === 3) found.push([s.slice(0, m.index).split('\n').length, ...args]);
  }
  return found;
}

if (mode === 'count') {
  const words = t => (t.replace(/<[^>]+>/g, ' ').replace(/\$\{[^}]*\}/g, ' x ').match(/[A-Za-z0-9’'-]+/g) || []).length;
  for (const f of files.filter(x => /^3\d-q-/.test(x))) {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    const main = s.slice(0, s.indexOf('idea:')), prose = [...main.matchAll(/(?:P|NOTE)\((?:L\('[^']*', '[^']*', '[^']*'\), )?L\('((?:[^'\\]|\\.)*)'/g)].map(m => m[1]);
    const all = calls(main).filter(c => /^['`]/.test(c[1])).map(c => c[1]);
    console.log(`${f}: ${prose.reduce((n, t) => n + words(t), 0)} words of running text, ${all.reduce((n, t) => n + words(t), 0)} words with questions, answers and hints`);
  }
} else {
  const col = mode === 'es' ? 3 : 2, tag = mode === 'es' ? 'ES' : 'DA', lines = []; let total = 0;
  for (const f of files) {
    const rows = calls(fs.readFileSync(path.join(dir, f), 'utf8')).map(c => `[${f}:${c[0]}]\n  EN: ${c[1]}\n  ${tag}: ${c[col]}`);
    total += rows.length;
    lines.push(`\n========== ${f} (${rows.length} texts) ==========`, ...rows);
  }
  const text = lines.join('\n') + '\n';
  if (out) { fs.writeFileSync(out, text); console.log(`${total} texts written to ${out}`); } else process.stdout.write(text);
}
