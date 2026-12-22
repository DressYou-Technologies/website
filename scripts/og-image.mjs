// Writes the share images: public/og-image.jpg, five wall people above the white logo, and public/og/<page>.jpg, one per
// information page, its looks side by side with no word on them (Google shows such pictures larger).
// node scripts/og-image.mjs
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { WALL } from '../src/data/site.ts';
import { GUIDES, PAGES } from '../src/info/index.ts';
import { slug } from '../src/info/text.ts';

const WIDTH = 1200, HEIGHT = 630, BACKGROUND = '#0a0a0b', QUALITY = 86;
const canvas = () => sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: BACKGROUND } });
const master = (id) => `src/assets/${id.startsWith('feed-') ? 'feed' : 'people'}/${id}.jpg`;
const tile = (id, width, height, radius, position) => sharp(master(id)).resize(width, height, { fit: 'cover', position })
  .composite([{ input: Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}"/></svg>`), blend: 'dest-in' }]).png().toBuffer();

async function home() {
  const TILE_W = 200, TILE_H = 400, GAP = 24, TOP = 56, LOGO_W = 300;
  const people = WALL.map((column) => column[0]).filter((id) => id.startsWith('wall-')).slice(0, 5);
  const left = (WIDTH - (people.length * TILE_W + (people.length - 1) * GAP)) / 2;
  const tiles = await Promise.all(people.map(async (id, i) => ({ input: await tile(id, TILE_W, TILE_H, 14, 'top'), left: Math.round(left + i * (TILE_W + GAP)), top: TOP })));
  const logo = await sharp('src/assets/brand/logo-white.png').resize({ width: LOGO_W }).toBuffer();
  const { height } = await sharp(logo).metadata();
  await canvas().composite([...tiles, { input: logo, left: (WIDTH - LOGO_W) / 2, top: Math.round(TOP + TILE_H + (HEIGHT - TOP - TILE_H - height) / 2) }])
    .jpeg({ quality: QUALITY }).toFile('public/og-image.jpg');
}

async function looks(file, ids) {
  const MARGIN = 24, GAP = 12, RADIUS = 18, height = HEIGHT - 2 * MARGIN;
  const width = (WIDTH - 2 * MARGIN - (ids.length - 1) * GAP) / ids.length;
  const at = (i) => Math.round(MARGIN + i * (width + GAP));
  const tiles = await Promise.all(ids.map(async (id, i) => ({ input: await tile(id, Math.round(at(i) + width) - at(i), height, RADIUS, 'centre'), left: at(i), top: MARGIN })));
  await canvas().composite(tiles).jpeg({ quality: QUALITY }).toFile(`public/og/${file}.jpg`);
}

await mkdir('public/og', { recursive: true });
await Promise.all([home(), looks('guides', GUIDES.map((page) => page.picture)), ...PAGES.map((page) => looks(slug(page.path), page.share))]);
console.log(`public/og-image.jpg and ${PAGES.length + 1} images in public/og/`);
