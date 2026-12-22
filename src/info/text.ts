import { localize, type Lang } from '../i18n/lang.ts';

const NBSP = '\u00a0';

// A number stays with its unit or with what it counts, and French keeps its double punctuation and quotes with their word.
export const typeset = (text: string, lang: Lang): string => {
  const numbers = text.replace(/(\d) (°C|°F|km\/h|€|%|items|outfits|vêtements|tenues)/g, `$1${NBSP}$2`).replace(/\([^)]*°F\)/g, (range) => range.replaceAll(' ', NBSP));
  return lang === 'fr' ? numbers.replace(/ ([:?!»])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`) : numbers;
};

export type Part = string | { text: string; href: string };
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

// A page's path follows the language. A file, a mail address or another site's address stays as written.
const hrefIn = (lang: Lang, to: string) => (/^\/[^.]*$/.test(to) ? localize(lang, to) : to);

export function parts(text: string, lang: Lang): Part[] {
  const out: Part[] = [];
  let at = 0;
  for (const { 0: whole, 1: label, 2: to, index } of typeset(text, lang).matchAll(LINK)) {
    out.push(typeset(text, lang).slice(at, index), { text: label, href: hrefIn(lang, to) });
    at = index + whole.length;
  }
  return [...out, typeset(text, lang).slice(at)].filter((part) => part !== '');
}

// The words alone, for the head, the JSON-LD, the feeds and llms.txt.
export const plain = (text: string, lang: Lang): string => typeset(text, lang).replace(LINK, '$1');

export const longDate = (iso: string, lang: Lang): string =>
  new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

// "/guides/what-to-pack-for-a-week" names its share image, "What to wear at 13 degrees" its anchor.
export const slug = (text: string): string =>
  text.slice(text.lastIndexOf('/') + 1).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
