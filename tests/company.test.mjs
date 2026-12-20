import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import { MANIFESTO_COPY, TEAM_COPY, TEAM_KEYS } from '../src/i18n/company.ts';
import { LANGS, localize } from '../src/i18n/lang.ts';

// The company pages (founder, 2026-12-20): a team page with five teams and their open roles, and a manifesto. Runs over the
// built site: `npm run build` first.
const DIST = new URL('../dist/', import.meta.url);
const PUBLIC = new URL('../public/', import.meta.url);
const fileOf = (lang, path) => `${localize(lang, path).slice(1)}.html`;
const leaves = (o) => (typeof o === 'string' ? [o] : Object.values(o).flatMap(leaves));

test('the team page and the manifesto are built in each language, with their own header and the other language', async () => {
  for (const lang of LANGS) for (const path of ['/team', '/manifesto']) {
    const page = await readFile(new URL(fileOf(lang, path), DIST), 'utf8');
    assert.match(page, new RegExp(`<html lang="${lang}"`), `${lang} ${path}`);
    const other = LANGS.find((l) => l !== lang);
    assert.ok(page.includes(`href="${localize(other, path)}"`), `${lang} ${path}: no link to the other language`);
  }
});

test('every team has its words in each language, and a card links its view', async () => {
  for (const lang of LANGS) {
    const page = await readFile(new URL(fileOf(lang, '/team'), DIST), 'utf8');
    for (const key of TEAM_KEYS) {
      assert.ok(TEAM_COPY[lang].teams[key].name, `${lang} ${key}`);
      assert.ok(page.includes(`href="${localize(lang, '/team')}?team=${key}"`), `${lang}: no card for ${key}`);
    }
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
  const roles = LANGS.flatMap((lang) => TEAM_KEYS.flatMap((k) => TEAM_COPY[lang].open[k].map((r) => r.img)));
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
