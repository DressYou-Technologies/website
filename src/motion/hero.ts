import { gsap } from 'gsap';
import { one } from './dom';
import { loopWhileShown } from './hold';
import type { Section } from './index';

const DRIFT_SECONDS = 8;   // one idle drift, up or down
const DRIFT_PX = 40;
const PARALLAX_PX = 160;   // alternate columns travel opposite ways while the hero scrolls away

export const hero: Section = (root, _wide, ctx) => {
  const section = one(root, '.hero');
  const q = gsap.utils.selector(section);
  // The entrance plays once, on load, from the hidden state the page painted with (boot.ts). Not when the hero already
  // showed (the script came late) and not again when a breakpoint restarts the sections.
  const html = document.documentElement, intro = html.classList.contains('intro');
  html.classList.remove('intro');
  if (intro) {
    // Its entrance over, the header's place, opacity and transitions go back to its styles, which hide it on phones
    // (Header.astro). Its CSS transitions sit out meanwhile, or they would trail every frame GSAP sets.
    const top = one(root, '.top');
    gsap.set(top, { transition: 'none' });
    gsap.from(top, { y: -24, opacity: 0, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity,transition' });
    gsap.from(q('.stack'), { scale: 1.12, opacity: 0, duration: 1.6, ease: 'power3.out' });
    if (!ctx.conditions?.phone) gsap.from(q('.hero-cta .line > span'), { yPercent: 60, opacity: 0, filter: 'blur(10px)', duration: 1.2, ease: 'power3.out', stagger: .12, delay: .3, clearProps: 'filter' });
    gsap.from(q('.sub'), { y: 12, opacity: 0, duration: .9, ease: 'power3.out', delay: .6 });
    gsap.from(q('.dock'), { y: 24, scale: .94, opacity: 0, duration: .9, ease: 'back.out(1.4)', delay: .7 });
    gsap.from(q('.dock > *'), { opacity: 0, duration: .5, stagger: .08, delay: .9 });
  }
  // Three layers so the effects never share a transform: the column's place on the cylinder (CSS),
  // scroll parallax (.lift) and idle drift (.track).
  const drift = gsap.fromTo(q('.track'), { y: (i: number) => (i % 2 ? DRIFT_PX : -DRIFT_PX) }, { y: (i: number) => (i % 2 ? -DRIFT_PX : DRIFT_PX), duration: DRIFT_SECONDS, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: { each: .35, from: 'center' }, paused: true });
  // The drift never ends, so the visitor's pause holds it with the other loops (WCAG 2.2.2).
  loopWhileShown(ctx, { trigger: section, start: 'top bottom', end: 'bottom top' }, () => drift.play(), () => drift.pause());
  gsap.to(q('.lift'), { y: (i: number) => (i % 2 ? PARALLAX_PX : -PARALLAX_PX), ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true } });
};
