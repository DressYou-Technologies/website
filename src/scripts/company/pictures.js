// Pictures for the graphics card. A hero is 300 KB to download and 80 MB once decoded, so its bytes can be fetched early
// and kept, while the picture is decoded only when it is about to show, and off the main thread, so it never holds the page.
import * as THREE from 'three';

const kept = {};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// twice more if the network drops it
async function download(src, left = 2) {
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`${src}: ${res.status}`);
    return await res.blob();
  } catch (e) {
    if (!left) throw e;
    await wait(400 * (3 - left));
    return download(src, left - 1);
  }
}
export const bytes = (src) => (kept[src] ??= download(src).catch((e) => { delete kept[src]; throw e; }));

// `width`: decoded no wider than this, for a small screen.
async function decode(src, width) {
  const blob = await bytes(src), size = width ? { resizeWidth: width, resizeQuality: 'high' } : {};
  try {
    return await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none', ...size });
  } catch {
    const img = new Image(); img.src = src; await img.decode(); return img;   // a browser that cannot: an ordinary image
  }
}

// A texture that says when it is ready, or given up on (`ready`), and counts on the manager as one of its loads. An
// ImageBitmap cannot be flipped on its way to the card, so its first row is the top: shaders read it with PIC.
export const PIC = '#define PIC(s, p) texture2D(s, vec2((p).x, 1. - (p).y))';
export function picture(src, { srgb = true, width = 0, manager }) {
  const t = new THREE.Texture();
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.flipY = false;
  manager.itemStart(src);
  t.ready = decode(src, width).then((image) => { t.image = image; t.needsUpdate = true; }, () => {}).finally(() => manager.itemEnd(src));
  return t;
}
// Out of the card's memory and out of ours; its bytes stay.
export function drop(t) { t.dispose(); t.ready.then(() => t.image?.close?.()); }
