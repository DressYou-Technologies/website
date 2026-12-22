// English sits at the root, French under /fr (founder, 2026-10-31, replacing search plan D2's French root).
export const LANGS = ['en', 'fr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';
// Each language by its own name, as the footer's list shows it: someone lost in the wrong language reads their own.
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français' };

// The pages people find by searching have a French address in French words. Any other page keeps its English path.
const FR_PATHS: Record<string, string> = {
  '/virtual-try-on': '/essayage-virtuel',
  '/size-recommendation': '/trouver-sa-taille',
  '/digital-wardrobe': '/dressing-virtuel',
  '/ai-stylist': '/styliste-ia',
  '/about': '/a-propos',
  '/guides/what-to-wear-by-temperature': '/guides/comment-s-habiller-selon-la-temperature',
  '/guides/what-to-pack-for-a-week': '/guides/que-mettre-dans-sa-valise-pour-une-semaine',
  '/guides/what-to-wear-to-a-wedding': '/guides/comment-s-habiller-pour-un-mariage',
  '/guides/what-to-wear-to-a-job-interview': '/guides/comment-s-habiller-pour-un-entretien',
  '/guides/what-to-wear-with-a-long-skirt': '/guides/que-porter-avec-une-jupe-longue',
  '/guides/what-to-wear-with-olive-trousers': '/guides/que-porter-avec-un-pantalon-kaki',
};

// A page's path in a language, from its language-neutral path ("/", "/legal").
export const localize = (lang: Lang, path: string): string => (lang === DEFAULT_LANG ? path : `/${lang}${path === '/' ? '' : FR_PATHS[path] ?? path}`);

// The same page in a language someone chose. The root page follows the browser's language, so choosing it in English
// says so in the address (vercel.json).
export const chosen = (lang: Lang, path: string): string => (lang === DEFAULT_LANG && path === '/' ? `/?lang=${lang}` : localize(lang, path));
