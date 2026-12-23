// English sits at the root, French under /fr (founder, 2026-10-31, replacing search plan D2's French root).
export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
// Each language by its own name, as the footer's list shows it: someone lost in the wrong language reads their own.
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français' };

// A page's path in a language, from its language-neutral path ("/", "/legal").
export const localize = (lang: Lang, path: string): string => (lang === DEFAULT_LANG ? path : `/${lang}${path === '/' ? '' : path}`);

// The same page in a language someone chose. The root page follows the browser's language, so choosing it in English
// says so in the address (vercel.json).
export const chosen = (lang: Lang, path: string): string => (lang === DEFAULT_LANG && path === '/' ? `/?lang=${lang}` : localize(lang, path));
