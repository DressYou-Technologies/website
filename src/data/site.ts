// Every image slot on the page, by master file stem in src/assets/{people,feed,garments}.
// The images are temporary; swapping one is a change here and a new master.

export type ImageId = string;
export interface Post { handle: string; age: string; image: ImageId; liked?: boolean }
// Piece i comes from WARDROBE_ROWS[i]; the render is the twin wearing all four.
export interface Outfit { pieces: [ImageId, ImageId, ImageId, ImageId]; render: ImageId }

// The name, tagline and descriptions are copy, per language (src/i18n/copy.ts).
export const SITE = { url: 'https://dressyouapp.com' };

// The company as registered (RCS Paris), the same everywhere it is named: the footer, the legal notice, the JSON-LD, llms.txt.
export const COMPANY = { legalName: 'DressYou Technologies', siren: '108 706 037', founded: '2026-08-12', street: '47 rue Vivienne', postalCode: '75002', city: 'Paris', country: 'FR' };

// DressYou's own profiles elsewhere (App Store, Instagram, TikTok, LinkedIn…), full addresses. Search engines and
// assistants use them to tell this DressYou from other apps of the same name, so add each one as it opens.
export const PROFILES: string[] = [];

// A null store link turns its buttons into the "coming soon." dialog.
export const LINKS: { appUrl: string | null; extensionUrl: string | null; email: string; support: string } = {
  appUrl: null,
  extensionUrl: null,
  email: 'info@dressyouapp.com',
  // The app's own contact, the one its privacy notice and terms name.
  support: 'support@dressyouapp.com',
};

// Column-major: 9 columns on the hero cylinder, 3 tiles each. In DressYou's own colours (founder, 2026-12-22): black, grey,
// white and cream, and hardly any other.
export const WALL: ImageId[][] = [
  ['wall-w-cricketvest', 'wall-m-leatherjacket', 'wall-w-dotskirt'],
  ['wall-m-blackdenim', 'wall-w-checkcoat', 'wall-m-fisherman'],
  ['wall-w-knitdress', 'wall-m-parka', 'wall-w-leatherjacket'],
  ['wall-m-houndstooth', 'wall-w-greycoat', 'wall-m-whiteshirt'],
  ['wall-w-whitedress', 'wall-m-charcoalsuit', 'wall-w-breton'],
  ['wall-m-blackcoat', 'wall-w-fauxfur', 'wall-m-checkshirt'],
  ['wall-w-leatherskirt', 'wall-m-hoodie', 'wall-w-ivorysuit'],
  ['wall-m-retropolo', 'wall-w-greysweats', 'wall-m-snowflake'],
  ['wall-w-blackblazer', 'wall-m-shorejacket', 'wall-w-velvetdress'],
];

// Real shops' product pages as their phone sites lay them out, each with the shop's own packshot (founder, 2026-11-01):
// the phone swipes through the open tabs, then shares the last one to DressYou. Their words are copy, per language
// (src/i18n/copy.ts, how.shops), and `garment` is the shared piece cut out.
export type Shop = 'uniqlo' | 'arcteryx' | 'zara';
export interface ShopPage { shop: Shop; domain: string; image: ImageId }
// The phone's try-ons are studio photos in the hero's recipe (founder, 2026-10-30), not cutouts.
// The app's own screens follow the app as built (captured 2026-12-21), but the outfit builder, which follows the design its
// first release ships (approved 2026-12-19). Each piece's brand is the shop it came from (assets/manifest.json).
// Each try-on room lists the outfit's pieces (`pieces`, or the ones the builder's places wear), every one a cutout, whole on
// its tile. `price` is the first one's where it is still to buy: the room's button then opens its shop. Their names are copy
// (src/i18n/copy.ts, how.tryOn.rooms), in the same order.
// Explore opens a post into the posts after it; `items` is how many pieces a post links, which shows its "try", and `face`
// is where the poster's is in the photo (its centre, then how much of the width to show), for their picture. Their captions
// are copy (how.feed.posts), in the same order.
export type Kind = 'all' | 'favourites' | 'outerwear' | 'tops';
// One place of the outfit builder: what the wardrobe holds for it, and the piece worn.
export type Slot = 'top' | 'bottom' | 'shoes' | 'accessories';
export interface Place { slot: Slot; items: ImageId[]; worn: ImageId }
export interface ExplorePost extends Post { items?: number; counts: [number, number, number, number]; face: [number, number, number] }
export const HOW: {
  shop: { pages: ShopPage[]; garment: ImageId; render: ImageId; pieces: ImageId[]; price: string };
  wardrobe: { counts: [Kind, number][]; grid: ImageId[]; favourites: ImageId[]; start: ImageId; outfits: ImageId[]; places: Place[]; render: ImageId };
  feed: { grid: ImageId[]; opened: number; posts: ExplorePost[]; render: ImageId; pieces: ImageId[]; price: string };
} = {
  shop: {
    pages: [
      { shop: 'uniqlo', domain: 'uniqlo.com', image: 'shop-uniqlo-jumper' },
      { shop: 'arcteryx', domain: 'arcteryx.com', image: 'shop-arcteryx-jacket' },
      { shop: 'zara', domain: 'zara.com', image: 'shop-zara-coat' },
    ],
    garment: 'g-zara-coat',
    render: 'render-w-coat',
    pieces: ['g-zara-coat', 'g-black-wide-trousers'],
    price: '149 €',
  },
  // A piece is tapped, its page's "wear it with…" opens the outfit builder with it on, a tap adds the bottoms, another the
  // shoes, and "try" is the last. The grid is the top of a wardrobe of 52, as the stylist counts it (copy.ts, stylist).
  wardrobe: {
    counts: [['all', 52], ['favourites', 9], ['outerwear', 8], ['tops', 17]],
    grid: ['g-navy-overshirt', 'g-black-knit-polo', 'g-ecru-trousers', 'g-brown-loafers', 'g-white-oxford-shirt', 'g-black-cap', 'g-black-wide-trousers', 'g-grey-crewneck', 'g-white-sneakers'],
    favourites: ['g-black-knit-polo', 'g-black-wide-trousers'],
    start: 'g-black-knit-polo',
    outfits: ['render-m-overshirt', 'render-m-crewneck', 'render-m-coat'],
    places: [
      { slot: 'top', worn: 'g-black-knit-polo', items: ['g-black-knit-polo', 'g-white-oxford-shirt', 'g-grey-crewneck', 'g-taupe-sweater', 'g-grey-tee', 'g-navy-polo', 'g-striped-top', 'g-striped-shirt'] },
      { slot: 'bottom', worn: 'g-ecru-trousers', items: ['g-black-wide-trousers', 'g-dark-straight-jeans', 'g-ecru-trousers', 'g-pinstripe-trousers', 'g-blue-jeans', 'g-black-trousers', 'g-cream-cords', 'g-brown-cords'] },
      { slot: 'shoes', worn: 'g-brown-loafers', items: ['g-chelsea-boots', 'g-brown-loafers', 'g-white-sneakers', 'g-canvas-trainers', 'g-suede-boots'] },
    ],
    render: 'render-m-polo',
  },
  // Explore, as the app shows it: a grid of posts, scrolled down twice, then a post opens (`opened`, a tile the scroll
  // brings into view) into the posts after it, which are swiped through to the last, the one tried. `counts`: likes,
  // comments, saves and shares, all shown in the release.
  feed: {
    grid: ['feed-w-trench', 'feed-m-canal', 'feed-w-gallery', 'feed-m-coffee', 'feed-w-hallway', 'feed-m-park', 'feed-w-bakery', 'feed-m-stairs',
      'feed-w-selfie', 'feed-m-mirror', 'feed-w-terrace', 'feed-m-lounge', 'feed-w-steps', 'feed-w-market', 'feed-m-bridge', 'feed-w-shirt',
      'feed-m-canal', 'feed-w-gallery', 'feed-m-park', 'feed-w-hallway', 'feed-m-coffee', 'feed-w-trench', 'feed-m-stairs', 'feed-w-terrace'],
    opened: 13,
    posts: [
      { handle: 'sofia', age: '2h', image: 'feed-w-market', items: 4, counts: [312, 18, 41, 6], face: [.488, .14, .28] },
      { handle: 'omar', age: '3h', image: 'feed-m-bridge', counts: [187, 9, 12, 3], face: [.625, .24, .22] },
      { handle: 'linh', age: '4h', image: 'feed-w-shirt', items: 2, counts: [526, 34, 88, 14], face: [.475, .13, .22] },
    ],
    render: 'render-w-shirt',
    pieces: ['g-black-satin-skirt', 'g-white-oxford-shirt'],
    price: '£59',
  },
};

// Tops, bottoms, shoes, layers.
export const WARDROBE_ROWS: ImageId[][] = [
  ['g-white-tank', 'g-black-knit-polo', 'g-grey-crewneck', 'g-taupe-sweater'],
  ['g-barrel-jeans', 'g-ecru-trousers', 'g-pinstripe-trousers', 'g-black-wide-trousers'],
  ['g-brown-boots', 'g-white-sneakers', 'g-chelsea-boots', 'g-brown-loafers'],
  ['g-trench', 'g-navy-overshirt', 'g-brown-coat'],
];

// The wardrobe spin lands on these in order, so the result always matches its pieces.
export const OUTFITS: Outfit[] = [
  { pieces: ['g-white-tank', 'g-ecru-trousers', 'g-brown-loafers', 'g-trench'], render: 'render-w-trench' },
  { pieces: ['g-grey-crewneck', 'g-black-wide-trousers', 'g-chelsea-boots', 'g-navy-overshirt'], render: 'render-m-overshirt' },
  { pieces: ['g-black-knit-polo', 'g-ecru-trousers', 'g-white-sneakers', 'g-brown-coat'], render: 'render-m-coat' },
];

export const FEED_TRACKS: [Post[], Post[]] = [
  [
    { handle: 'naya', age: '2h', image: 'feed-w-trench', liked: true },
    { handle: 'sami', age: '1d', image: 'feed-m-mirror' },
    { handle: 'theo', age: '3d', image: 'feed-m-coffee' },
  ],
  [
    { handle: 'mei', age: '5h', image: 'feed-w-selfie' },
    { handle: 'lea', age: '4h', image: 'feed-w-bakery', liked: true },
    { handle: 'jun', age: '2d', image: 'feed-m-canal' },
    { handle: 'kofi', age: '1d', image: 'feed-m-lounge' },
  ],
];

// "In this look" over the feed tile: naya's post.
export const LOOK_PIECES: ImageId[] = ['g-black-cap', 'g-trench', 'g-white-tank', 'g-barrel-jeans', 'g-brown-boots'];

// The friends asked in the "Ask a friend" card: a name and a profile photo (src/assets/friends, original generated
// avatars, tools/imagery/jobs_v9_friends.py).
export interface Friend { name: string; photo: ImageId }
export const FRIENDS: Friend[] = [
  { name: 'Maya', photo: 'friend-cat' },
  { name: 'Noé', photo: 'friend-plush' },
  { name: 'Sami', photo: 'friend-dog' },
  { name: 'Lou', photo: 'friend-monkey' },
  { name: 'Jun', photo: 'friend-pilot' },
  { name: 'Inès', photo: 'friend-corgi' },
];
// One round of asking: from several looks the person picks two, chooses three friends to ask (indexes into FRIENDS),
// and each of them votes for one of the two (votes[k] is asked[k]'s choice: 0 or 1). A woman's round, then a man's.
export interface FriendRound { looks: ImageId[]; picked: [number, number]; asked: number[]; votes: (0 | 1)[] }
export const FRIEND_ROUNDS: FriendRound[] = [
  { looks: ['render-w-turtleneck', 'render-w-slipdress', 'render-w-knit', 'render-w-shirt'], picked: [0, 1], asked: [0, 3, 4], votes: [1, 1, 0] },
  { looks: ['render-m-polo', 'render-m-oxford', 'render-m-crewneck', 'render-m-coat'], picked: [1, 2], asked: [1, 2, 5], votes: [0, 1, 0] },
];

// The stylist's answers show these pieces; its words are copy (src/i18n/copy.ts, stylist).
export const STYLIST: { opinion: ImageId; day: ImageId[]; item: ImageId; goes: ImageId[]; look: ImageId; change: ImageId; event: ImageId[] } = {
  opinion: 'g-brown-coat',
  day: ['g-white-oxford-shirt', 'g-black-wide-trousers', 'g-navy-overshirt', 'g-chelsea-boots'],
  item: 'g-ecru-trousers',
  goes: ['g-black-knit-polo', 'g-brown-loafers', 'g-navy-overshirt'],
  look: 'render-m-crewneck',
  change: 'g-chelsea-boots',
  event: ['g-taupe-sweater', 'g-black-wide-trousers', 'g-chelsea-boots'],
};

// The manifesto's pictures (src/components/company/Manifesto.astro): one jacket as a light map, as cloth and worn, the clothes
// of the sea, the wall's columns (phones show the first two), and one person's outfits.
export const MANIFESTO: { jacket: { light: ImageId; cloth: ImageId; worn: ImageId }; sea: ImageId[]; wall: ImageId[][]; looks: ImageId[] } = {
  jacket: { light: 'jacket-light', cloth: 'g-navy-overshirt', worn: 'jacket-worn' },
  sea: ['g-trench', 'g-burgundy-cardigan', 'g-ecru-trousers', 'g-suede-jacket', 'g-brown-boots', 'g-barrel-jeans', 'g-striped-top', 'g-zara-coat', 'g-white-sneakers', 'g-camel-polo',
    'g-pinstripe-trousers', 'g-chelsea-boots', 'g-white-tank', 'g-denim-coat', 'g-taupe-sweater', 'g-plaid-overshirt', 'g-black-satin-skirt', 'g-navy-overshirt', 'g-brown-cords', 'g-grey-crewneck'],
  wall: [
    ['feed-w-market', 'feed-m-canal', 'feed-w-gallery'],
    ['feed-m-coffee', 'feed-w-bakery', 'feed-m-bridge'],
    ['feed-w-terrace', 'feed-m-park', 'feed-w-steps'],
    ['feed-m-stairs', 'feed-w-hallway', 'feed-m-lounge'],
  ],
  looks: ['render-w-turtleneck', 'render-w-shirt', 'render-w-coat', 'render-w-knit', 'render-w-slipdress', 'render-w-trench'],
};
