// Tells the IndexNow search engines (Bing, Yandex, Seznam, Naver) which pages are new or changed, instead of waiting for
// them to come by. Google takes no part in it and reads the sitemap.
// node scripts/indexnow.mjs         the pages dated since yesterday
// node scripts/indexnow.mjs --all   every page, once, when many change without a date (a new home page, a first launch)
import { readdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { SITE } from '../src/data/site.ts';

const DAY = 24 * 60 * 60 * 1000;

// The key proves the sender owns the site: its file sits at the root and holds its own name.
export async function readKey(dir = new URL('../public/', import.meta.url)) {
  const file = (await readdir(dir)).find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  return file && (await readFile(new URL(file, dir), 'utf8')).trim();
}

export function pagesToSend(sitemap, { all, now }) {
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => ({
    url: entry.match(/<loc>([^<]+)<\/loc>/)[1], updated: entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
  }));
  const since = new Date(now - DAY).toISOString().slice(0, 10);
  return entries.filter(({ updated }) => all || (updated && updated >= since)).map(({ url }) => url);
}

async function send(all) {
  const response = await fetch(`${SITE.url}/sitemap.xml`);
  if (!response.ok) throw new Error(`the sitemap answered ${response.status}`);
  const urlList = pagesToSend(await response.text(), { all, now: Date.now() });
  if (urlList.length === 0) return console.log('no page changed since yesterday');
  const key = await readKey();
  const answer = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE.url).host, key, keyLocation: `${SITE.url}/${key}.txt`, urlList }),
  });
  if (!answer.ok) throw new Error(`IndexNow answered ${answer.status}: ${await answer.text()}`);
  console.log(`${answer.status}: ${urlList.length} pages sent\n${urlList.join('\n')}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await send(process.argv.includes('--all'));
