// Builds the raster favicons from public/favicon.svg (the GP monogram of the design,
// logo-favicon.html). Run by hand when the SVG changes:
//   node scripts/make-favicons.mjs
// Outputs, all versioned in public/:
// - favicon.ico: one 32 x 32 PNG inside an ICO container (supported by every current browser).
// - favicon-48x48.png and favicon-96x96.png: transparent like the SVG; square multiples of
//   48 px, the size Google Search asks for its result favicons.
// - apple-touch-icon.png: 180 x 180. iOS fills transparency with black and rounds the corners
//   itself, so the circle sits on the dark page background (--bg, #060A09) instead.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = new URL('../', import.meta.url);
const toPath = (relative) => fileURLToPath(new URL(relative, root));

const svg = await readFile(toPath('public/favicon.svg'));
// Rasterise well above the target size, then downscale, for clean antialiasing at 32 px.
const render = (size) =>
  sharp(svg, { density: Math.ceil((72 * size * 4) / 64) }).resize(size, size);

// ICONDIR (6 bytes) + one ICONDIRENTRY (16 bytes) + the PNG itself.
const png32 = await render(32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // image count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette size
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // colour planes
header.writeUInt16LE(32, 12); // bits per pixel
header.writeUInt32LE(png32.length, 14); // image size
header.writeUInt32LE(22, 18); // image offset
await writeFile(toPath('public/favicon.ico'), Buffer.concat([header, png32]));

const pngSizes = [];
for (const size of [48, 96]) {
  const png = await render(size).png().toBuffer();
  await writeFile(toPath(`public/favicon-${size}x${size}.png`), png);
  pngSizes.push(`favicon-${size}x${size}.png ${png.length} B`);
}

const touch = await render(180)
  .flatten({ background: '#060A09' })
  .png()
  .toBuffer();
await writeFile(toPath('public/apple-touch-icon.png'), touch);

console.log(
  `favicon.ico ${22 + png32.length} B, ${pngSizes.join(', ')}, apple-touch-icon.png ${touch.length} B`,
);
