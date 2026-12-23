import { COMPANY, LINKS } from '../data/site.ts';
import { TEAM_ONLINE } from '../i18n/company.ts';
import type { InfoPage } from './types.ts';

// The page that says who DressYou is, for people, journalists and answer engines. One description, reused word for word
// everywhere else the company is listed (search plan, step 10).
export const about: InfoPage = {
  path: '/about',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-w-cornflower',
  share: ['look-w-cornflower', 'look-m-plaid', 'look-w-trench', 'look-m-embroidered', 'look-w-cardigan'],
  figure: { looks: ['look-w-cornflower', 'look-m-plaid', 'look-w-trench', 'look-m-embroidered', 'look-w-cardigan'] },
  copy: {
    en: {
      title: 'What is DressYou? The fashion app and the company',
      description: 'DressYou is a social fashion app from Paris, with virtual try-on and an AI stylist. What the app does, who makes it, key facts and press information.',
      h1: 'What is DressYou?',
      answer: 'DressYou is a social fashion app from Paris, with virtual try-on and an AI stylist. One photo makes your digital twin, and you see clothes from online shops on it before you buy. The app also keeps your wardrobe, lets friends vote on your looks, and has a feed of real outfits.',
      sections: [
        { h: 'Key facts', body: [{ facts: [
          ['What it is', 'A social fashion app with virtual try-on and an AI stylist'],
          ['Made by', `${COMPANY.legalName}, a French company (SAS) founded in August 2026`],
          ['Based in', '47 rue Vivienne, 75002 Paris, France'],
          ['Status', 'Not out yet, with a waitlist on this site'],
          ['Platform', 'iPhone first'],
          ['Languages', 'French and English'],
          ['Price', 'Free'],
          ['Age', '18 and over'],
          ['Official website', 'dressyouapp.com'],
        ] }] },
        { h: 'What you can do with it', body: [{ list: [
          'See clothes from online shops on you with [virtual try-on](/virtual-try-on).',
          'Get a [size answer](/size-recommendation) for each item, apart from the picture.',
          'Keep the clothes you own in a [digital wardrobe](/digital-wardrobe) and make outfits.',
          'Ask an [AI stylist](/ai-stylist) that answers from that wardrobe.',
          'Send friends a poll of up to four looks, and follow people whose style you like.',
        ] }] },
        { h: 'What is different about it', body: [
          'The look and the size are two separate answers. The picture shows whether you like an item on you. The size answer is worked out from the item’s size chart and the clothes you own, and is never read from the picture.',
          'There is no catalogue. You bring a link from the shop you like, and you buy from that shop, on its own page. Nobody can pay to appear in the app’s suggestions.',
          'The feed is made of real photos. Try-on pictures are never posted there.',
        ] },
        { h: 'The company', body: [
          `${COMPANY.legalName} is registered in Paris (RCS ${COMPANY.siren}). The [manifesto](/manifesto) says why DressYou exists${TEAM_ONLINE ? ', and the [team page](/team) presents its five teams' : ''}.`,
        ] },
        { h: 'For the press', body: [
          'These descriptions can be reused as they are.',
          { facts: [
            ['In one line', 'DressYou is a social fashion app with virtual try-on and an AI stylist.'],
            ['In short', 'DressYou is a social fashion app from Paris. One photo makes your digital twin, and you see clothes from online shops on it before you buy. The size answer is separate, worked out from the shop’s size chart and the clothes you own. The app also keeps your wardrobe, includes an AI stylist, and lets friends vote on your looks.'],
          ] },
          `For questions, pictures or an interview, write to [${LINKS.email}](mailto:${LINKS.email}). [Download the logo](/icon-512.png). The name is written DressYou, in one word, with a capital D and a capital Y.`,
        ] },
      ],
      faq: [
        ['Who makes DressYou?', `${COMPANY.legalName}, a French company based at 47 rue Vivienne in Paris.`],
        ['Where can I download it?', 'The app is not out yet. When it is, the App Store link will be on dressyouapp.com, the official website.'],
        ['Is DressYou on Android?', 'Not at first. The first version is for iPhone.'],
        ['Does DressYou sell clothes?', 'No. You buy from the shop, on the shop’s own page.'],
        ['Is DressYou free?', 'DressYou is free.'],
      ],
    },
    fr: {
      title: 'C’est quoi, DressYou ? L’app mode et l’entreprise',
      description: 'DressYou est une app mode sociale conçue à Paris, avec essayage virtuel et styliste IA. Ce que fait l’app, qui la crée, les faits clés et les infos presse.',
      h1: 'C’est quoi, DressYou ?',
      answer: 'DressYou est une app mode sociale conçue à Paris, avec essayage virtuel et styliste IA. Une photo crée ton jumeau numérique, et tu y vois les vêtements des boutiques en ligne avant d’acheter. L’app garde aussi ton dressing, laisse tes amis voter pour tes looks et propose un fil de vraies tenues.',
      sections: [
        { h: 'Les faits clés', body: [{ facts: [
          ['Ce que c’est', 'Une app mode sociale avec essayage virtuel et styliste IA'],
          ['Créée par', `${COMPANY.legalName}, une entreprise française (SAS) fondée en août 2026`],
          ['Adresse', '47 rue Vivienne, 75002 Paris, France'],
          ['Statut', 'Pas encore sortie, avec une liste d’attente sur ce site'],
          ['Plateforme', 'iPhone d’abord'],
          ['Langues', 'Français et anglais'],
          ['Prix', 'Gratuit'],
          ['Âge', '18 ans et plus'],
          ['Site officiel', 'dressyouapp.com'],
        ] }] },
        { h: 'Ce que tu peux faire avec', body: [{ list: [
          'Voir sur toi les vêtements des boutiques en ligne avec l’[essayage virtuel](/virtual-try-on).',
          'Avoir une [recommandation de taille](/size-recommendation) pour chaque article, à part de l’image.',
          'Garder tes vêtements dans un [dressing virtuel](/digital-wardrobe) et créer des tenues.',
          'Demander à un [styliste IA](/ai-stylist) qui répond à partir de ce dressing.',
          'Envoyer à tes amis un sondage de quatre looks au plus, et suivre des personnes dont tu aimes le style.',
        ] }] },
        { h: 'Ce qui change', body: [
          'Le style et la taille sont deux réponses séparées. L’image montre si un article te plaît sur toi. La recommandation de taille se calcule avec le guide des tailles de l’article et les vêtements que tu as, et ne se lit jamais sur l’image.',
          'Il n’y a pas de catalogue. Tu apportes le lien de la boutique que tu aimes, et tu achètes dans cette boutique, sur sa propre page. Personne ne peut payer pour apparaître dans les suggestions de l’app.',
          'Le fil est fait de vraies photos. Les images d’essayage n’y sont jamais publiées.',
        ] },
        { h: 'L’entreprise', body: [
          `${COMPANY.legalName} est immatriculée à Paris (RCS ${COMPANY.siren}). Le [manifeste](/manifesto) dit pourquoi DressYou existe${TEAM_ONLINE ? ', et la [page équipe](/team) présente ses cinq équipes' : ''}.`,
        ] },
        { h: 'Pour la presse', body: [
          'Ces descriptions peuvent être reprises telles quelles.',
          { facts: [
            ['En une ligne', 'DressYou est une app mode sociale avec essayage virtuel et styliste IA.'],
            ['En bref', 'DressYou est une app mode sociale conçue à Paris. Une photo crée un jumeau numérique, sur lequel on voit les vêtements des boutiques en ligne avant d’acheter. La recommandation de taille est séparée, calculée avec le guide des tailles de la boutique et les vêtements que l’on a déjà. L’app garde aussi le dressing, comprend un styliste IA et permet de faire voter ses amis.'],
          ] },
          `Pour une question, des images ou une interview, écris à [${LINKS.email}](mailto:${LINKS.email}). [Télécharge le logo](/icon-512.png). Le nom s’écrit DressYou, en un mot, avec un D et un Y majuscules.`,
        ] },
      ],
      faq: [
        ['Qui crée DressYou ?', `${COMPANY.legalName}, une entreprise française installée au 47 rue Vivienne à Paris.`],
        ['Où télécharger l’app ?', 'L’app n’est pas encore sortie. À sa sortie, le lien vers l’App Store sera sur dressyouapp.com, le site officiel.'],
        ['Est-ce que DressYou est sur Android ?', 'Pas au début. La première version est pour iPhone.'],
        ['Est-ce que DressYou vend des vêtements ?', 'Non. Tu achètes dans la boutique, sur sa propre page.'],
        ['Est-ce que DressYou est gratuit ?', 'DressYou est gratuit.'],
      ],
    },
  },
};
