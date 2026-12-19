// Builds the Open Graph images, one per language: 1200 x 630 PNG following the reference design
// (ContenidoMedia/og-referencia.pdf, not versioned). On the left, the GP monogram with a ~/path
// label, the name on two lines, the role with one word in the accent colour and two monospaced
// lines (technologies and degree); on the right, the hero's portrait over the ribbon's glow.
// Run by hand after `npm run build` when the ribbon, the monogram, the portrait, the texts or the
// dark tokens change:
//   node scripts/make-og.mjs [--keep]
// It reads the ribbon from dist/index.html, the monogram from public/favicon.svg, the portrait
// from the hero's master (src/assets/portrait/portrait.webp), the texts from src/content/*.json
// (hero.name, ui.pathPrefix, meta.ogCard), the dark tokens and the monospaced stack from
// src/styles/global.css and Sora from @fontsource-variable, and renders the card in headless
// Microsoft Edge (or the Chromium-based browser in the BROWSER environment variable). --keep
// leaves the HTML in the temporary folder it prints, to check it. Outputs, versioned:
// public/og/og-es-v2.png and og-en-v2.png, the names in OG_IMAGES (src/config.ts); change both
// together when the version suffix is bumped.
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;
const LANGS = ['es', 'en'];
const output = (lang) => `public/og/og-${lang}-v2.png`;
const BROWSER =
  process.env.BROWSER ??
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const root = new URL('../', import.meta.url);
const toPath = (relative) => fileURLToPath(new URL(relative, root));
const read = (relative, encoding = 'utf8') =>
  readFile(toPath(relative), encoding);
const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// The page ribbon as built, with the same paths, gradients and blur. Its viewBox becomes the
// window shown here: a stretch where all seven strokes bend along the right side of the card.
const page = await read('dist/index.html');
const ribbon = page.match(/<svg class="page-ribbon"[\s\S]*?<\/svg>/)?.[0];
if (!ribbon)
  throw new Error('No ribbon in dist/index.html: run npm run build first');
const card = ribbon
  .replace(/viewBox="[^"]*"/, 'viewBox="-110 3150 1456 764"')
  .replace(
    /preserveAspectRatio="[^"]*"/,
    'preserveAspectRatio="xMidYMid slice"',
  );

// Dark theme tokens (the first :root block of global.css) and the site's monospaced stack.
const css = await read('src/styles/global.css');
const tokens = css.match(/:root \{([\s\S]*?)\n\}/)?.[1];
const mono = css.match(/--font-mono:\s*([^;]+);/)?.[1];
if (!tokens || !mono) throw new Error('No tokens or --font-mono in global.css');

const monogram = (await read('public/favicon.svg')).replace(
  /^<svg /,
  '<svg class="mono" aria-hidden="true" ',
);
const sora = (
  await read(
    'node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2',
    null,
  )
).toString('base64');
// A cut-out with alpha that already ends at the waist, as the hero shows it.
const portrait = (
  await read('src/assets/portrait/portrait.webp', null)
).toString('base64');

const html = (lang, content) => {
  const { pathPrefix } = content.ui;
  const og = content.meta.ogCard;
  const name = content.hero.name.split(' ').map(escape).join('<br>');
  const [before = '', after = ''] = og.role.split('{accent}').map(escape);
  // The reference sets the accent word a little apart from the rest of the role, on the side
  // where the rest is (after it in ES, before it in EN).
  const gaps = [before && 'gap-start', after && 'gap-end'].filter(Boolean);
  const role = `${before}<b class="${gaps.join(' ')}">${escape(og.roleAccent)}</b>${after}`;
  return `<!doctype html>
<html lang="${lang}">
<meta charset="utf-8">
<style>
  @font-face { font-family: Sora; font-weight: 100 800; src: url(data:font/woff2;base64,${sora}) format('woff2'); }
  :root {${tokens}}
  * { margin: 0; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; background: var(--bg); }
  .page-ribbon { position: absolute; inset: 0; width: 100%; height: 100%; opacity: var(--ribbon-opacity); }
  /* Solid page background under the text, fading out before the ribbon. */
  .veil { position: absolute; inset: 0; background: linear-gradient(90deg, var(--bg) 50%, transparent 66%); }
  /* Anchored to the bottom edge, like the hero, over the ribbon's glow. */
  .portrait { position: absolute; right: 119.5px; bottom: 0; height: 600px; }
  /* Every line is placed on its own, as in the reference. */
  .t { position: absolute; left: 72px; white-space: nowrap; }
  .head { top: 63px; display: flex; align-items: center; gap: 16px; }
  .mono { display: block; width: 45px; height: 45px; }
  .path { color: var(--accent); font: 500 17.3px/1 ${mono}; }
  .path span { color: var(--muted); }
  h1 { top: 147px; color: var(--text); font: 700 104.7px/99.8px Sora, sans-serif; letter-spacing: -0.05em; }
  .role { top: 376px; color: var(--text); font: 600 32px/1.2 Sora, sans-serif; letter-spacing: -0.02em; }
  .role b { color: var(--accent); font-weight: 640; }
  .role .gap-start { margin-left: 0.22em; }
  .role .gap-end { margin-right: 0.22em; }
  .tech { top: 439px; color: var(--muted); font: 400 18px/1 ${mono}; }
  .degree { top: 563px; color: var(--muted); font: 400 14px/1 ${mono}; letter-spacing: 0.12em; }
</style>
<body>
${card}
<div class="veil"></div>
<img class="portrait" alt="" src="data:image/webp;base64,${portrait}">
<div class="t head">
  ${monogram}
  <span class="path"><span>${escape(pathPrefix)}</span>${escape(og.path)}</span>
</div>
<h1 class="t">${name}</h1>
<p class="t role">${role}</p>
<p class="t tech">${escape(og.tech)}</p>
<p class="t degree">${escape(og.degree)}</p>
</body>
</html>
`;
};

const keep = process.argv.includes('--keep');
const work = await mkdtemp(join(tmpdir(), 'og-'));
await mkdir(toPath('public/og/'), { recursive: true });
try {
  for (const lang of LANGS) {
    const content = JSON.parse(await read(`src/content/${lang}.json`));
    const file = join(work, `og-${lang}.html`);
    const shot = join(work, `og-${lang}.png`);
    await writeFile(file, html(lang, content));
    // The virtual time budget lets the fonts decode before the screenshot. The browser's own log
    // is noise here: the size check below catches a failed render.
    execFileSync(
      BROWSER,
      [
        '--headless=new',
        `--user-data-dir=${join(work, 'profile')}`,
        '--no-first-run',
        '--disable-sync',
        '--hide-scrollbars',
        // Greyscale antialiasing: ClearType would leave colour fringes in the PNG.
        '--disable-lcd-text',
        '--force-device-scale-factor=1',
        '--virtual-time-budget=3000',
        `--window-size=${WIDTH},${HEIGHT}`,
        `--screenshot=${shot}`,
        `file:///${file.replaceAll('\\', '/')}`,
      ],
      { stdio: 'ignore' },
    );
    const image = sharp(shot);
    const { width, height } = await image.metadata();
    if (width !== WIDTH || height !== HEIGHT) {
      throw new Error(
        `og-${lang}.png is ${width} x ${height}, not ${WIDTH} x ${HEIGHT}`,
      );
    }
    const png = await image.png({ compressionLevel: 9, effort: 10 }).toBuffer();
    await writeFile(toPath(output(lang)), png);
    console.log(`${output(lang)} ${png.length} B`);
  }
} finally {
  if (keep) console.log(`HTML kept in ${work}`);
  else await rm(work, { recursive: true, force: true });
}
