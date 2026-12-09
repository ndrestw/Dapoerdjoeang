// Builds index.html from source-template.html.
// Each {{name}} becomes assets/name.webp. Images at the top of the page load
// immediately; the rest load lazily as the visitor scrolls.
// Usage: node build.js
const fs = require('fs');
const path = require('path');

const EAGER = new Set(['logo', 'p5-007', 'p1-008', 'p5-009', 'flower']);
const HERO = 'p5-007';

const dir = __dirname;
const tpl = fs.readFileSync(path.join(dir, 'source-template.html'), 'utf8');
const seen = new Set();

const html = tpl.replace(/<img src="\{\{([^}]+)\}\}"/g, (_, name) => {
  const file = `assets/${name}.webp`;
  if (!fs.existsSync(path.join(dir, file))) throw new Error(`Missing ${file}`);
  const first = !seen.has(name);
  seen.add(name);
  let attrs = '';
  if (name === HERO && first) attrs = ' fetchpriority="high"';
  else if (!(EAGER.has(name) && first)) attrs = ' loading="lazy" decoding="async"';
  return `<img src="${file}"${attrs}`;
});

if (/\{\{[^}]+\}\}/.test(html)) throw new Error('Unreplaced placeholder left in template');
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log(`index.html written (${html.length} bytes, ${seen.size} images)`);
