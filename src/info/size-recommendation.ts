import type { InfoPage } from './types.ts';

// The size method (docs/product.md of the app, "Fit and sizing"): owned clothes first, then the tape, then the size the
// person says they usually wear, never the picture, and no guess where nothing answers.
export const sizeRecommendation: InfoPage = {
  path: '/size-recommendation',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'wall-w-red',
  share: ['wall-w-red', 'render-m-oxford', 'wall-w-afro', 'wall-m-camel'],
  figure: { items: ['g-white-oxford-shirt', 'g-black-knit-polo', 'g-grey-crewneck', 'g-navy-overshirt', 'g-dark-straight-jeans', 'g-ecru-trousers'] },
  copy: {
    en: {
      title: 'How to find your size when you shop online · DressYou',
      description: 'An M is not the same from one shop to the next. How to find your size online with clothes you own, the item’s size chart and, if you like, a tape measure.',
      h1: 'How to find your size online',
      captions: ['M', 'L', 'M', 'L', '32', '40'],
      answer: 'Start from clothes you own that fit. Compare them with the size chart of the exact item, because an M is not the same from one shop to the next. DressYou does this for you: each item gets a size answer on its own line, apart from the picture.',
      sections: [
        { h: 'Why your size changes from shop to shop', body: [
          'Each brand draws its own size chart, and two items in the same shop can follow two different ones. The cut changes things too: an oversize shirt in M is made to sit loose in M.',
          'So a letter on its own says little, and so does the size you took last time in the same shop. The chart of the item says more.',
        ] },
        { h: 'Find your size by hand', body: [{ steps: [
          ['Take something that fits', 'Pick an item of the same kind from your wardrobe: a shirt for a shirt, jeans for jeans.'],
          ['Lay it flat and measure it', 'For a top, the width under the arms and the length. For trousers, the waist, the hips and the inside leg.'],
          ['Read the right chart', 'Some charts give the measurements of the person, others those of the item laid flat. Compare like with like.'],
          ['Read the cut', 'Between two sizes, the words on the page decide: slim, straight, loose, oversize. A fabric with stretch gives more room than plain cotton or linen.'],
        ] }] },
        { h: 'How DressYou gives you a size', body: [
          'DressYou reads the item’s size chart and compares it with two things: the clothes you own that fit, with their sizes, and your measurements if you add them. Clothes you own come first. Two that fit and agree say more than a tape measure.',
          'Measurements are optional: height, shoulders, chest, waist and hips. DressYou never asks your weight and never takes a measurement from your photo.',
          'You can also say which size you usually wear. DressYou uses it only when neither your clothes nor your measurements give an answer.',
          'When there is not enough to go on, the size answer says so and tells you what would help. You can [try the item on](/virtual-try-on) either way.',
        ] },
      ],
      faq: [
        ['Can a try-on picture tell me my size?', 'No. The picture shows the look. DressYou keeps the size answer on its own line and never reads it from the picture.'],
        ['Do I have to give my measurements?', 'No. The sizes of clothes you own are enough to start, and they are the better guide.'],
        ['What if the shop has no size chart?', 'DressYou can go by clothes of the same brand that you own and that fit. With nothing to go on, it says so rather than guess. You can still try the item on.'],
        ['Does it work for shoes?', 'Not yet. Shoes, bags and jewellery have no size answer for now.'],
      ],
    },
    fr: {
      title: 'Comment trouver sa taille en ligne · DressYou',
      description: 'Un M n’est pas le même d’une boutique à l’autre. Trouve ta taille en ligne avec tes vêtements, le guide des tailles de l’article et, si tu veux, un mètre.',
      h1: 'Comment trouver ta taille en ligne',
      captions: ['M', 'L', 'M', 'L', '32', '40'],
      answer: 'Pars d’un vêtement à toi qui tombe bien. Compare-le au guide des tailles de l’article exact, parce qu’un M n’est pas le même d’une boutique à l’autre. DressYou le fait pour toi : chaque article a sa recommandation de taille, sur sa propre ligne, à part de l’image.',
      sections: [
        { h: 'Pourquoi ta taille change d’une boutique à l’autre', body: [
          'Chaque marque fait son propre guide des tailles, et deux articles d’une même boutique peuvent en suivre deux différents. La coupe compte aussi : une chemise oversize en M est faite pour être ample en M.',
          'Une lettre seule dit donc peu de choses, tout comme la taille prise la dernière fois dans la même boutique. Le guide de l’article en dit plus.',
        ] },
        { h: 'Trouver ta taille à la main', body: [{ steps: [
          ['Prends un vêtement qui tombe bien', 'Choisis dans ton dressing un vêtement du même type : une chemise pour une chemise, un jean pour un jean.'],
          ['Pose-le à plat et mesure-le', 'Pour un haut, la largeur sous les bras et la longueur. Pour un pantalon, la taille, les hanches et l’entrejambe.'],
          ['Lis le bon tableau', 'Certains guides donnent les mesures de la personne, d’autres celles de l’article posé à plat. Compare ce qui est comparable.'],
          ['Regarde la coupe', 'Entre deux tailles, les mots de la page tranchent : ajusté, droit, ample, oversize. Un tissu avec de l’élasthanne donne plus d’aisance qu’un coton ou un lin.'],
        ] }] },
        { h: 'Comment DressYou te donne une taille', body: [
          'DressYou lit le guide des tailles de l’article et le compare à deux choses : les vêtements que tu as et qui te vont, avec leur taille, et tes mesures si tu les ajoutes. Tes vêtements passent en premier. Deux qui tombent bien et qui sont d’accord en disent plus qu’un mètre.',
          'Les mesures sont facultatives : hauteur, épaules, poitrine, taille et hanches. DressYou ne demande jamais ton poids et ne tire aucune mesure de ta photo.',
          'Tu peux aussi indiquer la taille que tu portes d’habitude. DressYou ne s’en sert que si ni tes vêtements ni tes mesures ne donnent de réponse.',
          'Quand il n’y a pas assez d’éléments, la recommandation le dit et t’indique ce qui aiderait. Tu peux [essayer l’article](/virtual-try-on) dans tous les cas.',
        ] },
      ],
      faq: [
        ['Une image d’essayage peut-elle me donner ma taille ?', 'Non. L’image montre le style. DressYou garde la recommandation de taille sur sa propre ligne et ne la lit jamais sur l’image.'],
        ['Est-ce que je dois donner mes mesures ?', 'Non. La taille de tes vêtements suffit pour commencer, et c’est le meilleur repère.'],
        ['Et si la boutique n’a pas de guide des tailles ?', 'DressYou peut s’appuyer sur des vêtements de la même marque que tu as et qui te vont. S’il n’a rien sur quoi s’appuyer, il le dit, plutôt que de deviner. Tu peux quand même essayer l’article.'],
        ['Est-ce que ça marche pour les chaussures ?', 'Pas encore. Les chaussures, les sacs et les bijoux n’ont pas de recommandation de taille pour l’instant.'],
      ],
    },
  },
};
