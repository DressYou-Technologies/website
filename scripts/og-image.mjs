// Writes the share images: public/og-image.jpg, five wall people above the white logo, and public/og/<page>.jpg, one per
// information page, its looks or its items side by side with no word on them (Google shows such pictures larger).
// public/og/manifesto-<lang>.jpg is the manifesto's jacket in its three states: written, as cloth, worn.
// Also public/email/models.jpg, the banner of the sign-up emails (emails/ in the dressyou repo), four more of the wall.
// node scripts/og-image.mjs
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { MANIFESTO, WALL } from '../src/data/site.ts';
import { MANIFESTO_COPY } from '../src/i18n/company.ts';
import { LANGS } from '../src/i18n/lang.ts';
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
  const people = ['wall-w-ivorysuit', 'wall-m-snowflake', 'wall-w-dotskirt', 'wall-m-leatherjacket'], width = 280, height = 560;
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

// The same jacket at the same place in each third, as the page has it (its colours and measures: manifesto.css).
async function manifesto(lang) {
  const third = WIDTH / 3, width = 344, height = Math.round(width / .98), left = (third - width) / 2, top = 142, ROWS = 44, WORDS = 22;
  const { light, cloth, worn } = MANIFESTO.jacket, words = MANIFESTO_COPY[lang].jacket.page.split(' ');
  const rows = Array.from({ length: ROWS }, (_, r) => Array.from({ length: WORDS }, (_, i) => words[(r * 37 + i) % words.length]).join(' '));
  const text = await sharp({ text: { text: `<span foreground="white">${rows.join('\n')}</span>`, font: 'Helvetica Bold 7', dpi: 72, rgba: true } }).extract({ left: 30, top: 0, width, height }).png().toBuffer();
  const folds = await sharp(`src/assets/company/${light}.webp`).resize(width, height, { fit: 'fill' }).toBuffer();
  const written = await sharp({ create: { width, height, channels: 4, background: { r: 170, g: 178, b: 190, alpha: .34 } } })
    .composite([{ input: text }, { input: folds, blend: 'dest-in' }]).png().toBuffer();
  const photo = Math.round(width / .4961);
  const person = await sharp(`src/assets/company/${worn}.jpg`).resize(photo)
    .extract({ left: Math.round(photo * .5065 - third / 2), top: Math.round(photo * .2259 - top), width: third, height: HEIGHT }).png().toBuffer();
  const ground = await sharp(person).extract({ left: 0, top: 0, width: 4, height: HEIGHT }).resize(third, HEIGHT, { fit: 'fill' }).blur(12).toBuffer();
  const item = await sharp(`src/assets/garments/${cloth}.webp`).resize(width, height, { fit: 'fill' }).toBuffer();
  await canvas('#080c10').composite([{ input: written, left, top }, { input: ground, left: third, top: 0 }, { input: item, left: third + left, top }, { input: person, left: 2 * third, top: 0 }])
    .jpeg(JPEG).toFile(`public/og/manifesto-${lang}.jpg`);
}

await mkdir('public/og', { recursive: true });
await Promise.all([home(), email(), ...LANGS.map(manifesto), looks('guides', GUIDES.map((page) => page.picture)), ...PAGES.map((page) => looks(slug(page.path), page.share))]);
console.log(`public/og-image.jpg, public/email/models.jpg and ${PAGES.length + 1 + LANGS.length} images in public/og/`);
