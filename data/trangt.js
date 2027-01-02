// Where it is narrow on the rails, see src/trangt.js. Measured by RACKTABELL() in tools/check206.js, and then looked through by eye: the leaves of a tree are no wall, and the top of the wall beside him is no ceiling
// where it begins and how long it is: { v: [from, to, side of the wall (1 left, -1 right), how far off], l: [from, to, how high over the rail] }, in metres
const TUNNEL = s => ({ v: [[1, 9.6, s, .05]], l: [[8.6, 9.6, 2.12]] });
export const TRANGT = {
  '-99,27,38': { v: [[2.4, 38, -1, .25]], l: [] }, // the long stairs by Trappan, along the house of brick
  '-103,23,38': { v: [[6.9, 38, 1, .05]], l: [] }, // and along the glass
  '-77,39,24': { v: [[14.9, 21.5, -1, .05]], l: [] },
  '15,-78,16': { v: [[2.2, 16, -1, .05]], l: [[0, 1, 2.09], [1, 2, 2.42], [2, 2.5, 2.74]] }, // the escalators at Coop
  '12,-80,16': { v: [], l: [[0, .5, 2.09], [.5, 1.5, 2.89], [1.5, 2, 3.22]] },
  '10,-82,16': { v: [[2.2, 12, 1, .05]], l: [[0, 1, 2.09], [1, 2, 2.42], [2, 2.5, 2.74], [12, 13, 2.13], [13, 14, 2.46], [14, 15, 2.78], [15, 16, 3.11]] },
  '-45,-75,10': TUNNEL(1), '-43,-77,10': TUNNEL(-1), '-52,-68,10': TUNNEL(-1), '-54,-66,10': TUNNEL(1), // down to the trains
  '191,17,31': { v: [], l: [[2.99, 5.99, 1.85], [5.99, 7.48, 2.71]] }, // under trees
  '26,-68,40': { v: [], l: [[0, 40, 2.63]] },
  '104,-213,98': { v: [], l: [[86.1, 87.2, 1.6]] },
  '113,-101,8': { v: [], l: [[0, 2.5, 1.07], [2.5, 3, 2.37], [5.5, 8, 1.07], [8, 8.5, 2.25]] },
  '145,-67,9': { v: [], l: [[0, 2.4, 1.07], [2.4, 2.8, 1.41], [5.6, 8.1, 1.07]] },
  '122,-108,6': { v: [], l: [[.4, 2.5, 1.07], [2.5, 3, 2.06], [3.4, 5.5, 1.07]] },
  '154,-73,7': { v: [], l: [[.4, 2.8, 1.07], [3.7, 6, 1.07]] },
  '90,-108,10': { v: [[0, 5.8, 1, .2]], l: [] },
  '61,-118,7': { v: [], l: [[.5, 6.9, 1.13]] }, // the lanterns at Josephs Bar
};
