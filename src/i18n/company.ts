// The company pages' words: the team page (its five teams, the open roles, the bar every hire shares) and the manifesto.
// English and French, written together. French says tu, an item is an article or a vêtement, never a pièce.
// Founder decisions (2026-12-20): the team stays anonymous, as few open roles as possible, mobile stays with the founder.
// No role is open for now (founder, 2026-12-22).
import type { Lang } from './lang';

const S = ' '; // French puts a no-break space before : ? !

// The team page is off for now (founder, 2026-12-22): it is not built, and nothing links or lists it. `true` brings it back
// whole, with the open roles.
export const TEAM_ONLINE: boolean = false;

export const TEAM_KEYS = ['engineering', 'product', 'marketing', 'design', 'operations'] as const;
export type TeamKey = (typeof TEAM_KEYS)[number];

// `slug` is the role's own address under /team, `job` its name as people search for it. The rest is what the page shows.
export interface Role {
  slug: string; job: string;
  img: string; t: string; lv: string; l: string;
  d: string[]; y: string[]; p: string[];
}
export interface TeamCopy {
  meta: { title: string; description: string };
  hero: [string, string];
  five: string; roles: string; none: string; noneHere: string; any: string; anyButton: string; back: string;
  count: { zero: string; one: string; many: string };
  teams: Record<TeamKey, { name: string; tagline: string; lede: string }>;
  jobs: Record<TeamKey, Role[]>;   // every role written so far: OPEN says which ones are open
  application: { t: string; l: string };
  bar: string[];
  sheet: { own: string; who: string; proof: string; barAll: string; bar: string; apply: string; applyText: string; write: string; subject: string; where: string; close: string };
}

// The open roles, by slug, each with the day it went online, which job boards ask for. A role added here gets its card, its
// page and its job posting. Take it out the day it is filled: Google drops a site that leaves closed jobs up.
export const OPEN: Record<string, string> = {};
const HIRING = Object.keys(OPEN).length > 0;

export const TEAM_COPY: Record<Lang, TeamCopy> = {
  en: {
    meta: { title: 'The team in Paris · DressYou', description: 'The five teams that build DressYou, the social fashion app from Paris: engineering, product, marketing, design and operations. Tell us what you would do here.' },
    hero: ['a few people.', 'high standards.'],
    five: 'five teams.', roles: 'open roles.', none: 'no role is open right now.', noneHere: 'no role is open in this team right now.',
    any: 'no role for you here?', anyButton: 'tell us what you would do', back: '← all teams',
    count: { zero: 'see the team', one: 'open role', many: 'open roles' },
    teams: {
      engineering: { name: 'engineering', tagline: 'we build what holds.', lede: 'the digital twin that tries clothes on you, the stylist that knows your taste, the app that answers at once. we build them to work every time, for everyone.' },
      product: { name: 'product', tagline: 'one idea, made real.', lede: 'we decide what DressYou does, and what it doesn’t. we listen to people, find the one problem worth solving, and cut everything else.' },
      marketing: { name: 'marketing', tagline: 'seen everywhere. remembered.', lede: 'we make DressYou known, and wanted. one voice in every place, the right people first, and a community that shares its style.' },
      design: { name: 'design', tagline: 'the lightest touch. the finest detail.', lede: 'we shape everything you see and touch. screens that get out of the way, pictures that show each item at its best, details you feel before you notice them.' },
      operations: { name: 'operations', tagline: 'the work behind the work.', lede: 'we keep DressYou sound: the law, privacy, money and the agreements behind every partnership. done right, so everyone else can move fast.' },
    },
    jobs: {
      engineering: [
        { slug: 'ai-engineer', job: 'AI engineer', img: 'pool_e1', t: 'ai engineer', lv: 'founding · applied ai & research · 2 seats', l: 'teach DressYou taste, at scale.',
          d: ['the stylist and personal shopper: agents that find the right item across every shop, in the right size', 'search: read shops at scale, cleanly and within their rules, and rank what you see by your taste', 'image generation: the twin and the try-on, true to every item, at a cost that scales', 'evaluation: scored tests that gate every change, and the choice of which model ships', 'AI security: keep prompts, data and models safe'],
          y: ['deep in LLM agents, retrieval or image generation', 'you read a paper on Monday and ship it on Friday', 'you trust evals, not demos'],
          p: ['models, agents or pipelines people use', 'papers, open source, Kaggle or hackathon wins count'] },
        { slug: 'security-engineer', job: 'Security engineer', img: 'pool_e2', t: 'security engineer', lv: 'founding · senior', l: 'make DressYou safe by design.',
          d: ['take SOC 2 and ISO 27001 from zero to audit', 'run GDPR in practice: records, access, retention, breach response, with our counsel', 'secure the network and the cloud: staff access, keys, one gate from code to production', 'secure the code: reviews, scanning, dependencies, pentests', 'make sure we can recover from anything: backups, drills, runbooks'],
          y: ['deep in application and cloud security', 'at ease with auditors and compliance frameworks', 'you think like an attacker and build like an operator'],
          p: ['an audit or certification you led', 'CTFs, bug bounties or security work you can show'] },
      ],
      product: [
        { slug: 'product-manager', job: 'Product manager', img: 'pool_p2x', t: 'product manager', lv: 'founding · senior', l: 'decide what we build next.',
          d: ['turn the roadmap into clear bets, one at a time', 'talk with people who use DressYou every week', 'run decisions: one question, one owner, one answer', 'shape our paid plans and partner revenue'],
          y: ['deep in consumer products', 'at ease with data, SQL and prototyping with AI agents', 'you write short and decide with evidence'],
          p: ['a consumer product you shipped and grew', 'a decision of yours that moved a number'] },
      ],
      marketing: [],
      design: [
        { slug: 'mobile-designer', job: 'UI/UX designer, mobile', img: 'pool_d1x', t: 'ui/ux designer, mobile', lv: 'founding · senior', l: 'nothing in the way.',
          d: ['design every screen of the app, on Apple’s own patterns', 'prototype motion and detail, then stay with it until it ships', 'design the visuals people save and share from the app, and the graphics around them', 'shape how DressYou looks, on screen and on social'],
          y: ['deep in mobile interface design', 'at ease with graphic design: type, layout, image', 'you prototype with AI agents'],
          p: ['mobile work that shipped', 'graphic work: editorial, posters, campaigns'] },
      ],
      operations: [],
    },
    application: { t: 'open application', l: 'no role for you yet? tell us what you would do here.' },
    bar: ['you aim at world scale', 'you work on your own: you see what’s needed and do it before anyone asks', 'you go deep in one craft and stay curious about the whole field', 'you ship every week, often every day', 'you build with AI agents every day: Claude Code, Codex and the rest', 'you can show it: shipped work, open source, hackathons, competitions'],
    sheet: { own: 'what you’ll own', who: 'who you are', proof: 'proof', barAll: 'the bar, for every role', bar: 'the bar', apply: 'apply',
      applyText: 'send us a link to your work and a few lines on what you would do here.', write: 'write to us', subject: 'application', where: 'paris', close: 'close' },
  },
  fr: {
    meta: { title: 'L’équipe à Paris · DressYou', description: `Les cinq équipes qui construisent DressYou, l’app mode sociale conçue à Paris${S}: ingénierie, produit, marketing, design et opérations. Dis-nous ce que tu y ferais.` },
    hero: ['une petite équipe.', 'une grande exigence.'],
    five: 'cinq équipes.', roles: 'postes ouverts.', none: 'aucun poste n’est ouvert en ce moment.', noneHere: 'aucun poste n’est ouvert dans cette équipe en ce moment.',
    any: `pas de poste pour toi ici${S}?`, anyButton: 'dis-nous ce que tu ferais', back: '← toutes les équipes',
    count: { zero: 'voir l’équipe', one: 'poste ouvert', many: 'postes ouverts' },
    teams: {
      engineering: { name: 'ingénierie', tagline: 'on construit ce qui tient.', lede: 'le jumeau numérique qui essaie les vêtements sur toi, le styliste qui connaît tes goûts, l’app qui répond tout de suite. on les construit pour qu’ils marchent à chaque fois, pour tout le monde.' },
      product: { name: 'produit', tagline: 'une idée, rendue réelle.', lede: 'on décide ce que fait DressYou, et ce qu’il ne fait pas. on écoute les gens, on trouve le seul problème qui compte, et on coupe tout le reste.' },
      marketing: { name: 'marketing', tagline: 'vu partout. retenu.', lede: 'on fait connaître DressYou, et on le rend désirable. une seule voix partout, les bonnes personnes d’abord, et une communauté qui partage son style.' },
      design: { name: 'design', tagline: 'la touche la plus légère. le détail le plus fin.', lede: 'on façonne tout ce que tu vois et touches. des écrans qui s’effacent, des images qui montrent chaque vêtement sous son meilleur jour, des détails que tu sens avant de les remarquer.' },
      operations: { name: 'opérations', tagline: 'le travail derrière le travail.', lede: `on garde DressYou solide${S}: le droit, la vie privée, l’argent et les accords derrière chaque partenariat. bien faits, pour que tous les autres avancent vite.` },
    },
    jobs: {
      engineering: [
        { slug: 'ai-engineer', job: 'Ingénieur IA (H/F)', img: 'pool_e1', t: 'ingénieur·e IA', lv: 'founding · IA appliquée et recherche · 2 postes', l: 'apprendre le goût à DressYou, à grande échelle.',
          d: [`le styliste et personal shopper${S}: des agents qui trouvent le bon article dans toutes les boutiques, dans la bonne taille`, `la recherche${S}: lire les boutiques à grande échelle, proprement et dans leurs règles, et classer ce que tu vois selon tes goûts`, `la génération d’images${S}: le jumeau et l’essayage, fidèles à chaque article, à un coût qui tient à grande échelle`, `l’évaluation${S}: des tests notés qui valident chaque changement, et le choix du modèle qui part en production`, `la sécurité de l’IA${S}: protéger prompts, données et modèles`],
          y: ['expert·e en agents LLM, retrieval ou génération d’images', 'tu lis un papier le lundi et tu le livres le vendredi', 'tu crois aux évals, pas aux démos'],
          p: ['des modèles, agents ou pipelines que des gens utilisent', 'papiers, open source, Kaggle ou hackathons gagnés, tout compte'] },
        { slug: 'security-engineer', job: 'Ingénieur sécurité (H/F)', img: 'pool_e2', t: 'ingénieur·e sécurité', lv: 'founding · senior', l: 'rendre DressYou sûr dès la conception.',
          d: ['mener SOC 2 et ISO 27001 de zéro jusqu’à l’audit', `faire vivre le RGPD${S}: registres, accès, conservation, réponse aux incidents, avec notre conseil`, `sécuriser le réseau et le cloud${S}: accès de l’équipe, clés, une seule porte du code à la production`, `sécuriser le code${S}: revues, scans, dépendances, tests d’intrusion`, `s’assurer qu’on se relève de tout${S}: sauvegardes, exercices, procédures`],
          y: ['expert·e en sécurité applicative et cloud', 'à l’aise avec les auditeurs et les référentiels de conformité', 'tu penses comme un attaquant et tu construis comme un opérateur'],
          p: ['un audit ou une certification que tu as menés', 'CTF, bug bounties ou travaux de sécurité que tu peux montrer'] },
      ],
      product: [
        { slug: 'product-manager', job: 'Product manager (H/F)', img: 'pool_p2x', t: 'product manager', lv: 'founding · senior', l: 'décider ce qu’on construit ensuite.',
          d: ['transformer la roadmap en paris clairs, un à la fois', 'parler chaque semaine avec les gens qui utilisent DressYou', `faire tourner les décisions${S}: une question, un responsable, une réponse`, 'façonner nos offres payantes et nos revenus partenaires'],
          y: ['expert·e des produits grand public', 'à l’aise avec la data, le SQL et le prototypage avec des agents IA', 'tu écris court et tu décides sur des preuves'],
          p: ['un produit grand public que tu as lancé et fait grandir', 'une de tes décisions qui a fait bouger un chiffre'] },
      ],
      marketing: [],
      design: [
        { slug: 'mobile-designer', job: 'Designer UI/UX mobile (H/F)', img: 'pool_d1x', t: 'designer ui/ux, mobile', lv: 'founding · senior', l: 'rien sur le chemin.',
          d: ['dessiner chaque écran de l’app, sur les patterns d’Apple', 'prototyper le mouvement et le détail, puis rester dessus jusqu’à la sortie', 'dessiner les visuels que les gens gardent et partagent depuis l’app, et les graphismes autour', 'façonner l’image de DressYou, à l’écran et sur les réseaux'],
          y: ['expert·e en design d’interface mobile', `à l’aise en design graphique${S}: typo, mise en page, image`, 'tu prototypes avec des agents IA'],
          p: ['du travail mobile qui est sorti', `du travail graphique${S}: éditorial, affiches, campagnes`] },
      ],
      operations: [],
    },
    application: { t: 'candidature spontanée', l: `pas encore de poste pour toi${S}? dis-nous ce que tu ferais ici.` },
    bar: ['tu vises l’échelle mondiale', `tu travailles en autonomie${S}: tu vois ce qu’il faut faire et tu le fais avant qu’on te le demande`, 'tu vas au fond d’un métier et tu restes curieux·se de tout le domaine', 'tu livres chaque semaine, souvent chaque jour', `tu construis avec des agents IA chaque jour${S}: Claude Code, Codex et les autres`, `tu peux le montrer${S}: du travail livré, de l’open source, des hackathons, des compétitions`],
    sheet: { own: 'ce dont tu t’occuperas', who: 'qui tu es', proof: 'les preuves', barAll: 'l’exigence, pour chaque poste', bar: 'l’exigence', apply: 'postuler',
      applyText: 'envoie-nous un lien vers ton travail et quelques lignes sur ce que tu ferais ici.', write: 'nous écrire', subject: 'candidature', where: 'paris', close: 'fermer' },
  },
};

export const openIn = (lang: Lang, team: TeamKey) => TEAM_COPY[lang].jobs[team].filter((role) => TEAM_ONLINE && role.slug in OPEN);
// Every open role with its team, in the teams' order. Each has a page of its own (components/company/Role.astro).
export const rolesOf = (lang: Lang) => TEAM_KEYS.flatMap((team) => openIn(lang, team).map((role) => ({ team, role })));
export const rolePath = (role: Role) => `/team/${role.slug}`;
export const ROLE_PATHS = rolesOf('en').map(({ role }) => rolePath(role));
export const TEAM_PATHS = TEAM_ONLINE ? ['/team', ...ROLE_PATHS] : [];

// The manifesto: an article in chapters. Document pages keep their capitals.
export interface Chapter { id: string; title: string; kicker: string; lead: string; body: string[] }
export interface ManifestoCopy {
  meta: { title: string; description: string };
  eyebrow: [string, string, string]; title: string; stand: string; byline: string; cue: string;
  contents: string; time: string; chapters: Chapter[];
  pulls: { after: string; text: string; cite: string }[];
  plates: { after: string; fx: 'thread' | 'glyphs' | 'strings'; label: string; caption: string }[];
  silk: string; you: string;
  closing: { eyebrow: string; title: string; lines: string[]; sign: string; join: string };
}

export const MANIFESTO_COPY: Record<Lang, ManifestoCopy> = {
  en: {
    meta: { title: 'Manifesto: the internet wasn’t made for clothes · DressYou', description: 'Why we are building DressYou: we still shop for clothes as if we were reading about them. Six short chapters on returns, taste, people and style.' },
    eyebrow: ['manifesto', '6 chapters', '4 min read'],
    title: 'The internet wasn’t made for clothes.',
    stand: 'It was made for pages of text. We still shop for clothes as if we were reading about them. This is why we’re building DressYou.',
    byline: 'The DressYou team · December 2026', cue: 'read ↓', contents: 'contents', time: '4 min read',
    chapters: [
      { id: 'blogs', title: 'Made for blogs', kicker: 'the problem', lead: 'The web grew up around text. A page, a link, another page. Shops came later and borrowed the same shape: a grid of photos, a price, a button.',
        body: ['That works for a book. It doesn’t work for a jacket. You can’t feel the fabric. You can’t see how it falls on you. And the model in the photo isn’t built like you.', 'So we guess. We order two sizes and send one back. Sometimes both. Plenty of us have a return parcel waiting by the door right now.', 'That isn’t a shopping habit. It’s a design problem, and the whole industry learned to live with it.'] },
      { id: 'intelligence', title: 'Shop with intelligence', kicker: 'the idea', lead: 'You should know how an item looks on you before you pay for it. Not on a model. On you.',
        body: ['DressYou makes your digital twin from one photo. Bring an item from any online shop and you see it on you: its style, its colour next to your skin, the whole outfit.'] },
      { id: 'less', title: 'Less, but loved', kicker: 'the planet', lead: 'Every return travels twice. A lot of them never make it back to a shelf.',
        body: ['We’d rather you bought fewer things and kept all of them. It’s better for your wardrobe, for your money and for the planet.', 'Buying right the first time is the simplest way to waste less. You don’t have to change how you live. You just stop guessing.'] },
      { id: 'ocean', title: 'An ocean of clothes', kicker: 'the search', lead: 'There are millions of items online. You need maybe twenty.',
        body: ['Search only helps when you already know what you want, and most of the time you don’t. You know it when you see it.', 'We want DressYou to learn your taste from what you try, keep and skip. Then bring you the few items that feel like you, and leave the rest of the ocean where it is.'] },
      { id: 'people', title: 'Inspired by people', kicker: 'the people', lead: 'We find it in friends, in the street, in someone we follow, in a photo we saved three years ago and still think about.',
        body: ['That’s why DressYou feels more like a social app than a shop. You see what people like you wear, you try it on yourself, and you share what you find.'] },
      { id: 'identity', title: 'Style is identity', kicker: 'the point', lead: 'What you wear says who you are before you say a word.',
        body: ['It works like music. It’s personal, it changes with you, and it’s how you recognise your people from across a room.', 'We want DressYou to help you understand your style, then find the people who share it.'] },
    ],
    pulls: [{ after: 'intelligence', text: 'When you buy, you buy what you saw.', cite: 'chapter 02' }, { after: 'ocean', text: 'Nobody finds their style alone.', cite: 'chapter 05' }],
    plates: [
      { after: 'blogs', fx: 'thread', label: 'a thread crosses the dark and comes back', caption: 'every return travels twice.' },
      { after: 'ocean', fx: 'glyphs', label: 'a sea of sizes rolling like waves, one word lit: you', caption: 'millions of items. one that feels like you.' },
      { after: 'identity', fx: 'strings', label: 'strings that ring as the pointer crosses them', caption: 'style works like music. run your pointer across.' },
    ],
    silk: 'black silk in long folds under a moving light', you: 'you',
    closing: { eyebrow: 'in short', title: 'This is DressYou.', lines: ['A place where you see before you buy, buy less and better, and find your style and your people along the way.', `If it sounds like something that should exist, ${TEAM_ONLINE ? 'come build it with us' : 'join the waitlist'}.`], sign: 'The DressYou team', join: HIRING ? 'join the team →' : 'meet the team →' },
  },
  fr: {
    meta: { title: `Manifeste${S}: internet n’a pas été fait pour les vêtements · DressYou`, description: `Pourquoi on construit DressYou${S}: on achète encore des vêtements comme si on lisait à leur sujet. Six courts chapitres sur les retours, le goût, les gens et le style.` },
    eyebrow: ['manifeste', '6 chapitres', '4 min de lecture'],
    title: 'Internet n’a pas été fait pour les vêtements.',
    stand: 'Il a été fait pour des pages de texte. On achète encore des vêtements comme si on lisait à leur sujet. Voilà pourquoi on construit DressYou.',
    byline: 'L’équipe DressYou · décembre 2026', cue: 'lire ↓', contents: 'sommaire', time: '4 min de lecture',
    chapters: [
      { id: 'blogs', title: 'Fait pour les blogs', kicker: 'le problème', lead: `Le web a grandi autour du texte. Une page, un lien, une autre page. Les boutiques sont arrivées ensuite et ont repris la même forme${S}: une grille de photos, un prix, un bouton.`,
        body: ['Ça marche pour un livre. Pas pour une veste. Tu ne peux pas toucher la matière. Tu ne vois pas comment elle tombe sur toi. Et le mannequin de la photo n’a pas ta silhouette.', 'Alors on devine. On commande deux tailles et on en renvoie une. Parfois les deux. Beaucoup d’entre nous ont un colis de retour qui attend près de la porte en ce moment même.', 'Ce n’est pas une habitude d’achat. C’est un problème de conception, et toute l’industrie a appris à vivre avec.'] },
      { id: 'intelligence', title: 'Acheter avec intelligence', kicker: 'l’idée', lead: 'Tu devrais savoir à quoi ressemble un article sur toi avant de le payer. Pas sur un mannequin. Sur toi.',
        body: [`DressYou crée ton jumeau numérique à partir d’une seule photo. Apporte un article de n’importe quelle boutique en ligne et tu le vois sur toi${S}: son style, sa couleur à côté de ta peau, la tenue entière.`] },
      { id: 'less', title: 'Moins, mais aimé', kicker: 'la planète', lead: 'Chaque retour voyage deux fois. Beaucoup ne reviennent jamais en rayon.',
        body: ['On préfère que tu achètes moins et que tu gardes tout. C’est mieux pour ton dressing, pour ton argent et pour la planète.', 'Bien acheter du premier coup, c’est la façon la plus simple de moins gaspiller. Tu n’as pas à changer ta vie. Tu arrêtes juste de deviner.'] },
      { id: 'ocean', title: 'Un océan de vêtements', kicker: 'la recherche', lead: 'Il y a des millions d’articles en ligne. Il t’en faut peut-être vingt.',
        body: ['La recherche n’aide que si tu sais déjà ce que tu veux, et la plupart du temps, tu ne le sais pas. Tu le sais quand tu le vois.', 'On veut que DressYou apprenne tes goûts à partir de ce que tu essaies, gardes et passes. Puis qu’il t’apporte les quelques articles qui te ressemblent, et laisse le reste de l’océan où il est.'] },
      { id: 'people', title: 'Inspiré par les gens', kicker: 'les gens', lead: 'On le trouve chez nos amis, dans la rue, chez quelqu’un qu’on suit, dans une photo enregistrée il y a trois ans et à laquelle on pense encore.',
        body: ['C’est pour ça que DressYou ressemble plus à une app sociale qu’à une boutique. Tu vois ce que portent les gens comme toi, tu l’essaies sur toi, et tu partages ce que tu trouves.'] },
      { id: 'identity', title: 'Le style, c’est l’identité', kicker: 'l’essentiel', lead: 'Ce que tu portes dit qui tu es avant même que tu parles.',
        body: ['Ça marche comme la musique. C’est personnel, ça change avec toi, et c’est comme ça que tu reconnais les tiens de l’autre bout de la salle.', 'On veut que DressYou t’aide à comprendre ton style, puis à trouver les gens qui le partagent.'] },
    ],
    pulls: [{ after: 'intelligence', text: 'Quand tu achètes, tu achètes ce que tu as vu.', cite: 'chapitre 02' }, { after: 'ocean', text: 'Personne ne trouve son style seul.', cite: 'chapitre 05' }],
    plates: [
      { after: 'blogs', fx: 'thread', label: 'un fil traverse le noir et revient', caption: 'chaque retour voyage deux fois.' },
      { after: 'ocean', fx: 'glyphs', label: 'une mer de tailles qui roule comme des vagues, un seul mot allumé : toi'.replace(' :', `${S}:`), caption: 'des millions d’articles. un seul qui te ressemble.' },
      { after: 'identity', fx: 'strings', label: 'des cordes qui vibrent quand le pointeur les traverse', caption: 'le style marche comme la musique. passe ton pointeur dessus.' },
    ],
    silk: 'de la soie noire en longs plis sous une lumière qui bouge', you: 'toi',
    closing: { eyebrow: 'en bref', title: 'Voilà DressYou.', lines: ['Un endroit où tu vois avant d’acheter, où tu achètes moins et mieux, et où tu trouves ton style et les tiens en chemin.', `Si ça te semble devoir exister, ${TEAM_ONLINE ? 'viens le construire avec nous' : 'rejoins la liste d’attente'}.`], sign: 'L’équipe DressYou', join: HIRING ? 'rejoindre l’équipe →' : 'voir l’équipe →' },
  },
};
