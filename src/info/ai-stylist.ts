import type { InfoPage } from './types.ts';

// What the stylist does in the first release (docs/product.md of the app, "Stylist" and "Recommendation order"): it
// answers from clothes the person owns, the day's weather, what they told it and their own rules, and never states a size.
export const aiStylist: InfoPage = {
  path: '/ai-stylist',
  published: '2026-12-22',
  updated: '2026-12-22',
  picture: 'look-w-cardigan',
  share: ['look-w-cardigan', 'look-m-navysuit', 'look-w-camelblazer', 'look-m-overcoat'],
  figure: { items: ['g-burgundy-cardigan', 'g-floral-skirt', 'g-tall-boots', 'g-brown-bag'], look: 'look-w-cardigan' },
  copy: {
    en: {
      title: 'AI stylist that starts from your own wardrobe · DressYou',
      description: 'Ask what to wear today, what goes with an item, or what to change in a look. DressYou’s AI stylist answers from the clothes you own and the day’s weather.',
      h1: 'An AI stylist that starts from your wardrobe',
      answer: 'An AI stylist answers questions about what to wear. DressYou’s starts from the clothes you own: ask it for today’s outfit, what goes with an item, or what to change in a look you just tried on. It checks your wardrobe and the weather, then answers with items you have.',
      sections: [
        { h: 'What you can ask', body: [
          { list: ['What should I wear today?', 'What goes with my floral skirt?', 'I have dinner out on Friday. What do I put on?', 'Does this look need a jacket?'] },
          'You write the way you would to a friend. The answer comes with the outfit, which you can see on your digital twin.',
        ] },
        { h: 'What it looks at', body: [
          { facts: [
            ['Your wardrobe', 'The outfit is made of clothes you own, so you can wear it today.'],
            ['The weather', 'The forecast for the day you ask about, at city level, if you allow it.'],
            ['What you told it', 'A colour you avoid, a brand you like, a budget: it remembers what you say about your taste. The app lists it all, and you can delete any of it.'],
            ['Your own rules', 'Set a rule in the app’s settings, such as no red for work, and red stays out of your work outfits.'],
          ] },
        ] },
        { h: 'What it leaves out', body: [
          'It never comments on your body and never reads your measurements. It does not give sizes: that is the job of the [size answer](/size-recommendation), which counts and does not guess.',
          'No brand can pay to be suggested, and no commission changes an answer.',
        ] },
        { h: 'How it differs from a general chatbot', body: [
          'A general chatbot can describe a good outfit, but it does not know what is in your wardrobe. DressYou’s stylist answers with your own items. You see the result on you instead of reading about it.',
          'To get useful answers, add a few clothes to your [digital wardrobe](/digital-wardrobe) first. Three items are enough for a first outfit.',
        ] },
      ],
      faq: [
        ['Is the stylist a person?', 'No. It is an AI, and it answers only about clothes and style.'],
        ['Does it know the weather?', 'Yes, if you allow it. It uses the forecast for your city, never your precise location.'],
        ['Can I tell it what I do not like?', 'Yes. Say it in the chat, such as a colour or a material you avoid, and it remembers. The app lists what it knows about your taste, and you can delete any of it.'],
        ['Is it free?', 'DressYou is free.'],
      ],
    },
    fr: {
      title: 'Styliste IA qui part de ton dressing · DressYou',
      description: 'Demande quoi porter aujourd’hui, ce qui va avec un vêtement ou quoi changer dans un look. Le styliste IA de DressYou répond avec tes vêtements et la météo.',
      h1: 'Un styliste IA qui part de ton dressing',
      answer: 'Un styliste IA répond à tes questions sur quoi porter. Celui de DressYou part des vêtements que tu as : demande-lui la tenue du jour, ce qui va avec un vêtement, ou quoi changer dans un look que tu viens d’essayer. Il regarde ton dressing et la météo, puis répond avec tes affaires.',
      sections: [
        { h: 'Ce que tu peux demander', body: [
          { list: ['Je porte quoi aujourd’hui ?', 'Qu’est-ce qui va avec ma jupe à fleurs ?', 'J’ai un dîner vendredi. Je mets quoi ?', 'Il manque une veste à ce look ?'] },
          'Tu écris comme à un ami. La réponse vient avec la tenue, que tu peux voir sur ton jumeau numérique.',
        ] },
        { h: 'Ce qu’il regarde', body: [
          { facts: [
            ['Ton dressing', 'La tenue est faite avec tes vêtements, alors tu peux la porter aujourd’hui.'],
            ['La météo', 'Les prévisions du jour dont tu parles, à l’échelle de ta ville, si tu l’autorises.'],
            ['Ce que tu lui as dit', 'Une couleur que tu évites, une marque que tu aimes, un budget : il retient ce que tu dis de tes goûts. L’app affiche tout, et tu peux supprimer ce que tu veux.'],
            ['Tes propres règles', 'Ajoute une règle dans les réglages de l’app, comme pas de rouge au travail, et le rouge reste en dehors de tes tenues de travail.'],
          ] },
        ] },
        { h: 'Ce qu’il laisse de côté', body: [
          'Il ne commente jamais ton corps et ne lit jamais tes mesures. Il ne donne pas de taille : c’est le travail de la [recommandation de taille](/size-recommendation), qui calcule et ne devine pas.',
          'Aucune marque ne peut payer pour être proposée, et aucune commission ne change une réponse.',
        ] },
        { h: 'La différence avec un chatbot généraliste', body: [
          'Un chatbot généraliste peut décrire une belle tenue, mais il ne sait pas ce qu’il y a dans ton dressing. Le styliste de DressYou répond avec tes propres vêtements. Tu vois le résultat sur toi au lieu de le lire.',
          'Pour des réponses utiles, ajoute d’abord quelques vêtements à ton [dressing virtuel](/digital-wardrobe). Trois suffisent pour une première tenue.',
        ] },
      ],
      faq: [
        ['Est-ce que le styliste est une personne ?', 'Non. C’est une IA, et elle répond seulement sur les vêtements et le style.'],
        ['Est-ce qu’il connaît la météo ?', 'Oui, si tu l’autorises. Il utilise les prévisions de ta ville, jamais ta position exacte.'],
        ['Est-ce que je peux lui dire ce que je n’aime pas ?', 'Oui. Dis-le dans la conversation, par exemple une couleur ou une matière que tu évites, et il le retient. L’app affiche ce qu’il sait de tes goûts, et tu peux supprimer ce que tu veux.'],
        ['C’est gratuit ?', 'DressYou est gratuit.'],
      ],
    },
  },
};
