// Builds the single-file artifact page from src/.
//   node build.cjs
// Writes ../seven-wild-secrets.html (the fragment the Artifact tool publishes)
// and dev/index.html (the same content inside the publish skeleton, for local preview and tests).
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, 'src');
const read = f => fs.readFileSync(path.join(src, f), 'utf8');
const list = (dir, ext) => fs.readdirSync(path.join(src, dir)).filter(f => f.endsWith(ext)).sort();
const jsFiles = list('js', '.js');
const js = jsFiles.map(f => `/* ---- ${f} ---- */\n` + read('js/' + f).trim()).join('\n\n');
if (/<\/script/i.test(js)) throw new Error('A source file contains a closing script tag.');
const css = list('styles', '.css').map(f => read('styles/' + f).trim()).join('\n\n');
const page = [
  read('head.html').trim(),
  '<style>', css, '</style>',
  read('body.html').trim(),
  '<script>', '(()=>{', '"use strict";', js, '})();', '</script>', ''
].join('\n');
fs.writeFileSync(path.join(__dirname, '..', 'seven-wild-secrets.html'), page);
// The same wrapper the Artifact tool puts around a published page.
const skeleton = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n';
fs.mkdirSync(path.join(__dirname, 'dev'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dev', 'index.html'), skeleton + page + '</body></html>\n');
console.log(`built ${jsFiles.length} js files, ${(page.length / 1024).toFixed(1)} KB`);
