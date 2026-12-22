import { gsap } from 'gsap';
import { all, one } from './dom';
import { isHeld, loopWhileShown, setHeld } from './hold';
import type { Section } from './index';

// Every beat after the tap is timed from the tap press; each source decides how long it plays before it.
// The pace is a person's (founder, 2026-11-16): a tap, a swipe or a flick on something familiar is quick, while looking
// at the picture and reading take their time.
const MAKING_SECONDS = 1.8;           // waiting: the room rises and says the picture is being made, then shows it
const SPINNER_TURNS = 2, SPINNER_PETALS = 8;   // while it is made: the system's spinner, one petal at a time (How.astro)
const CARD_AFTER_READY_SECONDS = .9;  // looking: the picture is seen alone, then the size card comes
const ASK_AFTER_CARD_SECONDS = 1.7;   // reading: the card is read, the outfit's pieces too, then the person asks
const AFTER_ASK_SECONDS = 5.3;        // reading: question, answer, the time to read it, then the scene fades
const WARDROBE_TAP_SECONDS = .8;     // quick: the wardrobe shows, then a piece is tapped
const SHEET_LOOK_SECONDS = 1.2;       // looking: the piece's page is seen, then "wear it with…" is tapped
const BUILDER_LOOK_SECONDS = 1.2;     // looking: the builder rises with the piece on, then a place is tapped
const PICK_SECONDS = .6, PLACE_SECONDS = .8;   // quick: a piece of that place is tapped, the outfit settles, then the next place
const SEE_SECONDS = 1;                // looking: the outfit built is seen, then "try" is tapped
// The builder's stage as pieces are worn, one to three: each piece's left, top and width in the screen's points, of every
// way to split them in rows the one that draws them largest (How.astro .bstage, 362 by 380 inside its margins).
const STAGE = [[[58.5, 0, 285]], [[20, 72, 177], [205, 72, 177]], [[57.5, 0, 139.5], [205, 0, 139.5], [131.25, 194, 139.5]]];
const DIMMED = .2;                    // how much a sheet dims what it rose over (How.astro .dim)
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
// A size recommended and not, as How.astro draws .szc.fit and .szc.
const SIZE_ON = { backgroundColor: '#0a0a0b', color: '#ffffff' }, SIZE_OFF = { backgroundColor: '#f3f3f3', color: '#0a0a0b' };
// A place of the builder chosen and not, as How.astro draws .pills.
const PLACE_ON = { backgroundColor: '#ffffff', boxShadow: 'inset 0 0 0 1.5px rgba(10,10,11,1)' }, PLACE_OFF = { backgroundColor: '#f3f3f3', boxShadow: 'inset 0 0 0 1.5px rgba(10,10,11,0)' };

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
  const screen = one(wrap, '.screen'), status = one(wrap, '.status'), homeBar = one(wrap, '.home-bar');
  const bubbles = all(wrap, '.hpop > *');

  const tl = gsap.timeline({ repeat: -1, paused: true });
  tl.set(srcs, { autoAlpha: 0 }, 0)
    .set(rens, { autoAlpha: 0 }, 0)
    .set(bubbles, { autoAlpha: 0, scale: .6, y: 18 }, 0)
    .set(all(wrap, '.hszr'), { autoAlpha: 0, x: -10 }, 0)
    .set(marks, { width: dot }, 0)
    .set(fills, { scaleX: 0 }, 0)
    .set(heads, { autoAlpha: 0, yPercent: 70, filter: 'blur(10px)' }, 0)
    .set(lists, { autoAlpha: 0 }, 0);
  const light = (list: Element, i: number, t: number) => tl.to(all(list, '.hstep'), { color: (k: number) => (k === i ? INK : DIM), duration: .3, ease: 'power2.out' }, t);
  const pop = (el: Element, t: number) => tl.to(el, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(2.4)' }, t);
  // A page rises on a sheet, over what it dims.
  const raise = (page: Element, t: number) => tl.set(page, { autoAlpha: 1 }, t).fromTo(one(page, '.dim'), { opacity: 0 }, { opacity: DIMMED, duration: .4, ease: 'none', immediateRender: false }, t)
    .fromTo(one(page, '.leaf'), { yPercent: 100 }, { yPercent: 0, duration: .55, ease: 'power3.out', immediateRender: false }, t);
  // The wardrobe: tap a piece, its page rises; "wear it with…" opens the outfit builder with it on. A place is tapped, then one
  // of its pieces, which joins the stage, twice; "try" is the tap.
  const compose = (src: HTMLElement, t: number): number => {
    const tile = one(src, '.wpick'), page = one(src, '.wpage'), wear = one(page, '.wstry'), builder = one(src, '.builder');
    const worn = all(builder, '.bworn'), slots = all(builder, '.bslots > span'), trays = all(builder, '.btray'), marks = trays.map((tray) => one(tray, '.bon'));
    const lay = (el: Element, [left, top, width]: number[], at: number, duration = 0) => tl.to(el, { left, top, width, duration, ease: 'power3.inOut' }, at);
    tl.set([page, builder], { autoAlpha: 0 }, t).set(builder, { yPercent: 100 }, t);
    lay(worn[0], STAGE[0][0], t);
    tl.set(worn, { autoAlpha: (k: number) => (k ? 0 : 1) }, t).set(marks, { opacity: (k: number) => (k ? 0 : 1) }, t)
      .set(trays, { autoAlpha: (k: number) => (k ? 0 : 1) }, t).set(slots, PLACE_OFF, t).set(slots[0], PLACE_ON, t);
    const tapPiece = t + WARDROBE_TAP_SECONDS, tapWear = tapPiece + SHEET_LOOK_SECONDS;
    press(tl, tile, one(tile, '.hring'), tapPiece);
    raise(page, tapPiece + .15);
    press(tl, wear, one(wear, '.hring'), tapWear);
    tl.set(builder, { autoAlpha: 1 }, tapWear + .15).to(builder, { yPercent: 0, duration: .5, ease: 'power3.out' }, tapWear + .15)
      .set(page, { autoAlpha: 0 }, tapWear + .7);
    let at = tapWear + BUILDER_LOOK_SECONDS;
    for (let k = 1; k < worn.length; k++) {
      const pick = marks[k].parentElement!, picked = at + PICK_SECONDS;
      press(tl, slots[k], one(slots[k], '.hring'), at);
      tl.to(slots[k - 1], { ...PLACE_OFF, duration: .2 }, at + .1).to(slots[k], { ...PLACE_ON, duration: .2 }, at + .1)
        .set(trays[k - 1], { autoAlpha: 0 }, at + .1).fromTo(trays[k], { autoAlpha: 0 }, { autoAlpha: 1, duration: .2, immediateRender: false }, at + .1);
      press(tl, pick, one(pick, '.hring'), picked);
      tl.to(marks[k], { opacity: 1, duration: .15 }, picked + .1);
      // The pieces worn make room, and it joins them.
      worn.slice(0, k).forEach((el, n) => lay(el, STAGE[k][n], picked + .1, .45));
      lay(worn[k], STAGE[k][k], picked);
      tl.fromTo(worn[k], { autoAlpha: 0, scale: .8 }, { autoAlpha: 1, scale: 1, duration: .45, ease: 'power3.out', immediateRender: false }, picked + .2);
      at = picked + PLACE_SECONDS;
    }
    return at - PLACE_SECONDS + .55 + SEE_SECONDS;
  };

  // Explore: scroll the grid down twice, tap a post, and the post view comes in from the right on it; the posts after it
  // are swiped up one by one to the last, whose "try" is the tap.
  const explore = (src: HTMLElement, t: number): number => {
    const grid = one(src, '.xgrid'), view = one(src, '.xview'), tile = one(src, '.xpick'), viewer = one(src, '.xposts'), track = one(src, '.xtrack');
    const posts = all(src, '.xpost');
    // The second scroll brings the tapped post's row to the middle of the grid's view; the first goes part of the way.
    const landing = () => -Math.min(grid.offsetHeight - view.clientHeight, Math.max(0, tile.offsetTop + tile.offsetHeight / 2 - view.clientHeight / 2));
    tl.set(grid, { y: 0 }, t).set(viewer, { autoAlpha: 0, x: 0, y: 0, scale: 1 }, t).set(track, { y: 0 }, t)
      .set(status, { color: INK }, t).set(homeBar, { backgroundColor: INK }, t).set(screen, { backgroundColor: '#ffffff' }, t)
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
      .to(status, { color: '#ffffff', duration: .3 }, open + .1).to(homeBar, { backgroundColor: '#ffffff', duration: .3 }, open + .1)
      // The screen itself turns black under them: it shows by a hair around the posts.
      .set(screen, { backgroundColor: '#000000' }, open + .55);
    posts.slice(1).forEach((post, k) => tl.to(track, { y: () => -post.offsetTop, duration: .75, ease: 'power3.inOut' }, open + .5 + POST_SECONDS * (k + 1) - .75));
    const tried = open + .5 + POST_SECONDS * (posts.length - 1) + FEED_SETTLE_SECONDS;
    return tried;
  };

  const starts: number[] = [];
  let t = 0;
  srcs.forEach((src, i) => {
    const ren = rens[i], p = pops[i], list = lists[i];
    const P = src.classList.contains('shop') ? share(tl, src, t) : src.classList.contains('wardrobe') ? compose(src, t) : explore(src, t);
    // The room rises on the tap, says the picture is being made, then shows it; the size card follows, then the question.
    const rise = P + .3, ready = rise + MAKING_SECONDS, cardAt = ready + CARD_AFTER_READY_SECONDS;
    const ask = cardAt + ASK_AFTER_CARD_SECONDS, end = ask + AFTER_ASK_SECONDS, D = end - t;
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
    const body = one(ren, '.rbody'), making = one(ren, '.rmaking'), picture = one(ren, '.rpic img'), change = one(ren, '.rchange'), dewai = one(ren, '.rdewai');
    // A room whose pieces are all the person's own has no button at its foot.
    const foot = ren.querySelector<HTMLElement>('.rfoot');
    const later = [one(ren, '.mark'), ...all(ren, '.rwords > :not(.rchange)'), ...(foot ? [foot] : [])];
    const overPosts = src.classList.contains('feed');
    // While the picture is made the room only offers "change", in the middle of its row.
    tl.set(ren, { backgroundColor: 'transparent' }, t).set(body, { y: 0 }, t).set(making, { opacity: 1 }, t).set([picture, ...later], { opacity: 0 }, t)
      .set(change, { x: () => (change.parentElement!.offsetWidth - change.offsetWidth) / 2 }, t);
    raise(ren, rise);
    tl.fromTo(one(making, '.rspin'), { rotation: 0 }, { rotation: 360 * SPINNER_TURNS, duration: MAKING_SECONDS + .3, ease: `steps(${SPINNER_TURNS * SPINNER_PETALS})`, immediateRender: false }, rise)
      // Above the sheet, what it rose over stays dimmed: the posts' black, where the status bar stays white, else white.
      .set(src, { autoAlpha: 0 }, rise + .65).set(ren, { backgroundColor: overPosts ? '#000000' : 'transparent' }, rise + .65)
      .to(homeBar, { backgroundColor: INK, duration: .15 }, rise + .05)
      .to(making, { opacity: 0, duration: .3, ease: 'power2.in' }, ready)
      .to(picture, { opacity: 1, duration: .6, ease: 'power2.out' }, ready)
      .to(change, { x: 0, duration: .5, ease: 'power3.inOut' }, ready)
      .to(later, { opacity: 1, duration: .35, ease: 'power2.out' }, ready + .25);
    light(list, 2, cardAt);
    pop(one(p, '.hsz'), cardAt);
    tl.fromTo(all(p, '.hszr'), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: .35, stagger: .25, ease: 'power3.out', immediateRender: false }, cardAt + .2);
    // A size card opens on every size, then marks the one recommended.
    const fit = p.querySelector('.szc.fit');
    if (fit) tl.set(fit, SIZE_OFF, t).set(one(fit, 'i'), { opacity: 0 }, t).to(fit, { ...SIZE_ON, duration: .25, ease: 'power2.out' }, cardAt + .5).to(one(fit, 'i'), { opacity: 1, duration: .3 }, cardAt + .6);
    // Before asking, the room scrolls to its end, so every piece of the outfit is seen.
    const toEnd = () => -Math.max(0, body.offsetHeight + (foot?.offsetHeight ?? 0) - one(ren, '.leaf').clientHeight);
    tl.to(body, { y: toEnd, duration: .9, ease: 'power3.inOut' }, ask - 1);
    light(list, 3, ask);
    // Asking the stylist: "discuss" is tapped and the question goes out (beside the phone); once sent, on phones, where
    // the size card lies over the picture, the card leaves (How.astro).
    const qEl = one(p, '.hq');
    press(tl, dewai, one(dewai, '.hring'), ask + .6);
    tl.set(p, { '--asked': 0 }, t).to(p, { '--asked': 1, duration: .3, ease: 'power2.out' }, ask + 1.08)
      .fromTo(qEl, { autoAlpha: 0, scale: .5, y: 70 }, { autoAlpha: 1, scale: 1, y: 0, duration: .6, ease: 'back.out(2.2)', immediateRender: false }, ask + 1.08);
    const dots = one(p, '.hdots');
    pop(dots, ask + 1.5);
    tl.to(dots, { autoAlpha: 0, scale: .7, duration: .2 }, ask + 2);
    pop(one(p, '.ha'), ask + 2.05);
    tl.to([ren, ...Array.from(p.children)], { autoAlpha: 0, duration: .4, ease: 'power2.in' }, end - .45).set(screen, { backgroundColor: '#ffffff' }, end - .45).to(status, { color: INK, duration: .4 }, end - .45);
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
