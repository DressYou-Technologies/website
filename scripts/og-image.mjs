// Writes the share images: public/og-image.jpg, five wall people above the white logo, and public/og/<page>.jpg, one per
// information page, its looks or its items side by side with no word on them (Google shows such pictures larger).
// public/og/manifesto.jpg is the manifesto's two pictures: the jumper on its own, then the same one on someone, in the app.
// Also public/email/models.jpg, the banner of the sign-up emails (emails/ in the dressyou repo), four more of the wall.
// node scripts/og-image.mjs
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { MANIFESTO, WALL } from '../src/data/site.ts';
import { GUIDES, PAGES } from '../src/info/index.ts';
import { slug } from '../src/info/text.ts';

// The night of the home page, and the flat ground the information pages' pictures stand on (--studio in tokens.css).
const WIDTH = 1200, HEIGHT = 630, NIGHT = '#0a0a0b', STUDIO = '#f0f0ee', JPEG = { quality: 90, chromaSubsampling: '4:4:4' };
const canvas = (background) => sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background } });
const master = (id) => `src/assets/people/${id}.jpg`;
const tile = (id, width, height, radius) => sharp(master(id)).resize(width, height, { fit: 'cover', position: 'top' })
  .composite([{ input: Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}"/></svg>`), blend: 'dest-in' }]).png().toBuffer();

async function home() {
  const TILE_W = 200, TILE_H = 400, GAP = 24, TOP = 56, LOGO_W = 300;
  const people = WALL.map((column) => column[0]).filter((id) => id.startsWith('wall-')).slice(0, 5);
  const left = (WIDTH - (people.length * TILE_W + (people.length - 1) * GAP)) / 2;
  const tiles = await Promise.all(people.map(async (id, i) => ({ input: await tile(id, TILE_W, TILE_H, 14), left: Math.round(left + i * (TILE_W + GAP)), top: TOP })));
  const logo = await sharp('src/assets/brand/logo-white.png').resize({ width: LOGO_W }).toBuffer();
  const { height } = await sharp(logo).metadata();
  await canvas(NIGHT).composite([...tiles, { input: logo, left: (WIDTH - LOGO_W) / 2, top: Math.round(TOP + TILE_H + (HEIGHT - TOP - TILE_H - height) / 2) }])
    .jpeg(JPEG).toFile('public/og-image.jpg');
}

// The emails show it 540 px wide, from this address: the file is replaced, never renamed.
async function email() {
  const people = ['wall-w-rubydress', 'wall-m-denimjacket', 'wall-w-glacierpolo', 'wall-m-shearlingcoat'], width = 280, height = 560;
  const tiles = await Promise.all(people.map(async (id, i) => ({ input: await sharp(master(id)).resize(width, height).toBuffer(), left: i * width, top: 0 })));
  await sharp({ create: { width: people.length * width, height, channels: 3, background: NIGHT } }).composite(tiles).jpeg(JPEG).toFile('public/email/models.jpg');
}

// Each picture has the same share of the width: a person at the image's whole height, an item with room around it.
async function looks(file, ids) {
  const MARGIN = 40, ITEM_ROOM = 18, ITEM_HEIGHT = 320, width = Math.floor((WIDTH - 2 * MARGIN) / ids.length);
  const tiles = await Promise.all(ids.map(async (id, i) => {
    const left = MARGIN + i * width;
    if (!id.startsWith('g-')) return { input: await sharp(master(id)).resize(width, HEIGHT, { fit: 'cover' }).toBuffer(), left, top: 0 };
    const input = await sharp(`src/assets/garments/${id}.webp`).resize(width - 2 * ITEM_ROOM, ITEM_HEIGHT, { fit: 'contain', background: 'transparent' }).png().toBuffer();
    return { input, left: left + ITEM_ROOM, top: (HEIGHT - ITEM_HEIGHT) / 2 };
  }));
  await canvas(STUDIO).composite(tiles).jpeg(JPEG).toFile(`public/og/${file}.jpg`);
}

async function manifesto() {
  const COLUMN = 450, MARGIN = (WIDTH - 2 * COLUMN) / 2, boxes = [[MANIFESTO.item, 380, 400], [MANIFESTO.app.en, COLUMN, 562]];
  const tiles = await Promise.all(boxes.map(async ([id, width, height], i) => {
    const { data, info } = await sharp(`src/assets/company/${id}.webp`).resize(width, height, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
    return { input: data, left: Math.round(MARGIN + i * COLUMN + (COLUMN - info.width) / 2), top: Math.round((HEIGHT - info.height) / 2) };
  }));
  await canvas(STUDIO).composite(tiles).jpeg(JPEG).toFile('public/og/manifesto.jpg');
}

await mkdir('public/og', { recursive: true });
await Promise.all([home(), email(), manifesto(), looks('guides', GUIDES.map((page) => page.picture)), ...PAGES.map((page) => looks(slug(page.path), page.share))]);
console.log(`public/og-image.jpg, public/email/models.jpg and ${PAGES.length + 2} images in public/og/`);
