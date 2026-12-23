// The manifesto's motion. The jacket's three states follow each other in CSS alone (manifesto.css); this writes its words,
// lights each lead as it is read, turns the outfits, and starts the pictures drawn live when they come near.
import { pageLinks, riseOnView } from './motion.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const one = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
const clamp = (x) => Math.min(1, Math.max(0, x));

riseOnView();
pageLinks();

// The jacket's rows: threads of words, every other one running the other way, which the page's scroll pulls through it.
const jacket = one('.written .jacket'), threads = all('.rows > div'), words = jacket.dataset.page.split(' ');
for (let r = 0; r < 92; r++) {
  const row = document.createElement('span'); let text = '';
  for (let i = r * 37; text.length < 330; i++) text += words[i % words.length] + ' ';
  row.textContent = text;
  threads[r % 2].append(row);
}

// Nobody has scrolled yet: the light rises a little under the jacket and falls back, twice, to say there is more below.
if (!reduce) setTimeout(() => {
  if (scrollY > 2) return;
  const up = { clipPath: 'inset(calc(var(--screen) - 9 * var(--svh)) 0 0)' }, down = { clipPath: 'inset(var(--screen) 0 0)' };
  const hint = one('.cloth').animate([{ ...down, easing: 'cubic-bezier(.2, .7, .1, 1)' }, { ...up, offset: .12, easing: 'cubic-bezier(.6, 0, .7, 1)' }, { ...down, offset: .24 }, down], { duration: 6400, iterations: 2 });
  addEventListener('scroll', () => hint.cancel(), { once: true, passive: true });
}, 3200);

// A lead lights up word by word as it climbs the screen.
const leads = reduce ? [] : all('.lead').map((lead) => {
  const spans = lead.textContent.trim().split(/ /).map((word) => { const span = document.createElement('span'); span.textContent = word; return span; });
  lead.replaceChildren(...spans.flatMap((span, i) => (i ? [' ', span] : [span])));
  return { lead, spans, lit: -1 };
});
function read() {
  for (const it of leads) {
    const { top, height } = it.lead.getBoundingClientRect(), h = innerHeight;
    if (top > h * 1.2 && it.lit === 0) continue;
    const lit = Math.round(clamp((h * .86 - top) / (h * .3 + height)) * it.spans.length);
    if (lit === it.lit) continue;
    it.lit = lit; it.spans.forEach((span, i) => span.classList.toggle('lit', i < lit));
  }
}

// The same person in six outfits: each rises over the last as the picture crosses the screen.
const looks = one('.looks'), outfits = all('.looks picture');
function turn() {
  const { top, height } = looks.getBoundingClientRect(), h = innerHeight;
  const seen = reduce ? outfits.length - 1 : Math.floor(clamp((h * .5 - top) / (height * .92)) * (outfits.length - .01));
  outfits.forEach((outfit, i) => outfit.classList.toggle('on', i <= seen));
}

const update = () => {
  if (scrollY < innerHeight * 2) threads.forEach((thread, i) => { thread.style.translate = `${(i ? 1 : -1) * scrollY * .12}px`; });
  read(); turn();
};
if (!reduce) addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();

// Once each, when it is reached.
const near = (el, run, margin) => new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); run(el); } }, { rootMargin: margin }).observe(el);
near(one('.five'), (el) => el.classList.add('in'), '0px 0px -25% 0px');
near(one('.sea'), async (el) => (await import('./sea.js')).sea(el), '100% 0px');
near(one('.silk'), async (el) => (await import('./silk.js')).silk(el), '100% 0px');
