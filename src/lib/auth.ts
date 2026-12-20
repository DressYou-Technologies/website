import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/lang.ts';

// The app opens on its own scheme; the API's browser-link page offers the same way in.
export const APP_URL = 'dressyou://';
// Marks an English page the person asked for (/en lands on /?lang=en, vercel.json): it stays English.
export const CHOSEN = 'lang';

// Better Auth redirects a failed verification with ?error=<code>, and a verified one with nothing
// (DressYou repository: docs/architecture/auth.md).
export const readVerifiedLink = (search: string): 'verified' | 'failed' => (new URLSearchParams(search).has('error') ? 'failed' : 'verified');

// The browser's first language, when the site has it: the rule vercel.json's redirect of the root page applies to
// Accept-Language, whose first tag is navigator.languages[0].
export const browserLang = (languages: readonly string[]): Lang | undefined =>
  LANGS.find((l) => l === languages[0]?.toLowerCase().split('-')[0]);

// The mail links the root page, which is English. A French browser goes to the French page instead, unless the link
// asked for English. The French page never moves, so the two cannot send each other back and forth.
export const opensInFrench = (pageLang: string, search: string, languages: readonly string[]): boolean =>
  pageLang === DEFAULT_LANG && !new URLSearchParams(search).has(CHOSEN) && browserLang(languages) === 'fr';
