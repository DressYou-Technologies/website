// Motion the company pages share. Reduced motion: everything is shown at once.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// A title comes in as the home page's do: up, out of a blur.
export function rise(el) {
  el.style.opacity = '';
  if (reduce) return;
  el.animate([{ opacity: 0, transform: 'translateY(.35em)', filter: 'blur(10px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 1000, easing: 'cubic-bezier(.2, .7, .1, 1)' });
}

// Titles below the first screen wait, hidden, and come in once when they are reached.
export function riseOnView() {
  if (reduce) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); rise(e.target); } }), { threshold: .4 });
  document.querySelectorAll('[data-rise]').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.opacity = 0; io.observe(el);
  });
}

// Links between the company pages: fade the page out, then go. The new page fades itself in (base.css).
export function pageLinks() {
  document.querySelectorAll('a[data-page]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || reduce) return;
    e.preventDefault(); document.body.classList.add('page-out');
    setTimeout(() => { location.href = a.href; }, 320);
  }));
  addEventListener('pageshow', () => document.body.classList.remove('page-out'));
}
