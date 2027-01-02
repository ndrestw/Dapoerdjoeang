// Builds the site's HTML.
//   source-template.html      -> index.html
//   pages/<slug>.html         -> <slug>/index.html
//   pages/404.html            -> 404.html (shown for unknown addresses)
// In templates:
//   {{> name}}   inserts partials/name.html (or partials/name if it has an extension)
//   {{name}}     in an <img src> becomes /assets/name.webp
// Images near the top of a page load immediately; the rest load lazily.
// Usage: node build.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const HOME_EAGER = new Set(['logo', 'p5-009']);
const HOME_HERO = 'p5-009';
// Pages about the Sukmajaya branch: their floating WhatsApp button goes to that branch.
const SUKMAJAYA_PAGES = new Set(['gedung-pernikahan-sukmajaya.html', 'venue-wedding-cibubur.html']);

function include(src, depth = 0) {
  if (depth > 5) throw new Error('Partials nested too deep');
  return src.replace(/\{\{>\s*([\w.-]+)\s*\}\}/g, (_, name) => {
    const file = path.join(dir, 'partials', path.extname(name) ? name : name + '.html');
    if (!fs.existsSync(file)) throw new Error(`Missing partial ${name}`);
    return include(fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, ''), depth + 1);
  });
}

// Reads width and height from a WebP header, so the browser can reserve space.
function webpSize(file) {
  const b = fs.readFileSync(path.join(dir, file));
  const type = b.toString('ascii', 12, 16);
  if (type === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (type === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  if (type === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  throw new Error(`Unknown WebP type in ${file}`);
}

function images(html, isHome) {
  const seen = new Set();
  let heroDone = false;
  return html.replace(/<img src="\{\{([^}]+)\}\}"/g, (_, name) => {
    const file = `/assets/${name}.webp`;
    if (!fs.existsSync(path.join(dir, file))) throw new Error(`Missing ${file}`);
    const first = !seen.has(name);
    seen.add(name);
    let attrs = ' loading="lazy" decoding="async"';
    if (isHome) {
      if (name === HOME_HERO && first) attrs = ' fetchpriority="high"';
      else if (HOME_EAGER.has(name) && first) attrs = '';
    } else if (name === 'logo' && first) {
      attrs = '';
    } else if (!heroDone) {
      attrs = ' fetchpriority="high"';
      heroDone = true;
    }
    const [w, h] = webpSize(file);
    return `<img src="${file}" width="${w}" height="${h}"${attrs}`;
  });
}

function build(srcFile, outFile, isHome) {
  let html = include(fs.readFileSync(path.join(dir, srcFile), 'utf8').replace(/\r\n/g, '\n'));
  html = images(html, isHome);
  if (SUKMAJAYA_PAGES.has(path.basename(srcFile))) html = html.replace('class="wa" href="https://wa.me/6281918181814"', 'class="wa" href="https://wa.me/6282311340262"');
  if (/\{\{[^}]+\}\}/.test(html)) throw new Error(`${srcFile}: placeholder left unreplaced`);
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (json) JSON.parse(json[1]); // throws if the schema is broken
  fs.mkdirSync(path.dirname(path.join(dir, outFile)), { recursive: true });
  fs.writeFileSync(path.join(dir, outFile), html);
  console.log(`${outFile} (${html.length} bytes)`);
}

build('source-template.html', 'index.html', true);
const pagesDir = path.join(dir, 'pages');
if (fs.existsSync(pagesDir)) {
  for (const f of fs.readdirSync(pagesDir).filter(f => f.endsWith('.html'))) {
    build(path.join('pages', f), f === '404.html' ? '404.html' : path.join(f.replace(/\.html$/, ''), 'index.html'), false);
  }
}
