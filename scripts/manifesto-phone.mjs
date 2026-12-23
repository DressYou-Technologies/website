// Takes the manifesto's picture of the app: the home page's phone on its try-on screen, the manifesto's jumper on, in each
// language: src/assets/company/manifesto-app-<lang>.webp. Take it again when the app's screens change (src/components/How.astro).
// npm run build, npm run preview, then node scripts/manifesto-phone.mjs [origin]   (CHROME=<path> when Chrome is not in
// /Applications). Not over npm run dev, which makes the pictures as they are asked for: some would still be missing.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const [, , origin = 'http://127.0.0.1:4321'] = process.argv, PORT = 9335, DENSITY = 3;
const embed = (file, type) => `data:image/${type};base64,${readFileSync(`src/assets/${file}`, 'base64')}`;
const look = embed('people/render-m-crewneck.jpg', 'jpeg');
const items = [{ brand: 'Asket', src: embed('company/manifesto-jumper.webp', 'webp') }, { brand: 'A.P.C.', src: embed('garments/g-dark-straight-jeans.webp', 'webp') }];
const PAGES = { en: { path: '/', names: ['grey cashmere jumper', 'straight jeans'] }, fr: { path: '/fr', names: ['pull en cachemire gris', 'jean droit'] } };

// Runs in the page: only the phone, on the wardrobe's try-on room, with this look and these items.
async function pose(look, items, names) {
  const style = document.createElement('style');
  style.textContent = 'html, body, main, .how { background: none !important; } .top, .hpop, .hring, .wpage, .builder, .hren:not(.posed) { display: none !important; } .hren.posed { opacity: 1; visibility: visible; }';
  document.head.append(style);
  const phone = document.querySelector('.hphone'), room = document.querySelectorAll('.hren')[1];
  for (const screen of phone.querySelectorAll('.hsrc')) screen.style.cssText = screen.classList.contains('wardrobe') ? 'opacity:1;visibility:visible' : 'visibility:hidden';
  const swap = (picture, src) => { picture.querySelectorAll('source').forEach((source) => source.remove()); const img = picture.querySelector('img'); img.removeAttribute('srcset'); img.loading = 'eager'; img.src = src; return img.decode(); };
  room.classList.add('posed');
  const rows = [...room.querySelectorAll('.rrow')];
  rows.slice(items.length).forEach((row) => row.remove());
  phone.scrollIntoView({ block: 'center', behavior: 'instant' });
  phone.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; });
  await Promise.all([swap(room.querySelector('.rpic picture'), look), ...items.map(({ brand, src }, i) => {
    rows[i].querySelector('b').textContent = brand; rows[i].querySelector('b + span').textContent = names[i];
    return swap(rows[i].querySelector('picture'), src);
  }), phone.querySelector('.frame').decode(), document.fonts.ready]);
  await new Promise((done) => setTimeout(done, 600));
  const { left, top, width, height } = phone.getBoundingClientRect();
  return { x: left + scrollX, y: top + scrollY, width, height };
}

const chrome = spawn(process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'cdp-'))}`, '--hide-scrollbars', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
try {
  let tabs;
  for (let i = 0; i < 50 && !tabs; i++) { await sleep(100); tabs = await fetch(`http://127.0.0.1:${PORT}/json/list`).then((r) => r.json()).catch(() => null); }
  const ws = new WebSocket(tabs.find((tab) => tab.type === 'page').webSocketDebuggerUrl), pending = new Map();
  await new Promise((open) => ws.addEventListener('open', open, { once: true }));
  ws.addEventListener('message', ({ data }) => { const { id, result, error } = JSON.parse(data), answer = pending.get(id); if (typeof answer === 'function') answer(error ? Promise.reject(new Error(error.message)) : result); pending.delete(id); });
  let id = 0;
  const send = (method, params = {}) => new Promise((answer) => { pending.set(++id, answer); ws.send(JSON.stringify({ id, method, params })); });
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, mobile: false, deviceScaleFactor: DENSITY });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (const [lang, { path, names }] of Object.entries(PAGES)) {
    await send('Page.navigate', { url: origin + path });
    await sleep(2500);
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: `(${pose})(${[look, items, names].map((value) => JSON.stringify(value)).join()})`, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...result.value, scale: 1 } });
    const { width, height } = await sharp(Buffer.from(data, 'base64')).trim().webp({ lossless: true }).toFile(`src/assets/company/manifesto-app-${lang}.webp`);
    console.log(`src/assets/company/manifesto-app-${lang}.webp`, `${width} × ${height}`);
  }
  ws.close();
} finally {
  chrome.kill();
}
