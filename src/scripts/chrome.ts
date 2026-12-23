import { gsap } from 'gsap';
import { FULL_MENU_QUERY, HEADER_AWAY_STEP, HEADER_FOLD_AT, HEADER_FOLD_AT_PHONE, HERO_PASSED_OFFSET, MOTION_QUERY, TOUCH_QUERY } from '../lib/constants';
import { barsMoved } from '../lib/steady';
import { all, one } from '../motion/dom';

const motion = () => window.matchMedia(MOTION_QUERY).matches;

// The page sizes itself from --svh (tokens.css), which stays put while a browser's bars slide away and back: in an in-app
// browser that resizes the whole page on every change of scroll direction (founder, 2026-11-16).
function steadyViewport() {
  const touch = window.matchMedia(TOUCH_QUERY);
  let held = { width: 0, height: 0 };
  const update = () => {
    const now = { width: window.innerWidth, height: window.innerHeight };
    if (barsMoved(held, now, touch.matches)) return;
    held = now;
    document.documentElement.style.setProperty('--svh', `${now.height / 100}px`);
  };
  window.addEventListener('resize', update);
  update();
}

// The header is a pill once scrolled, at one size either way, and shows its buttons once the page's own first one is gone:
// the home page's with its hero, an information page's when it leaves the screen. The other pages have none to wait for.
// They leave again wherever the page shows its own: the same button is never twice on the screen (founder, 2026-12-23).
function header(top: HTMLElement) {
  const hero = document.querySelector<HTMLElement>('.hero'), own = document.querySelector<HTMLElement>('main [data-first]');
  const passed = () => (hero ? window.scrollY > hero.offsetHeight - HERO_PASSED_OFFSET : !own || own.getBoundingClientRect().bottom < 0);
  const phone = window.matchMedia(FULL_MENU_QUERY);
  const inSight = new Set<Element>();
  const buttons = () => top.classList.toggle('app-shown', !inSight.size && passed());
  const watch = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) if (isIntersecting) inSight.add(target); else inSight.delete(target);
    buttons();
  });
  all(document, 'main .dock-app').forEach((button) => watch.observe(button));
  let last = window.scrollY;
  const update = () => {
    const y = window.scrollY, fold = phone.matches ? HEADER_FOLD_AT_PHONE : HEADER_FOLD_AT;
    const tremor = y > fold && top.classList.contains('folded') && Math.abs(y - last) < HEADER_AWAY_STEP;
    top.classList.toggle('folded', y > fold);
    buttons();
    // Scrolling down, phones let the header leave (Header.astro): from the fold itself, or its plate would show for an
    // instant. Scrolling up brings it back.
    if (tremor) return;
    top.classList.toggle('away', y > last && y > fold);
    last = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// The logo and the buttons each take the colour that reads on whatever is under them: sections on a dark ground say so with
// data-tone="dark", everything else is light. Once the page has scrolled they share a plate and follow it: always the dark
// one on wide screens, and on phones the one of what passes under its middle.
function tone(top: HTMLElement, marks: HTMLElement[]) {
  const phone = window.matchMedia(FULL_MENU_QUERY);
  // The skip link lies over the logo for as long as it holds the focus: it is no ground.
  const isLight = (x: number, y: number) => !document.elementsFromPoint(x, y).find((el) => !top.contains(el) && !el.matches('.skip'))?.closest('[data-tone="dark"]');
  let frame = 0;
  const update = () => {
    frame = 0;
    // On its way down a phone shows no header: the scroll that brings it back asks again.
    if (phone.matches && top.classList.contains('away') && !top.matches(':focus-within')) return;
    // An open dialog is all that can be read under them: the answer waits until it closes.
    if (document.querySelector('dialog[open]')) return;
    // Their place when the header is in, not where it is now: on the way back they would read what is above the screen.
    const row = top.offsetTop + marks[0].offsetTop + marks[0].offsetHeight / 2, folded = top.classList.contains('folded');
    const plate = folded && phone.matches && isLight(window.innerWidth / 2, row);
    top.classList.toggle('on-light', plate);
    for (const mark of marks) mark.classList.toggle('on-light', folded ? plate : isLight(top.offsetLeft + mark.offsetLeft + mark.offsetWidth / 2, row));
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  phone.addEventListener('change', queue);
  document.addEventListener('close', queue, true);
  // The home page's ground turns by itself (motion/more.ts), maybe after the last scroll.
  new MutationObserver(queue).observe(document.body, { attributeFilter: ['data-tone'] });
  update();
}

// The menu is phones only and takes the whole screen: it fades in.
function menuPop(menu: HTMLElement) {
  menu.addEventListener('toggle', (e) => {
    if (!(e instanceof ToggleEvent) || e.newState !== 'open' || !motion()) return;
    gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: .25, ease: 'power2.out' });
  });
}

// In-page anchors scroll in JS: CSS smooth scrolling fights ScrollTrigger's snap.
function anchors() {
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href*="#"]') : null;
    // The skip link keeps the browser's own jump, which also moves the keyboard's place in the page.
    if (!a || a.classList.contains('skip') || a.pathname !== location.pathname) return;
    a.closest<HTMLElement>('[popover]')?.hidePopover();
    const target = document.getElementById(a.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    scrollToSection(target, motion() ? 'smooth' : 'auto');
  });
}

// A section can publish where a visitor should land inside it (the stylist's first question).
function scrollToSection(target: HTMLElement, behavior: ScrollBehavior) {
  const offset = Number(target.dataset.anchorOffset ?? 0);
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior });
}

// Arriving from another page on /#section: land again once the sections have published their offsets.
export function landOnHash() {
  const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (target) scrollToSection(target, 'auto');
}

const NOTIFY_URL = '/api/notify';
type Answer = 'ok' | 'email' | 'closed' | 'failed';

// "Be notified": the page posts the address to its own function, which hands it to the email list.
// `shownAt` is when the form came into view: its dialog's opening.
function notify(form: HTMLFormElement, shownAt: () => number) {
  const email = one<HTMLInputElement>(form, 'input[name="email"]'), trap = one<HTMLInputElement>(form, 'input[name="website"]');
  const button = one<HTMLButtonElement>(form, 'button[type="submit"]'), status = one(form, '.status');
  // The page's language supplies the words for each answer, as data attributes on the form.
  const say = (key: Answer) => { status.textContent = form.dataset[key] ?? ''; status.classList.toggle('error', key !== 'ok'); };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!email.checkValidity()) { say('email'); email.focus(); return; }
    button.disabled = true;
    try {
      const res = await fetch(NOTIFY_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: email.value, website: trap.value, elapsed: Math.round(performance.now() - shownAt()), lang: form.dataset.lang }) });
      const { error } = (await res.json().catch(() => ({}))) as { error?: string };
      if (res.ok) { say('ok'); form.classList.add('done'); return; }
      say(error === 'email' || error === 'closed' ? error : 'failed');
    } catch {
      say('failed');
    } finally {
      button.disabled = false;
    }
  });
}

function dialogs() {
  let openedAt = 0;
  document.querySelectorAll<HTMLFormElement>('form.notify').forEach((form) => notify(form, () => openedAt));
  document.querySelectorAll<HTMLButtonElement>('[data-get]').forEach((button) => button.addEventListener('click', () => {
    const dialog = document.getElementById(`get-${button.dataset.get}`);
    if (!(dialog instanceof HTMLDialogElement)) return;
    button.closest<HTMLElement>('[popover]')?.hidePopover();
    dialog.showModal();
    openedAt = performance.now();
    dialog.addEventListener('close', () => button.focus({ preventScroll: true }), { once: true });
    if (!motion()) return;
    gsap.from(dialog, { scale: .6, opacity: 0, transformOrigin: '50% 50%', duration: .5, ease: 'back.out(1.6)' });
    gsap.fromTo(dialog.querySelector('.title'), { y: 26, opacity: 0, filter: 'blur(6px)', '--m': '-40%' },
      { y: 0, opacity: 1, filter: 'blur(0px)', '--m': '100%', duration: .9, delay: .12, ease: 'power3.out', clearProps: 'filter' });
  }));
  // A click on the backdrop lands on the dialog element itself.
  document.querySelectorAll('dialog.get').forEach((dialog) => dialog.addEventListener('click', (e) => {
    if (e.target === dialog && dialog instanceof HTMLDialogElement) dialog.close();
  }));
}

// The footer's list of languages opens and closes by itself. Escape and a click outside close it too.
function languages(list: HTMLDetailsElement) {
  document.addEventListener('click', (e) => { if (e.target instanceof Node && !list.contains(e.target)) list.open = false; });
  list.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !list.open) return;
    list.open = false;
    one(list, 'summary').focus();
  });
}

export function startChrome() {
  document.documentElement.classList.add('js');
  steadyViewport();
  const top = document.querySelector<HTMLElement>('.top'), menu = document.querySelector<HTMLElement>('#menu');
  if (top && menu) { header(top); menuPop(menu); }
  if (top) tone(top, all(top, '.brand, .hdr-link, .hdr-ext, .hdr-app, .hdr-burger'));
  anchors();
  dialogs();
  const langs = document.querySelector<HTMLDetailsElement>('.langs');
  if (langs) languages(langs);
}
