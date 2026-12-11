// Builds the site's HTML.
//   source-template.html      -> index.html
//   pages/<slug>.html         -> <slug>/index.html
// In templates:
//   {{> name}}   inserts partials/name.html (or partials/name if it has an extension)
//   {{name}}     in an <img src> becomes /assets/name.webp
// Images near the top of a page load immediately; the rest load lazily.
// Usage: node build.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const HOME_EAGER = new Set(['logo', 'p5-007', 'p1-008', 'p5-009', 'flower']);
const HOME_HERO = 'p5-007';

function include(src, depth = 0) {
  if (depth > 5) throw new Error('Partials nested too deep');
  return src.replace(/\{\{>\s*([\w.-]+)\s*\}\}/g, (_, name) => {
    const file = path.join(dir, 'partials', path.extname(name) ? name : name + '.html');
    if (!fs.existsSync(file)) throw new Error(`Missing partial ${name}`);
    return include(fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, ''), depth + 1);
  });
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
    return `<img src="${file}"${attrs}`;
  });
}

function build(srcFile, outFile, isHome) {
  let html = include(fs.readFileSync(path.join(dir, srcFile), 'utf8').replace(/\r\n/g, '\n'));
  html = images(html, isHome);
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
    build(path.join('pages', f), path.join(f.replace(/\.html$/, ''), 'index.html'), false);
  }
}
