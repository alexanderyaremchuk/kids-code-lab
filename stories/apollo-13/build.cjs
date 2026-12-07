const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

(async () => {
  const root = __dirname;
  const record = JSON.parse(await fs.readFile(path.join(root, 'illustration-prompts.json'), 'utf8'));
  let html = await fs.readFile(path.join(root, 'book.template.html'), 'utf8');
  await fs.mkdir(path.join(root, 'illustrations'), { recursive: true });
  for (const item of record.prompts) {
    const original = path.join(root, 'illustrations', item.key + '.png');
    const source = path.resolve(root, item.originalPath);
    if (source !== original) await fs.copyFile(source, original);
    const small = await sharp(original).resize({ width: 1440, withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
    await fs.writeFile(path.join(root, 'illustrations', item.key + '.webp'), small);
    html = html.replaceAll('illustrations/' + item.key + '.webp', 'data:image/webp;base64,' + small.toString('base64'));
  }
  if (/\{\{/.test(html)) throw new Error('Unresolved image placeholder');
  const output = path.join(root, 'den-lange-vej-hjem.html');
  await fs.writeFile(output, html);
  console.log(JSON.stringify({ output, bytes: Buffer.byteLength(html), illustrations: record.prompts.length }));
})();
