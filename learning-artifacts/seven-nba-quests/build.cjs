// Builds the single-file page from src/.
//   node build.cjs
// Writes ../seven-nba-quests.html: one complete HTML document, the file that is published as the artifact.
// dev/index.html is the same document, for the local preview and the tests.
// The two typefaces are written into the page as data, so the page needs nothing from the internet.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, 'src');
const read = f => fs.readFileSync(path.join(src, f), 'utf8');
const list = (dir, ext) => fs.readdirSync(path.join(src, dir)).filter(f => f.endsWith(ext)).sort();
const IMAGE_IDS = ['curry', 'jokic', 'shai', 'brunson'];
let imageBytes = 0;
const images = Object.fromEntries(IMAGE_IDS.map(id => {
  const data = fs.readFileSync(path.join(src, 'images', id + '.webp'));
  if (data.toString('ascii', 0, 4) !== 'RIFF' || data.toString('ascii', 8, 12) !== 'WEBP') throw new Error(id + ' is not a WebP image.');
  imageBytes += data.length;
  return [id, 'data:image/webp;base64,' + data.toString('base64')];
}));
const jsFiles = list('js', '.js');
const js = 'const PLAYER_IMAGES = ' + JSON.stringify(images) + ';\n' + jsFiles.map(f => `/* ---- ${f} ---- */\n` + read('js/' + f).trim()).join('\n\n');
new (require('node:vm').Script)('(()=>{\n"use strict";\n' + js + '\n})();', { filename: 'seven-nba-quests.js' });
if (/<\/script/i.test(js)) throw new Error('A source file contains a closing script tag.');
const css = list('styles', '.css').map(f => read('styles/' + f).trim()).join('\n\n');

// src/fonts holds the latin files that Google Fonts serves for Andika and Baloo 2, unchanged (downloaded 2026-12-07).
// LATIN is the unicode range Google Fonts declares for them. Baloo 2 is one variable file for the weights 600 to 800.
// The copyright lines and the licence address are the ones stored inside the font files themselves.
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const FACES = [
  { family: 'Andika', weight: '400', file: 'andika-400-latin.woff2' },
  { family: 'Andika', weight: '700', file: 'andika-700-latin.woff2' },
  { family: 'Baloo 2', weight: '600 800', file: 'baloo2-600-800-latin.woff2' }
];
const FONT_LICENSES = ['Andika-OFL.txt', 'Baloo2-OFL.txt'];
const FONT_NOTICE = [
  '/* Fonts built into this page, as the unchanged latin files served by Google Fonts:',
  '   Andika Regular and Bold, version 6.101. Copyright (c) 2004-2022 SIL International.',
  '   Baloo 2, version 1.700. Copyright 2019 The Baloo 2 Project Authors (https://github.com/EkType/Baloo2).',
  '   Full font licenses, copyright notices and reserved font names follow. */',
  ...FONT_LICENSES.map(file => {
    const notice = read('fonts/' + file).trim();
    if (!notice.includes('SIL OPEN FONT LICENSE Version 1.1') || /\*\/|<\/style/i.test(notice)) {
      throw new Error(file + ' is not a safely embeddable OFL notice.');
    }
    return '/* ' + file + '\n' + notice + '\n*/';
  })
].join('\n');
let fontBytes = 0;
const fontCss = FONT_NOTICE + '\n' + FACES.map(f => {
  const data = fs.readFileSync(path.join(src, 'fonts', f.file));
  if (data.toString('latin1', 0, 4) !== 'wOF2') throw new Error(f.file + ' is not a WOFF2 font file.');
  fontBytes += data.length;
  return `@font-face{font-family:"${f.family}";font-style:normal;font-weight:${f.weight};font-display:swap;src:url(data:font/woff2;base64,${data.toString('base64')}) format("woff2");unicode-range:${LATIN}}`;
}).join('\n');
const page = [
  '<!DOCTYPE html>', '<html lang="en">', '<head>',
  read('head.html').trim(),
  '<style>', css, fontCss, '</style>', '</head>', '<body>',
  read('body.html').trim(),
  '<script>', '(()=>{', '"use strict";', js, '})();', '</script>', '</body>', '</html>', ''
].join('\n');
fs.writeFileSync(path.join(__dirname, '..', 'seven-nba-quests.html'), page);
fs.mkdirSync(path.join(__dirname, 'dev'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dev', 'index.html'), page);
if (/https?:\/\/fonts\.(googleapis|gstatic)\.com/.test(page)) throw new Error('The page still asks Google Fonts for a file.');
console.log(`built ${jsFiles.length} js files, ${FACES.length} fonts and ${IMAGE_IDS.length} embedded illustrations (${(imageBytes / 1024).toFixed(1)} KB), ${(Buffer.byteLength(page) / 1024).toFixed(1)} KB in all`);
