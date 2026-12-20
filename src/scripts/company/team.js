// The team page and its five team views, in one document, so opening a team never waits for a new page: a band of light
// crosses the screen, the view changes in the dark behind it, a second band opens on the team. A team has its own address
// (?team=engineering) so it can be shared and reloaded. Open roles open in a sheet; applying is an email.
// The words come from the page (#company-copy, src/i18n/company.ts), the pictures from /media/company.
import { scene } from './scene.js';
import { cards } from './cards.js';
import { decode, decodeOnView, pageLinks, menu } from './motion.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const T = JSON.parse($('#company-copy').textContent);
const BASE = location.pathname.replace(/\/$/, '') || '/';

// ------------------------------------------------------------------ the pictures of each team
// Each hero: its layers (/media/company/<plate>_L0..3, the front one holds the people and their ground, _N their mask),
// where the group stands in the picture ([left, top, right, bottom], 0..1) and where to centre a narrow screen.
const air = { col: [1, .97, .92], rise: .0025, size: 4.5, area: [0, .15, 1, .95] };
// the team page: one person of each team, each on their own ground, the grounds joined under one horizon
const HOME = { plate: 'pl_h1', group: [.294, .368, .807, .907], focus: .55, key: [.86, .62], motes: air, light: 'haze' };
const HEROES = {
  engineering: { plate: 'pl_e2', group: [.46, .246, .846, .924], focus: .653, key: [.86, .62], keyCol: [.9, .95, 1], light: 'haze', motes: { col: [.78, .88, 1], rise: .002, size: 4, area: [.3, .05, 1, .6] } },
  product: { plate: 'pl_p2', group: [.496, .23, .859, .825], focus: .677, key: [.86, .58], light: 'haze', motes: { col: [1, .98, .95], rise: .0012, size: 3.5, area: [0, 0, 1, .22] } },
  marketing: { plate: 'pl_m2', group: [.49, .262, .853, .945], focus: .671, key: [.86, .55], light: 'haze', flash: true, motes: false },
  design: { plate: 'pl_d2', group: [.464, .267, .881, .912], focus: .672, key: [.86, .58], keyCol: [1, .93, .85], light: 'haze', motes: { col: [1, .96, .88], rise: .003, size: 5, area: [.2, .1, 1, .9] } },
  operations: { plate: 'pl_o2', group: [.487, .292, .82, .917], focus: .653, key: [.86, .58], keyCol: [1, .97, .92], light: 'haze', motes: { col: [1, .98, .95], rise: .0015, size: 3.5, area: [0, .1, 1, .6] } },
};
const NAMES = Object.keys(HEROES);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const teamFromUrl = () => { const w = new URLSearchParams(location.search).get('team'); return HEROES[w] ? w : null; };
const urlOf = (w) => (w ? `${BASE}?team=${w}` : BASE);

// ------------------------------------------------------------------ the hero and the two card grids
let current = teamFromUrl();
const hero = scene($('.stage'), current ? HEROES[current] : HOME);
cards($('.grid.home'));
const roleCards = cards($('.grid.members'));
$$('.grid.home .card').forEach((c) => {
  const n = T.open[c.dataset.world].length;
  $('.count', c).textContent = n ? `${n} ${n > 1 ? T.count.many : T.count.one}` : T.count.zero;
});
document.addEventListener('stage-ready', () => $('.stage').classList.add('ready'));
// fetch the five team pictures once the page is calm, so opening a team never waits
(window.requestIdleCallback || setTimeout)(() => NAMES.forEach((w) => hero.load(HEROES[w])), { timeout: 2500 });

// put the words and pictures of a team (or of the team page, w = null) in place, without any motion
function apply(w) {
  current = w;
  document.body.dataset.view = w ? 'team' : 'home';
  $$('.v-home').forEach((e) => (e.hidden = !!w));
  $$('.v-team').forEach((e) => (e.hidden = !w));
  $('.back').hidden = !w;
  const h1 = $('h1'), tag = $('.copy .tagline'), lede = $('.copy .lede');
  delete h1.dataset.done;
  if (!w) {
    h1.innerHTML = `${esc(T.hero[0])}<br>${esc(T.hero[1])}`; tag.hidden = lede.hidden = true;
    document.title = T.meta.title;
    return;
  }
  const team = T.teams[w];
  h1.textContent = team.name; tag.hidden = lede.hidden = false;
  tag.textContent = team.tagline; lede.textContent = team.lede;
  document.title = `${team.name} · DressYou`;
  const roles = T.open[w];
  $$('.grid.members .card').forEach((el, i) => { el.hidden = !roles[i]; });
  $$('.grid.members .card').forEach((el, i) => {
    const r = roles[i]; if (!r) return;
    roleCards.setAt(i, r.img, w); el.dataset.i = i;
    $('.name', el).textContent = r.t; $('.lv', el).textContent = r.lv;
  });
  $('.grid.members').hidden = !roles.length; $('.none').hidden = !!roles.length;
  $('.grid.members').style.setProperty('--n', Math.max(1, roles.length));
  $('.others').innerHTML = NAMES.filter((x) => x !== w).map((x) => `<a href="${urlOf(x)}" data-team="${x}">${esc(T.teams[x].name)} →</a>`).join('');
}
apply(current);
decode($('h1'));
decodeOnView();
pageLinks();
menu();

// ------------------------------------------------------------------ changing view: light crosses the whole screen
// A band of light runs across the screen and the night closes behind it, the view changes in the dark, a second band
// crosses and opens on the new view. Going in runs right to left, going back (the link, the keyboard, a swipe) runs left
// to right. It moves only transforms, so it stays smooth while the new view is built under it.
const frames = (n) => new Promise((r) => { const f = () => (--n <= 0 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
const BEAMS = [ // [where in the band 0..1, width px, strength, drift, colour fringe]
  [.06, 2, .95, 1, 0], [.14, 26, .22, .7, 1], [.2, 1, .7, 1.3, 0], [.31, 60, .1, .5, 0], [.38, 3, .55, 1.1, 1],
  [.5, 12, .28, .8, 0], [.58, 1, .5, 1.4, 0], [.7, 90, .07, .4, 0], [.82, 5, .3, .9, 1], [.9, 1, .35, 1.2, 0],
];
function sweepEl(dir) {
  const W = innerWidth, F = Math.round(Math.max(160, W * .42));
  const o = document.createElement('div'); o.className = 'beams' + (dir === 'back' ? ' back' : '');
  const beam = ([x, w, a, d, c], zone) => `<i class="beam${c ? ' fringe' : ''}" style="left:${Math.round(zone + x * F - w / 2)}px;width:${w}px;opacity:${a}" data-d="${d}"></i>`;
  o.innerHTML = `<div class="sweep" style="width:${W + 2 * F}px;--f:${F}px"><div class="veil"></div><div class="glow lead"></div><div class="glow trail"></div>`
    + BEAMS.map((b) => beam(b, 0)).join('') + BEAMS.map((b) => beam([1 - b[0], b[1], b[2], b[3], b[4]], W + F)).join('') + '</div>';
  document.body.appendChild(o);
  return { o, W, F };
}
function run(o, from, to, ms, easing) {
  const s = o.firstElementChild;
  const all = [s.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: ms, easing, fill: 'forwards' })];
  // each beam drifts a little against the band, so the light has depth instead of moving as one sheet
  o.querySelectorAll('.beam').forEach((b) => {
    const d = +b.dataset.d * 70;
    all.push(b.animate([{ transform: `translateX(${d}px) skewX(-16deg)` }, { transform: `translateX(${-d}px) skewX(-16deg)` }], { duration: ms, easing, fill: 'forwards' }));
  });
  return all[0].finished;
}
async function sweep(dir, swap) {
  const { o, W, F } = sweepEl(dir);
  if (reduce) {
    o.classList.add('still');
    await o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: 'forwards' }).finished;
    await swap();
    await o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished;
    o.remove(); return;
  }
  // the two halves meet at the same speed, so even a wait in the dark between them reads as one motion
  await run(o, W, -F, 560, 'cubic-bezier(.62, 0, .72, .72)');
  await swap();
  await run(o, -F, -(W + 2 * F), 640, 'cubic-bezier(.28, .28, .36, 1)');
  o.remove();
}

let busy = false, queued = null;
async function go(w, dir) {
  if (busy) { queued = [w, dir]; return; }
  if (w === current) return;
  busy = true;
  const loading = w ? Promise.race([hero.load(HEROES[w]), sleep(3500)]) : Promise.resolve();
  const from = current;
  await sweep(dir, async () => {
    apply(w);
    hero.show(w ? HEROES[w] : HOME);
    if (w) scrollTo(0, 0);
    else { const card = $(`.grid.home .card[data-world="${from}"]`); scrollTo(0, card ? Math.max(0, card.getBoundingClientRect().top + scrollY - innerHeight * .3) : 0); }
    await loading; await frames(2);
  });
  decode(w || scrollY < innerHeight * .5 ? $('h1') : $('.v-home h2'));
  busy = false;
  if (queued) { const [x, d] = queued; queued = null; go(x, d); }
}

// history: every view change is a numbered entry, so a popstate can tell going back from going forward. The browser
// must not restore the scroll itself on back or forward (it would jump before the light covers the page): we do it.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
let idx = history.state?.i ?? 0;
history.replaceState({ i: idx, team: current }, '', location.href);
const push = (w) => { idx += 1; history.pushState({ i: idx, team: w }, '', urlOf(w)); };
const plain = (e) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0;
$$('.grid.home .card').forEach((c) => c.addEventListener('click', (e) => { if (plain(e)) return; e.preventDefault(); push(c.dataset.world); go(c.dataset.world, 'in'); }));
$('.back').addEventListener('click', (e) => {
  if (plain(e)) return;
  e.preventDefault();
  if (idx > 0) history.back(); else { history.replaceState({ i: 0, team: null }, '', BASE); go(null, 'back'); }
});
$('.others').addEventListener('click', (e) => {
  const a = e.target.closest('a[data-team]'); if (!a || plain(e)) return;
  e.preventDefault(); push(a.dataset.team); go(a.dataset.team, 'in');
});
addEventListener('popstate', (e) => {
  const ni = e.state?.i ?? 0, dir = ni < idx ? 'back' : 'in'; idx = ni;
  go(teamFromUrl(), dir);
});

// ------------------------------------------------------------------ the role sheet: what the role is, and how to apply
const sheet = $('.sheet'), scrim = $('.scrim');
let opener = null;
function openRole(i) {
  const r = T.open[current][i] || { ...T.application, open: true };
  const S = T.sheet, list = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const mail = `mailto:${T.email}?subject=${encodeURIComponent(`${S.subject}: ${r.t}`)}`;
  $('.sheet-body').innerHTML = `<div class="eyebrow">${esc(T.teams[current].name)}</div><h3 id="sheet-title">${esc(r.t)}</h3><p class="tagline">${esc(r.l)}</p>
    ${r.open ? `<h4>${esc(S.bar)}</h4>${list(T.bar)}`
    : `<p class="meta">${esc(r.lv)} · ${esc(S.where)}</p><h4>${esc(S.own)}</h4>${list(r.d)}<h4>${esc(S.who)}</h4>${list(r.y)}<h4>${esc(S.proof)}</h4>${list(r.p)}<h4>${esc(S.barAll)}</h4>${list(T.bar)}`}
    <div class="apply"><h4>${esc(S.apply)}</h4><p>${esc(S.applyText)}</p><a class="write" href="${esc(mail)}">${esc(S.write)} →</a></div>`;
  scrim.hidden = sheet.hidden = false;
  requestAnimationFrame(() => { scrim.classList.add('on'); sheet.classList.add('on'); });
  document.documentElement.classList.add('locked');
  $('.close', sheet).focus();
}
function closeRole() {
  scrim.classList.remove('on'); sheet.classList.remove('on');
  document.documentElement.classList.remove('locked');
  setTimeout(() => { scrim.hidden = sheet.hidden = true; }, reduce ? 0 : 450);
  opener?.focus();
}
$('.grid.members').addEventListener('click', (e) => { const b = e.target.closest('.card'); if (!b) return; opener = b; openRole(+b.dataset.i); });
$('.open-any').addEventListener('click', (e) => { opener = e.currentTarget; openRole(T.open[current].length); });
$('.close', sheet).addEventListener('click', closeRole);
scrim.addEventListener('click', closeRole);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) closeRole(); });
