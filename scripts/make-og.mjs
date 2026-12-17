// Builds the Open Graph images, one per language: 1200 x 630 PNG in the site's dark style, with
// the ribbon, the GP monogram, the name and the role. Run by hand after `npm run build` when the
// ribbon, the monogram, those texts or the dark tokens change:
//   node scripts/make-og.mjs [--keep]
// It reads the ribbon from dist/es/index.html, the monogram from public/favicon.svg, the texts
// from src/content/*.json (hero.name, profile.role), the dark tokens from src/styles/global.css
// and the fonts from @fontsource-variable, and renders the card in headless Microsoft Edge (or
// the Chromium-based browser in the BROWSER environment variable). --keep leaves the HTML in the
// temporary folder it prints, to check it. Outputs, versioned: public/og/og-es.png, og-en.png.
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;
const LANGS = ['es', 'en'];
const BROWSER =
  process.env.BROWSER ??
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const root = new URL('../', import.meta.url);
const toPath = (relative) => fileURLToPath(new URL(relative, root));
const read = (relative, encoding = 'utf8') =>
  readFile(toPath(relative), encoding);

// The page ribbon as built, with the same paths, gradients and blur. Its viewBox becomes the
// window shown here: a stretch where all seven strokes bend along the right side of the card.
const page = await read('dist/es/index.html');
const ribbon = page.match(/<svg class="page-ribbon"[\s\S]*?<\/svg>/)?.[0];
if (!ribbon)
  throw new Error('No ribbon in dist/es/index.html: run npm run build first');
const card = ribbon
  .replace(/viewBox="[^"]*"/, 'viewBox="-60 3150 1456 764"')
  .replace(
    /preserveAspectRatio="[^"]*"/,
    'preserveAspectRatio="xMidYMid slice"',
  );

// Dark theme tokens: the first :root block of global.css.
const css = await read('src/styles/global.css');
const tokens = css.match(/:root \{([\s\S]*?)\n\}/)?.[1];
if (!tokens) throw new Error('No :root block in src/styles/global.css');

const monogram = (await read('public/favicon.svg')).replace(
  /^<svg /,
  '<svg class="mono" aria-hidden="true" ',
);
const font = async (pkg) =>
  (
    await read(
      `node_modules/@fontsource-variable/${pkg}/files/${pkg}-latin-wght-normal.woff2`,
      null,
    )
  ).toString('base64');
const [sora, inter] = await Promise.all([font('sora'), font('inter')]);

const html = (lang, { name, role }) => `<!doctype html>
<html lang="${lang}">
<meta charset="utf-8">
<style>
  @font-face { font-family: Sora; font-weight: 100 800; src: url(data:font/woff2;base64,${sora}) format('woff2'); }
  @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${inter}) format('woff2'); }
  :root {${tokens}}
  * { margin: 0; }
  html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; background: var(--bg); }
  .page-ribbon { position: absolute; inset: 0; width: 100%; height: 100%; opacity: var(--ribbon-opacity); }
  /* Solid page background under the text, fading out before the ribbon. */
  .veil { position: absolute; inset: 0; background: linear-gradient(90deg, var(--bg) 58%, transparent 78%); }
  .text { position: absolute; left: 88px; top: 50%; transform: translateY(-50%); }
  .mono { display: block; width: 104px; height: 104px; margin-bottom: 44px; }
  h1 { color: var(--text); font: 700 80px/1 Sora, sans-serif; letter-spacing: -0.05em; }
  p { margin-top: 24px; color: var(--accent); font: 600 42px/1.2 Sora, sans-serif; letter-spacing: -0.02em; }
</style>
<body>
${card}
<div class="veil"></div>
<div class="text">
  ${monogram}
  <h1>${name}</h1>
  <p>${role}</p>
</div>
</body>
</html>
`;

const keep = process.argv.includes('--keep');
const work = await mkdtemp(join(tmpdir(), 'og-'));
await mkdir(toPath('public/og/'), { recursive: true });
try {
  for (const lang of LANGS) {
    const content = JSON.parse(await read(`src/content/${lang}.json`));
    const file = join(work, `og-${lang}.html`);
    const shot = join(work, `og-${lang}.png`);
    await writeFile(
      file,
      html(lang, { name: content.hero.name, role: content.profile.role }),
    );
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
    await writeFile(toPath(`public/og/og-${lang}.png`), png);
    console.log(`public/og/og-${lang}.png ${png.length} B`);
  }
} finally {
  if (keep) console.log(`HTML kept in ${work}`);
  else await rm(work, { recursive: true, force: true });
}
