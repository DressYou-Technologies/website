import { SITE } from '../data/site';
import { LANGS, localize } from '../i18n/lang';
import { MANIFESTO_DATE, TEAM_PATHS } from '../i18n/company';
import { GUIDES, PAGES as INFO } from '../info';

// Every indexable page, in both languages, each listing its alternates (Google's hreflang sitemap form). `lastmod` only
// where the page itself carries a date: search engines stop reading it when it is wrong.
const updated = (pages: typeof INFO) => pages.map((page) => page.updated).sort().at(-1);
export const PAGES: [path: string, lastmod?: string][] = [
  ['/'],
  ...INFO.map((page): [string, string] => [page.path, page.updated]),
  ['/guides', updated(GUIDES)],
  ['/manifesto', MANIFESTO_DATE], ...TEAM_PATHS.map((path): [string] => [path]),
  ['/support'], ['/bot'], ['/legal'], ['/privacy'],
];

export function GET(): Response {
  const href = (lang: (typeof LANGS)[number], path: string) => `${SITE.url}${localize(lang, path)}`;
  const urls = PAGES.flatMap(([path, lastmod]) => LANGS.map((lang) => [
    '  <url>',
    `    <loc>${href(lang, path)}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    ...LANGS.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${href(alt, path)}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${href('en', path)}"/>`,
    '  </url>',
  ].join('\n')));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
