import { gsap } from 'gsap';
import { all, one } from './dom';
import { isHeld, loopWhileShown, setHeld } from './hold';
import type { Section } from './index';

// Every beat after the tap is timed from the tap press; each source decides how long it plays before it.
// The pace is a person's (founder, 2026-11-16): a tap, a swipe or a flick on something familiar is quick, while looking
// at the picture and reading take their time.
const MAKING_SECONDS = 1.8;           // waiting: the room rises and says the picture is being made, then shows it
const CARD_AFTER_READY_SECONDS = .9;  // looking: the picture is seen alone, then the size card comes
const ASK_AFTER_CARD_SECONDS = 1.7;   // reading: the card is read, then the person scrolls to the question and asks
const CHOOSE_SECONDS = .9;            // quick: a size card first waits for the size to taste to be tapped
const AFTER_ASK_SECONDS = 5.3;        // reading: question, answer, the time to read it, then the scene fades
const WARDROBE_TAP_SECONDS = .8;     // quick: the wardrobe shows, then a piece is tapped
const SHEET_LOOK_SECONDS = 1.2;       // looking: the piece's sheet is seen, then "try" is tapped
const SWIPE_FIRST_SECONDS = .4, SWIPE_EVERY_SECONDS = 1;   // quick: the maker's rows are swiped to their picks one after the other
const MAKER_STEP_PT = 172;            // how far apart the maker's pieces sit (How.astro .wmitem)
const SEE_SECONDS = 1;                // looking: the outfit built is seen, then "see it on me" is tapped
const EXPLORE_SCROLL_SECONDS = [.5, 1.6];   // quick: Explore shows, then the grid is scrolled down twice
const EXPLORE_TAP_SECONDS = 1.4;      // quick: the second scroll settles and a post is tapped
const POST_SECONDS = 1.5;             // looking: each post shows this long before the next is swiped up
const FEED_SETTLE_SECONDS = 1.3;      // looking: the post tried shows this long before its "try" is pressed
const TAB_SECONDS = 1.2;              // quick: each open shop tab passes this fast before the next swipes in
const PRODUCT_SECONDS = 1.8;          // looking: the tab to share swipes in and is seen before its page menu is tapped
const MENU_SECONDS = .6;              // quick: Safari's page menu shows this long before Share is tapped
const SHEET_SECONDS = .7;             // quick: the share sheet shows this long before DressYou is tapped
const FIT_PAD_X = 8, FIT_PAD_Y = 16;
const RESIZE_SETTLE_MS = 120;
const DIM = '#767676', INK = '#0a0a0a';  // DIM: the lightest grey at 4.5:1 on white (WCAG 1.4.3)
// A size chip chosen and not, as How.astro draws .szc.fit and .szc.
const CHIP_ON = { backgroundColor: '#0a0a0b', color: '#f4f4f2', fontWeight: 700 }, CHIP_OFF = { backgroundColor: '#efeeeb', color: '#0a0a0a', fontWeight: 500 };

// Layout, not motion: the whole phone scene scales as one piece to its stage, with or without animation.
// The scene's own size comes from CSS, which switches it between the wide and the stacked layout.
export function fitPhone() {
  const stage = one(document, '.hstage');
  const scene = one(document, '.hfit');
  const max = parseFloat(getComputedStyle(stage).getPropertyValue('--fit-max'));
  const fit = () => {
    const k = Math.min(max, (stage.clientWidth - FIT_PAD_X) / scene.offsetWidth, (stage.clientHeight - FIT_PAD_Y) / scene.offsetHeight);
    scene.style.transform = `scale(${k.toFixed(3)})`;
  };
  fit();
  const observer = new ResizeObserver(fit);
  observer.observe(stage);
  observer.observe(scene);
}

// Any shop, the way iOS 27 shares a page: swipe through the open tabs, open the address bar's page menu, tap Share,
// and the share sheet rises with DressYou in it. Returns when DressYou is pressed.
function press(tl: gsap.core.Timeline, el: Element, ring: Element, at: number) {
  tl.to(el, { scale: .9, duration: .09, ease: 'power2.in' }, at)
    .to(el, { scale: 1, duration: .3, ease: 'back.out(3)' }, at + .09)
    .fromTo(ring, { scale: .4, opacity: .9 }, { scale: 1.8, opacity: 0, duration: .55, ease: 'power2.out', immediateRender: false }, at);
}
function share(tl: gsap.core.Timeline, src: HTMLElement, t: number): number {
  const pages = all(src, '.spage'), domains = all(src, '.domains span'), menu = one(src, '.pmenu'), row = one(src, '.pshare'), sheet = one(src, '.sheet');
  const pageBtn = one(src, '.pagebtn');
  tl.set(pages, { xPercent: (k: number) => (k === 0 ? 0 : 100) }, t).set(domains, { opacity: (k: number) => (k === 0 ? 1 : 0) }, t)
    .set(menu, { autoAlpha: 0, scale: .9 }, t).set(row, { backgroundColor: 'rgba(10,10,11,0)' }, t).set(sheet, { yPercent: 115 }, t);
  pages.slice(1).forEach((page, k) => {
    const swipe = t + TAB_SECONDS * (k + 1);
    tl.to(pages[k], { xPercent: -100, duration: .7, ease: 'power3.inOut' }, swipe).to(page, { xPercent: 0, duration: .7, ease: 'power3.inOut' }, swipe)
      .to(domains[k], { opacity: 0, duration: .3 }, swipe).to(domains[k + 1], { opacity: 1, duration: .3 }, swipe + .35);
  });
  const opened = t + TAB_SECONDS * (pages.length - 1) + PRODUCT_SECONDS;
  press(tl, pageBtn, one(pageBtn, '.hring'), opened);
  tl.to(menu, { autoAlpha: 1, scale: 1, duration: .35, ease: 'power3.out' }, opened + .1);
  const shared = opened + .1 + MENU_SECONDS;
  tl.to(row, { backgroundColor: 'rgba(10,10,11,.07)', duration: .12 }, shared)
    .to(menu, { autoAlpha: 0, scale: .96, duration: .25, ease: 'power2.in' }, shared + .2)
    .to(sheet, { yPercent: 0, duration: .6, ease: 'power3.out' }, shared + .25);
  return shared + .25 + .6 + SHEET_SECONDS;
}

// One phone, three sources: tap try on, the twin wears it, the stylist gives the size, then you ask it something.
export const how: Section = (root, _wide, ctx) => {
  const wrap = one(root, '.hwrap');
  const heads = all(wrap, '.hw'), marks = all(wrap, '.hpg'), fills = marks.map((m) => one(m, 'b')), roll = one(wrap, '.hroll'), lists = all(wrap, '.hsteps');
  const pager = getComputedStyle(one(wrap, '.hpager')), dot = parseFloat(pager.getPropertyValue('--dot')), pill = parseFloat(pager.getPropertyValue('--pill'));
  const srcs = all(wrap, '.hsrc'), rens = all(wrap, '.hren'), pops = all(wrap, '.hpop');
  const bubbles = all(wrap, '.hpop > *');

  const tl = gsap.timeline({ repeat: -1, paused: true });
  tl.set(srcs, { autoAlpha: 0 }, 0)
    .set(rens, { autoAlpha: 0, yPercent: 100 }, 0)
    .set(bubbles, { autoAlpha: 0, scale: .6, y: 18 }, 0)
    .set(all(wrap, '.hszr, .sztag'), { autoAlpha: 0, x: -10 }, 0)
    .set(marks, { width: dot }, 0)
    .set(fills, { scaleX: 0 }, 0)
    .set(heads, { autoAlpha: 0, yPercent: 70, filter: 'blur(10px)' }, 0)
    .set(lists, { autoAlpha: 0 }, 0);
  const light = (list: Element, i: number, t: number) => tl.to(all(list, '.hstep'), { color: (k: number) => (k === i ? INK : DIM), duration: .3, ease: 'power2.out' }, t);
  const pop = (el: Element, t: number) => tl.to(el, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(2.4)' }, t);
  const sweep = (ren: Element, t: number) => tl.fromTo(one(ren, '.hsweep'), { top: '100%', opacity: 1 }, { top: '0%', opacity: 0, duration: .9, ease: 'power3.inOut', immediateRender: false }, t);
  // The wardrobe: tap a piece, its page rises; "wear it with…" opens the outfit maker on it, whose bottoms and shoes rows
  // are swiped to their picks one after the other; "see it on me" is the tap.
  const compose = (src: HTMLElement, t: number): number => {
    const tile = one(src, '.wpick .tile'), sheet = one(src, '.wsheet'), wear = one(sheet, '.wstry'), maker = one(src, '.wmaker');
    const rows = all(maker, '.wmrow').filter((row) => row.querySelector('.wmtrack'));
    // A row shows item i in the middle: the track moves by i steps, the pick full size, the others small and faint.
    const show = (row: HTMLElement, i: number, at: number, duration: number) => {
      const items = all(row, '.wmitem');
      if (duration) tl.to(one(row, '.wmtrack'), { x: -i * MAKER_STEP_PT, duration, ease: 'power3.inOut' }, at)
        .to(items, { scale: (k: number) => (k === i ? 1 : .68), opacity: (k: number) => (k === i ? 1 : .32), duration, ease: 'power3.inOut' }, at);
      else tl.set(one(row, '.wmtrack'), { x: -i * MAKER_STEP_PT }, at).set(items, { scale: (k: number) => (k === i ? 1 : .68), opacity: (k: number) => (k === i ? 1 : .32) }, at);
    };
    tl.set(sheet, { autoAlpha: 0, yPercent: 100 }, t).set(maker, { autoAlpha: 0, yPercent: 100 }, t);
    rows.forEach((row) => show(row, Number(row.dataset.from), t, 0));
    const tapPiece = t + WARDROBE_TAP_SECONDS, tapWear = tapPiece + SHEET_LOOK_SECONDS;
    press(tl, tile, one(tile, '.hring'), tapPiece);
    tl.set(sheet, { autoAlpha: 1 }, tapPiece + .15).to(sheet, { yPercent: 0, duration: .45, ease: 'power3.out' }, tapPiece + .15);
    press(tl, wear, one(wear, '.hring'), tapWear);
    tl.set(maker, { autoAlpha: 1 }, tapWear + .15).to(maker, { yPercent: 0, duration: .5, ease: 'power3.out' }, tapWear + .15)
      .set(sheet, { autoAlpha: 0 }, tapWear + .7);
    let at = tapWear + .9 + SWIPE_FIRST_SECONDS;
    rows.filter((row) => row.dataset.from !== row.dataset.to).forEach((row) => { show(row, Number(row.dataset.to), at, .8); at += SWIPE_EVERY_SECONDS; });
    return at - SWIPE_EVERY_SECONDS + .8 + SEE_SECONDS;
  };

  // Explore: scroll the grid down twice, tap a post, and the post view comes in from the right on it; the posts after it
  // are swiped up one by one to the last, whose "try" is the tap.
  const explore = (src: HTMLElement, t: number): number => {
    const grid = one(src, '.xgrid'), view = one(src, '.xview'), tile = one(src, '.xpick'), viewer = one(src, '.xposts'), track = one(src, '.xtrack');
    const posts = all(src, '.xpost'), bars = [one(wrap, '.status'), one(wrap, '.home-bar')];
    // The second scroll brings the tapped post's row to the middle of the grid's view; the first goes part of the way.
    const landing = () => -Math.min(grid.offsetHeight - view.clientHeight, Math.max(0, tile.offsetTop + tile.offsetHeight / 2 - view.clientHeight / 2));
    tl.set(grid, { y: 0 }, t).set(viewer, { autoAlpha: 0, x: 0, y: 0, scale: 1 }, t).set(track, { y: 0 }, t)
      .set(bars, { color: INK, backgroundColor: (k: number) => (k ? INK : 'transparent') }, t)
      .to(grid, { y: () => landing() * .45, duration: 1, ease: 'power2.inOut' }, t + EXPLORE_SCROLL_SECONDS[0])
      .to(grid, { y: landing, duration: 1.1, ease: 'power3.out' }, t + EXPLORE_SCROLL_SECONDS[1]);
    const tap = t + EXPLORE_SCROLL_SECONDS[1] + EXPLORE_TAP_SECONDS, open = tap + .15;
    press(tl, tile, one(tile, '.hring'), tap);
    // The post grows open from its tile (founder, 4 Dec: "like Instagram, it grows on the screen"): the view starts with its
    // photo over the tile, then fills the screen. Over the posts' black the status and home bars turn white, as iOS does.
    const photo = one(posts[0], '.xphoto');
    const from = () => { const s = tile.offsetWidth / photo.offsetWidth; return { scale: s, x: tile.offsetLeft, y: tile.offsetTop + Number(gsap.getProperty(grid, 'y')) - photo.offsetTop * s }; };
    tl.set(viewer, { autoAlpha: 1, xPercent: 0, transformOrigin: '0 0', borderRadius: 0, x: () => from().x, y: () => from().y, scale: () => from().scale }, open)
      // Only the photo shows at first, so what grows is the tile's own picture.
      .fromTo(viewer, { clipPath: () => `inset(${photo.offsetTop}px 0px ${viewer.clientHeight - photo.offsetTop - photo.offsetHeight}px 0px)` }, { clipPath: 'inset(0px 0px 0px 0px)', duration: .55, ease: 'power3.inOut', immediateRender: false }, open)
      .to(viewer, { x: 0, y: 0, scale: 1, duration: .55, ease: 'power3.inOut' }, open)
      .to(bars, { color: '#ffffff', backgroundColor: (k: number) => (k ? '#ffffff' : 'transparent'), duration: .3 }, open + .1);
    posts.slice(1).forEach((post, k) => tl.to(track, { y: () => -post.offsetTop, duration: .75, ease: 'power3.inOut' }, open + .5 + POST_SECONDS * (k + 1) - .75));
    const tried = open + .5 + POST_SECONDS * (posts.length - 1) + FEED_SETTLE_SECONDS;
    tl.to(bars, { color: INK, backgroundColor: (k: number) => (k ? INK : 'transparent'), duration: .3 }, tried + .5);
    return tried;
  };

  const starts: number[] = [];
  let t = 0;
  srcs.forEach((src, i) => {
    const ren = rens[i], p = pops[i], list = lists[i];
    const P = src.classList.contains('shop') ? share(tl, src, t) : src.classList.contains('wardrobe') ? compose(src, t) : explore(src, t);
    const sized = p.querySelector('.hsz.size');
    // The room rises on the tap, says the picture is being made, then shows it; the size card follows, then the question.
    const rise = P + .3, ready = rise + MAKING_SECONDS, cardAt = ready + CARD_AFTER_READY_SECONDS;
    const ask = cardAt + ASK_AFTER_CARD_SECONDS + (sized ? CHOOSE_SECONDS : 0), end = ask + AFTER_ASK_SECONDS, D = end - t;
    starts.push(t);
    const btn = one(src, '[data-tap]'), ring = one(btn, '.hring');
    tl.addLabel(`h${i}`, t);
    // The source's heading rolls in with its steps, and its dot stretches into a pill that counts the scene down.
    tl.to(heads[i], { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: .7, ease: 'power3.out' }, t)
      .to(marks[i], { width: pill, duration: .45, ease: 'power3.out' }, t)
      .to(list, { autoAlpha: 1, duration: .4, ease: 'power2.out' }, t)
      .to(heads[i], { autoAlpha: 0, yPercent: -70, filter: 'blur(10px)', duration: .45, ease: 'power2.in' }, end - .45)
      .to(list, { autoAlpha: 0, duration: .45, ease: 'power2.in' }, end - .45)
      .to(marks[i], { width: dot, duration: .4, ease: 'power3.inOut' }, end - .45)
      .to(fills[i], { scaleX: 0, duration: .3, ease: 'power2.in' }, end - .45);
    light(list, 0, t);
    tl.fromTo(fills[i], { scaleX: 0 }, { scaleX: 1, duration: D - .5, ease: 'none', immediateRender: false }, t)
      .to(src, { autoAlpha: 1, duration: .4, ease: 'power2.out' }, t);
    press(tl, btn, ring, P);
    light(list, 1, rise);
    const body = one(ren, '.rbody'), img = one(ren, '.rcard img'), making = one(ren, '.rmaking'), line = one(ren, '.rline');
    const btns = one(ren, '.rbtns'), keep = one(ren, '.rkeep'), done = one(ren, '.rdone'), foot = one(ren, '.rfoot'), question = one(ren, '.rdewai');
    tl.set(ren, { yPercent: 100 }, t).set(body, { y: 0 }, t)
      .set(img, { opacity: .3, filter: 'blur(18px)', scale: 1.06 }, t).set([making, line, keep], { opacity: 1 }, t).set([btns, done], { opacity: 0 }, t)
      .set(ren, { autoAlpha: 1 }, rise).to(ren, { yPercent: 0, duration: .6, ease: 'power3.out' }, rise)
      .fromTo(one(making, '.rspin'), { rotation: 0 }, { rotation: 360 * 3, duration: MAKING_SECONDS + .4, ease: 'none', immediateRender: false }, rise)
      .set(src, { autoAlpha: 0 }, rise + .65)
      // Ready: the picture comes into focus, the spinner and its line leave, the buttons and the room's action take their place.
      .to(making, { opacity: 0, duration: .3, ease: 'power2.in' }, ready)
      .to(img, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: .9, ease: 'power3.out' }, ready)
      .to([line, keep], { opacity: 0, duration: .25 }, ready)
      .to([btns, done], { opacity: 1, duration: .35, ease: 'power2.out' }, ready + .2);
    sweep(ren, ready + .1);
    light(list, 2, cardAt);
    pop(one(p, '.hsz'), cardAt);
    tl.fromTo(all(p, '.hszr, .sztag'), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: .35, stagger: .25, ease: 'power3.out', immediateRender: false }, cardAt + .2);
    // Before asking, the room scrolls, if it must, until Dewaï's orb sits just above its foot, past the pieces.
    const reach = () => -Math.max(0, body.offsetTop + question.offsetTop + question.offsetHeight - (ren.clientHeight - foot.offsetHeight + 4));
    tl.to(body, { y: reach, duration: .9, ease: 'power3.inOut' }, ask - 1);
    // The card opens on the size that fits, then the person taps the one to their taste.
    if (sized) {
      const fit = one(sized, '.szc.fit'), style = one(sized, '.szc.style'), chosen = ask - CHOOSE_SECONDS - .2;
      tl.set(fit, CHIP_ON, t).set(style, CHIP_OFF, t);
      press(tl, style, one(style, '.hring'), chosen);
      tl.to(fit, { ...CHIP_OFF, duration: .25, ease: 'power2.out' }, chosen + .05).to(style, { ...CHIP_ON, duration: .25, ease: 'power2.out' }, chosen + .05);
    }
    light(list, 3, ask);
    // Asking the stylist: Dewaï's orb is tapped and the question goes out (beside the phone); once sent, on phones, where
    // the size card lies over the picture, the card leaves (How.astro).
    const qEl = one(p, '.hq'), dewai = one(ren, '.rdewai');
    press(tl, dewai, one(dewai, '.hring'), ask + .6);
    tl.set(p, { '--asked': 0 }, t).to(p, { '--asked': 1, duration: .3, ease: 'power2.out' }, ask + 1.08)
      .fromTo(qEl, { autoAlpha: 0, scale: .5, y: 70 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(2.2)', immediateRender: false }, ask + 1.08);
    const dots = one(p, '.hdots');
    pop(dots, ask + 1.5);
    tl.to(dots, { autoAlpha: 0, scale: .7, duration: .2 }, ask + 2);
    pop(one(p, '.ha'), ask + 2.05);
    tl.to([ren, ...Array.from(p.children)], { autoAlpha: 0, duration: .4, ease: 'power2.in' }, end - .45);
    t = end;
  });

  loopWhileShown(ctx, { trigger: wrap, start: 'top 80%', end: 'bottom 15%' }, () => tl.play(), () => tl.pause());
  const current = () => starts.findLastIndex((start) => start <= tl.time());
  // Skipping while paused shows the next scene's start and stays paused.
  const next = () => { const label = `h${(current() + 1) % srcs.length}`; if (isHeld()) tl.seek(label); else tl.play(label); };
  const pause = one(wrap, '.hpause');
  const onPause = () => { setHeld(!isHeld()); pause.setAttribute('aria-pressed', String(isHeld())); };
  pause.setAttribute('aria-pressed', String(isHeld()));
  pause.addEventListener('click', onPause);
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } };
  let settle: ReturnType<typeof setTimeout> | undefined;
  // iOS fires resize each time its toolbar collapses on scroll; only a new width changes what the timeline measured.
  let width = innerWidth;
  const onResize = () => {
    if (innerWidth === width) return;
    width = innerWidth;
    clearTimeout(settle);
    settle = setTimeout(() => tl.invalidate(), RESIZE_SETTLE_MS);
  };
  roll.setAttribute('role', 'button');
  roll.setAttribute('tabindex', '0');
  roll.title = roll.dataset.next ?? '';
  roll.addEventListener('click', next);
  roll.addEventListener('keydown', onKey);
  window.addEventListener('resize', onResize);
  return () => {
    clearTimeout(settle);
    roll.removeAttribute('role');
    roll.removeAttribute('tabindex');
    roll.removeAttribute('title');
    roll.removeEventListener('click', next);
    roll.removeEventListener('keydown', onKey);
    pause.removeEventListener('click', onPause);
    window.removeEventListener('resize', onResize);
  };
};
