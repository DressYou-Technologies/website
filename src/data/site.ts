// Every image slot on the page, by master file stem in src/assets/{people,feed,garments}.
// The images are temporary generated placeholders; swapping one is a change here and a new master.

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

// Column-major: 9 columns on the hero cylinder, 3 tiles each.
export const WALL: ImageId[][] = [
  ['wall-w-tank', 'wall-m-locs', 'wall-w-silver'],
  ['wall-m-suit', 'wall-w-braids', 'wall-m-knit'],
  ['wall-w-curls', 'wall-m-skate', 'wall-w-hijab'],
  ['wall-m-polo', 'wall-w-afro', 'wall-m-camel'],
  ['wall-w-street', 'wall-m-athletic', 'wall-w-wrap'],
  ['wall-m-denim', 'wall-w-linen', 'wall-m-leather'],
  ['wall-w-red', 'wall-m-overshirt', 'wall-w-pleats'],
  ['wall-m-workwear', 'wall-w-knitset', 'wall-m-varsity'],
  ['wall-w-blonde', 'wall-m-preppy', 'wall-w-track'],
];

// Real shops' product pages as their phone sites lay them out, each with the shop's own packshot (founder, 2026-11-01):
// the phone swipes through the open tabs, then shares the last one to DressYou. Their words are copy, per language
// (src/i18n/copy.ts, how.shops), and `garment` is the shared piece cut out.
export type Shop = 'uniqlo' | 'arcteryx' | 'zara';
export interface ShopPage { shop: Shop; domain: string; image: ImageId }
// The phone's try-ons are studio photos in the hero's recipe (founder, 2026-10-30), not cutouts.
// Each try-on room lists the outfit's pieces as the app does (NavTryOnRoom): every one a cutout, whole on its tile.
// Their names and sizes are copy (src/i18n/copy.ts, how.tryOn.rooms), in the same order.
// Explore opens a post into the posts after it, as the app's post view does (NavLookTall); `items` is how many pieces a
// post links, which shows its "try". Their captions are copy (how.feed.posts), in the same order.
// The wardrobe (NavWardrobeC): each piece with its brand (the shop it came from, data/manifest.json) and its type; `fav`
// shows the heart, `missing` the amber dot of a piece with details to complete.
export type PieceKind = 'outerwear' | 'tops' | 'bottoms' | 'shoes' | 'accessories';
export interface WardrobePiece { id: ImageId; brand: string; kind: PieceKind; fav?: boolean; missing?: boolean }
// The outfit maker (NavOutfitMaker): one row per type, swiped from `from` to `to`; a row with no pieces shows its word.
export interface MakerRow { kind: PieceKind; items: ImageId[]; from: number; to: number }
export interface ExplorePost extends Post { items?: number; counts: [number, number, number, number] }
export const HOW: {
  shop: { pages: ShopPage[]; garment: ImageId; render: ImageId; pieces: ImageId[]; buy: number };
  wardrobe: { grid: WardrobePiece[]; start: ImageId; maker: MakerRow[]; render: ImageId; pieces: ImageId[] };
  feed: { grid: ImageId[]; opened: number; posts: ExplorePost[]; render: ImageId; pieces: ImageId[]; buy: number };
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
    buy: 0,
  },
  // A piece is tapped, its page's "wear it with…" opens the outfit maker, whose rows are swiped to the bottoms and the
  // shoes; "see it on me" is the tap.
  wardrobe: {
    grid: [
      { id: 'g-navy-overshirt', brand: 'Zara', kind: 'outerwear' }, { id: 'g-black-knit-polo', brand: 'Les Deux', kind: 'tops', fav: true },
      { id: 'g-ecru-trousers', brand: 'Zara', kind: 'bottoms' }, { id: 'g-brown-loafers', brand: 'Sebago', kind: 'shoes' },
      { id: 'g-white-oxford-shirt', brand: "Drake's", kind: 'tops' }, { id: 'g-black-cap', brand: 'New Era', kind: 'accessories', missing: true },
      { id: 'g-black-wide-trousers', brand: 'Massimo Dutti', kind: 'bottoms', fav: true }, { id: 'g-grey-crewneck', brand: 'Asket', kind: 'tops' },
      { id: 'g-white-sneakers', brand: 'Veja', kind: 'shoes', missing: true }, { id: 'g-brown-coat', brand: 'Zara', kind: 'outerwear' },
      { id: 'g-dark-straight-jeans', brand: 'A.P.C.', kind: 'bottoms', missing: true }, { id: 'g-chelsea-boots', brand: 'Dr. Martens', kind: 'shoes' },
    ],
    start: 'g-black-knit-polo',
    maker: [
      { kind: 'outerwear', items: [], from: 0, to: 0 },
      { kind: 'tops', items: ['g-grey-crewneck', 'g-black-knit-polo', 'g-white-oxford-shirt'], from: 1, to: 1 },
      { kind: 'bottoms', items: ['g-black-wide-trousers', 'g-dark-straight-jeans', 'g-ecru-trousers', 'g-pinstripe-trousers'], from: 0, to: 2 },
      { kind: 'shoes', items: ['g-chelsea-boots', 'g-white-sneakers', 'g-brown-boots', 'g-brown-loafers'], from: 0, to: 3 },
      { kind: 'accessories', items: [], from: 0, to: 0 },
    ],
    render: 'render-m-polo',
    pieces: ['g-black-knit-polo', 'g-ecru-trousers', 'g-brown-loafers'],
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
      { handle: 'sofia', age: '2h', image: 'feed-w-market', items: 4, counts: [312, 18, 41, 6] },
      { handle: 'omar', age: '3h', image: 'feed-m-bridge', counts: [187, 9, 12, 3] },
      { handle: 'linh', age: '4h', image: 'feed-w-shirt', items: 2, counts: [526, 34, 88, 14] },
    ],
    render: 'render-w-shirt',
    pieces: ['g-black-satin-skirt', 'g-white-oxford-shirt'],
    buy: 0,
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
  sea: ['g-trench', 'g-navy-overshirt', 'g-ecru-trousers', 'g-grey-crewneck', 'g-brown-boots', 'g-dark-straight-jeans', 'g-white-oxford-shirt', 'g-brown-coat', 'g-white-sneakers', 'g-taupe-sweater',
    'g-black-wide-trousers', 'g-brown-loafers', 'g-white-tank', 'g-barrel-jeans', 'g-black-knit-polo', 'g-zara-coat', 'g-chelsea-boots', 'g-pinstripe-trousers', 'g-black-tee', 'g-black-satin-skirt'],
  wall: [
    ['feed-w-market', 'feed-m-canal', 'feed-w-gallery'],
    ['feed-m-coffee', 'feed-w-bakery', 'feed-m-bridge'],
    ['feed-w-terrace', 'feed-m-park', 'feed-w-steps'],
    ['feed-m-stairs', 'feed-w-hallway', 'feed-m-lounge'],
  ],
  looks: ['render-w-turtleneck', 'render-w-shirt', 'render-w-coat', 'render-w-knit', 'render-w-slipdress', 'render-w-trench'],
};
