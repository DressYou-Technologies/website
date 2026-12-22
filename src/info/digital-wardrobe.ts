import type { InfoPage } from './types.ts';

export const digitalWardrobe: InfoPage = {
  path: '/digital-wardrobe',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-m-plaid',
  share: ['look-m-plaid', 'look-w-olivenavy', 'look-m-rugby', 'look-w-blazer'],
  figure: { items: ['g-plaid-overshirt', 'g-pocket-tee', 'g-double-knee', 'g-suede-boots'], look: 'look-m-plaid' },
  steps: [['g-black-tee', 'g-suede-boots', 'g-double-knee'], ['g-plaid-overshirt'], ['g-plaid-overshirt', 'g-pocket-tee', 'g-double-knee', 'g-suede-boots'], ['look-m-plaid']],
  copy: {
    en: {
      title: 'Digital wardrobe: make outfits with what you own · DressYou',
      description: 'A digital wardrobe keeps the clothes you own on your phone, so you can make outfits and check a new item before you buy it. How to build one, step by step.',
      h1: 'A digital wardrobe for the clothes you own',
      answer: 'A digital wardrobe keeps a picture of each item you own on your phone, so you can put outfits together without emptying a drawer. In DressYou you add an item once, from its product page or a photo, then see it on your digital twin with the rest of your clothes.',
      sections: [
        { h: 'Build it in four steps', body: [{ steps: [
          ['Start with three items', 'A top, a bottom and a pair of shoes make a first outfit. Add the clothes you wear most, not all of them.'],
          ['Use the product page when you can', 'For something you bought online, share its page: the picture, the brand and the colour come with it. For the rest, take a photo.'],
          ['Put outfits together', 'Pick one item and choose what goes with it. See the result on your digital twin, and save the outfits you like.'],
          ['Check new items against it', 'Before you buy, try the new item on with clothes you already own.'],
        ] }] },
        { h: 'Why a few items go a long way', body: [
          'When every top goes with every bottom, outfits multiply. This is what you get before adding a jacket or changing shoes.',
          { table: { caption: 'Outfits from tops and bottoms that all go together', head: ['Tops', 'Bottoms', 'Outfits'], rows: [['3', '2', '6'], ['4', '3', '12'], ['5', '4', '20'], ['7', '4', '28']] } },
          'With five tops and four bottoms, one more bottom adds five outfits and one more top adds four. What you have the least of is what helps the most.',
        ] },
        { h: 'Before you buy something new', body: [
          'Ask two questions. Does it go with at least three things you own? Do you already have something that does the same job? A digital wardrobe answers both in one look, and [virtual try-on](/virtual-try-on) shows you the outfit.',
          'If you want a second opinion, the [AI stylist](/ai-stylist) answers from the same wardrobe.',
        ] },
      ],
      faq: [
        ['Do I have to photograph all my clothes?', 'No. An item bought online comes in from its product page. A photo is for what you cannot find online any more.'],
        ['Does it work without a digital twin?', 'Yes. You can keep your clothes and your outfits without one. You need a digital twin only to see an outfit on you.'],
        ['Can other people see my wardrobe?', 'No. Someone else sees an item only when you choose to show it.'],
        ['Can I take my data with me?', 'Yes. You can download everything your account holds, erase your data and keep the account, or delete the account, in the app.'],
      ],
    },
    fr: {
      title: 'Dressing virtuel : crée des tenues avec tes vêtements · DressYou',
      description: 'Un dressing virtuel garde tes vêtements dans ton téléphone, pour créer des tenues et vérifier un article avant de l’acheter. Comment faire le tien.',
      h1: 'Un dressing virtuel avec tes vêtements',
      answer: 'Un dressing virtuel garde une image de chacun de tes vêtements dans ton téléphone, pour composer des tenues sans vider les tiroirs. Dans DressYou, tu ajoutes un vêtement une fois, avec sa page produit ou une photo, puis tu le vois sur ton jumeau numérique avec le reste de tes affaires.',
      sections: [
        { h: 'Le créer en quatre étapes', body: [{ steps: [
          ['Commence par trois vêtements', 'Un haut, un bas et une paire de chaussures font une première tenue. Ajoute ce que tu portes le plus, pas tout.'],
          ['Utilise la page produit si tu peux', 'Pour un vêtement acheté en ligne, partage sa page : l’image, la marque et la couleur viennent avec. Pour le reste, prends une photo.'],
          ['Compose des tenues', 'Choisis un vêtement, puis ce qui va avec. Vois le résultat sur ton jumeau numérique, et enregistre les tenues qui te plaisent.'],
          ['Compare avant d’acheter', 'Essaie le nouvel article avec des vêtements que tu as déjà.'],
        ] }] },
        { h: 'Pourquoi peu de vêtements suffisent', body: [
          'Quand chaque haut va avec chaque bas, les tenues se multiplient. Voilà ce que ça donne, sans compter les vestes ni les chaussures.',
          { table: { caption: 'Tenues possibles quand tous les hauts vont avec tous les bas', head: ['Hauts', 'Bas', 'Tenues'], rows: [['3', '2', '6'], ['4', '3', '12'], ['5', '4', '20'], ['7', '4', '28']] } },
          'Avec cinq hauts et quatre bas, un bas de plus ajoute cinq tenues et un haut de plus en ajoute quatre. Ce que tu as en plus petit nombre est ce qui aide le plus.',
        ] },
        { h: 'Avant d’acheter un nouvel article', body: [
          'Pose-toi deux questions. Est-ce qu’il va avec au moins trois de tes vêtements ? Est-ce que tu as déjà quelque chose qui remplit le même rôle ? Un dressing virtuel répond aux deux d’un coup d’œil, et l’[essayage virtuel](/virtual-try-on) te montre la tenue.',
          'Pour un second avis, le [styliste IA](/ai-stylist) répond à partir du même dressing.',
        ] },
      ],
      faq: [
        ['Est-ce que je dois photographier tous mes vêtements ?', 'Non. Un vêtement acheté en ligne arrive avec sa page produit. La photo sert à ce que tu ne trouves plus en ligne.'],
        ['Ça marche sans jumeau numérique ?', 'Oui. Tu peux garder tes vêtements et tes tenues sans. Il te faut un jumeau numérique seulement pour voir une tenue sur toi.'],
        ['Est-ce que les autres voient mon dressing ?', 'Non. Une autre personne ne voit un vêtement que si tu choisis de le montrer.'],
        ['Est-ce que je peux récupérer mes données ?', 'Oui. Tu peux télécharger tout ce que contient ton compte, effacer tes données en gardant le compte, ou supprimer le compte, dans l’app.'],
      ],
    },
  },
};
