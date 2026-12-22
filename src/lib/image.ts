import type { ImageMetadata } from 'astro';
import type { ImageId } from '../data/site';

// Photos are JPEG; the twin and the garments are WebP cutouts with transparency.
const masters = import.meta.glob<{ default: ImageMetadata }>('../assets/*/*.{jpg,webp}', { eager: true });
const byId = new Map(Object.entries(masters).map(([path, mod]) => [path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.')), mod.default]));

// How wide an item is next to a top laid flat, so items shown together keep their proportions.
const SHARES: [RegExp, number][] = [[/-(loafers|boots|trainers|bag)$/, .62], [/-(jeans|cords|trousers|skirt)$/, .86]];
export const shareOf = (id: ImageId) => SHARES.find(([name]) => name.test(id))?.[1] ?? 1;

// Astro's own quality, 50 in AVIF, wipes the weave off wool and the edge off a print (founder, 2026-12-22: "make them at
// max quality").
export const QUALITY = 78;

// How the information pages serve a picture.
const WIDTHS = { person: [180, 270, 400, 600, 900, 1200, 1600], item: [80, 120, 180, 270, 400, 600, 900] };
/** Hundredths of the screen's width, on a phone, a tablet and a computer. */
export type Span = [phone: number, tablet: number, computer: number];
/** `span` is the room a picture is in, `share` how much of it the picture fills: from both the browser takes the file its screen needs. */
export function served(id: ImageId, span: Span, share = 1) {
  const [phone, tablet, computer] = span.map((width) => `${(width * share).toFixed(1)}vw`);
  return {
    src: image(id), formats: ['avif' as const], fallbackFormat: 'webp' as const, quality: QUALITY, widths: WIDTHS[id.startsWith('g-') ? 'item' : 'person'],
    sizes: `(min-width: 900px) ${computer}, (min-width: 600px) ${tablet}, ${phone}`,
  };
}

// The data names images by file stem; a missing master fails the build rather than shipping a hole.
export function image(id: ImageId): ImageMetadata {
  const meta = byId.get(id);
  if (!meta) throw new Error(`No image master for "${id}"`);
  return meta;
}
