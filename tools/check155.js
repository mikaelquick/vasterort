// The places rebuilt after Street View 30 December (likt.js): you can still walk where you should, the new walls stop you, and no lamp or tree stands in a doorway
(() => {
  const G = __blod, bad = [], P = [];
  const walk = (n, a, b, want) => { const p = { x: a[0], y: G.groundY(...a), z: a[1], me: 1 }, l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.ceil(l / .1); for (let i = 0; i < k; i++) { p.x += (b[0] - a[0]) / k; p.z += (b[1] - a[1]) / k; p.y = G.groundY(p.x, p.z); G.collide(p, .35); } const left = Math.hypot(b[0] - p.x, b[1] - p.z), through = left < 1; P.push([n, +left.toFixed(1)]); if (through !== want) bad.push(n + (want ? ' is shut' : ' is open')); };
  const R = G.ROOMS.find(R => R.b === 77705 && R.i === 1), at = d => [R.x + R.nx * d, R.z + R.nz * d];
  walk('door of Kirunagatan 4', at(6), at(1), true);
  walk('behind the ramp', [-44.6, -160.5], [-32, -173.6], true);
  walk('wall by Aregaraget', [104, 193], [110, 199], false);
  walk('past the garage to the parking', [119.5, 184], [119.5, 197], true);
  walk('along the trees', [112, 187.2], [100, 199.2], true);
  walk('wall at the parking on Vittangigatan', [-76, 81], [-69, 88], false);
  walk('pavement there', [-68, 78.2], [-80, 90], true);
  walk('past the tables at McDonalds', [112, -15], [126, -1], true);
  walk('along Vallingbyplan 1', [38, 120.6], [20, 102.3], true);
  return JSON.stringify({ bad, P });
})()
