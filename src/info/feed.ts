import { getImage } from 'astro:assets';
import type { Lang } from '../i18n/lang';
import { image } from '../lib/image';
import { absolute } from '../lib/schema';
import { SITE } from '../data/site';
import { LABELS } from './labels';
import { plain } from './text';
import { GUIDES } from './index';

const WIDTH = 800;   // the feed's pictures: tall and at least 600px wide, as Pinterest asks of a feed it publishes from
const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

// The guides as an RSS feed, for feed readers and for the services that republish one (Pinterest makes a pin of each item).
export async function guidesFeed(lang: Lang): Promise<Response> {
  const t = LABELS[lang].index, guides = [...GUIDES].sort((a, b) => b.published.localeCompare(a.published));
  const items = await Promise.all(guides.map(async (page) => {
    const copy = page.copy[lang], url = absolute(lang, page.path);
    const picture = `${SITE.url}${(await getImage({ src: image(page.picture), width: WIDTH, format: 'jpeg' })).src}`;
    return [
      '    <item>',
      `      <title>${escape(plain(copy.h1, lang))}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${new Date(page.published).toUTCString()}</pubDate>`,
      `      <description>${escape(plain(copy.description, lang))}</description>`,
      // The size is unknown until the picture is written, after this file: the RSS profile then asks for 0.
      `      <enclosure url="${picture}" type="image/jpeg" length="0"/>`,
      `      <media:content url="${picture}" medium="image" type="image/jpeg" width="${WIDTH}"/>`,
      '    </item>',
    ].join('\n');
  }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escape(t.title)}</title>
    <link>${absolute(lang, '/guides')}</link>
    <description>${escape(plain(t.description, lang))}</description>
    <language>${lang}</language>
    <atom:link href="${absolute(lang, '/guides/feed.xml')}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
