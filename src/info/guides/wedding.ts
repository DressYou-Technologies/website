import type { InfoPage } from '../types.ts';

export const wedding: InfoPage = {
  path: '/guides/what-to-wear-to-a-wedding',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-w-magenta',
  share: ['look-w-magenta', 'look-m-pinstripe', 'look-w-navyslip', 'look-w-crochet'],
  figure: { looks: ['look-w-magenta', 'look-m-pinstripe', 'look-w-navyslip', 'look-w-crochet'] },
  copy: {
    en: {
      title: 'What to wear to a wedding as a guest · DressYou',
      description: 'What to wear to a wedding as a guest: what each dress code means, what to leave to the couple, and how to choose for a church, a garden or the evening.',
      h1: 'What to wear to a wedding as a guest',
      answer: 'Start from the dress code on the invitation. If there is none, dress as for a cocktail party: a dress to the knee or longer, a dressy jumpsuit, or a dark suit. Leave white to the couple, choose shoes you can stand in for hours, and take a layer for the evening.',
      captions: ['Midi dress and heels', 'Suit, no tie', 'Slip dress for the evening', 'Knit dress and boots, in winter'],
      sections: [
        { h: 'What each dress code means', body: [
          { table: { caption: 'Wedding dress codes and what to wear', stack: true, head: ['On the invitation', 'What to wear'], rows: [
            ['Black tie', 'An evening dress, usually long, or a dinner jacket with a black bow tie'],
            ['Black tie optional, or formal', 'A long or dressy midi dress, or a dark suit with a tie'],
            ['Cocktail', 'A dress to the knee or the calf, a dressy jumpsuit, or a dark suit, with or without a tie'],
            ['Smart casual', 'A simple dress, a skirt or trousers with a neat top, or chinos with a blazer. No jeans, no sports shoes'],
            ['Nothing written', 'Dress as for cocktail: it is the safest choice'],
          ] } },
        ] },
        { h: 'What to leave out', body: [
          { list: [
            'White, ivory and very pale shades. In most Western weddings they belong to the couple.',
            'The colour of the wedding party, if you know it.',
            'Shoes you have never worn. Break them in at home first.',
            'Anything you cannot sit, eat and dance in for ten hours.',
          ] },
          'Customs change with the family. At many Indian and Chinese weddings, red is the bride’s colour. When you are not sure, ask the couple or someone close to them.',
        ] },
        { h: 'Choose for the place and the season', body: [
          { facts: [
            ['In a garden or on grass', 'Flat shoes, block heels or wedges. Thin heels sink'],
            ['In a church, a mosque or a synagogue', 'Covered shoulders, and a scarf in your bag in case the head should be covered'],
            ['By the sea', 'Light fabrics that hold their place in the wind, and sandals with a strap'],
            ['In winter', 'A long knit or velvet dress with boots, or a wool suit. A long coat over it'],
            ['After dark', 'A blazer, a shawl or a fine knit. Even in July, evenings outside get cold'],
          ] },
        ] },
        { h: 'Try it on with everything else', body: [
          'A dress is easier to judge with its shoes, its bag and its coat. With [virtual try-on](/virtual-try-on), you see the item from the shop with the shoes and the jacket you already own, before you order.',
          'Torn between two looks? Send a poll of up to four to friends who are going too. Order early enough to send a size back: [here is how to find yours](/size-recommendation).',
        ] },
      ],
      faq: [
        ['Can I wear black to a wedding?', 'Yes, at most weddings today. Choose a fabric with some shine, or add colour with shoes or jewellery. Some families keep black for mourning, so ask if you are not sure.'],
        ['Can I wear trousers to a wedding?', 'Yes. Wide trousers in a fabric that falls well, with a satin top, or a trouser suit, are as dressy as a dress.'],
        ['Do I need a tie?', 'For black tie, a bow tie. For a formal wedding, a tie. For cocktail, it is up to you. Take one in your pocket: it is easier to take off than to find.'],
        ['Can I wear the same outfit to two weddings?', 'Yes. Change the shoes, the jewellery and the jacket, and it is another outfit.'],
      ],
    },
    fr: {
      title: 'Comment s’habiller pour un mariage en tant qu’invité · DressYou',
      description: 'Comment s’habiller pour un mariage quand on est invité : ce que veut dire chaque dress code, ce qu’on laisse aux mariés, et quoi choisir selon le lieu.',
      h1: 'Comment s’habiller pour un mariage',
      answer: 'Pars du dress code de l’invitation. S’il n’y en a pas, habille-toi comme pour un cocktail : une robe au genou ou plus longue, une combinaison habillée, ou un costume sombre. Laisse le blanc aux mariés, choisis des chaussures dans lesquelles tu tiens des heures, et prends une veste pour le soir.',
      captions: ['Robe mi-longue et talons', 'Costume, sans cravate', 'Robe nuisette pour le soir', 'Robe en maille et bottes, en hiver'],
      sections: [
        { h: 'Ce que veut dire chaque dress code', body: [
          { table: { caption: 'Les dress codes de mariage et quoi porter', stack: true, head: ['Sur l’invitation', 'Quoi porter'], rows: [
            ['Cravate noire, ou black tie', 'Une robe du soir, souvent longue, ou un smoking avec un nœud papillon noir'],
            ['Tenue de soirée', 'Une robe longue ou mi-longue habillée, ou un costume sombre avec une cravate'],
            ['Tenue de cocktail', 'Une robe au genou ou au mollet, une combinaison habillée, ou un costume sombre, avec ou sans cravate'],
            ['Tenue champêtre', 'Une robe légère, ou un costume clair en lin ou en coton, avec des chaussures qui tiennent sur l’herbe'],
            ['Tenue de ville', 'Une robe simple, une jupe ou un pantalon avec un joli haut, ou un chino avec un blazer. Pas de jean ni de chaussures de sport'],
            ['Rien d’écrit', 'Comme pour un cocktail : c’est le choix le plus sûr'],
          ] } },
        ] },
        { h: 'Ce qu’on évite', body: [
          { list: [
            'Le blanc, l’ivoire et les teintes très pâles. Dans la plupart des mariages occidentaux, ils sont pour les mariés.',
            'La couleur du cortège, si tu la connais.',
            'Des chaussures jamais portées. Fais-les d’abord à la maison.',
            'Une tenue dans laquelle tu ne peux pas t’asseoir, manger et danser pendant dix heures.',
          ] },
          'Les usages changent d’une famille à l’autre. Dans beaucoup de mariages indiens et chinois, le rouge est la couleur de la mariée. Dans le doute, demande aux mariés ou à un proche.',
        ] },
        { h: 'Choisis selon le lieu et la saison', body: [
          { facts: [
            ['Dans un jardin, sur l’herbe', 'Des chaussures plates, des talons larges ou des compensées. Les talons fins s’enfoncent'],
            ['À l’église, à la mosquée ou à la synagogue', 'Les épaules couvertes, et un foulard dans le sac au cas où il faudrait se couvrir la tête'],
            ['Au bord de la mer', 'Des tissus légers qui tiennent dans le vent, et des sandales à bride'],
            ['En hiver', 'Une robe longue en maille ou en velours avec des bottes, ou un costume en laine. Un long manteau par-dessus'],
            ['De la mairie au dîner', 'La même tenue toute la journée : change les chaussures et ajoute une veste le soir. Même en juillet, il fait frais dehors'],
          ] },
        ] },
        { h: 'Essaie la tenue entière', body: [
          'Une robe se juge mieux avec ses chaussures, son sac et son manteau. Avec l’[essayage virtuel](/virtual-try-on), tu vois l’article de la boutique avec les chaussures et la veste que tu as déjà, avant de commander.',
          'Tu hésites entre deux looks ? Envoie un sondage de quatre looks au plus aux amis qui y vont aussi. Commande assez tôt pour pouvoir échanger une taille : [voici comment trouver la tienne](/size-recommendation).',
        ] },
      ],
      faq: [
        ['Est-ce qu’on peut porter du noir à un mariage ?', 'Oui, dans la plupart des mariages aujourd’hui. Choisis un tissu avec un peu de brillant, ou ajoute de la couleur avec les chaussures ou les bijoux. Certaines familles gardent le noir pour le deuil, alors demande si tu as un doute.'],
        ['Est-ce qu’on peut venir en pantalon ?', 'Oui. Un pantalon large dans un tissu fluide avec un haut en satin, ou un tailleur-pantalon, est aussi habillé qu’une robe.'],
        ['Est-ce qu’il faut une cravate ?', 'Pour une cravate noire, un nœud papillon. Pour une tenue de soirée, une cravate. Pour un cocktail, c’est toi qui vois. Glisses-en une dans ta poche : elle s’enlève plus vite qu’elle ne se trouve.'],
        ['Est-ce que je peux porter la même tenue à deux mariages ?', 'Oui. Change les chaussures, les bijoux et la veste, et c’est une autre tenue.'],
      ],
    },
  },
};
