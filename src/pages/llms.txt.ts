import { COMPANY, LINKS, PROFILES } from '../data/site';
import { ROLE_PATHS, TEAM_ONLINE } from '../i18n/company';
import { COPY } from '../i18n/copy';
import type { Lang } from '../i18n/lang';
import { FEATURES, GUIDES } from '../info';
import { about } from '../info/about';
import { plain } from '../info/text';
import type { InfoPage } from '../info/types';
import { absolute } from '../lib/schema';

// The site in one text file for assistants (llmstxt.org), written from the pages' own words so the two never disagree.
const links = (lang: Lang, pages: InfoPage[]) => pages.map((page) => `- [${plain(page.copy[lang].h1, lang)}](${absolute(lang, page.path)}): ${plain(page.copy[lang].description, lang)}`);
const facts = (lang: Lang) => about.copy[lang].sections[0].body.flatMap((block) => (typeof block === 'object' && 'facts' in block ? block.facts : [])).map(([label, value]) => `- ${plain(label, lang)}: ${plain(value, lang)}`);

const hiring = ROLE_PATHS.length > 0;
const team = (lang: Lang, name: string) => (TEAM_ONLINE ? `- [${name}](${absolute(lang, '/team')})\n` : '');

const text = `# DressYou

> ${COPY.en.meta.description}

${plain(about.copy.en.answer, 'en')}

## Facts

${facts('en').join('\n')}
- Contact: ${LINKS.email}
- Registered: Paris trade register (RCS), number ${COMPANY.siren}
${PROFILES.map((url) => `- Profile: ${url}\n`).join('')}
## The app

- [Home](${absolute('en', '/')})
${links('en', [about, ...FEATURES]).join('\n')}

## Guides

${links('en', GUIDES).join('\n')}

## Company

- [Manifesto](${absolute('en', '/manifesto')})
${team('en', hiring ? 'Team and open roles' : 'Team')}- [Support](${absolute('en', '/support')})
- [Privacy](${absolute('en', '/privacy')})
- [Legal notice](${absolute('en', '/legal')})

## En français

${COPY.fr.meta.description}

- [Accueil](${absolute('fr', '/')})
${links('fr', [about, ...FEATURES, ...GUIDES]).join('\n')}
- [Manifeste](${absolute('fr', '/manifesto')})
${team('fr', hiring ? 'Équipe et postes ouverts' : 'Équipe')}- [Assistance](${absolute('fr', '/support')})
- [Confidentialité](${absolute('fr', '/privacy')})
- [Mentions légales](${absolute('fr', '/legal')})
`;

export const GET = () => new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
