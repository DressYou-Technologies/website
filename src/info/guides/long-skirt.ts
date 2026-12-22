import type { InfoPage } from '../types.ts';

export const longSkirt: InfoPage = {
  path: '/guides/what-to-wear-with-a-long-skirt',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'feed-w-shirt',
  share: ['feed-w-shirt', 'feed-w-terrace', 'render-w-shirt'],
  figure: { outfits: [
    ['g-white-oxford-shirt', 'g-black-satin-skirt', 'g-brown-loafers'],
    ['g-grey-crewneck', 'g-black-satin-skirt', 'g-white-sneakers'],
    ['g-taupe-sweater', 'g-black-satin-skirt', 'g-brown-boots'],
    ['g-black-tee', 'g-black-satin-skirt', 'g-navy-overshirt'],
    ['g-white-tank', 'g-black-satin-skirt', 'g-trench'],
  ] },
  copy: {
    en: {
      title: 'What to wear with a long skirt: 5 outfits · DressYou',
      description: 'What to wear with a long skirt: which tops, shoes and coats work, by fabric and by season, with five outfits made from the same black satin skirt.',
      h1: 'What to wear with a long skirt',
      answer: 'Keep the top short, or tuck it in, so the skirt keeps its line. A shirt, a short jumper or a plain T-shirt all work. Then let the shoes set the tone: trainers for the day, loafers for work, boots when it is cold. Over it, wear a jacket that stops at the hips or a long coat.',
      captions: ['For work', 'For the weekend', 'When it is cold', 'For an evening walk', 'For a day that starts cool'],
      sections: [
        { h: 'Five outfits, one skirt', body: [
          { facts: [
            ['For work', 'White oxford shirt, tucked in, with brown loafers'],
            ['For the weekend', 'Grey jumper, front tucked in, with white trainers'],
            ['When it is cold', 'Taupe roll neck jumper with tall brown boots, which close the gap under the skirt'],
            ['For an evening walk', 'Black T-shirt, with a navy overshirt left open'],
            ['For a day that starts cool', 'White tank top, with a long trench coat'],
          ] },
        ] },
        { h: 'Which top, by fabric', body: [
          { table: { caption: 'Tops that go with each kind of long skirt', stack: true, head: ['The skirt', 'What goes with it'], rows: [
            ['Satin', 'Something matt: a wool jumper, a cotton shirt, a plain T-shirt'],
            ['Denim', 'A white shirt, a striped top or a fine black jumper'],
            ['Pleated', 'A plain, close-fitting top, so the pleats do the talking'],
            ['Knit', 'A shirt under a short jumper, or a jumper in the same colour'],
            ['Linen or cotton', 'A tank top, a T-shirt or a linen shirt tied at the waist'],
          ] } },
        ] },
        { h: 'Which shoes', body: [
          { facts: [
            ['Trainers', 'Plain and low, in white or black. They make satin look less dressed up'],
            ['Loafers or ballet flats', 'For work, with a tucked-in shirt'],
            ['Ankle boots', 'Best when the skirt covers the top of the boot'],
            ['Tall boots', 'For winter, under any skirt that reaches them'],
            ['Sandals or heels', 'For summer and for the evening'],
          ] },
        ] },
        { h: 'In winter', body: [
          'Wear thick tights or thermal leggings under the skirt: nobody sees them. Add tall boots and a wool jumper, and a coat that is either short or nearly as long as the skirt. A coat that stops halfway cuts the outfit in two.',
          'For the rest of the layers, see [what to wear by temperature](/guides/what-to-wear-by-temperature).',
        ] },
        { h: 'See it with your own tops', body: [
          'A long skirt depends on the top you already have. With [virtual try-on](/virtual-try-on), paste the link of the skirt and see it with the jumpers, the shoes and the coat in your [digital wardrobe](/digital-wardrobe).',
        ] },
      ],
      faq: [
        ['Which top goes with a long satin skirt?', 'Something matt, such as a wool jumper, a cotton shirt or a plain T-shirt. The contrast makes the satin stand out.'],
        ['Can I wear trainers with a long skirt?', 'Yes. Choose plain, low ones, with a T-shirt or a short jumper.'],
        ['Which coat goes over a long skirt?', 'A jacket that stops at the hips, or a long coat that covers most of the skirt.'],
        ['Can I wear a long skirt to work?', 'Yes. With a tucked-in shirt and loafers, it is dressy enough for most offices.'],
      ],
    },
    fr: {
      title: 'Que porter avec une jupe longue : 5 tenues · DressYou',
      description: 'Que porter avec une jupe longue : quels hauts, quelles chaussures et quel manteau, selon la matière et la saison, avec cinq tenues autour de la même jupe.',
      h1: 'Que porter avec une jupe longue',
      answer: 'Choisis un haut court, ou rentre-le, pour que la jupe garde sa ligne. Une chemise, un pull court ou un t-shirt uni conviennent. Les chaussures donnent le ton : baskets la journée, mocassins au travail, bottes quand il fait froid. Par-dessus, une veste qui s’arrête aux hanches ou un long manteau.',
      captions: ['Au travail', 'Le week-end', 'Quand il fait froid', 'Pour sortir le soir', 'Quand la matinée est fraîche'],
      sections: [
        { h: 'Cinq tenues, une jupe', body: [
          { facts: [
            ['Au travail', 'Chemise oxford blanche rentrée, avec des mocassins marron'],
            ['Le week-end', 'Pull gris rentré devant, avec des baskets blanches'],
            ['Quand il fait froid', 'Pull taupe à col roulé, avec des bottes hautes marron qui couvrent la jambe sous la jupe'],
            ['Pour sortir le soir', 'T-shirt noir, avec une surchemise bleu marine ouverte'],
            ['Quand la matinée est fraîche', 'Débardeur blanc, avec un long trench'],
          ] },
        ] },
        { h: 'Quel haut, selon la matière', body: [
          { table: { caption: 'Les hauts qui vont avec chaque jupe longue', stack: true, head: ['La jupe', 'Ce qui va avec'], rows: [
            ['En satin', 'Une matière mate : un pull en laine, une chemise en coton, un t-shirt uni'],
            ['En jean', 'Une chemise blanche, une marinière ou un pull noir fin'],
            ['Plissée', 'Un haut uni et près du corps, pour laisser parler les plis'],
            ['En maille', 'Une chemise sous un pull court, ou un pull de la même couleur'],
            ['En lin ou en coton', 'Un débardeur, un t-shirt ou une chemise en lin nouée à la taille'],
          ] } },
        ] },
        { h: 'Quelles chaussures', body: [
          { facts: [
            ['Baskets', 'Unies et basses, blanches ou noires. Elles rendent le satin moins habillé'],
            ['Mocassins ou ballerines', 'Au travail, avec une chemise rentrée'],
            ['Bottines', 'L’idéal, c’est que la jupe couvre le haut de la bottine'],
            ['Bottes hautes', 'En hiver, sous toute jupe qui les rejoint'],
            ['Sandales ou talons', 'L’été et le soir'],
          ] },
        ] },
        { h: 'En hiver', body: [
          'Mets un collant épais ou un legging thermique sous la jupe : personne ne le voit. Ajoute des bottes hautes et un pull en laine, et un manteau court ou presque aussi long que la jupe. Un manteau qui s’arrête au milieu coupe la tenue en deux.',
          'Pour les autres couches, regarde [comment s’habiller selon la température](/guides/what-to-wear-by-temperature).',
        ] },
        { h: 'Vois-la avec tes propres hauts', body: [
          'Une jupe longue dépend du haut que tu as déjà. Avec l’[essayage virtuel](/virtual-try-on), colle le lien de la jupe et vois-la avec les pulls, les chaussures et le manteau de ton [dressing virtuel](/digital-wardrobe).',
        ] },
      ],
      faq: [
        ['Quel haut avec une jupe longue en satin ?', 'Une matière mate, comme un pull en laine, une chemise en coton ou un t-shirt uni. Le contraste fait ressortir le satin.'],
        ['Est-ce qu’on peut porter des baskets avec une jupe longue ?', 'Oui. Prends-les unies et basses, avec un t-shirt ou un pull court.'],
        ['Quel manteau avec une jupe longue ?', 'Une veste qui s’arrête aux hanches, ou un long manteau qui couvre presque toute la jupe.'],
        ['Est-ce qu’on peut porter une jupe longue au travail ?', 'Oui. Avec une chemise rentrée et des mocassins, elle est assez habillée pour la plupart des bureaux.'],
      ],
    },
  },
};
