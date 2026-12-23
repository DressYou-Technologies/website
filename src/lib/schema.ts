import { COMPANY, LINKS, PROFILES, SITE } from '../data/site.ts';
import { COPY } from '../i18n/copy.ts';
import { LANGS, localize, type Lang } from '../i18n/lang.ts';

// The pages' JSON-LD, for search engines and assistants. It says only what the pages show.
export type Node = Record<string, unknown>;

export const absolute = (lang: Lang, path: string): string => `${SITE.url}${localize(lang, path)}`;
const ORGANIZATION = { '@id': `${SITE.url}/#organization` }, WEBSITE = { '@id': `${SITE.url}/#website` };

const organization = (lang: Lang): Node => ({
  '@type': 'Organization',
  ...ORGANIZATION,
  name: 'DressYou',
  legalName: COMPANY.legalName,
  // How people write the name.
  alternateName: [COMPANY.legalName, 'Dress You', 'dressyouapp'],
  url: `${SITE.url}/`,
  slogan: COPY[lang].meta.tagline,
  description: COPY[lang].meta.description,
  disambiguatingDescription: COPY[lang].meta.who,
  foundingDate: COMPANY.founded,
  // ISO 6523: scheme 0002 is SIRENE, the French company register.
  iso6523Code: `0002:${COMPANY.siren.replaceAll(' ', '')}`,
  email: LINKS.email,
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: LINKS.support, availableLanguage: [...LANGS] },
  address: { '@type': 'PostalAddress', streetAddress: COMPANY.street, postalCode: COMPANY.postalCode, addressLocality: COMPANY.city, addressCountry: COMPANY.country },
  logo: { '@type': 'ImageObject', url: `${SITE.url}/icon-512.png`, width: 512, height: 512 },
  ...(PROFILES.length > 0 && { sameAs: PROFILES }),
});

const website = (): Node => ({
  '@type': 'WebSite',
  ...WEBSITE,
  url: `${SITE.url}/`,
  name: 'DressYou',
  alternateName: ['Dress You', 'dressyouapp.com'],
  inLanguage: [...LANGS],
  publisher: ORGANIZATION,
});

// The app itself. No price offer, rating or download link before it has a store page.
export const app = (lang: Lang): Node => ({
  '@type': 'MobileApplication',
  '@id': `${SITE.url}/#app`,
  name: 'DressYou',
  url: absolute(lang, '/'),
  description: COPY[lang].meta.description,
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'iOS',
  isAccessibleForFree: true,
  inLanguage: [...LANGS],
  publisher: ORGANIZATION,
  ...(LINKS.appUrl && { installUrl: LINKS.appUrl }),
});

export const faqPage = (url: string, faq: (readonly [question: string, answer: string])[]): Node => ({
  '@type': 'FAQPage',
  '@id': `${url}#questions`,
  isPartOf: { '@id': `${url}#webpage` },
  mainEntity: faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
});

export interface PageFacts {
  lang: Lang; path: string; title: string; description: string; image: string;
  type?: 'WebPage' | 'AboutPage' | 'CollectionPage'; heading?: string; published?: string; updated?: string;
  trail?: [name: string, path: string][];   // the pages above this one, after the home page
  article?: boolean;
}

export function graph({ lang, path, title, description, image, type = 'WebPage', heading, published, updated, trail, article }: PageFacts, extra: Node[] = []): Node {
  const url = absolute(lang, path), dates = { ...(published && { datePublished: published }), ...(updated && { dateModified: updated }) };
  const crumbs = trail && [['DressYou', '/'], ...trail, [heading ?? title, path]].map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(lang, to) }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(lang),
      website(),
      { '@type': type, '@id': `${url}#webpage`, url, name: title, description, inLanguage: lang, isPartOf: WEBSITE, primaryImageOfPage: { '@type': 'ImageObject', url: image }, ...dates,
        ...(type === 'AboutPage' && { mainEntity: ORGANIZATION }), ...(crumbs && { breadcrumb: { '@id': `${url}#breadcrumb` } }) },
      ...(crumbs ? [{ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: crumbs }] : []),
      ...(article ? [{ '@type': 'Article', '@id': `${url}#article`, headline: heading ?? title, description, image: [image], ...dates, inLanguage: lang, author: ORGANIZATION, publisher: ORGANIZATION, mainEntityOfPage: { '@id': `${url}#webpage` } }] : []),
      ...extra,
    ],
  };
}
