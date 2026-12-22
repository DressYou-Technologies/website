import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { landing } from '../lib/landing';
import { visibleLoop } from '../lib/loop';
import { all, one } from './dom';
import { loopWhileShown } from './hold';
import type { Section } from './index';

const FEED_A_SECONDS = 26, FEED_B_SECONDS = 32;   // the two feed columns scroll at different speeds
const TILE_GAP = 10;
const FILL_SECONDS = 1.5;                          // the wardrobe fills before it builds an outfit
const LAND_SLOTS = [.14, .32, .5, .68, .86];       // where across its row each pick may settle
const HELD_SECONDS = 1.6;                          // the outfit result stays on screen
const SPIN_GAP_SECONDS = .35;
const rnd = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const shuffle = <T,>(items: T[]) => items.map((v) => [Math.random(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

export const more: Section = (root, _wide, ctx) => {
  const section = one(root, '.more');
  const leaveGround = ground(section);
  gsap.from(all(section, '.head > *'), { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 80%' } });
  gsap.from(all(section, '.bento .card'), { y: 60, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: one(section, '.bento'), start: 'top 85%' } });
  const stopSpin = wardrobe(one(section, '.wardrobe'), ctx);
  feed(one(section, '.feedtile'), ctx);
  friends(one(section, '.friend'), ctx);
  return () => { stopSpin(); leaveGround(); };
};

// The bento stands on night and its neighbours on white, all three on the page's own ground, which turns as the bento
// comes and goes. It turns in one go: tied to the scroll, it could stop on a grey where neither section's words read.
// The words standing on it turn along (How.astro, More.astro, Stylist.astro), and so does the phone header (chrome.ts).
function ground(section: HTMLElement): () => void {
  const turn = (night: boolean) => { if (night) document.body.dataset.tone = 'dark'; else delete document.body.dataset.tone; };
  delete section.dataset.tone;
  ScrollTrigger.create({ trigger: section, start: 'top 60%', end: 'bottom 55%', onToggle: (self) => turn(self.isActive) });
  return () => { turn(false); section.dataset.tone = 'dark'; };
}

// Four rows flick past at their own pace and settle on the next outfit's pieces; the pieces gather and the twin wears them.
function wardrobe(card: HTMLElement, ctx: gsap.Context): () => void {
  const build = one(card, '.wbuild');
  const outfits: number[][] = JSON.parse(build.dataset.outfits ?? '[]');
  const rows = all(build, '.wrow'), tracks = rows.map((r) => one(r, '.wtrack'));
  const flies = all<HTMLImageElement>(build, '.wfly'), out = one(build, '.wout'), shine = one(build, '.wshine');
  const renders = all(out, 'picture');
  const state = rows.map((r, k) => ({ n: Number(r.dataset.n), i: 0, f: LAND_SLOTS[(k * 2 + 1) % LAND_SLOTS.length] }));
  const xFor = (k: number, i: number, f: number) => {
    const w = one(tracks[k], '.wg').offsetWidth;
    return rows[k].clientWidth * f - (i * (w + TILE_GAP) + w / 2);
  };
  const rel = (el: Element) => { const r = el.getBoundingClientRect(), o = build.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
  state.forEach((st, k) => { st.i = st.n * 5 + k % st.n; gsap.set(tracks[k], { x: xFor(k, st.i, st.f) }); });
  gsap.set(out, { xPercent: -50, yPercent: -50 });

  let spins = 0;
  const spin = (done: () => void) => {
    const outfit = spins % outfits.length;
    spins += 1;
    const tl = gsap.timeline({ onComplete: done });
    gsap.set([out, ...flies], { opacity: 0 });
    state.forEach((st, k) => { st.i = st.n * 5 + (((st.i % st.n) + st.n) % st.n); gsap.set(tracks[k], { x: xFor(k, st.i, st.f) }); });
    const inView = (el: Element, k: number) => { const r = el.getBoundingClientRect(), o = rows[k].getBoundingClientRect(); return r.right > o.left - 10 && r.left < o.right + 10; };
    const tiles = all(build, '.wg'), vis: Element[] = [], hid: Element[] = [];
    tracks.forEach((tr, k) => Array.from(tr.children).forEach((el) => (inView(el, k) ? vis : hid).push(el)));
    gsap.set(all(build, '.wcheck'), { opacity: 0, scale: .4 });
    gsap.set(renders, { autoAlpha: (i: number) => (i === outfit ? 1 : 0) });
    // 01 · the wardrobe fills up, piece by piece.
    tl.set(rows, { opacity: 1 }, 0)
      .set(tiles, { opacity: 0, scale: .55 }, 0)
      .to(vis, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2)', stagger: { each: .045, from: 'random' } }, 0)
      .set(hid, { opacity: 1, scale: 1 }, FILL_SECONDS - .05);
    // 02 · then each row lands on the outfit's piece.
    const slots = shuffle(LAND_SLOTS).slice(0, state.length);
    let landAt = 0;
    state.forEach((st, k) => {
      const dir = k % 2 ? 1 : -1;
      const kids = Array.from(tracks[k].children), tw = one(tracks[k], '.wg').offsetWidth + TILE_GAP, rw = rows[k].clientWidth, f = slots[k];
      const min = Math.ceil((rw * f) / tw) + 1, max = kids.length - 1 - Math.ceil((rw * (1 - f)) / tw) - 1;
      const laps = st.n * Math.round(rnd(1, 3)) + Math.floor(rnd(1, st.n));
      const target = landing({ base: st.i, dir, laps, n: st.n, garment: outfits[outfit][k], min, max });
      const start = FILL_SECONDS + rnd(0, .55), dur = rnd(1.1, 2.3);
      const ease = ['expo.out', 'power4.out', 'back.out(1.15)', 'circ.out'][Math.floor(rnd(0, 4))];
      st.i = target; st.f = f;
      tl.to(tracks[k], { x: () => xFor(k, target, f), duration: dur, ease }, start);
      const end = start + dur;
      const near = kids.slice(Math.max(0, target - 9), target + 10), far = kids.filter((el) => !near.includes(el));
      tl.set(far, { opacity: .28, scale: .94 }, end - .1)
        .to(near, { opacity: (j: number) => (near[j] === kids[target] ? 1 : .28), scale: (j: number) => (near[j] === kids[target] ? 1.08 : .94), duration: .35, ease: 'power2.out' }, end - .1)
        .fromTo(one(kids[target], '.wcheck'), { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2.5)' }, end);
      landAt = Math.max(landAt, end);
    });
    // 03 · the picked pieces gather into the centre and the outfit renders in, head to feet.
    const g0 = landAt + .55;
    state.map((st, k) => tracks[k].children[st.i]).forEach((el, k) => {
      const fly = flies[k], img = one<HTMLImageElement>(el, 'img');
      // The fly's own srcset (80×80 crops of the first outfit's pieces) would win over src.
      tl.call(() => { fly.removeAttribute('srcset'); fly.src = img.currentSrc || img.src; }, undefined, g0 - .05)
        .set(fly, { x: () => rel(el).x, y: () => rel(el).y, width: () => rel(el).w, height: () => rel(el).h, opacity: 1, scale: 1 }, g0)
        .to(fly, { x: () => build.clientWidth / 2 - rel(el).w / 2, y: () => build.clientHeight / 2 - rel(el).h / 2, scale: .4, opacity: 0, duration: .7, ease: 'power3.in' }, g0 + .05 + k * .07);
    });
    tl.to(rows, { opacity: .1, duration: .5, ease: 'power2.out' }, g0)
      .fromTo(out, { opacity: 0, scale: .86, clipPath: 'inset(0% 0% 100% 0% round 18px)' }, { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.2, ease: 'power3.out' }, g0 + .55)
      .fromTo(shine, { yPercent: -100 }, { yPercent: 300, duration: 1.1, ease: 'power2.inOut' }, g0 + .7)
      .to({}, { duration: HELD_SECONDS })
      .to(out, { opacity: 0, scale: .94, duration: .45, ease: 'power2.in' })
      .to(rows, { opacity: 0, duration: .3 }, '<')
      .set(tiles, { opacity: 0 });
    return tl;
  };
  // Each pass starts from a callback, which GSAP would record in the section's context for good; keeping passes
  // out of it stops that list growing while the card is on screen. The loop kills the pass in flight itself.
  const loop = visibleLoop((done) => untracked(ctx, () => spin(done)), SPIN_GAP_SECONDS, (seconds, fn) => untracked(ctx, () => gsap.delayedCall(seconds, fn)));
  loopWhileShown(ctx, { trigger: card, start: 'top 80%', end: 'bottom 10%' }, loop.start, loop.stop);
  return loop.stop;
}

// The tile scrolls like a feed; "Try on" opens the look's garments, then folds back, while the tile is on screen.
function feed(tile: HTMLElement, ctx: gsap.Context) {
  const columns = [
    gsap.to(one(tile, '.ftk-a'), { yPercent: -50, ease: 'none', duration: FEED_A_SECONDS, repeat: -1, paused: true }),
    gsap.fromTo(one(tile, '.ftk-b'), { yPercent: -50 }, { yPercent: 0, ease: 'none', duration: FEED_B_SECONDS, repeat: -1, paused: true }),
  ];
  loopWhileShown(ctx, { trigger: tile, start: 'top bottom', end: 'bottom top' }, () => columns.forEach((c) => c.play()), () => columns.forEach((c) => c.pause()));
  const chip = one(tile, '.scanchip'), look = one(tile, '.tlook'), cta = one(look, '.tl-cta');
  const tryOn = gsap.timeline({ repeat: -1, repeatDelay: 1.4, delay: .6, paused: true });
  loopWhileShown(ctx, { trigger: tile, start: 'top 85%', end: 'bottom 10%' }, () => tryOn.play(), () => tryOn.pause());
  tryOn
    .to(chip, { scale: .92, duration: .12, ease: 'power2.in' }, .4)
    .to(chip, { scale: 1, opacity: 0, duration: .18 }, .52)
    .fromTo(look, { opacity: 0, scale: .55, transformOrigin: '100% 0%' }, { opacity: 1, scale: 1, duration: .45, ease: 'back.out(1.5)' }, .55)
    .fromTo(all(look, '.tl-g'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .3, stagger: .07, ease: 'power3.out' }, .8)
    .fromTo(cta, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .3, ease: 'power3.out' }, 1.2)
    .to(cta, { scale: .95, duration: .1, yoyo: true, repeat: 1 }, 2.6)
    .to(look, { opacity: 0, scale: .8, duration: .3, ease: 'power2.in' }, 3.4)
    .to(chip, { opacity: 1, duration: .25 }, 3.65);
}

// Each round: the person picks two of the looks and taps "Ask friends", which gives way to their friends; they choose
// three, those friends vote and their photos land under the look they chose, then the pick clicks into place.
// A woman's round, then a man's, on a loop, each step fading into the next. Stacked, the friends stay in their row and
// a badge on each face shows their vote coming; on a phone the round starts with the two looks already picked.
const THUMB_EDGE = '0 0 0 0px #f4f4f2, 0 14px 30px rgba(0,0,0,.4)', THUMB_PICKED = '0 0 0 2px #f4f4f2, 0 14px 30px rgba(0,0,0,.4)';
const PICK_SECONDS = .6, CHOOSE_SECONDS = .55, VOTE_SECONDS = .6, HOLD_SECONDS = 2.4;
const UNCHOSEN = .35;   // a friend not yet chosen stays in the shade
const NOT_ASKED = .2;   // stacked, the friends left out step back once the others are asked
function press(loop: gsap.core.Timeline, el: Element, tap: Element, at: number) {
  loop.to(el, { scale: .93, duration: .09, ease: 'power2.in' }, at)
    .to(el, { scale: 1, duration: .32, ease: 'power3.out' }, at + .09)
    .fromTo(tap, { scale: .4, opacity: .9 }, { scale: 1.8, opacity: 0, duration: .5, ease: 'power2.out', immediateRender: false }, at);
}
function friends(card: HTMLElement, ctx: gsap.Context) {
  const stacked = ctx.conditions?.stacked === true, phone = ctx.conditions?.phone === true;
  const send = one(card, '.fsend'), picker = one(card, '.fpicker'), people = all(picker, '.fp'), rounds = all(card, '.fround');
  const lists = all(card, '.fwho');
  const loop = gsap.timeline({ repeat: -1, paused: true });
  const reset = (round: HTMLElement, list: HTMLElement, t: number) => loop
    .set(one(round, '.fpick4'), { autoAlpha: phone ? 0 : 1 }, t)
    .set(all(round, '.fthumb'), { autoAlpha: 1, scale: 1, boxShadow: THUMB_EDGE }, t)
    .set(all(round, '.ftick'), { autoAlpha: 0, scale: .5 }, t)
    .set(one(round, '.fduo'), { autoAlpha: phone ? 1 : 0 }, t)
    .set(all(round, '.fopt'), { autoAlpha: phone ? 1 : 0, y: phone ? 0 : 16 }, t)
    .set(all(round, '.fvote'), { autoAlpha: 0, y: -10, scale: .5 }, t)
    .set(one(round, '.fpick'), { opacity: 0, scale: 1.03 }, t)
    .set(one(round, '.fcheck'), { opacity: 0, scale: .6 }, t)
    .set(all(round, '.fimg'), { opacity: 1, scale: 1 }, t)
    .set(list, { autoAlpha: 0 }, t)
    .set(all(list, '.fwait'), { autoAlpha: 0 }, t)
    .set(all(list, '.fdone'), { autoAlpha: 0, scale: .5 }, t);
  rounds.forEach((round, r) => { reset(round, lists[r], 0); loop.set(round, { autoAlpha: r === 0 ? 1 : 0, y: 0 }, 0); });
  loop.set(send, { autoAlpha: 1, y: 0 }, 0).set(picker, { autoAlpha: 0 }, 0);

  let t = 0;
  rounds.forEach((round, r) => {
    const list = lists[r], rows = all(list, '.fw');
    loop.set(people, { opacity: UNCHOSEN }, t).set(all(picker, '.fpcheck, .fpwait'), { opacity: 0, scale: .5 }, t);
    // The person taps the two looks they hesitate between.
    const thumbs = all(round, '.fthumb'), chosen = phone ? [] : thumbs.filter((thumb) => thumb.classList.contains('chosen'));
    chosen.forEach((thumb, k) => {
      const at = t + .8 + k * PICK_SECONDS;
      press(loop, thumb, one(thumb, '.ftap'), at);
      loop.to(thumb, { boxShadow: THUMB_PICKED, duration: .2 }, at + .05)
        .to(one(thumb, '.ftick'), { autoAlpha: 1, scale: 1, duration: .25, ease: 'power3.out' }, at + .08);
    });
    // "Ask friends": the button gives way to the friends, the other looks leave and the two picked take the stage.
    const sent = t + .8 + chosen.length * PICK_SECONDS + .5;
    press(loop, send, one(send, '.ftap'), sent);
    loop.to(send, { autoAlpha: 0, y: 8, duration: .3, ease: 'power2.in' }, sent + .3)
      .fromTo(picker, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power3.out', immediateRender: false }, sent + .55)
      .to(thumbs.filter((thumb) => !chosen.includes(thumb)), { autoAlpha: 0, scale: .92, duration: .3, ease: 'power2.in' }, sent + .15)
      .to(one(round, '.fpick4'), { autoAlpha: 0, duration: .3 }, sent + .45)
      .set(one(round, '.fduo'), { autoAlpha: 1 }, sent + .45)
      .to(all(round, '.fopt'), { autoAlpha: 1, y: 0, duration: .5, stagger: .08, ease: 'power3.out' }, sent + .5);
    // Chooses three friends: each comes out of the shade with a tick.
    const asked = rows.map((row) => Number(row.dataset.friend));
    asked.forEach((f, k) => {
      const at = sent + 1.3 + k * CHOOSE_SECONDS, person = people[f];
      press(loop, one(person, '.fpface'), one(person, '.ftap'), at);
      loop.to(person, { opacity: 1, duration: .2 }, at + .05)
        .to(one(person, '.fpcheck'), { opacity: 1, scale: 1, duration: .25, ease: 'power3.out' }, at + .08);
    });
    // Sent: the picker fades to the three friends asked, each "voting…". Stacked, the row stays: the others step back
    // and each tick gives way to a "voting" badge.
    const go = sent + 1.3 + asked.length * CHOOSE_SECONDS + .4;
    const badge = (f: number, cls: string) => one(people[f], cls);
    if (stacked) {
      loop.to(people.filter((_, f) => !asked.includes(f)), { opacity: NOT_ASKED, duration: .3, ease: 'power2.out' }, go)
        .to(asked.map((f) => badge(f, '.fpcheck')), { opacity: 0, scale: .5, duration: .15, ease: 'power2.in' }, go + .1)
        .to(asked.map((f) => badge(f, '.fpwait')), { opacity: 1, scale: 1, duration: .25, stagger: .1, ease: 'back.out(2)' }, go + .25);
    } else {
      loop.to(picker, { autoAlpha: 0, y: -8, duration: .3, ease: 'power2.in' }, go)
        .fromTo(list, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power3.out', immediateRender: false }, go + .3)
        .to(all(list, '.fwait'), { autoAlpha: 1, duration: .2, stagger: .1 }, go + .4);
    }
    // Each votes: "voting…" turns into a tick and their photo lands under the look they chose.
    rows.forEach((row, k) => {
      const at = go + 1.1 + k * VOTE_SECONDS;
      if (stacked) {
        loop.to(badge(asked[k], '.fpwait'), { opacity: 0, scale: .5, duration: .15, ease: 'power2.in' }, at)
          .to(badge(asked[k], '.fpcheck'), { opacity: 1, scale: 1, duration: .25, ease: 'back.out(2.5)' }, at + .05);
      } else {
        loop.to(one(row, '.fwait'), { autoAlpha: 0, duration: .15 }, at)
          .to(one(row, '.fdone'), { autoAlpha: 1, scale: 1, duration: .25, ease: 'power3.out' }, at + .05);
      }
      loop.to(one(round, `.fvote[data-friend="${asked[k]}"]`), { autoAlpha: 1, y: 0, scale: 1, duration: .35, ease: 'power3.out' }, at + .05);
    });
    // The pick clicks: a short press, the hairline and the check set in, the other look steps back.
    const end = go + 1.1 + rows.length * VOTE_SECONDS + .2, win = one(round, '.fwin');
    loop.to(win, { scale: .97, duration: .09, ease: 'power2.in' }, end)
      .to(win, { scale: 1, duration: .45, ease: 'expo.out' }, end + .09)
      .to(one(round, '.fpick'), { opacity: 1, scale: 1, duration: .35, ease: 'power3.out' }, end + .09)
      .to(one(round, '.fcheck'), { opacity: 1, scale: 1, duration: .3, ease: 'power3.out' }, end + .14)
      .to(all(round, '.fimg').filter((look) => look !== win), { opacity: .45, duration: .5, ease: 'power2.out' }, end + .14);
    // Hand over: the round and its friends fade out, the next round fades in with its button.
    const swap = end + HOLD_SECONDS, next = rounds[(r + 1) % rounds.length];
    loop.to([round, stacked ? picker : list], { autoAlpha: 0, y: -10, duration: .4, ease: 'power2.in' }, swap);
    reset(round, list, swap + .45);
    loop.set(round, { y: 0 }, swap + .45)
      .fromTo(next, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out', immediateRender: false }, swap + .4)
      .fromTo(send, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .4, ease: 'power3.out', immediateRender: false }, swap + .5);
    t = swap + .9;
  });
  loopWhileShown(ctx, { trigger: card, start: 'top 85%', end: 'bottom 10%' }, () => loop.play(), () => loop.pause());
}

function untracked(ctx: gsap.Context, make: () => { kill(): unknown }): { kill(): void } {
  let made: { kill(): unknown } | null = null;
  ctx.ignore(() => { made = make(); });
  return { kill: () => { made?.kill(); } };
}
