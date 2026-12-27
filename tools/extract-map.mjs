// Turns raw OpenStreetMap (Overpass) data into the compact map the game uses.
// 1 unit = 1 metre, x = east, z = south, origin = 59.3627 N 17.8728 E.
import fs from 'node:fs';
const LAT = 59.3627, LON = 17.8728, K = 111320 * Math.cos(LAT * Math.PI / 180);
const r1 = v => Math.round(v * 10) / 10;
const xz = p => [r1((p.lon - LON) * K), r1(-(p.lat - LAT) * 111320)];
const { elements } = JSON.parse(fs.readFileSync('data/osm-raw.json', 'utf8'));
const R = 330;

// Hand-made knowledge from Street View: [style, height, name]
const B = {
  63795: ['shop', 9, 'Åhlénshuset'], 63800: ['tbana', 8, 'T-banehuset'], 77704: ['shopflats', 18, ''], 77712: ['bronze', 9, ''],
  63794: ['shop', 10, ''], 68190: ['bronze', 10, ''], 63968: ['kfem', 14, 'Kfem'], 14349: ['hall', 9, 'Hallen vid Årevägen'],
  77713: ['cream', 8, 'Konditori Pallas'], 77711: ['cream', 8.5, ''], 21556: ['shop', 8, ''],
  68149: ['cinema', 9, 'Fontänen'], 77714: ['white', 7, 'Trappan'], 77715: ['darkbrick', 5, 'Tegelhögen'], 77716: ['darkbrick', 5.5, 'Biblioteket'],
  69994: ['church', 9, 'S:t Tomas kyrka'], 77708: ['darkbrick', 6, ''], 33753: ['pink', 12, 'Västerortskyrkan'], 14061: ['towerpink', 33, ''],
  70670: ['lakar', 14, 'Läkarhuset'], 42179: ['tower', 18, ''], 77705: ['redbrick', 13, ''], 82535: ['white', 10, ''],
  70676: ['towerwhite', 33, ''], 70677: ['towerwhite', 21, ''], 70678: ['towerwhite', 21, ''], 14055: ['white', 11, 'Simhallen'],
  21567: ['brown', 12, ''], 67567: ['brown', 12, ''], 70167: ['redbrick', 12, ''], 69031: ['yellow', 9.5, ''], 63918: ['towerwhite', 19, ''],
  73882: ['log', 3, 'Jan-Pers stuga'], 83854: ['brown', 6, ''], 70694: ['yellow', 12, '']
};
const TOWERS = [77710, 68146, 73759, 83849, 14038, 14035, 14036, 14062, 63917, 63916, 14051, 14052, 14043];
const SKIP = [35044, 61428, 94762, 25336, 62308, 87244];

const out = { buildings: [], roads: [], green: [], trees: [], rails: [], plaza: [] };
for (const e of elements) {
  const t = e.tags || {};
  if (e.type === 'node') {
    if (t.natural === 'tree') { const p = xz(e); if (Math.abs(p[0]) < R && Math.abs(p[1]) < R) out.trees.push(p); }
    continue;
  }
  const g = e.geometry || (e.members || []).find(m => m.role === 'outer' && m.geometry)?.geometry;
  if (!g) continue;
  let P = g.map(xz);
  if (!P.some(p => Math.abs(p[0]) < R && Math.abs(p[1]) < R)) continue;
  const id = +String(e.id).slice(-5);
  const closed = P.length > 3 && P[0][0] === P.at(-1)[0] && P[0][1] === P.at(-1)[1];
  if (t.building || t['building:part']) {
    if (SKIP.includes(id)) continue;
    if (closed) P.pop();
    P = P.filter((p, i) => { const q = P[(i + 1) % P.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.35; });
    let a = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; });
    if (a < 0) P.reverse();
    if (Math.abs(a / 2) < 14) continue;
    const gab = t['roof:shape'] === 'gabled';
    let [s, h, n] = B[id] || (TOWERS.includes(id) ? ['tower', 33, ''] : gab || t.building === 'apartments' ? [id % 3 ? 'redbrick' : 'yellow', (+t['building:levels'] || 3) * 3.1, ''] : ['brown', Math.abs(a / 2) < 80 ? 3 : 7, '']);
    const tile = gab || ['brown', 'redbrick', 'yellow', 'log'].includes(s) && Math.abs(a / 2) < 3200;
    out.buildings.push({ id, s, h: r1(h), n: n || undefined, tile: tile || undefined, p: P });
  } else if (t.railway === 'subway' && !t.tunnel) out.rails.push(P);
  else if (t.highway && t.highway !== 'steps' && t.highway !== 'construction') {
    if (t.layer === '-1') continue;
    const w = { secondary: 12, tertiary: 8, residential: 7, unclassified: 7, living_street: 5, service: 4.5, pedestrian: 5 }[t.highway] || 2.4;
    out.roads.push({ k: w > 3 && t.highway !== 'pedestrian' ? 'road' : t.highway === 'pedestrian' ? 'ped' : 'path', w, n: t.name, p: P, c: closed && t.area === 'yes' || undefined });
  } else if (t.amenity === 'parking' && t.layer !== '-1') out.roads.push({ k: 'park', w: 0, p: P, c: true });
  else if (closed && (t.landuse === 'retail')) out.plaza.push(P);
  else if (closed && (['grass', 'forest', 'meadow'].includes(t.landuse) || t.leisure === 'park' || ['wood', 'scrub', 'grassland'].includes(t.natural)))
    out.green.push({ k: t.landuse === 'forest' || t.natural === 'wood' || t.natural === 'scrub' ? 'forest' : 'grass', p: P });
}
{ const P = out.buildings.find(b => b.id === 21567)?.p, at = d => [0, 1].map(k => r1(P[15][k] + (P[11][k] - P[15][k]) * d / 53.6)); if (P) [50, 36, 18].forEach((d, i) => P[12 + i] = at(d)); } // the middle of the long house in Vittangigatan is one straight front of three stairwells (Street View 2026), the map has three small kinks in it
fs.writeFileSync('data/map.json', JSON.stringify(out));
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length])), fs.statSync('data/map.json').size);
