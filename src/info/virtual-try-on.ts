import type { InfoPage } from './types.ts';

export const virtualTryOn: InfoPage = {
  path: '/virtual-try-on',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-w-suede',
  share: ['twin-w-basics', 'look-w-suede', 'look-m-embroidered', 'look-w-trench'],
  figure: { items: ['g-suede-jacket', 'g-striped-top', 'g-blue-jeans', 'g-patent-loafers'], look: 'look-w-suede' },
  steps: [['twin-w-basics'], ['g-suede-jacket'], ['g-suede-jacket', 'g-striped-top', 'g-blue-jeans', 'g-patent-loafers'], ['look-w-suede']],
  copy: {
    en: {
      title: 'Virtual try-on for clothes from any shop · DressYou',
      description: 'See clothes from online shops on your digital twin before you buy. How virtual try-on works in DressYou, and what the picture does and doesn’t tell you.',
      h1: 'Virtual try-on, on your digital twin',
      answer: 'Virtual try-on shows clothes on a picture of you before you buy them. In DressYou, one photo makes your digital twin. Paste a link from an online shop and you see the item on your digital twin, in a whole outfit. The size answer sits apart, on its own line.',
      sections: [
        { h: 'How it works', body: [{ steps: [
          ['Make your digital twin', 'Take one photo from the front, or import one. Fitted clothes help. Nothing is tried on until you have seen your digital twin and approved it.'],
          ['Add an item', 'Paste a shop link, or share a product page from Safari or another app and pick DressYou. The item comes in with its sizes and, when the shop has one, its size chart.'],
          ['Build the outfit', 'Wear it with clothes you own or with other items you found: a top, a bottom or a dress, shoes, a jacket, accessories.'],
          ['Look, then decide', 'Save the outfit, keep the item on your wish list, or ask friends with a poll of up to four looks. The poll ends after 24 hours.'],
        ] }] },
        { h: 'What the picture tells you', body: [
          'The picture answers one question: do you like this on you? It shows the colour, the style, and how the item goes with the rest of the outfit.',
          'It does not answer the other question, which is the size. A picture can look good in any size, so DressYou never reads a size from it. The [size answer](/size-recommendation) comes from the shop’s size chart, the clothes you own and your measurements if you add them.',
        ] },
        { h: 'What you need', body: ['An iPhone and one photo of you from the front, from head to feet. Everyday clothes are fine for it. You have to be 18 or over. The app is in French and English.'] },
        { h: 'What happens to your photo', body: [
          'Your photo is checked, then it makes your digital twin and your outfit pictures, and nothing else. No measurement is taken from it. It is kept until you replace or delete it. It is never sold and never used for ads.',
          'The app asks your permission once, before it sends the photo to the AI provider that makes the pictures. The [app’s privacy notice](/legal/privacy) names it and has every detail.',
        ] },
      ],
      faq: [
        ['Which shops does it work with?', 'Any online shop with a product page. DressYou has no catalogue and no list of partners: you bring the link. When a page cannot be read, you can add the item from a photo instead.'],
        ['Can I try on a whole outfit?', 'Yes. Put together items from several shops and clothes you already own, and see them all in one picture.'],
        ['Who can see my try-on pictures?', 'You, and the friends you send one to. A poll reaches your friends in a message, and it shows the clothes alone unless you add the picture. The feed is made of real photos, never try-on pictures.'],
        ['Is it free?', 'DressYou is free.'],
        ['When can I use it?', 'The app is not out yet. It comes to iPhone first. Join the waitlist and you get one email when it is out.'],
      ],
    },
    fr: {
      title: 'Essayage virtuel de vêtements en ligne · DressYou',
      description: 'Vois les vêtements des boutiques en ligne sur ton jumeau numérique avant d’acheter. Comment marche l’essayage virtuel, et ce que l’image te dit ou non.',
      h1: 'L’essayage virtuel, sur ton jumeau numérique',
      answer: 'L’essayage virtuel montre un vêtement sur une image de toi avant l’achat. Dans DressYou, une photo crée ton jumeau numérique. Colle le lien d’une boutique en ligne et tu vois l’article sur ton jumeau numérique, dans une tenue complète. La recommandation de taille est à part, sur sa propre ligne.',
      sections: [
        { h: 'Comment ça marche', body: [{ steps: [
          ['Crée ton jumeau numérique', 'Prends une photo de face, ou importes-en une. Des vêtements ajustés aident. Rien n’est essayé tant que tu n’as pas vu et approuvé ton jumeau numérique.'],
          ['Ajoute un article', 'Colle le lien d’une boutique, ou partage une page produit depuis Safari ou une autre app et choisis DressYou. L’article arrive avec ses tailles et, quand la boutique en a un, son guide des tailles.'],
          ['Compose la tenue', 'Porte-le avec tes vêtements ou avec d’autres articles repérés : un haut, un bas ou une robe, des chaussures, une veste, des accessoires.'],
          ['Regarde, puis décide', 'Enregistre la tenue, garde l’article dans tes favoris, ou demande à tes amis avec un sondage de quatre looks au plus. Il prend fin au bout de 24 heures.'],
        ] }] },
        { h: 'Ce que l’image te dit', body: [
          'L’image répond à une question : est-ce que ça te plaît sur toi ? Elle montre la couleur, le style, et comment l’article va avec le reste de la tenue.',
          'Elle ne répond pas à l’autre question, celle de la taille. Une image peut être belle dans toutes les tailles, alors DressYou n’y lit jamais une taille. La [recommandation de taille](/size-recommendation) vient du guide des tailles de la boutique, des vêtements que tu as et de tes mesures si tu les ajoutes.',
        ] },
        { h: 'Ce qu’il te faut', body: ['Un iPhone et une photo de toi de face, de la tête aux pieds. Tes vêtements de tous les jours suffisent. Il faut avoir 18 ans ou plus. L’app est en français et en anglais.'] },
        { h: 'Ce que devient ta photo', body: [
          'Ta photo est vérifiée, puis elle sert à créer ton jumeau numérique et tes images de tenues, et à rien d’autre. Aucune mesure n’en est tirée. Elle est gardée jusqu’à ce que tu la remplaces ou la supprimes. Elle n’est jamais vendue ni utilisée pour de la publicité.',
          'L’app te demande ton accord une fois, avant d’envoyer la photo au fournisseur d’IA qui crée les images. La [notice de confidentialité de l’app](/legal/privacy) le nomme et donne tout le détail.',
        ] },
      ],
      faq: [
        ['Avec quelles boutiques ça marche ?', 'Avec toute boutique en ligne qui a une page produit. DressYou n’a ni catalogue ni liste de partenaires : c’est toi qui apportes le lien. Quand une page ne peut pas être lue, tu peux ajouter l’article avec une photo.'],
        ['Est-ce que je peux essayer une tenue complète ?', 'Oui. Réunis des articles de plusieurs boutiques et des vêtements que tu as déjà, et vois-les sur une seule image.'],
        ['Qui voit mes images d’essayage ?', 'Toi, et les amis à qui tu en envoies une. Un sondage arrive à tes amis dans un message, et il montre les vêtements seuls, sauf si tu y ajoutes l’image. Le fil est fait de vraies photos, jamais d’images d’essayage.'],
        ['C’est gratuit ?', 'DressYou est gratuit.'],
        ['Quand est-ce que je peux l’utiliser ?', 'L’app n’est pas encore sortie. Elle arrive d’abord sur iPhone. Rejoins la liste d’attente et tu reçois un e-mail à sa sortie.'],
      ],
    },
  },
};
