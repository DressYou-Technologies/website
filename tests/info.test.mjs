import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import sharp from 'sharp';
import { pagesToSend, readKey } from '../scripts/indexnow.mjs';
import { SITE } from '../src/data/site.ts';
import { rolePath, rolesOf } from '../src/i18n/company.ts';
import { COPY } from '../src/i18n/copy.ts';
import { LANGS, localize } from '../src/i18n/lang.ts';
import { ALT } from '../src/info/alt.ts';
import { GUIDES, PAGES } from '../src/info/index.ts';
import { plain, slug } from '../src/info/text.ts';

// The information pages: the app's features, the about page and the guides (src/info). Runs over the built site:
// `npm run build` first.
const DIST = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, DIST), 'utf8');
const fileOf = (lang, path) => { const url = localize(lang, path); return url === '/' ? 'index.html' : `${url.slice(1)}.html`; };
const decode = (s) => s.replaceAll('&#39;', "'").replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
// What a reader sees, tags and scripts out. A tag inside a sentence leaves no space behind.
const seen = (page) => decode(page.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<\/?(?:span|a|b|u)\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ')).replace(/[^\S\u00a0]+/g, ' ');
const graphOf = (page) => JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const leaves = (o) => (typeof o === 'string' ? [o] : Object.values(o).flatMap(leaves));
const each = async (check) => { for (const page of PAGES) for (const lang of LANGS) await check(page, lang, await read(fileOf(lang, page.path)), `${lang} ${page.path}`); };

test('every information page is built at an address in its own language, with one heading and its answer right under it', async () => {
  await each((page, lang, html, name) => {
    if (lang === 'fr') assert.notEqual(localize('fr', page.path), `/fr${page.path}`, `${name}: no French address (src/i18n/lang.ts)`);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, name);
    const body = seen(html.slice(html.indexOf('<h1'))), copy = page.copy[lang];
    assert.ok(body.trimStart().startsWith(plain(copy.h1, lang)), `${name}: the heading`);
    assert.ok(body.indexOf(plain(copy.answer, lang)) < plain(copy.h1, lang).length + 20, `${name}: the answer does not follow the heading`);
    assert.ok(copy.answer.split(/\s+/).length <= 65, `${name}: the answer runs to ${copy.answer.split(/\s+/).length} words`);
  });
});

test('each page of the site has a title and a description of its own, short enough to show whole in results', async () => {
  const titles = new Map(), descriptions = new Map();
  for (const file of (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html'))) {
    const page = await read(file);
    if (/<meta name="robots" content="noindex/.test(page)) continue;
    const title = decode(page.match(/<title>([^<]*)<\/title>/)[1]), description = decode(page.match(/<meta name="description" content="([^"]*)"/)[1]);
    assert.ok(!titles.has(title), `${file} and ${titles.get(title)} share the title "${title}"`);
    titles.set(title, file);
    descriptions.set(description, [...(descriptions.get(description) ?? []), file]);
  }
  for (const page of PAGES) for (const lang of LANGS) {
    const { title, description } = page.copy[lang], name = `${lang} ${page.path}`;
    assert.ok(title.length <= 70, `${name}: the title is ${title.length} characters`);
    assert.ok(description.length >= 100 && description.length <= 165, `${name}: the description is ${description.length} characters`);
    assert.equal(descriptions.get(plain(description, lang))?.length, 1, `${name}: another page has its description`);
  }
});

// Search engines drop pages whose data says what the page does not.
test('the structured data of each page repeats what the page shows', async () => {
  const homes = LANGS.map((lang) => [lang, '/', COPY[lang].faq.items]);
  const infos = PAGES.flatMap((page) => LANGS.map((lang) => [lang, page.path, page.copy[lang].faq]));
  for (const [lang, path, faq] of [...homes, ...infos]) {
    const html = await read(fileOf(lang, path)), graph = graphOf(html), text = seen(html), name = `${lang} ${path}`;
    const questions = graph.find((node) => node['@type'] === 'FAQPage')?.mainEntity ?? [];
    assert.equal(questions.length, faq.length, `${name}: the questions`);
    for (const { name: question, acceptedAnswer } of questions) {
      assert.ok(text.includes(question), `${name}: "${question}" is not on the page`);
      assert.ok(text.includes(acceptedAnswer.text), `${name}: the answer to "${question}" is not on the page`);
    }
  }
  await each((page, lang, html, name) => {
    const graph = graphOf(html), web = graph.find((node) => node['@id'].endsWith('#webpage')), crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
    assert.equal(web.url, `${SITE.url}${localize(lang, page.path)}`, name);
    assert.equal(web.dateModified, page.updated, name);
    assert.match(html, new RegExp(`<time datetime="${page.updated}"`), `${name}: the date is not shown`);
    assert.ok(page.updated >= page.published, `${name}: updated before it was published`);
    assert.equal(crumbs.itemListElement.at(-1).item, web.url, name);
    assert.equal(graph.some((node) => node['@type'] === 'Article'), GUIDES.includes(page), `${name}: only a guide is an article`);
  });
});

test('every information page is on the sitemap with its date, in llms.txt, and linked from another page of its language', async () => {
  const [sitemap, llms] = [await read('sitemap.xml'), await read('llms.txt')];
  for (const lang of LANGS) {
    const paths = ['/', '/guides', ...PAGES.map((page) => page.path)];
    const sources = await Promise.all(paths.map(async (path) => [path, await read(fileOf(lang, path))]));
    for (const page of PAGES) {
      const url = localize(lang, page.path), entry = sitemap.split('<url>').find((part) => part.includes(`<loc>${SITE.url}${url}</loc>`)) ?? '';
      assert.ok(entry.includes(`<lastmod>${page.updated}</lastmod>`), `${lang} ${page.path}: the sitemap`);
      assert.ok(llms.includes(`(${SITE.url}${url})`), `${lang} ${page.path}: llms.txt`);
      assert.ok(sources.filter(([from, html]) => from !== page.path && html.includes(`href="${url}"`)).length >= 2, `${lang} ${page.path}: fewer than two pages link it`);
    }
  }
});

// The site's copy rules (tests/page.test.mjs), plus what the search plan asks of a page an assistant may quote: DressYou
// by its name, never "we".
test('the information pages keep the copy rules and the words of the app', () => {
  const OLD = { en: /\b(pieces?|garments?|closet)\b/i, fr: /\b(vous|votre|vos|pièces?|garde-robe|mensurations)\b/i };
  const WE = { en: /\b(we|our|ours|us)\b/i, fr: /\b(nous|notre|nos)\b/i };
  for (const page of PAGES) for (const lang of LANGS) for (const line of leaves(page.copy[lang])) {
    const name = `${lang} ${page.path}: "${line}"`;
    assert.doesNotMatch(line, /[;!—]/, name);
    assert.doesNotMatch(line, OLD[lang], name);
    assert.doesNotMatch(line, WE[lang], name);
    assert.doesNotMatch(line, /\[(here|more|ici|plus|lire la suite)\]/i, `${name}: a link says where it goes`);
  }
});

test('every picture of an information page is described in each language, and its share image is ready', async () => {
  for (const page of PAGES) {
    const steps = page.steps?.flat() ?? [], figure = Object.values(page.figure).flat();
    for (const id of new Set([...figure, ...page.share, page.picture, ...steps])) for (const lang of LANGS) assert.ok(ALT[id]?.[lang], `${page.path}: ${id} has no ${lang} description`);
    const { width, height } = await sharp(new URL(`og/${slug(page.path)}.jpg`, DIST).pathname).metadata().catch(() => assert.fail(`${page.path}: no share image, run scripts/og-image.mjs`));
    assert.deepEqual([width, height], [1200, 630], page.path);
  }
  await each((page, _, html, name) => assert.ok(html.includes(`<meta property="og:image" content="${SITE.url}/og/${slug(page.path)}.jpg"`), name));
});

// The guide's table is Environment Canada's formula, worked out once: T in °C, V in km/h.
test('the wind table of the temperature guide is the wind chill formula', () => {
  const chill = (t, v) => Math.round(13.12 + 0.6215 * t - 11.37 * v ** 0.16 + 0.3965 * t * v ** 0.16);
  const number = (cell) => Number(cell.replace('−', '-').replace(/[^\d-]/g, ''));
  const page = GUIDES.find(({ path }) => path === '/guides/what-to-wear-by-temperature');
  for (const lang of LANGS) {
    const { head, rows } = page.copy[lang].sections.flatMap(({ body }) => body).filter((block) => block.table).map((block) => block.table).find(({ head }) => head.some((cell) => cell.includes('km/h')));
    const winds = head.slice(1).map(number);
    for (const [forecast, ...cells] of rows) assert.deepEqual(cells.map(number), winds.map((v) => chill(number(forecast), v) + 0), `${lang}: ${forecast}`);
  }
});

test('the guides feed lists every guide with a picture the site serves, in each language', async () => {
  for (const lang of LANGS) {
    const feed = await read(`${localize(lang, '/guides/feed.xml').slice(1)}`), items = feed.split('<item>').slice(1);
    assert.equal(items.length, GUIDES.length, lang);
    for (const guide of GUIDES) assert.ok(items.some((item) => item.includes(`<link>${SITE.url}${localize(lang, guide.path)}</link>`)), `${lang} ${guide.path}`);
    for (const item of items) {
      const picture = item.match(/<enclosure url="([^"]+)"/)[1];
      await access(new URL(picture.replace(`${SITE.url}/`, ''), DIST)).catch(() => assert.fail(`${lang}: ${picture} is not served`));
      assert.ok(!Number.isNaN(Date.parse(item.match(/<pubDate>([^<]+)</)[1])), lang);
    }
    for (const page of [await read(fileOf(lang, '/guides')), await read(fileOf(lang, GUIDES[0].path))]) {
      assert.match(page, new RegExp(`<link rel="alternate" type="application/rss\\+xml"[^>]*href="${localize(lang, '/guides/feed.xml')}"`), lang);
    }
  }
});

test('IndexNow gets the pages changed since yesterday, or every page when asked, under a key the site serves', async () => {
  const key = await readKey();
  assert.equal(await read(`${key}.txt`), key, 'the key file holds its own name');
  const sitemap = await read('sitemap.xml'), now = Date.parse(PAGES[0].updated);
  const all = pagesToSend(sitemap, { all: true, now }), changed = pagesToSend(sitemap, { all: false, now });
  for (const path of ['/', '/legal', PAGES[0].path, ...rolesOf('en').map(({ role }) => rolePath(role))]) assert.ok(all.includes(`${SITE.url}${path}`), path);
  assert.ok(changed.includes(`${SITE.url}${PAGES[0].path}`), 'a page changed today');
  assert.ok(!changed.includes(`${SITE.url}/legal`), 'a page without a date');
  assert.deepEqual(pagesToSend(sitemap, { all: false, now: now + 40 * 24 * 60 * 60 * 1000 }), [], 'nothing changed for a month');
});
