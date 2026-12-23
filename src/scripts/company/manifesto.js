// The manifesto's motion, at its opening and its end only. The jacket's three states follow each other in CSS alone
// (manifesto.css); this writes its words, and starts the silk when it comes near.
import { pageLinks, riseOnView } from './motion.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const one = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];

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

if (!reduce) addEventListener('scroll', () => {
  if (scrollY < innerHeight * 2) threads.forEach((thread, i) => { thread.style.translate = `${(i ? 1 : -1) * scrollY * .12}px`; });
}, { passive: true });

new IntersectionObserver(async ([e], io) => {
  if (!e.isIntersecting) return;
  io.disconnect(); (await import('./silk.js')).silk(e.target);
}, { rootMargin: '100% 0px' }).observe(one('.silk'));
