// Shared site motion. Titles marked data-decode resolve from scrambled monospace glyphs to their words, once, as they
// come into view (a monospace font keeps every letter in place while it changes). Reduced motion: shown at once.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GLYPHS = '/\\|-_=+<>[]{}·:;01';

export function decode(el, { duration = 700, stagger = 18 } = {}) {
  if (reduce || el.dataset.done) return;
  el.dataset.done = 1;
  // walk text nodes so <br> and inline tags stay in place
  const nodes = []; const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) nodes.push({ n: walk.currentNode, text: walk.currentNode.nodeValue });
  let i0 = 0; nodes.forEach((o) => { o.start = i0; i0 += o.text.length; });
  const t0 = performance.now();
  const step = (now) => {
    let busy = false;
    nodes.forEach((o) => {
      let s = '';
      for (let i = 0; i < o.text.length; i++) {
        const ch = o.text[i], at = (o.start + i) * stagger, k = (now - t0 - at) / duration;
        if (ch === ' ' || k >= 1) s += ch;
        else { busy = true; s += k < 0 ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]; }
      }
      o.n.nodeValue = s;
    });
    if (busy) requestAnimationFrame(step); else nodes.forEach((o) => (o.n.nodeValue = o.text));
  };
  requestAnimationFrame(step);
}

export function decodeOnView(root = document) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { decode(e.target); io.unobserve(e.target); } }), { threshold: .4 });
  root.querySelectorAll('[data-decode]').forEach((el) => io.observe(el));
}

// Links between pages: fade the page out, then go. The new page fades itself in (site.css).
export function pageLinks(root = document) {
  root.querySelectorAll('a[data-page]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || reduce) return;
    e.preventDefault(); document.body.classList.add('page-out');
    setTimeout(() => { location.href = a.href; }, 320);
  }));
  addEventListener('pageshow', () => document.body.classList.remove('page-out'));
}

// Phones: the header's links move into a full-screen menu (same links, larger), opened by the menu button.
export function menu() {
  const header = document.querySelector('header.site'), nav = header?.querySelector('nav');
  if (!nav || header.querySelector('.menu')) return;
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'menu'; btn.textContent = 'menu';
  btn.setAttribute('aria-expanded', 'false'); header.append(btn);
  const sheet = document.createElement('div'); sheet.className = 'menu-sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'menu');
  sheet.innerHTML = `<div class="top"><b>DressYou</b><button type="button">close</button></div><nav>${nav.innerHTML}</nav><p class="foot">DressYou · Paris</p>`;
  document.body.append(sheet);
  const close = sheet.querySelector('.top button');
  const set = (on) => { sheet.classList.toggle('on', on); btn.setAttribute('aria-expanded', String(on)); document.documentElement.classList.toggle('locked', on); (on ? close : btn).focus(); };
  btn.addEventListener('click', () => set(true)); close.addEventListener('click', () => set(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('on')) set(false); });
  sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  pageLinks(sheet);
}
