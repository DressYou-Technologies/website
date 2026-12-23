// A sea of clothes: rows of real items in perspective, pale as plaster, riding a slow swell, and twenty in their own
// colours. Drawn from the page's own pictures, on a canvas, only while it is on the screen. One that is touched lifts and
// takes its colours back.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROWS = 15, STEP = .36, SIDE = 256, LEVELS = 4;      // rows, how far apart, a sprite's box and how many sizes of it
const fraction = (x) => x - Math.floor(x);
const sheet = (side) => { const c = document.createElement('canvas'); c.width = c.height = side; return c; };

function sprite(img, share, pale) {
  const c = sheet(SIDE), g = c.getContext('2d', { willReadFrequently: pale });
  const room = SIDE * .86 * share, k = Math.min(room / img.naturalWidth, room / img.naturalHeight), w = img.naturalWidth * k, h = img.naturalHeight * k;
  g.drawImage(img, (SIDE - w) / 2, (SIDE - h) / 2, w, h);
  if (pale) {
    // Each item keeps its folds and loses its colour: its own darks and lights, laid between two light greys.
    const data = g.getImageData(0, 0, SIDE, SIDE), p = data.data, seen = [];
    const grey = (i) => p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11;
    for (let i = 0; i < p.length; i += 64) if (p[i + 3] > 200) seen.push(grey(i));
    seen.sort((a, b) => a - b);
    const low = seen[Math.floor(seen.length * .04)] ?? 0, high = Math.max(low + 24, seen[Math.floor(seen.length * .96)] ?? 255);
    for (let i = 0; i < p.length; i += 4) if (p[i + 3]) p[i] = p[i + 1] = p[i + 2] = 203 + 46 * Math.min(1, Math.max(0, (grey(i) - low) / (high - low)));
    g.putImageData(data, 0, 0);
  }
  // A soft shadow parts it from the row behind. Then smaller and smaller copies, so far items do not shimmer.
  const lit = sheet(SIDE), l = lit.getContext('2d');
  l.shadowColor = 'rgba(20,24,30,.3)'; l.shadowBlur = SIDE * .05; l.shadowOffsetY = SIDE * .012; l.drawImage(c, 0, 0);
  const sizes = [lit];
  for (let n = 1; n < LEVELS; n++) { const s = SIDE >> n, small = sheet(s); small.getContext('2d').drawImage(sizes[n - 1], 0, 0, s, s); sizes.push(small); }
  return sizes;
}

export async function sea(box) {
  const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d'), images = [...box.querySelectorAll('img')];
  images.forEach((img) => { img.loading = 'eager'; });
  // One item a frame: all twenty at once would hold the page's scroll on a slow phone.
  const items = [];
  for (const img of images) {
    await img.decode();
    const share = Number(img.dataset.share ?? 1);
    items.push({ share, colour: sprite(img, share, false), pale: sprite(img, share, true) });
    await new Promise(requestAnimationFrame);
  }
  const clothes = items.map((_, j) => j).filter((j) => items[j].share === 1);
  let w = 0, h = 0, scale = 1, slots = [];

  // Every item's place, far rows first. The twenty in colour are spread evenly over the near half, one of each.
  function place() {
    scale = Math.min(devicePixelRatio, 2); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * scale; canvas.height = h * scale;
    const near = Math.min(w * .46, h * .5), rows = [];
    for (let r = ROWS - 1; r >= 0; r--) {
      const z = 1 + r * STEP, size = near / z, gap = size * .54, count = Math.ceil(w / gap / 2) + 1, row = [];
      for (let i = -count; i <= count; i++) {
        const seed = fraction(Math.sin(i * 12.9898 + r * 78.233) * 43758.5453), x = w / 2 + (i + (r % 2) / 2 + (seed - .5) * .4) * gap;
        // One shoe for six clothes: a sea, not a shoe shop.
        const j = seed < .14 ? Math.floor(seed / .14 * items.length) : clothes[Math.floor(fraction(seed * 7.13) * clothes.length)];
        row.push({ r, z, size, x, y: h * .05 + h * .86 / z, seed, j, own: false, warm: 0 });
      }
      rows.push(row);
    }
    items.forEach((_, j) => {
      const row = rows[ROWS - 1 - (1 + Math.floor(8 * fraction(j * .7549 + .35)))], x = w * (.07 + .86 * fraction(j * .5698 + .2));
      const slot = row.filter((s) => !s.own).reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a));
      slot.own = true; slot.j = j;
    });
    slots = rows.flat();
  }

  function draw(t) {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, w, h);
    let row = ROWS - 1;
    for (const s of slots) {
      // The air between two rows: the farther an item, the more of it lies over it.
      if (s.r !== row) { row = s.r; ctx.fillStyle = 'rgba(255,255,255,.085)'; ctx.fillRect(0, 0, w, h); }
      const phase = s.x / w * 4.4 + s.z * 1.9 - t * .75, swell = Math.sin(phase) + .4 * Math.sin(phase * 1.63 + 1.3 + t * .23);
      s.warm += ((s.held ? 1 : 0) - s.warm) * .08;
      s.at = s.y - swell * s.size * .16 - (s.own ? .1 : 0) * s.size - s.warm * s.size * .22;
      const size = s.size * (1 + s.warm * .08), item = items[s.j], level = Math.min(LEVELS - 1, Math.max(0, Math.floor(Math.log2(SIDE / (size * scale)))));
      ctx.save();
      ctx.translate(s.x, s.at); ctx.rotate(Math.cos(phase) * .13 + (s.seed - .5) * .45);
      if (!s.own) ctx.drawImage(item.pale[level], -size / 2, -size / 2, size, size);
      const colour = s.own ? 1 : s.warm;
      if (colour > .01) { ctx.globalAlpha = colour; ctx.drawImage(item.colour[level], -size / 2, -size / 2, size, size); }
      ctx.restore();
    }
    const mist = ctx.createLinearGradient(0, 0, 0, h);
    [[0, 1], [.05, .96], [.34, 0], [.9, 0], [1, 1]].forEach(([stop, alpha]) => mist.addColorStop(stop, `rgba(255,255,255,${alpha})`));
    ctx.fillStyle = mist; ctx.fillRect(0, 0, w, h);
  }

  place(); draw(4); box.classList.add('drawn');
  let on = false;
  new ResizeObserver(() => { if (canvas.clientWidth === w && canvas.clientHeight === h) return; place(); if (!on) draw(4); }).observe(canvas);
  if (reduce) return;
  const frame = (now) => { if (!on) return; draw(now / 1000); requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(frame); }).observe(canvas);

  let letGo = 0;
  const touch = (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const found = slots.findLast((s) => Math.hypot((x - s.x) / s.size, (y - (s.at ?? s.y)) / s.size) < .36);
    slots.forEach((s) => { s.held = s === found; });
    clearTimeout(letGo); letGo = setTimeout(() => slots.forEach((s) => { s.held = false; }), 1600);
  };
  canvas.addEventListener('pointerdown', touch); canvas.addEventListener('pointermove', touch);
}
