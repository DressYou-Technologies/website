import { TEAM_ONLINE } from './company.ts';
import type { Lang } from './lang';

// Every string the page shows, per language. French is authored, not translated word for word (voice guide §6).
// No semicolons and no em dashes anywhere (founder, 2026-10-30). Copy never names a measurement or says how a piece fits.
// Short, polite and plain: no decorative words (founder, 2026-10-30). It shows what the stylist knows that answers the
// question asked, never how it tracks behaviour (founder, 2026-10-30). The stylist speaks politely and warmly, every line
// opening with a capital (founder, 2026-10-31). Everything else is lowercase like the app, names apart (founder,
// 2026-11-17). French says tu (founder, 2026-11-16). A shop's product is an item (article), a person's own a vêtement,
// and the French wardrobe is the dressing (founder, 2026-11-16).

// What the stylist checked before an answer: the kind of thing (its icon) and one short line saying what it found.
export type CheckKind = 'weather' | 'wardrobe' | 'outfits' | 'rule';
type Check = [kind: CheckKind, line: string];
const checks = (...rows: Check[]): Check[] => rows;

const en = {
  meta: {
    // The category first, then the two features people search for (founder, 2026-11-16).
    title: 'DressYou: social fashion app with virtual try-on and AI stylist',
    description: 'DressYou is the social fashion app. Try on clothes from any shop on your digital twin, style your wardrobe, ask your AI stylist and share looks with friends.',
    ogAlt: 'People in different outfits on a curved wall, with the DressYou logo.',
    locale: 'en_GB',
    tagline: "Try it on before it’s yours.",
    who: 'The Paris company that makes the DressYou social fashion app. Its only website is dressyouapp.com.',
  },
  // Until the app has a store page its button offers the waitlist (founder, 2026-11-17).
  get: { app: 'get the app', waitlist: 'join the waitlist', waitlistShort: 'join the waitlist', extension: 'get the extension', qr: 'QR code to download the app' },
  menu: { label: 'menu' },
  hero: { lines: ['try it on', "before it’s yours."], sub: 'your digital twin. your style. your AI stylist.' },
  how: {
    // Per source, in the phone's order (shop, wardrobe, feed): its heading and its four steps, as the content brief words
    // them (founder, 2026-11-01).
    heads: ['try on from your favorite stores.', 'style your own wardrobe.', 'discover looks people really wear.'],
    next: 'next source',
    pause: 'pause the demos',
    steps: [
      ['choose an item', 'try it on', 'check your size', 'ask your stylist'],
      ['pick an item', 'try it on', 'build a look', 'get styling tips'],
      ['find a look', 'try it on', 'explore items', 'get inspired'],
    ],
    stepsLabel: 'how it works',
    // Each shop's own words on its phone product page, read from its French site in this language (2026-11-01).
    shops: {
      uniqlo: { name: 'Soufflé Yarn Crew Neck Jumper', colour: 'Colour: 12 PINK', size: 'Size: Men M', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'] },
      arcteryx: { promo: ['Cold-weather essentials', 'Free shipping'], lang: 'EN', crumbs: ["Arc'teryx", "Women's", 'Shell Jackets'], name: "BETA SL JACKET WOMEN'S", price: '€500.00', review: 'Leave a review', colour: 'Colour: Kasumi' },
      zara: { tabs: ['DESCRIPTION', 'DETAILS', 'MEASUREMENTS'], collection: 'ZARA WOMAN COLLECTION', tag: 'NEW', name: 'ZW COLLECTION MIDI WOOL BLEND COAT', price: '149.00 EUR', add: 'ADD', title: 'ZW COLLECTION MIDI WOOL BLEND COAT - Chocolate | ZARA France' },
    },
    // Safari and its share sheet as iOS 27 labels them (captured on the iPhone 18 Pro simulator, 2026-10-30).
    safari: {
      menu: ['Translate Website…', 'Share', 'Add to Bookmarks', 'Add Bookmark to…', 'Find on Page', 'Page Zoom'],
      options: 'Options', more: 'More', actions: ['Copy', 'Add to Bookmarks', 'Add to Reading List', 'View More'],
    },
    // The app's own words, lowercase as the app kit writes them.
    // The wardrobe (view C), a piece's page and the outfit maker, as the app words them; `pieces` names the room's pieces
    // in data/site.ts's HOW.wardrobe.pieces order.
    wardrobe: {
      title: 'wardrobe', search: 'search', select: 'select', tabs: ['items', 'outfits', 'wish list'],
      complete: '3 items to complete', fillIn: 'fill in',
      kinds: { all: 'all', outerwear: 'outerwear', tops: 'tops', bottoms: 'bottoms', shoes: 'shoes', accessories: 'accessories' },
      piece: { name: 'black knit polo', inOutfits: 'in 3 outfits', wearWith: 'wear it with…' }, see: 'see it on me',
    },
    // Explore's post view (data/site.ts, HOW.feed.posts): each post's caption, and its pieces' count where it has a "try".
    feed: { search: 'search', follow: 'follow', try: 'try', posts: [{ caption: 'sunday at the flower market', items: '4 items' }, { caption: 'last light on the seine' }, { caption: 'white shirt, black skirt, done.', items: '2 items' }] },
    // The try-on room as the app words it. Per scene, its pieces (data/site.ts, HOW.*.pieces): its shop, size and price,
    // or "yours" and its size for a piece already owned. A piece bought from a post names who posted it.
    tryOn: {
      change: 'change', save: 'save', ask: 'ask', friends: 'ask your friends', buyAt: 'buy at',
      making: 'making your picture', makingLine: 'it keeps going. you get a notification when it is ready.', keep: 'keep browsing', yours: 'yours',
      rooms: [
        [{ name: 'midi wool blend coat', from: 'Zara', size: 'M', price: '149 €' }, { name: 'black wide trousers', size: 'M' }],
        [{ name: 'black knit polo', size: 'L' }, { name: 'ecru wide trousers', size: '32' }, { name: 'brown loafers', size: '43' }],
        [{ name: 'black satin maxi skirt', from: 'Omnes', size: '8', price: '£59' }, { name: 'white oxford shirt', size: 'S' }],
      ],
    },
    // Per scene: the card beside the phone, then the question. A piece from a shop or the feed gets its size the way the app
    // shows it: the one that fits (ruler) and the one to the person's taste (heart). Clothes already owned need no size.
    sizeCard: { label: 'recommended size', fit: 'fits you', style: 'as you like it' },
    scenes: [
      { kind: 'size' as const, sizes: ['XS', 'S', 'M', 'L', 'XL'], fit: 'M', style: 'L', q: 'what goes with it?', a: 'Great pick! It goes with your black trousers and turtleneck. Here are 3 outfits.' },
      { kind: 'facts' as const, label: 'your friday', rows: [['18°', 'weather', 'dry all evening'], ['3', 'outfits', 'with this polo']], q: 'good for friday’s dinner?', a: 'Yes, perfect for dinner. It will be 18° and dry, so no jacket needed.' },
      { kind: 'size' as const, sizes: ['6', '8', '10', '12'], fit: '8', style: '10', q: 'do i own something similar?', a: 'Yes, your white oxford is very close. Only the skirt would be new.' },
    ],
  },
  more: {
    title: 'more than virtual try-on.',
    wardrobe: { lines: ['your wardrobe.', 'more looks.'], text: 'add items once. mix and match them on your digital twin.' },
    feed: { title: 'looks people really wear.', text: 'people you follow first, then everyone, newest first.', tryOutfit: 'try the outfit', tryOn: 'try on' },
    friend: { ask: 'ask your friends', voting: 'voting…', title: 'get a second opinion.', text: 'share a look. see what your friends think.' },
  },
  // What the stylist does in the app's first release, and nothing it does later: no price, budget, size, calendar, delivery
  // or purchase (the app's docs/ai.md, 2026-12-22). tests/page.test.mjs holds it to that.
  stylist: {
    title: 'a stylist who knows you.',
    tabsLabel: 'what the stylist does',
    tabs: ['get an opinion', 'dress for today', 'style an item', 'improve a look', 'dress for an event'],
    // Before each answer the stylist ticks off what it checked (founder, 2026-10-30), in the order the spec checks them.
    checked: 'checked for you',
    opinion: {
      q: 'does this coat go with what i own?', item: 'wool blend coat',
      checks: checks(['wardrobe', '52 items in your wardrobe'], ['outfits', 'Goes with 3 of your outfits'], ['wardrobe', 'You own a similar camel coat']),
      a: 'Yes, with your ecru trousers and white sneakers. It’s very close to your camel coat, though, so you may not need both.',
    },
    day: {
      q: 'what should i wear today?',
      checks: checks(['weather', '14°, rain at 6 pm'], ['rule', 'Your rule: no red for work'], ['wardrobe', '52 items in your wardrobe']),
      a: 'Your white oxford, black trousers, overshirt and Chelsea boots would be lovely. Rain is coming, so I’d save the suede for another day.',
      cta: 'try it on',
    },
    item: {
      q: 'what goes with these?', item: 'ecru wide trousers', yours: 'yours',
      checks: checks(['weather', '21° and dry'], ['wardrobe', '6 of your tops go with them'], ['outfits', 'Already in 3 of your outfits']),
      a: 'Your black knit polo and brown loafers go very well with them. Take the navy overshirt if the evening gets cool.',
      cta: 'try it on',
    },
    look: {
      q: 'what would you change?', item: 'your look', worn: 'jeans and sneakers',
      checks: checks(['outfits', 'The look you just tried on'], ['weather', '9° this evening'], ['wardrobe', 'You own Chelsea boots']),
      a: 'Only the shoes. Your Chelsea boots are warmer tonight, and they dress up the jeans.',
      name: 'chelsea boots', yours: 'yours', swap: 'Instead of the white sneakers', cta: 'try the change',
    },
    event: {
      q: 'dinner on saturday. what do i wear?',
      checks: checks(['weather', 'Saturday evening: 16°, dry'], ['wardrobe', 'You own black trousers and boots'], ['outfits', '4 outfits for a dinner']),
      a: 'Your taupe turtleneck, black trousers and Chelsea boots. It’s right for a dinner, and you won’t need a coat.',
      cta: 'try it on', friends: 'ask your friends',
    },
    ask: 'ask your stylist',
  },
  // What people and assistants ask first. Every answer is a fact of the app's first release, and a longer one is a page of
  // src/info. A link is written [words](/path).
  faq: {
    title: 'your questions.',
    items: [
      ['what is DressYou?', 'a social fashion app from Paris, with virtual try-on and an AI stylist. you see clothes from online shops on your digital twin before you buy, you keep your wardrobe in one place, and friends vote on your looks. [more about DressYou](/about).'],
      ['how does the try-on work?', 'one photo makes your digital twin. then paste a shop link, or share a page from Safari, and you see the item on you in a whole outfit. [see each step](/virtual-try-on).'],
      ['which shops does it work with?', 'any online shop with a product page. you bring the link, and you buy on the shop’s own page.'],
      ['does it tell me my size?', 'yes, apart from the picture. the size comes from the shop’s size chart and the clothes you own that fit, never from a photo. [how the size works](/size-recommendation).'],
      ['what happens to my photo?', 'it is checked, then it makes your digital twin and your outfit pictures, nothing else. the app asks you before an AI provider receives it. it is never sold and never used for ads, and you can delete it. [read the app’s privacy notice](/legal/privacy).'],
      ['is it free?', 'DressYou is free.'],
      ['when is it out?', 'it is not out yet. it comes to iPhone first, in French and English. join the waitlist and you get one email when it is.'],
    ],
  },
  finale: {
    // Only what exists (founder, 2026-11-16): the home page's sections first, under "product" (founder, 2026-11-17), then
    // the pages. The contact address follows as its own column.
    columns: [
      { label: 'product', links: [['try-on', '/#how'], ['wardrobe and feed', '/#more'], ['AI stylist', '/#stylist']] },
      { label: 'guides', links: [['how virtual try-on works', '/virtual-try-on'], ['find your size online', '/size-recommendation'], ['build a digital wardrobe', '/digital-wardrobe'], ['what to ask an AI stylist', '/ai-stylist'], ['what to wear and when', '/guides']] },
      { label: 'company', links: [['about', '/about'], ['manifesto', '/manifesto'], ...(TEAM_ONLINE ? [['team', '/team']] : []), ['support', '/support']] },
      { label: 'legal', links: [['legal notice', '/legal'], ['privacy', '/privacy'], ['terms of use', '/legal/terms'], ['app privacy', '/legal/privacy']] },
    ],
    contact: 'contact',
    rights: 'all rights reserved.',
    footer: 'footer',
    language: 'language',
  },
  dialog: {
    close: 'close',
    notify: { title: 'be the first to know.', lede: 'one email when the app is out.', email: 'email', placeholder: 'you@example.com', submit: 'notify me', fine: 'one email to confirm. no spam. unsubscribe anytime.', privacy: 'privacy' },
    says: { ok: 'check your inbox to confirm.', email: 'this email looks invalid.', closed: 'sign-ups open soon.', failed: 'something went wrong. try again.' },
    appReady: 'get the app.',
  },
  doc: { updated: 'Last updated', contents: 'Contents' },
  skip: 'skip to content',
  notFound: { title: 'This page does not exist.', text: 'The link may be old.', home: 'Go to the home page' },
  // Where the verification mail lands (src/lib/auth.ts). In the app's words where it has them
  // (ios/DressYou/Resources/Localizable.xcstrings, the key beside each line), so the site and the app say the same thing.
  verified: {
    title: 'Email verification',
    verified: 'Email verification completed. You can sign in.', // signin.verification.complete
    failed: 'This verification link could not be confirmed. Request a new email.', // signin.verification.failed
    open: 'Open DressYou',
    help: 'If the app does not open, open DressYou on your phone.',
    noscript: 'Open DressYou and sign in.',
  },
};

export type Copy = typeof en;

const fr: Copy = {
  meta: {
    title: 'DressYou : l’app mode sociale avec essayage virtuel et styliste IA',
    description: 'DressYou est l’app mode sociale. Essaie les vêtements de toute boutique sur ton jumeau numérique, crée tes tenues, demande à ton styliste IA et partage tes looks.',
    ogAlt: 'Des personnes en tenues variées sur un mur incurvé, avec le logo DressYou.',
    locale: 'fr_FR',
    tagline: "Essaie-le avant qu’il soit à toi.",
    who: 'L’entreprise parisienne qui crée l’app mode sociale DressYou. Son seul site est dressyouapp.com.',
  },
  get: { app: "télécharger l’app", waitlist: 'rejoindre la liste d’attente', waitlistShort: 'liste d’attente', extension: "installer l’extension", qr: "QR code pour télécharger l’app" },
  menu: { label: 'menu' },
  hero: { lines: ['essaie-le', "avant qu’il soit à toi."], sub: 'ton jumeau numérique. ton style. ton styliste IA.' },
  how: {
    heads: ['essaie depuis tes boutiques préférées.', 'stylise ton dressing.', 'découvre des looks vraiment portés.'],
    next: 'source suivante',
    pause: 'mettre les démos en pause',
    steps: [
      ['choisis un article', 'essaie-le', 'vérifie ta taille', 'demande à ton styliste'],
      ['sélectionne un vêtement', 'essaie-le', 'crée un look', 'reçois des conseils de style'],
      ['trouve un look', 'essaie-le', 'explore les articles', 'inspire-toi'],
    ],
    stepsLabel: 'comment ça marche',
    // Uniqlo's French name for the jumper is unconfirmed: its site refused the visit (2026-11-01).
    shops: {
      uniqlo: { name: 'Pull Col Rond en Fil Soufflé', colour: 'Couleur : 12 ROSE', size: 'Taille : Homme M', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'] },
      arcteryx: { promo: ['Essentiels pour l’hiver', 'Livraison gratuite'], lang: 'FR', crumbs: ["Arc'teryx", 'Femme', 'Vestes Shell'], name: 'VESTE BETA SL FEMME', price: '500,00 €', review: 'Rédiger un avis', colour: 'Couleur: Kasumi' },
      zara: { tabs: ['DESCRIPTION', 'DÉTAILS', 'DIMENSIONS'], collection: '', tag: 'NEW', name: 'MANTEAU MI-LONG AVEC LAINE ZW COLLECTION', price: '149,00 EUR', add: 'AJOUTER', title: 'MANTEAU MI-LONG AVEC LAINE ZW COLLECTION - Chocolat | ZARA France' },
    },
    safari: {
      menu: ['Traduire le site web…', 'Partager', 'Ajouter aux signets', 'Ajouter un signet à…', 'Rechercher dans la page', 'Zoom de la page'],
      options: 'Options', more: 'Plus', actions: ['Copier', 'Ajouter aux signets', 'Ajouter à la liste de lecture', 'Afficher plus'],
    },
    wardrobe: {
      title: 'dressing', search: 'rechercher', select: 'choisir', tabs: ['vêtements', 'tenues', 'favoris'],
      complete: '3 articles à compléter', fillIn: 'compléter',
      kinds: { all: 'tout', outerwear: 'vestes et manteaux', tops: 'hauts', bottoms: 'bas', shoes: 'chaussures', accessories: 'accessoires' },
      piece: { name: 'polo en maille noir', inOutfits: 'dans 3 tenues', wearWith: 'porter avec…' }, see: 'voir sur moi',
    },
    feed: { search: 'rechercher', follow: 'suivre', try: 'essayer', posts: [{ caption: 'dimanche au marché aux fleurs', items: '4 vêtements' }, { caption: 'dernière lumière sur la seine' }, { caption: 'chemise blanche, jupe noire, c’est tout.', items: '2 vêtements' }] },
    tryOn: {
      change: 'changer', save: 'enregistrer', ask: 'demander', friends: 'demande à tes amis', buyAt: 'acheter sur',
      making: 'ton image arrive', makingLine: 'ça continue. tu reçois une notification quand elle est prête.', keep: 'continuer à explorer', yours: 'à toi',
      rooms: [
        [{ name: 'manteau mi-long en laine', from: 'Zara', size: 'M', price: '149 €' }, { name: 'pantalon large noir', size: 'M' }],
        [{ name: 'polo en maille noir', size: 'L' }, { name: 'pantalon large écru', size: '32' }, { name: 'mocassins marron', size: '43' }],
        [{ name: 'jupe longue noire en satin', from: 'Omnes', size: '8', price: '59 £' }, { name: 'chemise oxford blanche', size: 'S' }],
      ],
    },
    sizeCard: { label: 'taille recommandée', fit: 'ta taille', style: 'comme tu l’aimes' },
    scenes: [
      { kind: 'size', sizes: ['XS', 'S', 'M', 'L', 'XL'], fit: 'M', style: 'L', q: 'ça va avec quoi ?', a: 'Beau choix ! Ton pantalon noir et ton col roulé vont très bien avec. Voici 3 tenues.' },
      { kind: 'facts', label: 'ton vendredi', rows: [['18°', 'météo', 'sec toute la soirée'], ['3', 'tenues', 'avec ce polo']], q: 'pour le dîner de vendredi ?', a: 'Oui, parfait pour ce dîner. Il fera 18° et sec, pas besoin de veste.' },
      { kind: 'size', sizes: ['6', '8', '10', '12'], fit: '8', style: '10', q: 'j’ai quelque chose de proche ?', a: 'Oui, ta chemise oxford blanche est très proche. Seule la jupe serait nouvelle.' },
    ],
  },
  more: {
    title: 'plus qu’un essayage virtuel.',
    wardrobe: { lines: ['ton dressing.', 'plus de looks.'], text: 'ajoute tes vêtements une fois. associe-les sur ton jumeau numérique.' },
    feed: { title: 'des looks vraiment portés.', text: 'd’abord les personnes que tu suis, puis tout le monde, du plus récent au plus ancien.', tryOutfit: 'essayer la tenue', tryOn: 'essayer' },
    friend: { ask: 'demande à tes amis', voting: 'vote en cours…', title: 'demande un second avis.', text: 'partage un look. vois ce qu’en pensent tes amis.' },
  },
  stylist: {
    title: 'un styliste qui te connaît.',
    tabsLabel: 'ce que fait le styliste',
    tabs: ['demander un avis', 's’habiller aujourd’hui', 'associer un vêtement', 'améliorer un look', 'préparer un événement'],
    checked: 'vérifié pour toi',
    opinion: {
      q: 'ce manteau va avec ce que j’ai ?', item: 'manteau en laine mélangée',
      checks: checks(['wardrobe', '52 articles dans ton dressing'], ['outfits', 'Va avec 3 de tes tenues'], ['wardrobe', 'Tu as un manteau camel proche']),
      a: 'Oui, avec ton pantalon écru et tes baskets blanches. Il est très proche de ton manteau camel, tu n’as peut-être pas besoin des deux.',
    },
    day: {
      q: 'je porte quoi aujourd’hui ?',
      checks: checks(['weather', '14°, pluie à 18 h'], ['rule', 'Ta règle : pas de rouge au travail'], ['wardrobe', '52 articles dans ton dressing']),
      a: 'Ta chemise oxford blanche, le pantalon noir, la surchemise et les bottines chelsea iront très bien. La pluie arrive, garde le daim pour un autre jour.',
      cta: 'l’essayer',
    },
    item: {
      q: 'ça va avec quoi ?', item: 'pantalon large écru', yours: 'à toi',
      checks: checks(['weather', '21° et temps sec'], ['wardrobe', '6 de tes hauts vont avec'], ['outfits', 'Déjà dans 3 de tes tenues']),
      a: 'Ton polo en maille noir et tes mocassins marron vont très bien avec. Prends la surchemise marine si la soirée est fraîche.',
      cta: 'l’essayer',
    },
    look: {
      q: 'tu changerais quoi ?', item: 'ton look', worn: 'jean et baskets',
      checks: checks(['outfits', 'Le look que tu viens d’essayer'], ['weather', '9° ce soir'], ['wardrobe', 'Tu as des bottines chelsea']),
      a: 'Juste les chaussures. Tes bottines chelsea sont plus chaudes ce soir, et elles habillent le jean.',
      name: 'bottines chelsea', yours: 'à toi', swap: 'À la place des baskets blanches', cta: 'essayer le changement',
    },
    event: {
      q: 'dîner samedi. je mets quoi ?',
      checks: checks(['weather', 'Samedi soir : 16°, temps sec'], ['wardrobe', 'Tu as un pantalon noir et des bottines'], ['outfits', '4 tenues pour un dîner']),
      a: 'Ton col roulé taupe, ton pantalon noir et tes bottines chelsea. C’est ce qu’il faut pour un dîner, et tu n’auras pas besoin de manteau.',
      cta: 'l’essayer', friends: 'demande à tes amis',
    },
    ask: 'demande à ton styliste',
  },
  faq: {
    title: 'tes questions.',
    items: [
      ['c’est quoi, DressYou ?', 'une app mode sociale conçue à Paris, avec essayage virtuel et styliste IA. tu vois les vêtements des boutiques en ligne sur ton jumeau numérique avant d’acheter, tu gardes ton dressing au même endroit, et tes amis votent pour tes looks. [en savoir plus sur DressYou](/about).'],
      ['comment marche l’essayage ?', 'une photo crée ton jumeau numérique. ensuite, colle le lien d’une boutique ou partage une page depuis Safari, et tu vois l’article sur toi dans une tenue complète. [voir chaque étape](/virtual-try-on).'],
      ['avec quelles boutiques ça marche ?', 'avec toute boutique en ligne qui a une page produit. tu apportes le lien, et tu achètes sur la page de la boutique.'],
      ['est-ce que ça me donne ma taille ?', 'oui, à part de l’image. la taille vient du guide des tailles de la boutique et des vêtements que tu as et qui te vont, jamais d’une photo. [comment marche la taille](/size-recommendation).'],
      ['que devient ma photo ?', 'elle est vérifiée, puis elle sert à créer ton jumeau numérique et tes images de tenues, et à rien d’autre. l’app te demande ton accord avant qu’un fournisseur d’IA la reçoive. elle n’est jamais vendue ni utilisée pour de la publicité, et tu peux la supprimer. [lire la notice de confidentialité de l’app](/legal/privacy).'],
      ['c’est gratuit ?', 'DressYou est gratuit.'],
      ['ça sort quand ?', 'l’app n’est pas encore sortie. elle arrive d’abord sur iPhone, en français et en anglais. rejoins la liste d’attente et tu reçois un e-mail à sa sortie.'],
    ],
  },
  finale: {
    columns: [
      { label: 'produit', links: [['essayage', '/#how'], ['dressing et fil', '/#more'], ['styliste IA', '/#stylist']] },
      { label: 'guides', links: [['comment marche l’essayage virtuel', '/virtual-try-on'], ['trouver ta taille en ligne', '/size-recommendation'], ['créer un dressing virtuel', '/digital-wardrobe'], ['quoi demander à un styliste IA', '/ai-stylist'], ['quoi porter et quand', '/guides']] },
      { label: 'entreprise', links: [['à propos', '/about'], ['manifeste', '/manifesto'], ...(TEAM_ONLINE ? [['équipe', '/team']] : []), ['assistance', '/support']] },
      { label: 'légal', links: [['mentions légales', '/legal'], ['confidentialité', '/privacy'], ['conditions d’utilisation', '/legal/terms'], ['confidentialité de l’app', '/legal/privacy']] },
    ],
    contact: 'contact',
    rights: 'tous droits réservés.',
    footer: 'pied de page',
    language: 'langue',
  },
  dialog: {
    close: 'fermer',
    notify: { title: 'ne manque pas la sortie.', lede: 'un e-mail à la sortie de l’app.', email: 'e-mail', placeholder: 'toi@exemple.fr', submit: 'me prévenir', fine: 'un e-mail de confirmation. pas de spam. désinscription à tout moment.', privacy: 'confidentialité' },
    says: { ok: 'confirme depuis ta boîte mail.', email: 'adresse e-mail invalide.', closed: 'les inscriptions ouvrent bientôt.', failed: 'une erreur est survenue. réessaie.' },
    appReady: 'télécharger l’app.',
  },
  doc: { updated: 'Mis à jour le', contents: 'Sommaire' },
  skip: 'aller au contenu',
  notFound: { title: 'Cette page n’existe pas.', text: 'Le lien est peut-être ancien.', home: 'Aller à l’accueil' },
  verified: {
    title: 'Vérification de l’adresse e-mail',
    verified: 'Adresse e-mail vérifiée. Tu peux te connecter.',
    failed: 'Ce lien de vérification n’a pas pu être confirmé. Demande un nouvel e-mail.',
    open: 'Ouvrir DressYou',
    help: 'Si l’app ne s’ouvre pas, ouvre DressYou sur ton téléphone.',
    noscript: 'Ouvre DressYou et connecte-toi.',
  },
};

export const COPY: Record<Lang, Copy> = { en, fr };
