import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import sharp from 'sharp';
import { MANIFESTO } from '../src/data/site.ts';
import { MANIFESTO_COPY, MANIFESTO_DATE, OPEN, RETURNS_SOURCE, ROLE_PATHS, TEAM_COPY, TEAM_KEYS, TEAM_ONLINE, TEAM_PATHS, rolePath, rolesOf } from '../src/i18n/company.ts';
import { LANGS, localize } from '../src/i18n/lang.ts';

// The company pages (founder, 2026-12-20): a team page with five teams and their open roles, and a manifesto, under the
// home page's header and in its lettering (founder, 2026-12-22). Runs over the built site: `npm run build` first.
// The team page is off for now (founder, 2026-12-22): the tests that read it wait for TEAM_ONLINE.
const DIST = new URL('../dist/', import.meta.url);
const PUBLIC = new URL('../public/', import.meta.url);
const fileOf = (lang, path) => `${localize(lang, path).slice(1)}.html`;
const leaves = (o) => (typeof o === 'string' ? [o] : Object.values(o).flatMap(leaves));

// The language follows the browser, and only the footer's list links another one's pages (tests/language.test.mjs).
test('the company pages are built in each language, and link only pages in theirs', async () => {
  const home = Object.fromEntries(await Promise.all(LANGS.map(async (lang) => [lang, await readFile(new URL(lang === 'en' ? 'index.html' : `${lang}.html`, DIST), 'utf8')])));
  const headerOf = (page) => page.match(/<header class="top"[\s\S]*?<\/header>/)?.[0];
  for (const lang of LANGS) for (const path of ['/manifesto', ...TEAM_PATHS]) {
    const page = await readFile(new URL(fileOf(lang, path), DIST), 'utf8');
    assert.match(page, new RegExp(`<html lang="${lang}"`), `${lang} ${path}`);
    assert.equal(headerOf(page), headerOf(home[lang]), `${lang} ${path}: the header is not the home page's`);
    assert.match(page, /<dialog[^>]*id="get-app"/, `${lang} ${path}: the header's button opens nothing`);
    const footer = page.match(/<footer class="finale"[\s\S]*?<\/footer>/)?.[0] ?? '';
    for (const to of ['/', '/manifesto', '/support', ...(TEAM_ONLINE ? ['/team'] : [])]) assert.ok((headerOf(page) + footer).includes(`href="${localize(lang, to)}"`), `${lang} ${path}: neither the header nor the footer links ${to}`);
    const links = [...page.replace(/<details class="langs"[\s\S]*?<\/details>/, '').matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)].map((m) => m[1]);
    for (const href of links) assert.equal(/^\/fr(\/|$|#|\?)/.test(href), lang === 'fr', `${lang} ${path} links ${href}`);
  }
});

// A role has a page of its own for people, job boards and Google's job search, which reads its JobPosting: the fields it
// asks for, and only words the page shows.
test('every open role has a page that says what its job posting says, linked from the team page', { skip: !TEAM_ONLINE }, async () => {
  for (const lang of LANGS) {
    const team = await readFile(new URL(fileOf(lang, '/team'), DIST), 'utf8');
    for (const { role } of rolesOf(lang)) {
      const path = rolePath(role), page = await readFile(new URL(fileOf(lang, path), DIST), 'utf8');
      assert.ok(team.includes(`href="${localize(lang, path)}"`), `${lang}: the team page does not link ${path}`);
      const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
      const job = graph.find((node) => node['@type'] === 'JobPosting');
      assert.equal(job.title, role.job, `${lang} ${path}`);
      assert.match(job.datePosted, /^\d{4}-\d{2}-\d{2}$/, `${lang} ${path}`);
      assert.equal(job.hiringOrganization.name, 'DressYou', `${lang} ${path}`);
      assert.equal(job.jobLocation.address.addressLocality, 'Paris', `${lang} ${path}`);
      for (const line of [role.l, ...role.d, ...role.y, ...role.p]) {
        assert.ok(job.description.includes(line), `${lang} ${path}: the posting leaves out "${line}"`);
        assert.ok(page.includes(`>${line.replaceAll('&', '&amp;')}<`), `${lang} ${path}: the page leaves out "${line}"`);
      }
    }
  }
});

test('every team has its words in each language, and a card links its view', { skip: !TEAM_ONLINE }, async () => {
  for (const lang of LANGS) {
    const page = await readFile(new URL(fileOf(lang, '/team'), DIST), 'utf8');
    for (const key of TEAM_KEYS) {
      assert.ok(TEAM_COPY[lang].teams[key].name, `${lang} ${key}`);
      assert.ok(page.includes(`href="${localize(lang, '/team')}?team=${key}"`), `${lang}: no card for ${key}`);
    }
  }
});

// No role is open for now (founder, 2026-12-22): the team page says so, and nothing on the site or in its data offers one.
// A role written but not in OPEN stays offline whole: no page, no card, no posting.
test('only the roles listed as open are online', async () => {
  const written = Object.values(TEAM_COPY.en.jobs).flat();
  for (const slug of Object.keys(OPEN)) assert.ok(written.some((role) => role.slug === slug), `${slug} is open but not written`);
  const built = (await readdir(DIST, { recursive: true })).filter((f) => /(^|\/)team\/[^/]+\.html$/.test(f)).sort();
  assert.deepEqual(built, LANGS.flatMap((lang) => ROLE_PATHS.map((path) => fileOf(lang, path))).sort());
  if (ROLE_PATHS.length) return;
  const offered = TEAM_ONLINE ? /JobPosting|\/team\/|open roles|postes ouverts/i : /JobPosting|\/team\b|open roles|postes ouverts/i;
  for (const file of (await readdir(DIST, { recursive: true })).filter((f) => /\.(html|txt|xml)$/.test(f))) {
    // The words the page's scripts hold are not shown.
    const page = (await readFile(new URL(file, DIST), 'utf8')).replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, ' ');
    assert.doesNotMatch(page, offered, `${file} offers a role${TEAM_ONLINE ? '' : ' or leads to the team page'}`);
  }
  if (TEAM_ONLINE) for (const lang of LANGS) assert.ok((await readFile(new URL(fileOf(lang, '/team'), DIST), 'utf8')).includes(TEAM_COPY[lang].none), `${lang}: the team page does not say so`);
});

// The manifesto, made again for phones first (founder, 2026-12-23). Every word is in the page before any script runs, except the
// product page its jacket is written with: that one must never be read as the manifesto's own text.
test('the manifesto is whole without its script, links the number it quotes and ends on the waitlist', async () => {
  for (const lang of LANGS) {
    const t = MANIFESTO_COPY[lang], page = await readFile(new URL(fileOf(lang, '/manifesto'), DIST), 'utf8');
    const main = page.match(/<main[\s\S]*?<\/main>/)[0], words = main.replace(/<[^>]*>/g, ' ');
    assert.equal(main.match(/<h1/g)?.length, 1, `${lang}: one title`);
    assert.deepEqual([...main.matchAll(/<section class="chapter" id="([a-z]+)"/g)].map((m) => m[1]), t.chapters.map((c) => c.id), `${lang}: the chapters`);
    for (const line of [t.title, t.stand, t.jacket.cloth, t.jacket.worn, ...t.chapters.flatMap((c) => [c.title, c.lead, ...c.body]), t.closing.title, t.closing.body]) assert.ok(main.includes(`>${line}<`), `${lang}: "${line}" is not in the page`);
    assert.ok(!words.includes(t.jacket.page.slice(0, 24)), `${lang}: the jacket's words are read as the page's`);
    assert.ok(main.includes(`href="${RETURNS_SOURCE}"`), `${lang}: the return rate has no source`);
    assert.match(main.slice(main.indexOf('class="closing"')), /class="dock-app/, `${lang}: nothing to do at the end`);
    // "One in five" and "maybe twenty" are shown, so they must count right.
    const pictures = (id) => main.match(new RegExp(`id="${id}"[\\s\\S]*?</section>`))[0].match(/<img/g).length;
    assert.deepEqual([pictures('less'), pictures('ocean'), new Set(MANIFESTO.twenty).size], [5, 20, 20], lang);
  }
});

test('the manifesto is an article of its month, with a share image of its own', async () => {
  for (const lang of LANGS) {
    const page = await readFile(new URL(fileOf(lang, '/manifesto'), DIST), 'utf8'), file = `og/manifesto-${lang}.jpg`;
    const article = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((node) => node['@type'] === 'Article');
    assert.equal(article?.datePublished, MANIFESTO_DATE, lang);
    assert.ok(MANIFESTO_COPY[lang].byline.includes(new Date(MANIFESTO_DATE).toLocaleDateString(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' })), `${lang}: the byline names another month`);
    assert.match(page, new RegExp(`<meta property="og:image" content="[^"]*/${file}"`), lang);
    const { width, height } = await sharp(new URL(file, DIST).pathname).metadata().catch(() => assert.fail(`${lang}: no share image, run scripts/og-image.mjs`));
    assert.deepEqual([width, height], [1200, 630], lang);
  }
});

// The pictures are loaded by the scripts, so the build cannot check them: every one the pages ask for must be served.
test('every picture the company pages load is served', async () => {
  const scripts = await Promise.all(['team.js', 'cards.js', 'scene.js', 'light.js'].map((f) => readFile(new URL(`../src/scripts/company/${f}`, import.meta.url), 'utf8')));
  const plates = [...scripts[0].matchAll(/plate: '([^']+)'/g)].map((m) => m[1]);
  assert.ok(plates.length >= 6, 'the team heroes');
  const files = plates.flatMap((p) => ['L0', 'L1', 'L2', 'L3', 'N'].map((k) => `${p}_${k}.webp`));
  const component = await readFile(new URL('../src/components/company/Team.astro', import.meta.url), 'utf8');
  const faces = [...component.matchAll(/(\w+): '(\w+)'/g)].filter(([, k]) => TEAM_KEYS.includes(k)).map(([, , f]) => f);
  const roles = LANGS.flatMap((lang) => TEAM_KEYS.flatMap((k) => TEAM_COPY[lang].jobs[k].map((r) => r.img)));
  for (const f of new Set([...faces, ...roles])) files.push(`${f}.webp`, `${f}_depth.webp`);
  files.push('fx_dirt.webp');
  for (const f of files) await access(new URL(`media/company/${f}`, PUBLIC)).catch(() => assert.fail(`${f} is not served`));
});

// The site's copy rules hold in the words the scripts show too (they are not in the built pages until a visitor acts).
test('the company words keep the copy rules and the app words', () => {
  const OLD = { en: /\b(pieces?|garments?|closet)\b/i, fr: /\b(vous|votre|vos|pièces?|garde-robe)\b/i };
  for (const lang of LANGS) for (const line of [...leaves(TEAM_COPY[lang]), ...leaves(MANIFESTO_COPY[lang])]) {
    assert.ok(!line.includes(';') && !line.includes('—'), `${lang}: "${line}"`);
    assert.doesNotMatch(line, OLD[lang], `${lang}: "${line}"`);
  }
});
