import type { InfoPage } from '../types.ts';

// The wind table is the wind chill formula of Environment Canada, 13.12 + 0.6215T - 11.37V^0.16 + 0.3965TV^0.16
// (T in °C, V in km/h), rounded: tests/info.test.mjs works it out again.
const WIND = [
  ['10', '9', '7', '7', '6'],
  ['5', '3', '1', '0', '−1'],
  ['0', '−3', '−5', '−6', '−7'],
  ['−5', '−9', '−12', '−13', '−14'],
].map((row) => row.map((degrees) => `${degrees} °C`));

export const temperature: InfoPage = {
  path: '/guides/what-to-wear-by-temperature',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-w-cordtrench',
  share: ['look-m-palm', 'look-w-yellow', 'look-m-rugby', 'look-w-cordtrench', 'look-m-camel'],
  figure: { looks: ['look-m-palm', 'look-w-yellow', 'look-m-rugby', 'look-w-cordtrench', 'look-m-camel'] },
  copy: {
    en: {
      title: 'What to wear by temperature, from 0 to 30 °C · DressYou',
      description: 'What to wear at 5, 10, 15, 20 and 25 degrees: the layers, the shoes, and why wind makes 10 °C feel like 6 °C. One table for every day of the year.',
      h1: 'What to wear by temperature',
      answer: 'Dress for the coldest hour you will spend outside, and for the wind as much as for the number. Above 20 °C, one light layer is enough. From 15 to 20 °C, wear two. From 5 to 15 °C, add a jumper and a coat. Below 5 °C, add a scarf, a hat and gloves.',
      captions: ['25 °C', '20 °C', '15 °C', '10 °C', '5 °C'],
      sections: [
        { h: 'What to wear at each temperature', body: [
          { table: { caption: 'Clothes and shoes for each temperature', stack: true, head: ['Temperature', 'What to wear', 'On your feet'], rows: [
            ['25 °C and over (77 °F)', 'A T-shirt, a tank top or a linen shirt, with light trousers, a skirt or shorts', 'Sandals or light trainers'],
            ['20 to 25 °C (68 to 77 °F)', 'A T-shirt or a light shirt, with trousers or a skirt. Keep a thin layer for the evening', 'Trainers or loafers'],
            ['15 to 20 °C (59 to 68 °F)', 'A long-sleeved top, or a T-shirt under an overshirt, a denim jacket or a trench coat', 'Trainers or loafers'],
            ['10 to 15 °C (50 to 59 °F)', 'A fine jumper or a shirt, under a trench coat, a leather jacket or a light coat', 'Trainers or ankle boots'],
            ['5 to 10 °C (41 to 50 °F)', 'A warm jumper under a wool coat, with a scarf', 'Ankle boots or closed shoes, with wool socks'],
            ['0 to 5 °C (32 to 41 °F)', 'A thin thermal top, a wool jumper and a thick coat, with a scarf, a hat and gloves', 'Lined or waterproof boots'],
            ['Below 0 °C (32 °F)', 'The same, with a padded coat that stops the wind, and thermal tights or leggings under trousers', 'Lined boots with a thick sole'],
          ] } },
        ] },
        { h: 'What to wear at 13 degrees', body: [
          '13 °C is the awkward one: too cold for a T-shirt alone, too warm for a big coat once the sun is out. Wear a T-shirt or a shirt, a fine jumper, and a trench coat or a jacket you can carry. Long trousers and closed shoes. If it rains or the wind picks up, dress as if it were 10 °C.',
        ] },
        { h: 'Why it feels colder than the forecast', body: [
          'Wind takes warmth away from your skin. This is what each temperature feels like as the wind picks up, from the [wind chill formula of Environment Canada](https://www.canada.ca/en/services/environment/weather/severeweather/wind-chill-index.html).',
          { table: { caption: 'What the temperature feels like, by wind speed', head: ['Forecast', '10 km/h', '20 km/h', '30 km/h', '40 km/h'], rows: WIND } },
          'So on a windy day at 10 °C, read the 5 to 10 °C line of the table above. Rain counts too: wet clothes stop keeping you warm, so take a layer that keeps water out.',
        ] },
        { h: 'Mornings at 8 °C, afternoons at 18 °C', body: [
          'Dress for the morning, with layers you can take off one by one. A shirt, a jumper and a trench coat cover ten degrees of difference. One very thick jumper does not: you can only keep it on or be cold.',
          'Pick a jacket that fits in your bag or on your arm, and check the hour you come home, not only the hour you leave.',
        ] },
        { h: 'Let your wardrobe answer', body: [
          'If you allow it, the [AI stylist](/ai-stylist) in DressYou reads the day’s weather for your city, then puts an outfit together from the clothes you own. You see it on [your digital twin](/virtual-try-on) before you open a drawer.',
        ] },
      ],
      faq: [
        ['What do I wear at 10 degrees?', 'A fine jumper or a shirt, a wool coat or a trench coat, long trousers and closed shoes. Add a scarf when there is wind.'],
        ['What do I wear at 15 degrees?', 'A long-sleeved top, or a T-shirt under a light jacket, with long trousers. Trainers or loafers are warm enough.'],
        ['What do I wear at 18 degrees?', 'A T-shirt and one light layer, such as an overshirt or a thin knit. You take it off in the sun and put it back in the shade.'],
        ['What do I wear at 20 degrees?', 'A T-shirt or a light shirt, with trousers or a skirt. Take one thin layer for the evening.'],
      ],
    },
    fr: {
      title: 'Comment s’habiller selon la température, de 0 à 30 °C · DressYou',
      description: 'Quoi porter à 5, 10, 15, 20 et 25 degrés : les couches, les chaussures, et pourquoi 10 °C avec du vent en valent 6. Un tableau pour tous les jours de l’année.',
      h1: 'Comment s’habiller selon la température',
      answer: 'Habille-toi pour l’heure la plus froide que tu passeras dehors, et pour le vent autant que pour le chiffre. Au-dessus de 20 °C, une couche légère suffit. De 15 à 20 °C, mets-en deux. De 5 à 15 °C, ajoute un pull et un manteau. Sous 5 °C, ajoute une écharpe, un bonnet et des gants.',
      captions: ['25 °C', '20 °C', '15 °C', '10 °C', '5 °C'],
      sections: [
        { h: 'Quoi porter à chaque température', body: [
          { table: { caption: 'Vêtements et chaussures pour chaque température', stack: true, head: ['Température', 'Quoi porter', 'Aux pieds'], rows: [
            ['25 °C et plus', 'Un t-shirt, un débardeur ou une chemise en lin, avec un pantalon léger, une jupe ou un short', 'Sandales ou baskets légères'],
            ['20 à 25 °C', 'Un t-shirt ou une chemise légère, avec un pantalon ou une jupe. Garde une couche fine pour le soir', 'Baskets ou mocassins'],
            ['15 à 20 °C', 'Un haut à manches longues, ou un t-shirt sous une surchemise, une veste en jean ou un trench', 'Baskets ou mocassins'],
            ['10 à 15 °C', 'Un pull fin ou une chemise, sous un trench, un blouson en cuir ou un manteau léger', 'Baskets ou bottines'],
            ['5 à 10 °C', 'Un pull chaud sous un manteau en laine, avec une écharpe', 'Bottines ou chaussures fermées, avec des chaussettes en laine'],
            ['0 à 5 °C', 'Un haut thermique fin, un pull en laine et un manteau épais, avec une écharpe, un bonnet et des gants', 'Bottes doublées ou imperméables'],
            ['Moins de 0 °C', 'La même chose, avec un manteau rembourré qui coupe le vent, et un collant ou un legging thermique sous le pantalon', 'Bottes doublées à semelle épaisse'],
          ] } },
        ] },
        { h: '13 degrés : comment s’habiller', body: [
          '13 °C, c’est l’entre-deux : trop froid pour un t-shirt seul, trop doux pour un gros manteau dès que le soleil sort. Mets un t-shirt ou une chemise, un pull fin, et un trench ou une veste que tu peux porter à la main. Pantalon long et chaussures fermées. S’il pleut ou si le vent se lève, habille-toi comme pour 10 °C.',
        ] },
        { h: 'Pourquoi il fait plus froid que prévu', body: [
          'Le vent emporte la chaleur de la peau. Voilà la température ressentie quand il se lève, avec la [formule du refroidissement éolien d’Environnement Canada](https://www.canada.ca/fr/services/environnement/meteo/conditionsdangereuses/indice-refroidissement-eolien.html).',
          { table: { caption: 'Température ressentie selon la vitesse du vent', head: ['Prévue', '10 km/h', '20 km/h', '30 km/h', '40 km/h'], rows: WIND } },
          'Un jour de vent à 10 °C, lis donc la ligne de 5 à 10 °C du premier tableau. La pluie compte aussi : un vêtement mouillé ne tient plus chaud, alors prends une couche qui arrête l’eau.',
        ] },
        { h: '8 °C le matin, 18 °C l’après-midi', body: [
          'Habille-toi pour le matin, avec des couches que tu enlèves une par une. Une chemise, un pull et un trench couvrent dix degrés d’écart. Un seul très gros pull ne le fait pas : tu le gardes ou tu as froid.',
          'Choisis une veste qui tient dans ton sac ou sur ton bras, et regarde l’heure à laquelle tu rentres, pas seulement celle où tu pars.',
        ] },
        { h: 'Laisse ton dressing répondre', body: [
          'Si tu l’autorises, le [styliste IA](/ai-stylist) de DressYou lit la météo du jour dans ta ville, puis compose une tenue avec les vêtements que tu as. Tu la vois sur [ton jumeau numérique](/virtual-try-on) avant d’ouvrir un tiroir.',
        ] },
      ],
      faq: [
        ['Comment s’habiller quand il fait 10 degrés ?', 'Un pull fin ou une chemise, un manteau en laine ou un trench, un pantalon long et des chaussures fermées. Ajoute une écharpe quand il y a du vent.'],
        ['Comment s’habiller quand il fait 15 degrés ?', 'Un haut à manches longues, ou un t-shirt sous une veste légère, avec un pantalon long. Des baskets ou des mocassins suffisent.'],
        ['Comment s’habiller quand il fait 18 degrés ?', 'Un t-shirt et une couche légère, comme une surchemise ou une maille fine. Tu l’enlèves au soleil et tu la remets à l’ombre.'],
        ['Comment s’habiller quand il fait 20 degrés ?', 'Un t-shirt ou une chemise légère, avec un pantalon ou une jupe. Prends une couche fine pour le soir.'],
      ],
    },
  },
};
