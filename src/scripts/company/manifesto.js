// The manifesto: the pictures are made live (mf-fx.js), the Team page's light runs over the whole page, the contents rail
// follows the chapter being read, and a band of light sweeps across when a new chapter arrives.
import { decode, decodeOnView, pageLinks, menu } from './motion.js';
import { mountFx, mountBeam } from './mf-fx.js';

mountFx();
const beam = mountBeam(document.querySelector('canvas.beam'));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

// the page of text behind the title is the manifesto itself, set very small
const words = $$('.chapter p').map((p) => p.textContent).join(' ');
$('.page-of-text').textContent = (words + ' ').repeat(4);

decode($('h1'));
decodeOnView();
pageLinks();
menu();

// the text dissolves upward and the silk rises as you start reading
const hero = $('.m-hero');
requestAnimationFrame(() => hero.style.setProperty('--in', 1));
if (!reduce) addEventListener('scroll', () => hero.style.setProperty('--p', Math.min(1, scrollY / innerHeight).toFixed(3)), { passive: true });

// the plates settle in once; the rail steps aside while a plate passes under it, and follows the chapter being read
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.plate').forEach((f) => io.observe(f));
const rail = $('.rail'), under = new Set();
const over = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target))); rail.classList.toggle('hide', under.size > 0); }, { rootMargin: '-80px 0px -45% 0px' });
$$('.plate, .m-hero').forEach((f) => over.observe(f));
const links = new Map($$('.rail a').map((a) => [a.getAttribute('href').slice(1), a]));
const seen = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const a = links.get(e.target.id); if (a && !a.classList.contains('on')) beam?.sweep();
  links.forEach((x) => x.classList.remove('on')); a?.classList.add('on');
}), { rootMargin: '-35% 0px -55% 0px' });
$$('.chapter').forEach((c) => seen.observe(c));
