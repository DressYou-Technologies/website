import type { InfoPage } from '../types.ts';

export const packing: InfoPage = {
  path: '/guides/what-to-pack-for-a-week',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-w-suede',
  share: ['g-navy-raincoat', 'g-green-jumper', 'g-striped-shirt', 'g-brown-cords', 'g-blue-jeans', 'g-canvas-trainers'],
  figure: { items: [
    'g-striped-top', 'g-pocket-tee', 'g-striped-shirt', 'g-navy-polo', 'g-blue-jeans', 'g-brown-cords',
    'g-black-trousers', 'g-green-jumper', 'g-suede-jacket', 'g-navy-raincoat', 'g-canvas-trainers', 'g-patent-loafers',
  ] },
  copy: {
    en: {
      title: 'What to pack for a week: 12 items, 12 outfits · DressYou',
      description: 'A packing list for a week with 12 items that make 12 outfits: four tops, three bottoms, three layers and two pairs of shoes, with an outfit for each day.',
      h1: 'What to pack for a week: 12 items, 12 outfits',
      answer: 'Pack four tops, three bottoms, three layers and two pairs of shoes, in colours that all go together. Four tops and three bottoms make twelve outfits, more than a week needs. Wear the heaviest items to travel, and the rest fits in a cabin bag.',
      sections: [
        { h: 'The list', body: [
          { facts: [
            ['Four tops', 'Long-sleeved striped top, light blue T-shirt, blue striped shirt, navy knit polo'],
            ['Three bottoms', 'Blue jeans, brown corduroy trousers, black trousers'],
            ['Three layers', 'Green jumper, suede jacket, navy raincoat'],
            ['Two pairs of shoes', 'Canvas trainers to walk in, loafers for the evening'],
            ['The rest', 'Underwear and socks for each day, something to sleep in, a swimsuit if there is water'],
          ] },
        ] },
        { h: 'Why it makes twelve outfits', body: [
          'Each of the four tops goes with each of the three bottoms: 4 times 3 is 12. The layers and the shoes come on top, so you never wear the same thing twice.',
          'Colour does the work. Navy, light blue, brown, green and black all go together, so no item waits for the only other one it matches. If you want a stronger colour, bring it in one item, such as a shirt, that still goes with all three bottoms.',
        ] },
        { h: 'Seven days, seven outfits', body: [
          { table: { caption: 'One outfit a day from the same twelve items', stack: true, head: ['Day', 'Outfit'], rows: [
            ['Day 1, on the way', 'Striped top, green jumper, blue jeans, navy raincoat, canvas trainers'],
            ['Day 2', 'Blue striped shirt, brown trousers, loafers'],
            ['Day 3', 'Light blue T-shirt, black trousers, suede jacket, canvas trainers'],
            ['Day 4', 'Navy knit polo, blue jeans, loafers'],
            ['Day 5', 'Striped top, brown trousers, suede jacket, canvas trainers'],
            ['Day 6, dinner out', 'Blue striped shirt, black trousers, loafers'],
            ['Day 7, on the way back', 'Light blue T-shirt, green jumper, blue jeans, navy raincoat, canvas trainers'],
          ] } },
        ] },
        { h: 'Change it for the weather', body: [
          { facts: [
            ['Somewhere hot', 'Swap the jumper and the jeans for shorts or a skirt and a linen shirt, and the loafers for sandals'],
            ['Somewhere cold', 'Swap the raincoat for a wool or padded coat, the T-shirt for a thermal one, and the loafers for boots'],
            ['A city in spring or autumn', 'Keep the list as it is'],
          ] },
          'Not sure what the forecast calls for? See [what to wear by temperature](/guides/what-to-wear-by-temperature).',
        ] },
        { h: 'Pack it so it stays neat', body: [
          { list: [
            'Shoes first, at the wheel end of the case, with socks inside them.',
            'Roll T-shirts, jeans and jumpers.',
            'Fold shirts and lay them flat on top.',
            'Wear the jeans, the trainers, the jumper and the raincoat to travel.',
          ] },
        ] },
        { h: 'Try the outfits before you close the case', body: [
          'If your clothes are in your [digital wardrobe](/digital-wardrobe), you can put the seven outfits together on your phone, see them on [your digital twin](/virtual-try-on) and save them. What appears in no outfit stays at home.',
        ] },
      ],
      faq: [
        ['How many tops do I need for a week?', 'Four, if you can wash one or two on the way. If you cannot, take six or seven light ones and keep the three bottoms.'],
        ['How many pairs of shoes should I take?', 'Two: one to walk in and one for the evening. Wear the bulkier pair to travel.'],
        ['What should I wear on the plane?', 'The heaviest items: jeans, trainers, jumper and raincoat. You stay warm on board and the case closes.'],
        ['Does the list work for ten days?', 'Yes, with one wash. Twelve outfits are still more than ten days.'],
      ],
    },
    fr: {
      title: 'Que mettre dans sa valise pour une semaine · DressYou',
      description: 'Que mettre dans sa valise pour une semaine : 12 vêtements qui font 12 tenues. Quatre hauts, trois bas, trois couches, deux paires de chaussures.',
      h1: 'Que mettre dans sa valise pour une semaine',
      answer: 'Prends quatre hauts, trois bas, trois couches et deux paires de chaussures, dans des couleurs qui vont toutes ensemble. Quatre hauts et trois bas font douze tenues, plus qu’il n’en faut pour une semaine. Porte le plus lourd pour voyager, et le reste tient dans un bagage cabine.',
      sections: [
        { h: 'La liste', body: [
          { facts: [
            ['Quatre hauts', 'Marinière à manches longues, t-shirt bleu clair, chemise à rayures bleues, polo en maille bleu marine'],
            ['Trois bas', 'Jean bleu, pantalon en velours marron, pantalon noir'],
            ['Trois couches', 'Pull vert, blouson en daim, imperméable bleu marine'],
            ['Deux paires de chaussures', 'Des baskets en toile pour marcher, des mocassins pour le soir'],
            ['Le reste', 'Des sous-vêtements et des chaussettes pour chaque jour, de quoi dormir, un maillot s’il y a de l’eau'],
          ] },
        ] },
        { h: 'Pourquoi ça fait douze tenues', body: [
          'Chacun des quatre hauts va avec chacun des trois bas : 4 fois 3 font 12. Les couches et les chaussures s’ajoutent, alors tu ne portes jamais deux fois la même chose.',
          'C’est la couleur qui fait le travail. Bleu marine, bleu clair, marron, vert et noir vont tous ensemble, donc aucun vêtement n’attend le seul autre qui lui va. Si tu veux une couleur plus vive, mets-la dans un seul vêtement, comme une chemise, qui va quand même avec les trois bas.',
        ] },
        { h: 'Sept jours, sept tenues', body: [
          { table: { caption: 'Une tenue par jour avec les douze mêmes vêtements', stack: true, head: ['Jour', 'Tenue'], rows: [
            ['Jour 1, en route', 'Marinière, pull vert, jean bleu, imperméable bleu marine, baskets en toile'],
            ['Jour 2', 'Chemise à rayures bleues, pantalon marron, mocassins'],
            ['Jour 3', 'T-shirt bleu clair, pantalon noir, blouson en daim, baskets en toile'],
            ['Jour 4', 'Polo en maille bleu marine, jean bleu, mocassins'],
            ['Jour 5', 'Marinière, pantalon marron, blouson en daim, baskets en toile'],
            ['Jour 6, dîner dehors', 'Chemise à rayures bleues, pantalon noir, mocassins'],
            ['Jour 7, retour', 'T-shirt bleu clair, pull vert, jean bleu, imperméable bleu marine, baskets en toile'],
          ] } },
        ] },
        { h: 'Adapte-la à la météo', body: [
          { facts: [
            ['Au chaud', 'Remplace le pull et le jean par un short ou une jupe et une chemise en lin, et les mocassins par des sandales'],
            ['Au froid', 'Remplace l’imperméable par un manteau en laine ou rembourré, le t-shirt par un haut thermique, et les mocassins par des bottes'],
            ['En ville, au printemps ou en automne', 'Garde la liste telle quelle'],
          ] },
          'Tu hésites sur ce que demande la météo ? Regarde [comment s’habiller selon la température](/guides/what-to-wear-by-temperature).',
        ] },
        { h: 'Range-la pour que rien ne se froisse', body: [
          { list: [
            'Les chaussures d’abord, du côté des roues, avec les chaussettes dedans.',
            'Roule les t-shirts, les jeans et les pulls.',
            'Plie les chemises et pose-les à plat sur le dessus.',
            'Porte le jean, les baskets, le pull et l’imperméable pour voyager.',
          ] },
        ] },
        { h: 'Essaie les tenues avant de fermer la valise', body: [
          'Si tes vêtements sont dans ton [dressing virtuel](/digital-wardrobe), tu peux composer les sept tenues sur ton téléphone, les voir sur [ton jumeau numérique](/virtual-try-on) et les enregistrer. Ce qui n’apparaît dans aucune tenue reste à la maison.',
        ] },
      ],
      faq: [
        ['Combien de hauts pour une semaine ?', 'Quatre, si tu peux en laver un ou deux sur place. Sinon, prends-en six ou sept légers et garde les trois bas.'],
        ['Combien de paires de chaussures emporter ?', 'Deux : une pour marcher et une pour le soir. Porte la plus grosse pour voyager.'],
        ['Quoi porter dans l’avion ?', 'Le plus lourd : jean, baskets, pull et imperméable. Tu as chaud à bord et la valise ferme.'],
        ['Est-ce que la liste marche pour dix jours ?', 'Oui, avec une lessive. Douze tenues, c’est encore plus que dix jours.'],
      ],
    },
  },
};
