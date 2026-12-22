import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import { SITE } from '../src/data/site.ts';
import { LANGS, localize } from '../src/i18n/lang.ts';
import { browserLang } from '../src/lib/auth.ts';

// Hub ruling, 2026-12-20: no visible language switch. The root page follows the browser's language (Accept-Language),
// English otherwise. Every page keeps its own address in each language, and only the root moves: no geo-IP, no cookie.
const { redirects, headers } = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));

// Vercel's redirect step, for the forms vercel.json uses: the first rule whose source and conditions match sends the
// visitor on; no rule, and the page at that path is served.
const matches = (cond, value) => value !== undefined && (cond.value === undefined
  || (typeof cond.value === 'string' ? value === cond.value : value.startsWith(cond.value.pre)));
const valueOf = (cond, request) => (cond.type === 'header' ? request.headers[cond.key.toLowerCase()] : request.query.get(cond.key) ?? undefined);
function route(path, { acceptLanguage, query = '' } = {}) {
  const request = { headers: acceptLanguage === undefined ? {} : { 'accept-language': acceptLanguage }, query: new URLSearchParams(query) };
  for (const rule of redirects) {
    const found = path.match(new RegExp(`^${rule.source.replace('/:path*', '(?:/(?<path>.*))?')}$`));
    if (!found) continue;
    if (!(rule.has ?? []).every((cond) => matches(cond, valueOf(cond, request)))) continue;
    if ((rule.missing ?? []).some((cond) => matches(cond, valueOf(cond, request)))) continue;
    return { status: rule.permanent === false ? 307 : 308, location: rule.destination.replace(':path*', found.groups?.path ?? '') };
  }
  return { status: 200 };
}

const FRENCH = ['fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7', 'fr', 'fr-CA,fr;q=0.9', 'fr-BE'];
const OTHER = ['de-DE,de;q=0.9,en;q=0.8', 'de-DE,fr;q=0.9', 'en-GB,en;q=0.9,fr;q=0.8', 'en-US', 'es-ES,es;q=0.9', 'fi-FI,fi;q=0.9', '*'];

test('the root page opens in French for a French browser, in English for any other or none', () => {
  for (const header of FRENCH) assert.deepEqual(route('/', { acceptLanguage: header }), { status: 307, location: '/fr' }, header);
  for (const header of OTHER) assert.deepEqual(route('/', { acceptLanguage: header }), { status: 200 }, header);
  assert.deepEqual(route('/'), { status: 200 }, 'no Accept-Language');
});

test('an address in a language keeps it, whatever the browser says', () => {
  for (const header of [...FRENCH, ...OTHER, undefined]) {
    for (const path of ['/bot', '/legal', '/privacy', '/support', '/legal/privacy']) assert.deepEqual(route(path, { acceptLanguage: header }), { status: 200 }, `${path} ${header}`);
    for (const path of ['/fr', '/fr/bot', '/fr/legal', '/fr/privacy', '/fr/support']) assert.deepEqual(route(path, { acceptLanguage: header }), { status: 200 }, `${path} ${header}`);
    // /en is English: it lands on the root page marked as asked for in English, which then stays.
    assert.deepEqual(route('/en', { acceptLanguage: header }), { status: 308, location: '/?lang=en' }, `/en ${header}`);
    assert.deepEqual(route('/', { acceptLanguage: header, query: 'lang=en' }), { status: 200 }, `/?lang=en ${header}`);
    assert.deepEqual(route('/en/legal', { acceptLanguage: header }), { status: 308, location: '/legal' }, `/en/legal ${header}`);
  }
});

// The verified page picks its language in the browser (src/scripts/auth.ts): the same rule as the root page's redirect.
test("the root page's redirect and the verified page read the browser's language the same way", () => {
  for (const header of [...FRENCH, ...OTHER]) {
    const languages = header.split(',').map((tag) => tag.split(';')[0].trim());
    assert.equal(route('/', { acceptLanguage: header }).status === 307, browserLang(languages) === 'fr', header);
  }
});

// A cache between the site and the visitor must not hand one language's answer to the other.
test('the root page tells caches its answer depends on the language', () => {
  assert.ok(headers.find((h) => h.source === '/')?.headers.some((h) => h.key === 'Vary' && h.value === 'Accept-Language'));
});

// Runs over the built site: `npm run build` first.
const DIST = new URL('../dist/', import.meta.url);
const read = (path) => readFile(new URL(path, DIST), 'utf8');
const fileOf = (lang, path) => { const url = localize(lang, path); return url === '/' ? 'index.html' : `${url.slice(1)}.html`; };

test('every indexed page names its address in each language, and the root page as the default', async () => {
  for (const path of ['/', '/bot', '/legal', '/privacy', '/support']) for (const lang of LANGS) {
    const page = await read(fileOf(lang, path));
    for (const alt of LANGS) assert.ok(page.includes(`<link rel="alternate" hreflang="${alt}" href="${SITE.url}${localize(alt, path)}"`), `${lang} ${path} → ${alt}`);
    assert.ok(page.includes(`<link rel="alternate" hreflang="x-default" href="${SITE.url}${path}"`), `${lang} ${path} x-default`);
  }
});

test('no page shows a language switch', async () => {
  for (const page of (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html'))) {
    assert.doesNotMatch(await read(page), /<a\b[^>]*\shreflang=/, page);
  }
});
