// differences.js — the campaign catalogue: eight scenes, twelve hand-placed
// differences each. Difficulty slices the list: easy plays the first 7,
// normal the first 10, hard all 12 (the last ones are the subtlest).
// x/y/r are in the 640x560 scene space and double as the click target.

import { renderNightMarket } from './scenes-market.js';
import { renderBakery, renderBookshop } from './scenes-interior.js';
import { renderGreenhouse, renderHarbour, renderStation } from './scenes-nature.js';
import { renderWorkshop, renderFestival } from './scenes-festival.js';

const diff = (id, x, y, r, label) => ({ id, x, y, r, label });

export const DIFFICULTIES = {
  easy:   { key: 'easy',   name: 'Cosy',   count: 7,  seconds: 240, scorePerFind: 100 },
  normal: { key: 'normal', name: 'Keen',   count: 10, seconds: 210, scorePerFind: 150 },
  hard:   { key: 'hard',   name: 'Eagle',  count: 12, seconds: 180, scorePerFind: 220 },
};

export const SCENES = [
  {
    id: 'market', title: "Pippa's Night Market", place: 'Lantern Row',
    blurb: 'Noodle steam, fruit stalls and one very smug cat.',
    accent: '#ff9d5c', render: renderNightMarket,
    differences: [
      diff('market-lantern', 96, 352, 44, 'The big lantern changed colour'),
      diff('market-sign', 187, 289, 54, 'The stall sign says something else'),
      diff('market-awning', 491, 264, 58, 'The fruit-stall awning changed colour'),
      diff('market-moon', 552, 76, 46, 'The moon shrank'),
      diff('market-apples', 424, 352, 36, 'An apple vanished from the pile'),
      diff('market-bottle', 584, 378, 38, 'A bottle is missing'),
      diff('market-cat', 150, 502, 50, "The cat's tail drooped"),
      diff('market-jar', 70, 376, 29, 'The pickle jar changed flavour'),
      diff('market-peppers', 252, 366, 40, 'A chilli pepper is missing'),
      diff('market-window', 449, 199, 34, 'A window went dark'),
      diff('market-bulb', 164, 215, 30, 'A festival bulb went out'),
      diff('market-flag', 335, 247, 34, 'One bunting flag changed colour'),
    ],
  },
  {
    id: 'bakery', title: 'The Corner Bakery', place: 'Crumb Lane',
    blurb: 'Warm bread, taller cakes, and an oven that never cools.',
    accent: '#ffb03a', render: renderBakery,
    differences: [
      diff('bakery-sign', 320, 117, 58, 'The shop sign changed'),
      diff('bakery-clock', 556, 128, 48, 'The clock tells a different time'),
      diff('bakery-oven', 520, 411, 52, 'The oven flames died down'),
      diff('bakery-cherries', 150, 352, 44, 'Cherries are missing from the cake'),
      diff('bakery-lamp', 452, 176, 44, 'The lamp shade changed colour'),
      diff('bakery-curtain', 96, 141, 46, 'The curtains changed colour'),
      diff('bakery-cupcake', 70, 252, 40, 'A cupcake changed flavour'),
      diff('bakery-jar', 282, 164, 36, 'A jam jar changed flavour'),
      diff('bakery-loaf', 322, 276, 40, 'A loaf is missing'),
      diff('bakery-bag', 388, 426, 42, 'The shopping bag changed colour'),
      diff('bakery-plant', 596, 498, 42, 'The plant lost its flowers'),
      diff('bakery-cat', 66, 512, 44, "The bakery cat's tail drooped"),
    ],
  },
  {
    id: 'greenhouse', title: 'The Glass Greenhouse', place: 'Fern Hollow',
    blurb: 'Sunlight, seedlings and butterflies with opinions.',
    accent: '#57b877', render: renderGreenhouse,
    differences: [
      diff('gh-sign', 320, 259, 42, 'The hanging sign changed'),
      diff('gh-sun', 108, 96, 50, 'The sun shrank'),
      diff('gh-can', 322, 486, 52, 'The watering can changed colour'),
      diff('gh-butterfly', 196, 268, 40, 'A butterfly changed colour'),
      diff('gh-hanging', 320, 204, 40, 'A hanging plant is missing'),
      diff('gh-pot', 466, 342, 40, 'A potted plant vanished'),
      diff('gh-bird', 492, 128, 38, 'The little bird flew away'),
      diff('gh-flowers', 176, 322, 44, 'A plant lost its flowers'),
      diff('gh-jar', 404, 462, 36, 'The seed jar changed colour'),
      diff('gh-basket', 562, 500, 42, 'Fruit is missing from the basket'),
      diff('gh-cat', 70, 514, 44, "The greenhouse cat's tail drooped"),
      diff('gh-butterfly2', 478, 298, 31, 'The second butterfly changed colour'),
    ],
  },
  {
    id: 'bookshop', title: 'The Quiet Bookshop', place: 'Chapter Street',
    blurb: 'Tall shelves, a globe, and tea going cold.',
    accent: '#c39bff', render: renderBookshop,
    differences: [
      diff('book-sign', 320, 270, 38, 'The sign changed'),
      diff('book-globe', 320, 334, 50, 'The continents changed colour'),
      diff('book-lamp', 288, 392, 46, 'The reading lamp changed colour'),
      diff('book-cushion', 162, 422, 42, 'The cushion changed colour'),
      diff('book-moon', 356, 126, 38, 'The moon outside shrank'),
      diff('book-stack', 498, 466, 48, 'A book is missing from the stack'),
      diff('book-teacup', 574, 437, 40, 'The teacup changed colour'),
      diff('book-lean', 118, 232, 38, 'A book started leaning'),
      diff('book-ladder', 276, 272, 29, 'A ladder rung is missing'),
      diff('book-plant', 596, 118, 42, 'The shelf plant bloomed'),
      diff('book-cat', 392, 510, 44, "The bookshop cat's tail drooped"),
      diff('book-lantern', 120, 66, 38, 'A paper lantern changed colour'),
    ],
  },
  {
    id: 'harbour', title: 'Harbour at Dawn', place: 'Pier 9',
    blurb: 'Fishing boats, gulls, and the lighthouse clocking off.',
    accent: '#3fbfae', render: renderHarbour,
    differences: [
      diff('hb-lighthouse', 538, 326, 54, 'The lighthouse stripes changed colour'),
      diff('hb-sail', 232, 336, 52, 'The big sail changed colour'),
      diff('hb-sun', 158, 302, 52, 'The rising sun shrank'),
      diff('hb-boat', 420, 420, 52, 'The little boat sailed away'),
      diff('hb-sign', 348, 441, 46, 'The pier sign changed'),
      diff('hb-flag', 228, 278, 36, 'The boat flag changed colour'),
      diff('hb-barrel', 122, 512, 42, 'A barrel is missing'),
      diff('hb-lamp', 538, 196, 40, 'The lighthouse lamp went out'),
      diff('hb-gull', 238, 108, 44, "A gull's wing dipped"),
      diff('hb-fish', 232, 482, 40, 'The fish in the crate vanished'),
      diff('hb-cat', 438, 514, 44, "The harbour cat's tail drooped"),
      diff('hb-rope', 356, 522, 38, 'The rope coil changed colour'),
    ],
  },
  {
    id: 'station', title: 'The Little Station', place: 'Platform 2',
    blurb: 'One train, two suitcases, and nowhere to hurry to.',
    accent: '#ff6b81', render: renderStation,
    differences: [
      diff('st-sign', 320, 117, 58, 'The platform sign changed'),
      diff('st-clock', 556, 118, 50, 'The station clock changed time'),
      diff('st-suitcase', 248, 508, 47, 'The big suitcase changed colour'),
      diff('st-lamp', 120, 132, 46, 'The platform lamp changed colour'),
      diff('st-pigeon', 150, 452, 38, 'The pigeon wandered off'),
      diff('st-window', 341, 281, 40, 'A train window went dark'),
      diff('st-book', 392, 458, 40, 'The book on the bench is missing'),
      diff('st-plant', 588, 464, 34, 'The platform plant lost its flowers'),
      diff('st-stamp', 562, 494, 28, 'The ticket stamp changed colour'),
      diff('st-case2', 260, 454, 37, 'The small suitcase changed colour'),
      diff('st-cat', 84, 514, 44, "The station cat's tail drooped"),
      diff('st-lantern', 448, 150, 38, 'A paper lantern changed colour'),
    ],
  },
  {
    id: 'workshop', title: 'The Toy Workshop', place: 'Tinker Lane',
    blurb: 'A rocket, a robot and a teddy who changes his bow tie.',
    accent: '#ffb03a', render: renderWorkshop,
    differences: [
      diff('toy-sign', 320, 110, 56, 'The workshop sign changed'),
      diff('toy-rocket', 104, 258, 46, 'The rocket changed colour'),
      diff('toy-teddy', 340, 258, 48, "The teddy's bow tie changed colour"),
      diff('toy-train', 486, 278, 50, 'The train carriage changed colour'),
      diff('toy-clock', 556, 118, 46, 'The workshop clock tells a different time'),
      diff('toy-drum', 262, 408, 46, 'The drum changed colour'),
      diff('toy-horse', 518, 398, 52, "The rocking horse's mane changed colour"),
      diff('toy-robot', 222, 240, 42, "The robot's eyes went dark"),
      diff('toy-kite', 576, 240, 40, 'The kite changed colour'),
      diff('toy-blocks', 118, 386, 38, 'A letter block vanished from the stack'),
      diff('toy-ball', 388, 420, 38, 'The ball changed its colours'),
      diff('toy-cat', 84, 512, 44, "The workshop cat's tail drooped"),
    ],
  },
  {
    id: 'festival', title: 'The Lantern Festival', place: 'Riverside Fair',
    blurb: 'A ferris wheel, a carousel and lanterns drifting downstream.',
    accent: '#ff6b81', render: renderFestival,
    differences: [
      diff('fest-sign', 214, 172, 56, 'The festival sign changed'),
      diff('fest-wheel', 517, 332, 44, 'A ferris-wheel cabin went dark'),
      diff('fest-carousel', 150, 266, 56, 'The carousel roof changed colour'),
      diff('fest-moon', 88, 82, 44, 'The festival moon shrank'),
      diff('fest-firework', 302, 88, 46, 'A firework changed colour'),
      diff('fest-boat', 392, 424, 44, "The boat's lantern went out"),
      diff('fest-cat', 66, 512, 44, "The festival cat's tail drooped"),
      diff('fest-flag', 357, 224, 32, 'One bunting flag went dark'),
      diff('fest-lantern', 252, 492, 36, 'A floating lantern changed colour'),
      diff('fest-balloons', 566, 388, 42, 'The balloon bunch floated away'),
      diff('fest-horse', 204, 390, 42, 'A carousel horse vanished'),
      diff('fest-bulb', 389, 291, 30, 'A ferris-wheel bulb went out'),
    ],
  },

];

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) ?? SCENES[0];
}

/** The differences in play for a scene at a difficulty (nested slices). */
export function activeDifferences(scene, difficultyKey) {
  return scene.differences.slice(0, DIFFICULTIES[difficultyKey].count);
}
