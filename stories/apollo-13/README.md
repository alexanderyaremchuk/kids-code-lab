# Den lange vej hjem

An illustrated Danish nonfiction adventure about Apollo 13. Open
[den-lange-vej-hjem.html](den-lange-vej-hjem.html) directly in a modern browser.
The story and images are embedded in that file. Original illustrations and
prompts are included so the book can be rebuilt.

## Rebuild

From this directory, with Node.js and the `sharp` image package installed:

```sh
npm install --no-save sharp
node build.cjs
```

The build reads committed `illustrations/*.png` files, creates compressed WebP
images, and embeds them in the standalone HTML. It does not need the original
image-generation workspace.

`check.cjs` uses Playwright and Google Chrome to check navigation, images,
responsive widths, print layout, and the no-JavaScript fallback. Generated QA
screenshots are not committed. The source illustrations were AI-generated;
the prompts are recorded in `illustration-prompts.json`.
