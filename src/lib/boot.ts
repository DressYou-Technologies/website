// Runs in <head> before the first paint (Base.astro): the page paints in its scripted state from the start, and the home
// hero holds its entrance hidden ("intro") until the motion script plays it, instead of painting its end state and then
// replaying it. If that script has not come within 2.5 s the hero shows as it is and skips its entrance (hero.ts).
// The CSP allows this exact text by its hash (vercel.json; tests/page.test.mjs checks they agree).
export const BOOT = "(function(){var h=document.documentElement;h.classList.add('js');if(matchMedia('(prefers-reduced-motion: no-preference)').matches){h.classList.add('intro');setTimeout(function(){h.classList.remove('intro')},2500)}})()";
