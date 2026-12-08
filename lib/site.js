// Real photos go here once you have them. Put the file in public/img and set the path.
// Leave null and the site uses its brand art instead of a placeholder.
export const PHOTOS = {
  hero: '/img/table.jpg',
  about: null,
  con: null,       // your con table
  grades: { 'Grades K to 3': null, 'Grades 4 to 8': null, 'Grades 6 to 12': null, Kits: null, Homeschool: null },
};
export const NOTE = {
  date: 'October 18, 2026',
  title: "We're back from Gamehole Con, and the shelf is open.",
  body: "Elder Brain Games started because we homeschool and kept finding games that taught something real, then watched teacher friends have no way to buy them with school money. So we built the thing we wanted: a shop where every game has been played at our table, scored by our kids, and comes with a quote your office can approve. Publishers, we're recruiting. Teachers, tell us what you need for your room and we'll find it.",
  sig: 'Alex and Curtis, Niles, Michigan',
};
// The big numbers under the home page hero. Keep these true: each one is a rule
// stated elsewhere on the site (scorecard, seal, payment terms, quote validity).
export const NUMBERS = [
  ['25', 'points on the scorecard. Every judge, every game.'],
  ['20', 'is what it takes to earn the seal.'],
  ['30', 'days to pay on a school purchase order.'],
  ['60', 'days a quote stays good while your office decides.'],
];

// Photo captions. Edit these freely; they are the only words on the photos.
export const CAPTIONS = {
  hero: 'One of our tables, mid-game.',
  detail: 'What a table looks like an hour in.',
  alex: 'Alex. Ten years of purchasing and ERP before this.',
};

// ---------- Brand home page content. Edit freely. ----------
export const CONTACT = { email: 'hello@elderbraingames.com', discord: 'https://discord.gg/ZAcbvBBf7', instagram: 'https://www.instagram.com/elderbraingames', youtube: null, podcast: null }; // paste real links to turn the buttons on
export const TICKER = ['Call of Cthulhu', 'D&D, every edition', 'Convention tables', 'Online tables', "That's a Crit"];
export const WHAT = [
  ['We run games', 'Call of Cthulhu and D&D, at conventions and online. Original scenarios, real props, and the lights off when the room allows it.'],
  ['We make things', "That's a Crit, our review channel and podcast. The Fleshville series of horror scenarios, with a new one out in April. A rulebook on the workbench."],
  ['We show up', "Gamehole Con, Gary Con, and anywhere else somebody clears off a table. If you see us, sit down."],
];
export const STATS = [
  ['2', 'Game masters', 'Alex runs the horror. Curtis runs the dungeons. Sometimes we trade.'],
  ['14', 'Hours behind the screen', 'What Alex ran at Gamehole Con 2026 across three sessions.'],
  ['4', 'Days at Gary Con', 'March 18 to 21, 2027, in Lake Geneva. D&D Jeopardy and Scouts Against Cthulhu.'],
  ['1', 'Kitchen table', 'Where every scenario gets written, broken, and fixed before strangers see it.'],
];
export const SIGHTINGS = [
  { kind: 'Convention', title: 'Gary Con 2027', where: 'Lake Geneva, Wisconsin · March 18 to 21', body: 'Alex is running D&D Jeopardy, plus Scouts Against Cthulhu. Berets and merit badges are provided. Bring a flashlight.' },
  { kind: 'Convention', title: 'Chaosium Con 2027', where: 'Ann Arbor, Michigan · April', body: 'New games. A special event, Fleshville: Cthulhu Vs. Mothman, and the next release in the Fleshville series, Fleshville: The Frontier.' },
  { kind: 'Online', title: 'Online tables', where: 'Discord · open now', href: 'https://discord.gg/ZAcbvBBf7', body: 'Sign up for a seat at a game run by Alex or Curtis. Call of Cthulhu on one side of the server, D&D on the other.' },
  { kind: 'Show', title: "That's a Crit", where: 'Video and podcast', body: 'We review tabletop games the way we talk about them in the car on the way home from a con.' },
  { kind: 'Played', title: 'Gamehole Con 2026', where: 'Madison, Wisconsin · October', body: 'Two Fleshville scenarios: The Asylum, and Where\'s My Mummy?' },
  { kind: 'Book', title: 'Back in My Day', where: 'On the workbench', body: 'Old-school rules for 5E tables. A rulebook for serious-ish players.' },
];
