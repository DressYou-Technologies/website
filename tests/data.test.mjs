import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';
import sharp from 'sharp';
import * as site from '../src/data/site.ts';
import { PAGES } from '../src/info/index.ts';

const ASSETS = new URL('../src/assets/', import.meta.url);
const GROUPS = ['people', 'feed', 'garments', 'shops', 'company'];
// The product's image model: 2.5 made half of the feed's posts, 2.6 the other half and everyone the site dresses.
const MODELS = ['gpt-image-2.5-sunburst', 'gpt-image-2.6-sunburst'];
const WALL_COLUMNS = 9;
const WALL_ROWS = 3;
// Founder, 2026-10-30: the hero shows studio renders of 27 different people, women and men within one of each other,
// and men and women share the rest of the site.
const WALL_PEOPLE = 27;
const BALANCE_SLACK = 1;
const WEBP_ALPHA_FLAG = 0x10; // VP8X header flag: the image carries an alpha channel

const masters = new Map();
for (const group of GROUPS) {
  for (const file of await readdir(new URL(`${group}/`, ASSETS))) {
    const id = file.replace(/\.(jpg|webp)$/, '');
    assert.ok(!masters.has(id), `${id} is in two groups`);
    masters.set(id, group);
  }
}
const cutout = async (id) => {
  const bytes = await readFile(new URL(`${masters.get(id)}/${id}.webp`, ASSETS)).catch(() => null);
  return bytes !== null && bytes.toString('ascii', 12, 16) === 'VP8X' && (bytes[20] & WEBP_ALPHA_FLAG) !== 0;
};
const manifest = JSON.parse(await readFile(new URL('manifest.json', ASSETS), 'utf8'));

// Every string in the data that names an image: anything shaped like an asset id.
const ids = (value) => typeof value === 'string'
  ? (/^(twin|render-|wall-|feed-|g-|shop-|manifesto-)/.test(value) ? [value] : [])
  : Array.isArray(value) || (value && typeof value === 'object') ? Object.values(value).flatMap(ids) : [];

test('every image id in the data exists as a master', () => {
  const used = ids(site);
  assert.ok(used.length > 50);
  for (const id of used) assert.ok(masters.has(id), `${id} has no master`);
});

// A master is either generated, naming its model, or a shop's own photo, naming where it came from (founder, 2026-11-01).
test('every master has a manifest entry: its model, or the shop, product and photo it comes from', () => {
  for (const id of masters.keys()) {
    const { model, source } = manifest[id] ?? {};
    assert.ok(MODELS.includes(model) || (source?.brand && source.product && /^https:/.test(source.productUrl) && /^https:/.test(source.imageUrl)), id);
  }
});

test('the wall is 9 columns of 3 different people, none repeated', () => {
  assert.equal(site.WALL.length, WALL_COLUMNS);
  const seen = new Set(site.WALL.flat());
  for (const column of site.WALL) assert.equal(column.length, WALL_ROWS);
  const wallPeople = [...masters.keys()].filter((id) => id.startsWith('wall-'));
  assert.equal(wallPeople.length, WALL_PEOPLE);
  for (const id of wallPeople) assert.ok(seen.has(id), `${id} is not on the wall`);
});

test('every master is used somewhere on the site', () => {
  const used = new Set([...ids(site), ...PAGES.flatMap(({ figure, share, picture, steps = [] }) => [...Object.values(figure).flat(), ...share, picture, ...steps.flat()])]);
  for (const id of masters.keys()) assert.ok(used.has(id), `${id} is not used`);
});

// Founder, 2026-12-22: "make sure the padding is good inside the image". The information pages draw no frame around their
// people, so each picture is the panel's own colour out to its edges, with as much room above the head as below the feet.
test('every look stands on the panel\'s flat ground, with the same room above as below', async () => {
  const ground = (await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8')).match(/--studio: #(\w{6})/)[1].match(/../g).map((hex) => parseInt(hex, 16));
  const WIDTH = 256, FLAT = 4, BODY = 24, ROOM = [.08, .12];
  const looks = [...masters.keys()].filter((id) => /^(look-|twin-w-basics$)/.test(id));
  assert.ok(looks.length > 20);
  await Promise.all(looks.map(async (id) => {
    const { data, info: { width, height } } = await sharp(new URL(`people/${id}.jpg`, ASSETS).pathname).resize(WIDTH).raw().toBuffer({ resolveWithObject: true });
    const off = (x, y) => Math.max(...ground.map((tone, c) => Math.abs(data[(y * width + x) * 3 + c] - tone)));
    for (let y = 0; y < height; y++) for (const x of [0, width - 1]) assert.ok(off(x, y) <= FLAT, `${id}: its side shows at ${x}, ${y}`);
    for (let x = 0; x < width; x++) for (const y of [0, height - 1]) assert.ok(off(x, y) <= FLAT, `${id}: its edge shows at ${x}, ${y}`);
    const rows = Array.from({ length: height }, (_, y) => y).filter((y) => { for (let x = 0; x < width; x++) if (off(x, y) > BODY) return true; return false; });
    for (const room of [rows[0] / height, 1 - (rows.at(-1) + 1) / height]) assert.ok(room > ROOM[0] && room < ROOM[1], `${id}: ${(room * 100).toFixed(1)}% of room`);
  }));
});

// The home page's people stand on paper of several tones, a little darker behind them than on the floor: what a row holds
// besides its own two ends is the person.
test('everyone on the wall and in the try-ons has one size, with the same room above as below', async () => {
  const WIDTH = 256, BODY = 24, ROOMS = { wall: .10, render: .07 }, SLACK = .012;
  const people = [...masters.keys()].filter((id) => /^(wall|render)-/.test(id));
  assert.ok(people.length > WALL_PEOPLE);
  await Promise.all(people.map(async (id) => {
    const { data, info: { width, height } } = await sharp(new URL(`people/${id}.jpg`, ASSETS).pathname).resize(WIDTH).raw().toBuffer({ resolveWithObject: true });
    const at = (x, y, c) => data[(y * width + x) * 3 + c];
    const holds = (y) => { for (let x = 0; x < width; x++) for (let c = 0; c < 3; c++) if (Math.abs(at(x, y, c) - (at(0, y, c) + at(width - 1, y, c)) / 2) > BODY) return true; return false; };
    const rows = Array.from({ length: height }, (_, y) => y).filter(holds);
    for (const room of [rows[0] / height, 1 - (rows.at(-1) + 1) / height]) assert.ok(Math.abs(room - ROOMS[id.split('-')[0]]) < SLACK, `${id}: ${(room * 100).toFixed(1)}% of room`);
  }));
});

test('men and women share the feed and the try-ons', () => {
  const posts = site.FEED_TRACKS.flat().map((post) => post.image);
  const men = posts.filter((id) => id.startsWith('feed-m-')).length;
  assert.ok(Math.abs(men - (posts.length - men)) <= BALANCE_SLACK, `${men} of ${posts.length} posts are men`);
  const renders = [site.HOW.shop.render, site.HOW.wardrobe.render, site.HOW.feed.render, ...site.OUTFITS.map((o) => o.render), ...site.FRIEND_ROUNDS.flatMap((round) => round.looks)];
  const male = renders.filter((id) => /^(twin|render)-m-/.test(id)).length;
  assert.ok(male > 0 && Math.abs(male - (renders.length - male)) <= BALANCE_SLACK, `${male} of ${renders.length} try-ons are the male twin`);
});

test('the wall is studio renders, as many women as men within one', () => {
  for (const id of site.WALL.flat()) assert.match(id, /^wall-[wm]-/, `${id} is not a wall render`);
  assert.equal(new Set(site.WALL.flat()).size, WALL_PEOPLE, 'a person appears twice');
  const women = [...masters.keys()].filter((id) => id.startsWith('wall-w-')).length;
  assert.ok(Math.abs(women - (WALL_PEOPLE - women)) <= BALANCE_SLACK, `${women} of ${WALL_PEOPLE} are women`);
});

test('every garment is a transparent cutout', async () => {
  const ids = [...masters.keys()].filter((id) => /^g-/.test(id));
  assert.ok(ids.length > 15);
  for (const id of ids) assert.ok(await cutout(id), `${id} is not a transparent WebP`);
});

test('each outfit piece comes from its row', () => {
  assert.deepEqual(site.WARDROBE_ROWS.map((row) => row.length), [4, 4, 4, 3]);
  for (const row of site.WARDROBE_ROWS) assert.equal(new Set(row).size, row.length);
  for (const outfit of site.OUTFITS) {
    outfit.pieces.forEach((piece, i) => assert.ok(site.WARDROBE_ROWS[i].includes(piece), `${piece} is not in row ${i}`));
  }
});

test("the phone's outfit builder opens on the piece tapped and wears pieces its wardrobe holds", () => {
  const { grid, favourites, start, places } = site.HOW.wardrobe;
  assert.ok(grid.includes(start), start);
  for (const id of favourites) assert.ok(grid.includes(id), `${id} is a favourite the grid does not show`);
  assert.equal(places[0].worn, start);
  for (const { slot, items, worn } of places) {
    assert.ok(items.includes(worn), `${slot}: ${worn} is not among its pieces`);
    assert.equal(new Set(items).size, items.length, `${slot}: a piece shows twice`);
  }
});

test("the feed story's render wears the post's look", () => {
  assert.equal(site.HOW.feed.posts.at(-1).image, 'feed-w-shirt');
  assert.equal(site.HOW.feed.posts[0].image, site.HOW.feed.grid[site.HOW.feed.opened], 'the post opened is the tile tapped');
  assert.equal(site.HOW.feed.render, 'render-w-shirt');
  assert.deepEqual(site.LOOK_PIECES, ['g-black-cap', 'g-trench', 'g-white-tank', 'g-barrel-jeans', 'g-brown-boots']);
});

test("every try-on is a studio photo in the hero's recipe, not a cutout", () => {
  for (const id of [site.HOW.shop.render, site.HOW.wardrobe.render, site.HOW.feed.render, ...site.OUTFITS.map((o) => o.render), ...site.FRIEND_ROUNDS.flatMap((round) => round.looks)]) {
    assert.match(id, /^render-[wm]-/, id);
    assert.equal(masters.get(id), 'people', id);
  }
});

// Each shop page shows that shop's own packshot of its piece, never a model wearing it (founder, 2026-10-30 and
// 2026-11-01), and the piece shared to DressYou is cut out like the wardrobe's.
test('every shop page in the share story shows its own shop\'s packshot, and the shared piece is cut out', async () => {
  for (const page of site.HOW.shop.pages) {
    assert.match(page.image, /^shop-/, page.domain);
    assert.equal(new URL(manifest[page.image].source.productUrl).hostname.replace(/^www\./, ''), page.domain, page.domain);
  }
  assert.ok(await cutout(site.HOW.shop.garment), site.HOW.shop.garment);
});

test('each friend has a name and a photo', async () => {
  assert.equal(site.FRIENDS.length, 6);
  for (const friend of site.FRIENDS) {
    assert.ok(friend.name.length > 1, friend.name);
    await readFile(new URL(`friends/${friend.photo}.jpg`, ASSETS)).catch(() => assert.fail(`${friend.photo} has no photo`));
  }
});

test('each round offers several looks, the person picks two and asks three friends, who each vote for one: a woman\'s round, then a man\'s', () => {
  const [first, second] = site.FRIEND_ROUNDS;
  assert.equal(site.FRIEND_ROUNDS.length, 2);
  for (const id of first.looks) assert.match(id, /^render-w-/, id);
  for (const id of second.looks) assert.match(id, /^render-m-/, id);
  for (const round of site.FRIEND_ROUNDS) {
    assert.ok(round.looks.length >= 3, 'more looks than the two picked');
    assert.equal(new Set(round.looks).size, round.looks.length);
    const [a, b] = round.picked;
    assert.ok(a !== b && round.looks[a] && round.looks[b], 'two different looks are picked');
    assert.equal(round.asked.length, 3, 'three friends are asked');
    assert.equal(new Set(round.asked).size, 3, 'three different friends');
    for (const f of round.asked) assert.ok(site.FRIENDS[f], `friend ${f} exists`);
    assert.equal(round.votes.length, round.asked.length, 'every friend asked votes');
    for (const vote of round.votes) assert.ok(vote === 0 || vote === 1, 'a vote is for one of the two');
    const forFirst = round.votes.filter((v) => v === 0).length;
    assert.notEqual(forFirst * 2, round.votes.length, 'the friends reach a majority');
  }
});
