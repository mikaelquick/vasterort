import * as THREE from 'three';
import { inBuilding, buildWorld, groundY, collide, glida, trangt, rayWalls, nearWall, allSegs, isFree, place, addSeg, addCircle, trenchWorld, trenchLocal, Batch, mat4, inPoly } from './world.js';
import { hillY, sank } from './hojd.js';
import { updGull, dropLoot } from './gulls.js';
import { human, dog, gull, vagnvakt, styrelsen, grannfru, stins, chefen, weapon, SKINS, DEAD, animate, flash, figure, retire } from './characters.js';
import { wellWay, aisleWay, gateWay, passWay, storeZone, storeLocal, storeWorld, storeCeil, buildStore, moveDoors, LOOT } from './store.js';
import { rng } from './textures.js';
import { inCar, lures, attract, clearLures, updLures, alarm, cars, buildCars } from './lures.js';
import { buildChef, endChef, chefDead, patrol, nav, updChef, chef } from './chef.js';
import { rise, meets, met, struck, duelStep, ground, talk, hush, hot, warn } from './stinsen.js';
import { metroZone, metroCeil, metroSpots, T as SPAR } from './metro.js';
import { LANES } from './sparrhall.js';
import { korWay } from './dack.js';
import { ROOMS, roomAt, roomWorld, roomLocal, moveRooms, mend, headroom } from './rooms.js';
import { buildDwellers, updDwellers, dwellers, slaDwellers } from './dwellers.js';
import { updOdd, clearOdd, odd, sendMan, sendCart } from './tillfallen.js';
import { buildWild, updWild, clearWild, startle, wild, sendRat, land as gullsAt, warmWild, coolWild } from './wild.js';
import { updDay, DAWN, lightOf } from './dygn.js';
import { shotAt, hitLiving, updFlags, yieldNow, sore, angry } from './flag.js';
import { updGab, gabbing } from './gab.js';
import { buildLiv, updLiv, lugnt } from './liv.js';
import { bossTip, sistaTips, sist, SISTA, TIPS as BOSSTIPS } from './bosstips.js';
import { updJm, sweetsAt } from './jmtobak.js';
import { updBaron, baronWay, redness, warmBaron } from './baronen.js';
import { learysWay } from './olearys.js';
import { metroWay, showPlatform } from './perrong.js';
import { showKlotter, SCRIBBLES } from './klotter.js';
import { updCall, call, callOff, callDue, callLines, answer, tear, eyes } from './call.js';
import { onHill as onHill1, backWorld } from './backen.js';
import { keepShadows, aim as aimSun, anew as sunAnew, WIDER, stats as skugga } from './skuggor.js';
import { pack, unload, once, still, gone as emptied } from './latt.js';
import { onAre, trappWay } from './arevagen.js';
import { letaVag, omvag } from './omvag.js';
import { onLan } from './langan.js';
import { solWay } from './solhojd.js';
import { lagWay } from './lagahus.js';
import { updTeg } from './tegel.js';
import { updBio } from './fontanen.js';
import { tju, updTju, tjuFri, tjuCeil, tjuWay } from './tjugosju.js';
import { begin as rhythm } from './takt.js';
import { onKir, onPit, kirAt, PIT } from './bracke.js';
import { onOst, ostAt, ostFall } from './oster.js';
import { inside, hold as fenceIn, edge, FENCE } from './stangsel.js';
const onHill = (x, z) => onHill1(x, z) || onAre(x, z) || onLan(x, z) || onKir(x, z) || onOst(x, z);
import { duel, foeStep, mine, endDuel, begin as startDuel } from './duell.js';
import { buildWalkers, updWalkers, warmWalkers, dropWalkers, renewWalkers, walkLines } from './walkers.js';
import { updFest, fest, glad, festive } from './fest.js';
import { buildPeople, updPeople, warmPeople, dropPeople, folk, folkLines, stroll } from './people.js';
import { stairWay, stairWorld } from './torget.js';
import { gangZone, gangCeil, gangWays, gangWorld, gangLocal, gangAround } from './gangen.js';
import { walkY, onRoad } from './gator.js';
import { satsa, satsSteg, SATS } from './satsa.js';
import { slog, lugna, LUGN, raBegin, raGreedy, raAngry, raTakt, TAKT, MORSE, HELD, raNext, raRest, raDmg, raReach, raWind, raTurn, raLift, raFly, raPose, raHit, raAll, raStep, raGround, VILA, raRow, raArc, raAim, raHop, raSpin, raSwing, raHeavy, BLOWS, MOVES, WILD, longArm, jumpOf, JT } from './skogsra.js';
import { lighten, weigh, jolt, missed, stuck, mow, crush, fooled, bulk } from './tyngd.js';
import { buildSvep, updSvep, impact, over as leapt, NOW, SEE, glimt } from './svep.js';
import { wave as eld, buildVagor, updVagor, coming, calm as calmGround, vagor, varning } from './vagor.js';
import { buildBow, updBow, clearBow, stance, showBow, arrows } from './bage.js';
import { buildPorten, gomma, slappUt, porten, updPorten, portDor, broken, nyPort } from './porten.js';
import { galt } from './galt.js';
import { buildGalt, gomGalt, svin, galta, stamp as stampa, slut } from './vildsvin.js';
import { reser, gratis, sista, sistaSlag, sistaSkott } from './sista.js';
import { hana, hanar, updHan, hanState } from './hanskratt.js';
import { buildFrun, gomFru, frun, frunHome, frunState, nyFrun, slappFru, updFrun, yxan, snurrig, yr, drar } from './grannfrun.js';
import { styra, updBilar, hemBilar, lanaBilar, bilar, duckar, skallar, skalle, HUV } from './styrelsen.js';
import { buildVagnar, updVagnar, calmVagnar, vagnar, vakta, kick as kickCart } from './vagnvakt.js';
import { updWave, clearWave, startWave, hidden, wave, shotHeard, callsNow } from './wave.js';
import { updReload, buildReload, clearReload, loose } from './reload.js';
import { updHands, carry, hold, putAway, longGun } from './hands.js';
import { startHunt, updHunt, huntWon } from './hunt.js';
import { startTraning, endTraning, pressed, scored, moved, KAPITEL, ROPEN, klar } from './traning.js';
import { arkCeil } from './arkaden.js';
import { parkWay } from './park.js';
import { GOTE } from './grillen.js';
import { KOL, kolWay, kolZone, kolWays } from './kolgrillen.js';
import { hallZone, hallCeil, hallWays, hallWay, moveHall, hallState, hallAt, hallUv, HALLSHOPS, HALL_LOOT, HALL_DEAD } from './hallen.js';
import { KT, korZone, korCeil, korWays } from './kortunnel.js';
import { OPEN, DEEP, garZone, garCeil, garWays, garWorld, garLocal } from './garage.js';
import { buildSky, FOG } from './sky.js';
import { order, lamps } from './ordning.js';
import { audio, sfx, railSfx, start as startAudio } from './audio.js';
import { ui, inView } from './ui.js';
import { SLOTS, pic, warmWheel, updWheel, aimWheel, wheel, owned, equip } from './wheel.js';
import { buildAuras, updAuras } from './aura.js';
import { LINOR, HANG, linaAt, onLina } from './lina.js';
import { roofs, LOW, roofAt, pahus, udda, overHead, ledgeAt, railAt, railBy, seatAt, nextRail, turned, trimTops, allTops, onRail, allRails, moreRails } from './rorelse.js';
import { findRails, findSeats } from './racken.js';
import { respekt, watches, ring } from './respekt.js';
import { clearScene, updScene, scene_, coopScene } from './scener.js';
import { buildTrain, trainScene, train_ } from './taget.js';
import { LOOTS, dropSpecial, owed, arms, buildPolice } from './specials.js';
import { HOSTS } from './women.js';
import { look as hugget, rund, hugger, rows, heavy, running, far as stride, beatAt } from './hugg.js';
import { luft } from './parad.js';
import { spelat, visaAntal } from './raknare.js';
import { EGNA, FAST as ISTALLET, plats, egen, SPARK, NER, RITT } from './egna.js';
import { FOTEN, SMALL, wayOf, fromOf, pace as gone, lift, landed, whirl, PATH, MISS, BACK_, rushWay, through } from './parad.js';
import { bli, dela, oppen, hemma, hemfrid, jag, kropp, kvar, paret, mitt, kjol, ut } from './vem.js';
import { steg, smyg, again, flavour } from './steg.js';
import { MOVE, LINK, WAIT, early, beat as takt, force, haste, calm, airborne, send, updFly } from './kombo.js';
import { tips, visaRor, tipHit, tipDue, tipsOff, tipKey, updTips, aimTips, drawTips, learnt, tipLines, PLACE } from './tips.js';
import { welcome, fallen, beaten, can, forget as anew, dod } from './hemkomst.js';
import { MELEE, mele, meleeKind, meleeMesh, dress as wear, layAll, buildMelee, meleeSpots } from './melee.js';
import { SORTER, MAKE, HEM, born, risen, fell, sortStep, leapY, dress as sortDress, shielded, under_, kasta, updPlates, clearPlates } from './sorter.js';
import { updMini, muzzle, RUNDOR } from './minigun.js';
import { around, lane, blocked } from './around.js';
import { brutal, sjalv, matt, varje, TID, genast, stadaLosa } from './brutal.js';
import { announce, filmDue, film, updFilm, skipFilm, forget, lastWords } from './film.js';
import { themes, FLOCKS } from './areas.js';
import { trampad, basket, losaStep, clearLosa, losa, slapp } from './fler.js';
import { rulla, staPa, lagg, narSpark, hoppa, ta as taSpark, av as avSpark, TOPP } from './spark.js';
import { PACE, gait } from './looks.js';
import { andas, programmen, rita } from './andas.js';
import { awake, alla, FLAG, fraga, vack, sov } from './igen.js';

const $V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k,
  R = Math.random, TAU = Math.PI * 2;
const angd = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const G = { mode: 'title', t: 0, keys: {}, set: { sens: 1, px: 900, vol: .8, lum: 1.2, gfx: 0, auto: 3, steg: -1, fps: 0, gata: 0, kap: 0, tips: 1, par: 0, ror: 0, kik: 1, vunnit: 0 }, stats: { kills: 0, deaths: 0, time: 0 } };
const FRESH = () => ({ q: {}, hpMax: 12, kr: 0, ammo: 0, clip: 6, shells: 0, sclip: 2, korv: 1, totem: 0, relics: {}, dead: {}, mclip: 24, kclip: 30, bclip: 1, pilar: 0, nclip: 20, spikar: 0, sexa: 6, grova: 0, lclip: 4, kulor: 0, hclip: 8, pclip: 1, gclip: 120, gband: 999 });
const HEMI = 2.7;
let rt_, moon, S = G.S = FRESH(), scene, cam, ren, comp, fin, W, sky, sun, hemi, lights = [], P, enemies = [], shots = [], picks = [], chests = [], inter = [],
  boss = null, parts, fx = [], hitstop = 0, shake = 0, danger = 0;

export async function init(canvas) {
  lamps();
  ren = G.ren = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  ren.toneMapping = THREE.NoToneMapping;
  ren.debug.checkShaderErrors = false; /* asking for errors makes the browser wait for every program */ ren.shadowMap.enabled = true;
  ren.shadowMap.type = THREE.PCFShadowMap;
  ren.setOpaqueSort(G.sort = order);
  scene = G.scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(FOG.getHex(), .0075); cam = G.cam = new THREE.PerspectiveCamera(62, 1, .1, 900);
  hemi = new THREE.HemisphereLight(0x7f9ed8, 0x4a4460, HEMI);
  scene.add(hemi);
  moon = new THREE.DirectionalLight(0x7fc4cf, 1.25);
  moon.position.set(42, 42, -80);
  scene.add(moon);
  sun = new THREE.DirectionalLight(0xffa486, 2.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 240 });
  sun.shadow.bias = -.0006;
  sun.shadow.normalBias = .06;
  scene.add(sun, sun.target);
  for (let i = 0; i < 5; i++) { const l = new THREE.PointLight(0xffffff, 0, 17, 1.7); scene.add(l); lights.push(l); }
  G.muzzle = new THREE.PointLight(0xffc060, 0, 18, 1.6);
  scene.add(G.muzzle);
  sky = G.sky = buildSky(scene);
  const out = new THREE.Group();
  scene.add(out);
  await andas('himmel');
  W = G.W = await buildWorld(out);
  await andas('stad');
  G.layRails();
  await andas('racken');
  buildPorten(scene);
  buildFrun(W, scene, W.facades);
  buildGalt(scene);
  // One picture, one pass: the scene with smooth edges, and then only the ink around things. No glow, blur or film over it: what is drawn is what you see
  const rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, format: THREE.RGBFormat, type: THREE.UnsignedInt101111Type, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }),
    scr = new THREE.Scene(), eye = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  G.rt = rt; fin = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { tDiffuse: { value: rt.texture }, tDepth: { value: rt.depthTexture }, uT: { value: 0 }, res: { value: $V() }, hurt: { value: 0 }, low: { value: 0 }, sneak: { value: 0 }, slow: { value: 0 }, gold: { value: 0 }, expo: { value: 1 }, lum: { value: 1.2 }, tear: { value: $V() } }, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse; uniform highp sampler2D tDepth; uniform float uT,hurt,low,sneak,slow,gold,expo,lum; uniform vec3 res, tear;
    void main(){ if(tear.z!=0.&&(u.x+tear.y*(u.y-.5)-tear.x)*tear.z<0.) discard; vec3 c=texture2D(tDiffuse,u).rgb*expo; vec2 q=u-.5; float v=dot(q,q);
      c=mix(c,.72+.28*(1.-exp((.72-c)/.5)),step(.72,c)); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(.41667))-.055,step(.0031308,c)); c=pow(c,vec3(1./lum)); // bright things level out softly
      float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.12-.3*slow*(1.-gold)); c=mix(c,vec3(l)*vec3(1.22,1.02,.62)+vec3(.05,.03,0.),gold*.38);
      // ink: where the nearer thing ends. Depth is flat over any plane, so floors and walls stay clean
      vec2 o=max(1.,res.y/800.)/res.xy; float d=texture2D(tDepth,u).r, d1=texture2D(tDepth,u+vec2(o.x,0.)).r, d2=texture2D(tDepth,u-vec2(o.x,0.)).r, d3=texture2D(tDepth,u+vec2(0.,o.y)).r, d4=texture2D(tDepth,u-vec2(0.,o.y)).r, near=max(1.-d,1e-6), e=max((d1+d2-2.*d)*step(min(d1,d2)-d,.1*near),(d3+d4-2.*d)*step(min(d3,d4)-d,.1*near))/near;
      c=mix(c,vec3(.09,.07,.13),smoothstep(.05,.2,e)*smoothstep(.0010,.003,near)*.95);
      c*=1.-v*(.12+sneak*1.3); c+=vec3(1.,.72,.22)*gold*smoothstep(.12,.5,v)*.55; c=mix(c,vec3(.6,.03,.02),clamp(v*2.6*hurt+low*v*(.7+.3*sin(uT*5.)),0.,.85)); gl_FragColor=vec4(c,1.); }` });
  scr.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), fin)); scr.children[0].frustumCulled = false; let odd = 0;
  rt_ = () => rt;
  comp = { setSize: (w, h) => rt.setSize(w, h), render() {
    if (tips()) half(() => {
      const v = fin.uniforms, was = [v.hurt.value, v.slow.value, v.gold.value];
      v.hurt.value = v.slow.value = v.gold.value = v.tear.value.z = 0;
      sun.shadow.needsUpdate = false;
      drawTips(c => { ren.setRenderTarget(rt); ren.render(scene, c); ren.setRenderTarget(null); ren.render(scr, eye); }, ren.domElement);
      [v.hurt.value, v.slow.value, v.gold.value] = was;
    }, aimTips());
    sun.shadow.needsUpdate = !(odd++ % (5 - G.level));
    ren.setRenderTarget(rt);
    ren.render(scene, cam);
    ren.setRenderTarget(null);
    const T = tear(), t = fin.uniforms.tear.value;
    if (!T) { t.z = 0; ren.render(scr, eye); return; }
    t.set(T.at, T.slope, -1);
    ren.render(scr, eye);
    half(() => {
      sun.shadow.needsUpdate = false;
      ren.setRenderTarget(rt);
      ren.render(scene, eyes);
      ren.setRenderTarget(null);
      t.z = 1;
      ren.autoClear = false;
      ren.render(scr, eye);
      ren.autoClear = true;
    });
    t.z = 0;
  } };
  sun.shadow.autoUpdate = false; // shadows are redrawn every other picture, more seldom on a slow computer
  G.setLevel = () => {
    const l = G.set.gfx || G.set.auto;
    if (l === G.level) return;
    G.level = l;
    G.far = [0, 45, 80, 125][l];
    rt.samples = [0, 0, 2, 4][l];
    rt.dispose();
    sun.shadow.mapSize.setScalar([0, 840, 1120, 1680][l]);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
    {
      const c = sun.shadow.camera, w = [0, 32, 40, 46][l] * WIDER;
      c.left = c.bottom = -w;
      c.right = c.top = w;
      c.updateProjectionMatrix();
      sunAnew();
    } lights.forEach((q, i) => q.visible = i < [0, 2, 3, 5][l]);
    G.relight = 1;
    sharp([1, 2, 4, 8][l]);
  };
  G.resize = resize;
  rhythm();
  await andas('portar');
  buildFx();
  buildGlint();
  buildPlayer();
  buildQuests();
  await andas('spelare');
  buildPeople(pharmacy);
  buildLiv();
  await andas('folk');
  buildDwellers(W);
  buildWild(W);
  await andas('boende');
  buildCars();
  buildChef();
  buildTrain();
  buildAuras();
  G.polisAt = buildPolice(-16, 100);
  buildMelee();
  await andas('bilar');
  mkSpots();
  buildWalkers();
  await andas('platser');
  for (const i of inter) i.y = i.h ?? groundY(i.x, i.z);
  dress();
  toTotem();
  spawnAll();
  resize();
  addEventListener('resize', resize);
  await andas('fiender');
  await warm();
  G.tcam = 0;
}
// build, upload and compile everything during loading, so that nothing is created for the first time in play
async function warm() {
  shop3d = G.shop3d = buildStore(W);
  scene.add(shop3d);
  await andas('butik');
  P.r.root.traverse(o => { if (o.isMesh) o.name ||= 'han'; }); /* the checks measure his body */ G.flat = once(scene);
  G.packed = pack(scene);
  await andas('packat');
  const T = new THREE.Group(), figs = [];
  for (const [n, k, o] of [[11, 'gast', 0], [11, 'gast', 1], [11, 'gast', 2], ...DEAD.map((_, i) => [5, 'gast', i + 3]), [9, 'hund'], [8, 'skytt'], [1, 'ra'], [2, 'skrik'], [3, 'blind'], [6, 'lopare'], [2, 'jatte'], [1, 'polis'], [2, 'mas'], [1, 'chef'], [1, 'vagnvakt'], [1, 'styrelsen'], [1, 'grannfru'], [1, 'galt'], [4, 'plank'], [3, 'kassa'], [4, 'krypa'], [5, 'mossa'], [3, 'skold'], [2, 'rulla'], [2, 'spark'], [2, 'full']]) for (let i = 0; i < n; i++) figs.push(spawn(k, P.p.x, P.p.z, { raw: 1, skin: o }));
  await andas('figurer');
  await warmWheel();
  await andas('hjul');
  warmPeople();
  warmBaron();
  warmWalkers();
  warmWild();
  await andas('kropp');
  for (const k of ['kr', 'ammo', 'shells', 'korv']) T.add(pickMesh(k));
  T.add(new THREE.Mesh(box, tracer), new THREE.Mesh(box, shotMat));
  T.position.copy(P.p);
  scene.add(T);
  decal(P.p.x, -9, P.p.z, .1);
  const off = [], hid = [], pics = new Set();
  scene.traverse(o => {
    if (!o.visible) { hid.push(o); o.visible = true; }
    if (o.frustumCulled) { off.push(o); o.frustumCulled = false; }
    for (const m of o.material ? [o.material].flat() : []) for (const q of [m.map, m.emissiveMap]) if (q) pics.add(q);
  });
  { let t = performance.now(); for (const q of pics) { ren.initTexture(q); if (performance.now() - t > 60) { await andas('bilder'); t = performance.now(); } } }
  cam.position.copy(P.p).y += 2;
  // the coarser levels have fewer lamps, and so shaders of their own: made the first time they were needed they froze the picture for a quarter of a second, just when it was slow already (takt.js)
  { const g = G.set.gfx, now = G.level, all = []; for (let l = 1; l <= now; l++) all.push(l); const to = l => { G.set.gfx = l; G.level = 0; G.setLevel(); }; for (const l of all) { to(l); ren.setRenderTarget(rt_()); ren.compile(scene, cam); ren.setRenderTarget(null); await andas('bestalld'); }
    await programmen(ren); for (const l of all) { to(l); await rita(ren, scene, () => comp.render(.016), l === 1 ? 150 : 600); performance.mark('niva' + l); } for (const p of ren.info.programs) p.getUniforms(); /* those that nothing was drawn with: the card is asked about them now and not when they are first seen */ G.set.gfx = g; G.level = now; } /* the coarsest first: what it draws the card has got for the others too */ G.unloaded = unload(ren, scene); for (const o of off) o.frustumCulled = true; for (const o of hid) o.visible = false; for (const e of figs) drop_(e); dropPeople(); dropWalkers(); coolWild(); scene.remove(T); still(scene, W.out); keepShadows(ren, scene, sun, [W.out, shop3d]);
}
// if the computer cannot keep up, the picture gets coarser instead of jerky: takt.js
// how sharp the ground is far off along the street: dear on a small graphics card. The pictures are there already, so only the card is told
function sharp(k) {
  const gl = ren.getContext(), ext = gl.getExtension('EXT_texture_filter_anisotropic'), seen = new Set();
  if (!ext) return;
  k = Math.min(k, ren.capabilities.getMaxAnisotropy());
  const one = t => {
    if (!t?.isTexture || seen.has(t) || t.isRenderTargetTexture || t.isDepthTexture) return;
    seen.add(t);
    const m = t.userData.most ??= t.anisotropy;
    if (m <= 1) return;
    t.anisotropy = Math.min(m, k);
    const w = ren.properties.get(t).__webglTexture;
    if (w) { ren.state.bindTexture(gl.TEXTURE_2D, w); gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, t.anisotropy); }
  };
  scene.traverse(o => { for (const m of o.material ? [o.material].flat() : []) {
    one(m.map);
    one(m.emissiveMap);
    for (const q in m.uniforms) one(m.uniforms[q].value);
  } });
  for (const v of Object.values(G.W?.ground || {})) one(v?.value);
  ren.state.unbindTexture?.();
}
export function resize() {
  const w = innerWidth, h = innerHeight, s = Math.max(1, h / Math.min(G.set.px, G.cap || 9999)), a = Math.round(w / s), b = Math.round(h / s);
  ren.setPixelRatio(1);
  ren.setSize(a, b, false);
  comp.setSize(a, b);
  cam.aspect = w / h;
  cam.updateProjectionMatrix();
  fin.uniforms.res.value.set(a, b, 0);
  ui.resize(w, h);
}

// ------------------------------------------------------------------ effects
const box = new THREE.BoxGeometry(1, 1, 1), M4 = new THREE.Matrix4(), QQ = new THREE.Quaternion(), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
function buildFx() {
  const N = 420;
  parts = { m: new THREE.InstancedMesh(box, new THREE.MeshBasicMaterial(), N), a: Array.from({ length: N }, () => ({ l: 0 })), i: 0 };
  parts.m.frustumCulled = false;
  for (let i = 0; i < N; i++) { parts.m.setMatrixAt(i, ZERO); parts.m.setColorAt(i, new THREE.Color()); }
  scene.add(parts.m);
  const n = 260, g = new THREE.BufferGeometry(), v = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) v.set([(R() - .5) * 50, R() * 9, (R() - .5) * 50], i * 3);
  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  G.dust = new THREE.Points(g, new THREE.PointsMaterial({ color: new THREE.Color(.85, .8, .82), size: .065, transparent: true, opacity: .75, fog: true }));
  G.dust.material.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 3.);\n#include <logdepthbuf_vertex>');
  };
  G.dust.frustumCulled = false;
  scene.add(G.dust);
}
function burst(p, n, col, sp = 4, size = .09, up = 2, life = .7, grav = 12) { for (let i = 0; i < n; i++) {
  const a = parts.a[parts.i = (parts.i + 1) % parts.a.length];
  a.p = p.clone();
  a.v = $V((R() - .5) * sp, R() * up + sp * .15, (R() - .5) * sp);
  a.l = a.L = life * (.6 + R() * .8);
  a.s = size * (.6 + R());
  a.g = grav;
  parts.m.setColorAt(parts.i, (Array.isArray(col) ? new THREE.Color(...col) : new THREE.Color(col)).multiplyScalar(.6 + R() * .6));
  parts.m.instanceColor.needsUpdate = true;
} }
const BLOOD = '#7a0c08', BONE = '#c9bd98', DUST = '#8a8c94';
export function decal(x, y, z, s) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(s, 7).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x3a0604, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  m.position.set(x, y + .025, z);
  m.rotation.y = R() * 6;
  scene.add(m);
  fx.push({ m, t: 30 });
}

// ------------------------------------------------------------------ player
function buildPlayer() {
  P = G.P = { p: $V(), v: $V(), a: 0, yaw: 0, pitch: -.12, hp: 12, st: 100, r: kropp(), swing: 0, combo: 0, roll: 0, inv: 0, cd: 0, rel: 0, gun: 'revolver', eq: 'bat', slide: 0, stow: {}, aim: 0, bob: 0, crouch: false, lock: null, hurt: 0, dist: 5 };
  P.w = { bat: meleeMesh(), revolver: weapon.revolver(), shotgun: weapon.shotgun(), smg: weapon.smg(), gevar: weapon.gevar(), armborst: weapon.armborst(), spikpistol: weapon.spikpistol(), magnum: weapon.magnum(), studsare: weapon.studsare(), halvauto: weapon.halvauto(), pilbage: weapon.pilbage(), minigun: weapon.minigun() };
  for (const k in P.w) { P.r.hand.add(P.w[k]); }
  P.r.handL.add(P.w.bat);
  P.w.bat.rotation.x = -.15;
  P.back = meleeMesh();
  P.r.back.add(P.back);
  P.lh = { revolver: weapon.clip(), shotgun: weapon.shellpair(), smg: weapon.smg().mag, gevar: weapon.gevar().mag, armborst: weapon.pil(), spikpistol: weapon.spikpistol().mag, magnum: weapon.grova(), studsare: weapon.studsare().mag, halvauto: weapon.halvauto().mag };
  P.lh.halvauto.removeFromParent();
  P.lh.studsare.removeFromParent();
  P.lh.spikpistol.removeFromParent();
  P.lh.smg.removeFromParent();
  P.lh.gevar.removeFromParent();
  P.lh.pill = new THREE.Group();
  P.lh.pill.add(pickMesh('korv'));
  P.lh.pill.scale.setScalar(.27);
  for (const k in P.lh) { P.lh[k].position.set(0, -.08, .03); P.lh[k].visible = false; P.r.handL.add(P.lh[k]); }
  P.lh.pill.position.set(0, -.04, .02);
  P.up = { spik: [], tråd: [], damp: [weapon.silencer()] };
  for (const o of [P.w.bat, P.back]) for (const [k, f] of [['spik', weapon.nails], ['tråd', weapon.wire]]) { const m = f(); o.add(m); P.up[k].push(m); }
  buildReload();
  buildBow();
  P.w.revolver.add(P.up.damp[0]);
  scene.add(P.r.root);
}
const hasGun = () => S.q.revolver, zoneOf = p => storeZone(p.x, p.z, p.y) || metroZone(p.x, p.z, p.y) || gangZone(p.x, p.z, p.y) || garZone(p.x, p.z, p.y) || korZone(p.x, p.z, p.y) || kolZone(p.x, p.z) || (p.y > 4 ? null : hallZone(p.x, p.z)) || 'out', ceilAt = (x, z, y) => { const c = metroCeil(x, z, y) ?? gangCeil(x, z, y) ?? garCeil(x, z, y) ?? korCeil(x, z, y) ?? arkCeil(x, z, y) ?? hallCeil(x, z, y) ?? tjuCeil(x, z, y) ?? null; return c !== null && c < y ? null : c; /* up on the roof the ceiling of the hall below is under his feet */ }, heard = p => { const z = zoneOf(p); return z === 'gn' || z === 'gs' ? 'out' : z; }, muffle = (e, p) => under(e.p, p) ? 0 : heard(e.p) !== heard(p) ? .4 : roomAt(p.x, p.z) !== roomAt(e.p.x, e.p.z) ? .55 : 1, front = (R, k = R.mid || 0) => { const [x, z] = roomWorld(R, k, -1.3); return $V(x, 0, z); }, outer = p => { const R = roomAt(p.x, p.z); return R && !R.broken ? front(R) : p.clone(); }, noise = (r) => {
  startle(r);
  const far = Math.min(r, 8 + r * .3);
  for (const e of enemies) {
    const d = e.p.distanceTo(P.p);
    if (e.st === 'dead' || e.lurk || d >= far || d >= far * muffle(e, P.p) || (e.st === 'idle' && (thick(e.p, P.p) || (r > 20 && d > 9 && rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + 1.6, e.p.z) < 1 && d >= far * .65)))) continue; /* a wall between takes a third of it, a whole house all of it */ e.det = Math.max(e.det, 1);
    if (e.st === 'idle') alertE(e);
  }
  if (r > 20) shotHeard(r);
};
// a floor between two: one is down in the tunnel and the other on the street above. Nothing is heard or seen through it; down an open stair it is, for there the line between them meets no ceiling
export function under(a, b) {
  if (Math.abs(a.y - b.y) < 2.2) return false;
  const [l, h] = a.y < b.y ? [a, b] : [b, a], n = Math.max(3, Math.min(24, Math.ceil(Math.hypot(h.x - l.x, h.z - l.z) / .8)));
  let below = true;
  for (let i = 0; i <= n; i++) {
    const k = i / n, y = l.y + 1.5 + (h.y - l.y) * k, c = ceilAt(l.x + (h.x - l.x) * k, l.z + (h.z - l.z) * k, l.y);
    if (c === null || c === undefined) { below = false; continue; }
    if (y >= c) { if (below) return true; } else below = true;
  }
  return false;
}
// a whole house between two who are both out of doors: more than three metres of it in the way. Nothing is heard through that, so those on the other side sleep on
export const thick = (a, b) => {
  if (under(a, b)) return true;
  const l = Math.hypot(b.x - a.x, b.z - a.z);
  if (l < 4 || zoneOf(a) !== 'out' || zoneOf(b) !== 'out' || roomAt(a.x, a.z) || roomAt(b.x, b.z)) return false;
  const n = Math.ceil(l / 1.2);
  let q = 0;
  for (let i = 1; i < n; i++) if (inBuilding(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n) && (q += l / n) > 3) return true;
  return false;
};
// a sound worth investigating: listeners turn and walk towards it
const hear = (p, r, amt) => { for (const e of enemies) if (e.kind === 'blind' && e.st === 'chase' && !e.see && e.p.distanceTo(p) < r * 2 * muffle(e, p)) { e.last = outer(p); e.lost = Math.min(e.lost, 1); } else if (e.st === 'idle' && !e.boss && e.p.distanceTo(p) < r * 2 && e.p.distanceTo(p) < r * muffle(e, p) * (e.kind === 'blind' ? 2 : 1) && !thick(e.p, p)) {
  e.det = Math.min(.95, e.det + amt);
  if (e.det > .4) { e.sus = outer(p); e.srch = 7; e.go = null; }
} };
// how lit the player is, 0..1
function lightAt(p) {
  if (P.room) { const v = roomLocal(P.room, p.x, p.z)[1]; return clamp((P.room.kind === 'port' ? .04 : .28) + .3 * Math.max(0, 1 - v / 1.8), 0, 1); }
  const z = storeZone(p.x, p.z, p.y);
  let L = (z && z !== 'hall' ? .06 : .16) + (S.q.win ? 1 : z || (ceilAt(p.x, p.z, p.y) ?? 9) < 5 ? 0 : .3) * (G.dawn || 0);
  for (const [, l] of near) {
    const d = Math.hypot(l.x - p.x, (l.y - p.y - 1) * .6, l.z - p.z);
    if (d < 11) L += Math.min(1, l.lum ?? l.i / 20) * (1 - d / 11) ** 1.4;
  }
  return clamp(L, 0, 1);
}
// Where he wakes up. Killed by one of the bosses: beside whoever is nearest of those he can save with, Korv-Göte in front of his hatch too. Against Stinsen always by the square, for that is where the fight begins. Otherwise beside the one he last saved with, or at the grill if he fell near it and it is nearer. Göte's place (S.kiosk) lasts until he saves with one of the women or dies somewhere else
const NARA = 60, KIOSK = { x: GOTE[0], z: GOTE[1], sx: GOTE[0], sz: GOTE[1] + 3.3 }, vak = () => S.kiosk ? KIOSK : W.totems[S.totem];
function hem() {
  if (G.hunt) return; S.kiosk = 0; if (boss) { S.totem = 0; return; } const d = t => Math.hypot(P.p.x - t.x, P.p.z - t.z), k = d(KIOSK);
  if (dod.score()) S.totem = W.totems.reduce((b, t, i) => d(t) < d(W.totems[b]) ? i : b, 0);
  else if (k > NARA) return;
  if (k < d(W.totems[S.totem])) S.kiosk = 1;
}
// nobody wakes up or saves with an empty pocket: two pills at least, and nothing for whoever has more
const fickan = () => { S.korv = Math.max(2, S.korv || 0); };
export function toTotem() {
  fickan();
  const t = vak(), o = mitt(t) || t;
  P.p.set(t.sx, 0, t.sz);
  P.v.set(0, 0, 0);
  P.hp = S.hpMax;
  P.st = 100;
  P.dead = 0;
  P.roll = P.swing = 0;
  P.inv = 1.5;
  P.grab = null;
  P.a = Math.atan2(o.x - t.sx, o.z - t.sz);
  P.yaw = P.a + Math.PI;
  P.pitch = -.12;
  P.lock = null;
  P.slide = P.rel = P.leap = P.hop = 0;
  P.jump = P.next = null;
  P.beat = P.strike = null;
  P.hard = 0;
  P.sprint = false;
  calm();
  if (P.eq !== P.gun) P.eq = P.was = 'bat';
}
export function hurtPlayer(d, from) {
  if (P.beat && from === P.beat.p) return;
  const by = from && P.inv <= 0 && enemies.find(e => e.p === from);
  if (by?.miss) by.miss--;
  if (by?.boss && boss?.stage === 2 && P.inv <= 0) struck(by);
  if (by && P.inv <= 0) by.tog = 1; // a blow that lands gives him some of his breath back
  if (P.inv > 0 || P.dead || G.mode !== 'play' || enemies.some(e => e.dying && !e.said && e.st !== 'dead') /* a boss is beaten and about to say his last words: nobody dies now and has it all to do again */) return;
  P.par = 0;
  P.hp -= d;
  if (by && raRow(by)) slog(by);
  tipHit(by);
  P.inv = .75;
  P.hurt = 1; if (P.spark) avSpark('flyg');
  shake = .35;
  sfx('hurt');
  burst(P.p.clone().setY(P.p.y + 1.2), 12, BLOOD);
  if (from) { const v = P.p.clone().sub(from).setY(0).normalize(); P.v.addScaledVector(v, 7); }
  if (by && raRow(by) && (by.st === 'rush' || raHeavy(by))) {
    const v = P.p.clone().sub(from).setY(0).normalize();
    P.v.addScaledVector(v, 6);
    hitstop = .08;
    shake = .6;
    sfx('bang', 2);
  } /* all of him behind it: that one is felt */
  if (P.hp <= 0 && G.hunt?.safe) P.hp = S.hpMax;
  if (P.hp <= 0) {
    P.hp = 0;
    P.dead = .01;
    fallen(by); const ler = hana(by, from);
    sfx('death');
    G.stats.deaths++;
    const l = Math.floor(S.kr / 3);
    S.kr -= l;
    hem();
    const game = S;
    if (ler) setTimeout(() => { if (S === game && P.dead) ui.death(l); }, 2300); else ui.death(l); /* he is laughing: that is seen first */
    setTimeout(() => {
      if (S !== game) return; /* another game was begun meanwhile */ toTotem();
      spawnAll();
      G.save();
      ui.deathOff();
      sfx('bell');
      setTimeout(() => { if (S === game) { welcome(); } }, 450); /* first he stands there again */
    }, ler ? 4300 : 3600);
  }
}
// over the trolleys he shoots by himself: AT is who he shoots at, from where he is in the air and not from the camera
let AT = null;
function sights(mz) {
  const d = $V();
  if (!AT) { cam.getWorldDirection(d); return [cam.position.clone(), d]; }
  const o = P.p.clone().setY(P.p.y + (P.hop || 0) + 1.15);
  d.copy(AT.p).setY(AT.p.y + AT.h * .6).sub(o).normalize();
  mz.copy(o).addScaledVector(d, .85);
  return [o, d];
}
function volley(g, e) {
  const { clip } = GUN[g.gun], T1 = 1.3;
  if (P.gun !== g.gun || S[clip] <= 0 || e.st === 'dead' || g.t < .3 || g.t > T1 || g.t < (g.next || 0)) return;
  g.next = g.t + clamp((T1 - g.t) / S[clip], .02, .5); /* the whole of it, spread out over the way */ const { pitch, yaw } = P;
  AT = e;
  P.cd = P.rel = 0;
  fire(true);
  AT = null;
  P.pitch = pitch;
  P.yaw = yaw;
  g.shots = (g.shots || 0) + 1;
}
// up the shaft of the axe and off her face: at the most half a magazine on the way down out of the somersault, when the gun points at her, and one good shot with what takes one at a time. She stands there often, so it is never more than about a fifth of her
const SKOTT = { revolver: 5, shotgun: 1, smg: 12, gevar: 9, armborst: 1, spikpistol: 10, magnum: 2, studsare: 1, halvauto: 2, minigun: 15 }, bakat = g => g?.k === 'skaft' && !!g.gun; function flipp(g, e) {
  if (!bakat(g) || g.down || !(g.u > SPARK)) return;
  if (P.gun !== g.gun) { if (P.eq === P.gun) P.eq = g.gun; P.gun = g.gun; }
  P.rel = 0;
  const { clip } = GUN[g.gun], a = NER - .25, b = NER - .05;
  g.max ??= Math.min(S[clip], SKOTT[g.gun]);
  const n = g.shots || 0;
  if (e.st === 'dead' || n >= g.max || S[clip] <= 0 || g.u < a + (b - a) * (n + .5) / g.max) return;
  const { pitch, yaw } = P; AT = e; P.cd = 0; fire(true); AT = null; P.pitch = pitch; P.yaw = yaw; g.shots = n + 1; sar(e, GUN[g.gun].cd > .3 ? 2 : .5);
}
// on the boar's back: the barrel against his neck, and so many of them, one at a time. The last one goes off when he goes down
const NACKE = { revolver: 3, shotgun: 1, smg: 9, gevar: 4, armborst: 1, spikpistol: 5, magnum: 1, studsare: 1, halvauto: 2, minigun: 10 };
export function nacke(g, e) {
  const { clip } = GUN[g.gun];
  if (P.gun !== g.gun) { if (P.eq === P.gun) P.eq = g.gun; P.gun = g.gun; }
  P.rel = 0;
  g.max ??= Math.min(S[clip], NACKE[g.gun]);
  const n = g.shots || 0;
  if (n >= g.max || S[clip] <= 0 || g.u < (g.max < 2 ? RITT - .2 : .75 + (RITT - .95) * n / (g.max - 1))) return false;
  const { pitch, yaw } = P, s = Math.sin(e.a), c = Math.cos(e.a);
  e.open = g.gun === 'studsare' ? 0 : Math.max(e.open || 0, .1);
  AT = { p: $V(e.p.x + s * .95, e.p.y, e.p.z + c * .95), h: 2 };
  P.cd = 0;
  fire(true);
  AT = null;
  P.pitch = pitch;
  P.yaw = yaw;
  g.shots = n + 1;
  sar(e, GUN[g.gun].cd > .3 ? 2 : .5);
  burst($V(e.p.x + s * .8, e.p.y + 1.7, e.p.z + c * .8), 10, BLOOD, 4, .08, 4, .6, 9);
  return true;
}
// Every other time he goes over one of them he does the same from up there. When it begins and ends, in seconds since the blow went by (u) or since he left the ground (t). The shaft has its own above.
const SKJUT = { arm: ['u', .56, 1.04], horn: ['u', .38, .84], volt: ['t', .1, .46], genom: ['t', .08, .42], bock: ['t', .12, .52], fot: ['t', .3, .6], skjuts: ['u', .3, 1.06] }, skjuter = g => {
  const w = g?.gun && !g.small && !g.down && SKJUT[g.k];
  return w && (g[w[0]] || 0) > w[1] - .1 ? w : null;
};
function skjut(g, e) {
  const w = skjuter(g);
  if (!w || e.st === 'dead' || e.gom) return;
  if (P.gun !== g.gun) { if (P.eq === P.gun) P.eq = g.gun; P.gun = g.gun; }
  P.rel = 0;
  const { clip } = GUN[g.gun], n = g.shots || 0;
  g.max ??= Math.min(S[clip], Math.ceil(NACKE[g.gun] * .5));
  if (n >= g.max || S[clip] <= 0 || g[w[0]] < w[1] + (w[2] - w[1]) * (n + .4) / g.max) return;
  const { pitch, yaw } = P;
  e.open = g.gun === 'studsare' ? 0 : Math.max(e.open || 0, .1);
  AT = { p: e.p, h: e.h, mild: 1 };
  P.cd = 0;
  fire(true);
  AT = null;
  P.pitch = pitch;
  P.yaw = yaw;
  g.shots = n + 1;
  sar(e, GUN[g.gun].cd > .3 ? 2 : .5);
}
// the gun he has something in: the one he carries, or else another
const charged = () => { const l = [P.gun, ...Object.keys(GUN)].filter(k => GUN[k] && k !== 'pilbage' && owned(k) && S[GUN[k].clip] > 0); return l[0]; };
function fire(go) {
  if (P.gun === 'minigun' && !go) return; // the barrels have to turn first: minigun.js
  if (P.gun === 'armborst') return loose_();
  if (P.gun === 'spikpistol') return nail();
  if (P.gun === 'pilbage') {
    if (S.pclip <= 0 && P.rel <= 0 && P.cd <= 0) { sfx('dry'); P.cd = .25; P.dry = P.gun; reload(); }
    return;
  } /* the bow shoots when you let go: bage.js */
  const halv = P.gun === 'halvauto', two = P.gun === 'shotgun' || halv, mini = P.gun === 'minigun', grov = P.gun === 'magnum' || P.gun === 'studsare',
    alg = P.gun === 'studsare', tri = P.gun === 'gevar', auto = mini || P.gun === 'smg', clip = GUN[P.gun].clip;
  if (P.cd > 0 || P.rel > 0) return;
  if (S[clip] <= 0) { sfx('dry'); P.cd = .25; P.dry = P.gun; reload(); return; }
  if (!--S[clip]) P.dry = P.gun;
  const hush = S.q.damp && !auto && !grov && !tri;
  P.cd = GUN[P.gun].cd;
  if (tri && !go) { P.tri = 2; P.cd = TRI; }
  P.kick = mini ? .22 : auto || tri ? .55 : 1;
  if (grov) P.v.add($V(Math.sin(P.yaw) * 3.4, 0, Math.cos(P.yaw) * 3.4));
  shake = grov ? .55 : halv ? .28 : two ? .4 : mini ? .16 : auto || tri ? .12 : .2;
  if (mini) burst(P.p.clone().add($V(-Math.cos(P.a) * .45, 1.25, Math.sin(P.a) * .45)), 1, '#d8a040', 2.2, .05, 2, .6, 9);
  if (alg) setTimeout(() => P.gun === 'studsare' && sfx('slut'), 420);
  sfx(alg ? 'studsare' : grov ? 'magnum' : halv ? 'halvauto' : two ? 'shotgun' : mini ? 'mini' : auto ? 'smg' : tri ? 'gevar' : hush ? 'gunq' : 'gun');
  noise(two || grov ? 55 : hush ? 11 : 42);
  if (P.room) P.room.hp -= 1.5;
  P.pitch += grov ? .075 : halv ? .03 : two ? .05 : mini ? .0007 : auto ? .006 : tri ? .008 : .022;
  if (auto) P.yaw += (R() - .5) * .012;
  const mz = P.p.clone().add($V(Math.sin(P.a) * .9 - Math.cos(P.a) * .3, 1.42 + (P.hop || 0) - (P.r.cr || 0) * .35, Math.cos(P.a) * .9 + Math.sin(P.a) * .3)),
    [o, d] = sights(mz);
  if (mini) muzzle(mz); /* out of the barrels, wherever they point */ G.muzzle.position.copy(mz);
  G.muzzle.intensity = 42;
  burst(mz, 6, '#ffb040', 2.5, .06, 1, .15, 0);
  for (let i = 0; i < (two ? 8 : 1); i++) {
    const q = d.clone();
    if (two) q.add($V((R() - .5) * .13, (R() - .5) * .1, (R() - .5) * .13)).normalize();
    else if (auto) q.add($V((R() - .5), (R() - .5), (R() - .5)).multiplyScalar(mini ? .05 : .03)).normalize();
    hitscan(o, q, alg ? 24 : grov ? 12 : halv ? 1.1 : two ? 1.5 : auto ? 1.6 : tri ? 2.6 : 3, mz, false, null, alg ? 130 : 75);
  }
}
// the rifle: three rounds for every press, as on the real M16A2. The first leaves in fire(), the other two here, unless he does something else in between
const TRI = .065;
function updTri() {
  if (!P.tri) return;
  if (P.gun !== 'gevar' || !G.aiming || P.salva || P.dead || P.grab || P.swing > 0 || P.roll > 0 || P.rel > 0 || S.kclip <= 0) { P.tri = 0; return; }
  if (P.cd > 0) return;
  const n = P.tri - 1;
  fire(true);
  P.tri = n;
  if (n) P.cd = TRI;
}
// the crossbow: one arrow, hardly a sound, and it can be picked up again where it fell. Against one it is the best there is, against five the worst
function loose_() {
  if (P.cd > 0 || P.rel > 0) return;
  if (S.bclip <= 0) { sfx('dry'); P.cd = .25; P.dry = P.gun; reload(); return; }
  S.bclip = 0;
  P.dry = P.gun;
  P.cd = GUN.armborst.cd;
  P.kick = .5;
  shake = .05;
  sfx('bow');
  noise(4);
  P.pitch += .008;
  const mz = P.p.clone().add($V(Math.sin(P.a) * .9 - Math.cos(P.a) * .3, 1.42 + (P.hop || 0) - (P.r.cr || 0) * .35, Math.cos(P.a) * .9 + Math.sin(P.a) * .3)),
    [o, d] = sights(mz), at = hitscan(o, d, 4.2, mz, true);
  if (at && (!at.hit || R() < .75)) drop('pil', at.p.addScaledVector(d, -.5).setY(Math.max(at.p.y - .6, groundY(at.p.x, at.p.z, P.p.y) - .3))); // now and then one breaks in a body
}
// the nail gun: quick and next to silent, but nails are no bullets. Past ten metres they lose their way
function nail() {
  if (P.cd > 0 || P.rel > 0) return;
  if (S.nclip <= 0) { sfx('dry'); P.cd = .25; P.dry = P.gun; reload(); return; }
  if (!--S.nclip) P.dry = P.gun;
  P.cd = GUN.spikpistol.cd;
  P.kick = .35;
  shake = Math.max(shake, .04);
  sfx('nail');
  noise(5);
  P.pitch += .004;
  const mz = P.p.clone().add($V(Math.sin(P.a) * .8 - Math.cos(P.a) * .3, 1.42 + (P.hop || 0) - (P.r.cr || 0) * .35, Math.cos(P.a) * .8 + Math.sin(P.a) * .3)),
    [o, d] = sights(mz);
  d.add($V((R() - .5) * .018, (R() - .5) * .018, (R() - .5) * .018)).normalize();
  burst(mz, 2, [1.6, 1.6, 1.8], 1.5, .035, 1, .1, 0);
  hitscan(o, d, 1.7, mz, true, l => clamp(1 - (l - P.dist - 10) / 18, .2, 1));
}
export function trace(a, b) {
  const g = new THREE.Mesh(box, tracer);
  g.position.copy(a).lerp(b, .5);
  g.scale.set(.02, .02, a.distanceTo(b));
  g.lookAt(b);
  scene.add(g);
  fx.push({ m: g, t: .05 });
}
const landing = (o, d, far) => {
  const h = hillY(o.x, o.z), g = groundY(o.x, o.z, P.p.y) - h, over = s => o.y + d.y * s - g - hillY(o.x + d.x * s, o.z + d.z * s);
  for (let s = 1.5; s < far; s += 1.5) if (over(s) < 0) {
    let a = s - 1.5, b = s;
    for (let i = 0; i < 5; i++) { const m = (a + b) / 2; over(m) < 0 ? b = m : a = m; }
    return b;
  }
  return far;
}; // where a shot meets the hill in the west
// what is first in the way from o along d. min: nothing nearer than that. people: they put their hands up if it passes near. y: given for a short step of something that flies
export function ray(o, d, far, min, people, y) {
  const e = o.clone().addScaledVector(d, far), w = rayWalls(o.x, o.y, o.z, e.x, e.y, e.z) * far;
  let best = w, hit = null, head = false;
  if (y !== undefined) {
    const g = groundY(e.x, e.z, o.y);
    if (e.y < g) best = Math.min(best, far * clamp((o.y - g) / (o.y - e.y || 1), .02, .98));
  } else if (d.y < 0) best = Math.min(best, (groundY(o.x, o.z, P.p.y) - o.y) / d.y + .01);
  if (y === undefined && o.x < 40 && o.z > -70) best = Math.min(landing(o, d, far), w);
  const test = (c, r, f) => {
    const t = c.clone().sub(o).dot(d);
    if (t < min || t > best) return;
    if (o.clone().addScaledVector(d, t).distanceTo(c) < r) { best = t; hit = f; }
  };
  for (const n of enemies) {
    if (n.st === 'dead' || !n.r.root.visible) continue;
    const h = n.h, was = hit, free = best;
    for (const k of [.3, .55, .78]) test(n.p.clone().setY(n.p.y + h * k), n.rad + .16, n);
    if (n.kind === 'galt') test($V(n.p.x + Math.sin(n.a) * 1.75, n.p.y + 1.25, n.p.z + Math.cos(n.a) * 1.75), .62, n);
    if (hit === n && was !== n) head = false;
    const pre = best;
    best = n.kind === 'styrelsen' ? Math.min(free, best + 1.8) : best + .5;
    const hh = hit;
    hit = null;
    if (n.kind === 'styrelsen') {
      n.huv = null;
      skallar(n).forEach((c, i) => { const b = best; test(c, .4, n); if (best !== b) n.huv = i; });
    } else test(n.p.clone().setY(n.p.y + h * .93), .24 * (n.sc || 1) + .06, n);
    if (hit) head = true;
    else { best = pre; hit = hh; }
  }
  for (const t of lures) if (t.hit) test(t.p, .45, t);
  for (const t of dwellers) if (t.r && t.st !== 'dead') {
    const was = hit, free = best;
    test(t.p, .62, t);
    test(t.p.clone().setY(t.p.y - .65), .34, t);
    const body = best;
    if (hit === t) { head = false; best = Math.min(free, best + .5); }
    hit = null;
    test(t.p.clone().add($V(Math.sin(t.a) * .22, .66, Math.cos(t.a) * .22)), .32, t);
    if (hit) head = true;
    else { best = body; hit = body < free ? t : was; }
  }
  let living = false;
  if (people) { const l = shotAt(o, d, best, min); if (l < best) { best = l; hit = null; living = true; } }
  if (hit?.kind === 'skold') { hit.shin = !head && under_(hit, o, d); }
  return { best, hit, head, living };
}
function hitscan(o, d, dmg, mz, quiet, fall, far = 75) {
  const bold = sistaSkott(o, d); if (bold) { trace(mz, bold); return { p: bold }; }
  const { best, hit, head } = ray(o, d, far, AT ? 0 : P.dist * .6, true), pt = o.clone().addScaledVector(d, best);
  trace(mz, pt);
  if (!hit) { burst(pt, 6, DUST, 2, .06); if (best < far - 1 && !quiet) alarm(pt.x, pt.z); return best < far - 1 ? { p: pt } : null; }
  if (hit.hit) { hit.hit(dmg * (head ? 2.4 : 1) * (fall ? fall(best) : 1)); G.hitm = 1; } else {
    hurtE(hit, dmg * (head ? AT?.mild || (P.gun === 'studsare' && (hit.boss || hit.mini)) /* one bullet through the head is not what fells a great one */ ? 1.2 : 2.4 : 1) * (fall ? fall(best) : 1), P.p, head, 'gun');
  }
  return { p: pt, hit };
}
const tracer = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.8, .7) });
const ORK = .6; // how much of its price a move really costs in breath: the bar is as long as ever but lasts longer
const mag = () => S.q.mag ? 10 : 6;
// clip and ammo are names in the save; max: how much goes in
export const GUN = { revolver: { clip: 'clip', ammo: 'ammo', max: mag, rel: 1.35, cd: .36 }, shotgun: { clip: 'sclip', ammo: 'shells', max: () => 2, rel: 1.25, cd: .55 }, smg: { clip: 'mclip', ammo: 'ammo', max: () => 24, rel: 1.55, cd: .085 }, gevar: { clip: 'kclip', ammo: 'ammo', max: () => 30, rel: 1.7, cd: .34 }, armborst: { clip: 'bclip', ammo: 'pilar', max: () => 1, rel: 1.6, cd: .3 }, spikpistol: { clip: 'nclip', ammo: 'spikar', max: () => 20, rel: 1.3, cd: .12 }, magnum: { clip: 'sexa', ammo: 'grova', max: () => 6, rel: 2.3, cd: .85 }, studsare: { clip: 'lclip', ammo: 'kulor', max: () => 4, rel: 2.2, cd: 1.35 }, halvauto: { clip: 'hclip', ammo: 'shells', max: () => 8, rel: 1.9, cd: .27 }, pilbage: { clip: 'pclip', ammo: 'pilar', max: () => 1, rel: .7, cd: .22 }, minigun: { clip: 'gclip', ammo: 'gband', max: () => RUNDOR, rel: 2.4, cd: .05 } };
const QUIVER = 8; // so few that you go and fetch them
function reload() {
  const { clip: c, ammo: a, max, rel } = GUN[P.gun], m = max();
  if (P.rel > 0 || S[c] >= m || S[a] <= 0 && !gratis(P.gun)) return;
  P.rel = P.relT = rel;
  P.relS = 0;
}
// a gun you are not holding is loaded before you need it again
function load(g) {
  const { clip: c, ammo: a, max } = GUN[g], m = max(), free = gratis(g), n = Math.min(m - S[c], free ? m : S[a]);
  if (n > 0) { S[c] += n; if (!free) S[a] -= n; }
  return n > 0;
}
// the last round is gone, pocket and all: up comes another gun that has some. Only after a shot, so an empty gun you pick yourself stays in your hand
const rounds = g => gratis(g) ? 99 : S[GUN[g].clip] + S[GUN[g].ammo];
// what the key gives you: the gun you have if it is not in your hand, otherwise the next one. The picture at the start shows just that one, and changes when you press
function nextGun() { const l = Object.keys(GUN).filter(owned); return P.eq !== P.gun && owned(P.gun) ? P.gun : l[(l.indexOf(P.gun) + 1) % l.length]; }
function swapDry() {
  if (!P.dry || P.salva || P.cd > 0 || P.kick > 0 || P.swing > 0) return; const g = P.dry; P.dry = null; if (g !== P.gun || rounds(g) > 0) return;
  const n = Object.keys(GUN).filter(k => k !== g && owned(k) && rounds(k) > 0).sort((a, b) => (S[GUN[b].clip] > 0) - (S[GUN[a].clip] > 0))[0]; if (!n) return;
  if (P.eq === g) equip(n); else { P.gun = n; P.rel = 0; sfx('click'); } if (P.was === g) P.was = n;
}
function stowed(dt) {
  for (const g in GUN) {
    if (P.out && P.gun === g) { P.stow[g] = 0; continue; }
    if (S.q[g] && (P.stow[g] = (P.stow[g] || 0) + dt) > .3 && load(g)) sfx('magin', 6);
  }
  if (P.out && !P.salva && P.rel <= 0 && !P.swing && S[GUN[P.gun].clip] === 0) reload();
}
// a perfect dodge with something to hit with in your hand: he comes straight back with all his weight, and the world holds its breath a little
const landAt = () => P.hard ? .46 : P.sweep ? .2 : P.move || !hugger(P.look) ? .28 : P.combo === 3 ? .42 : .38; /* an ordinary blow takes its time on the way up and is quick on the way down, see beatAt */
const SLAG = { T: [.46, .64, .9], d: [3, 5, 6] },
  slagI = () => P.combo === 3 ? rund(P.look) ? 2 : 1 : 0; // how long a blow takes and what it does: the first two of a row, the last, and the last when he goes round once
const slagD = () => P.hard === 1 ? 3.4 : P.hard ? 5 : SLAG.d[slagI()]; /* the one after a perfect dodge is as it was: it is no slower */
function counter() {
  const row = Math.min(3, P.par || 0); P.par = 0;
  const e = P.strike;
  P.strike = null;
  if (!e || e.st === 'dead' || P.dead || P.grab || G.aiming) return false;
  const dx = e.p.x - P.p.x, dz = e.p.z - P.p.z, d = Math.hypot(dx, dz);
  if (d > 4.6 + e.rad || Math.abs(e.p.y - P.p.y) > 1.5 || rayWalls(P.p.x, P.p.y + 1, P.p.z, e.p.x, e.p.y + 1, e.p.z) < 1) return false;
  P.leap = P.hop = P.rel = 0;
  P.move = null;
  P.n = 0;
  P.hard = 1;
  P.row = 1 + .15 * Math.max(0, row - 1);
  P.look = null;
  P.swing = .001;
  P.combo = 3;
  P.hitDone = false;
  P.a = Math.atan2(dx, dz);
  const v = clamp((d - .95 - e.rad) * 7, 0, 18); /* also from where a somersault took him */ P.v.x = dx / d * v;
  P.v.z = dz / d * v;
  P.look = P.met && BACK_[P.met] || heavy();
  P.met = null;
  P.inv = Math.max(P.inv, .5);
  sfx('swing');
  return true;
}
// V with something to hit with in your hand: from low down and up under the chin with both hands. It takes a good deal of breath
function upper(dt) {
  if (!(P.upw > 0) || (P.ask && P.swing > 0)) return;
  P.upw -= dt;
  if (P.dead || P.grab || P.eat || P.roll > 0 || P.slide || P.leap > 0 || P.jump || G.aiming) { P.upw = 0; return; }
  if (P.swing > 0 && (P.hard || P.move || !P.hitDone || P.swing < .42)) return; // the blow before it lands first
  const n = P.swing > 0 || P.ct > 0 ? P.n : 0;
  P.upw = 0;
  if (P.st < 8) return;
  P.n = P.ask = 0;
  if (n === 2) return special('stot');
  P.lift = n === 1;
  P.move = null;
  P.st = Math.max(0, P.st - ORK * mele().st);
  P.rel = 0;
  P.crouch = false;
  P.hard = 2;
  P.combo = 3;
  P.look = null;
  P.swing = .001;
  P.hitDone = false;
  sfx('swing');
  const l = P.lock || enemies.filter(e => e.st !== 'dead' && e.p.distanceTo(P.p) < 4.5).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0],
    d = l ? Math.hypot(l.p.x - P.p.x, l.p.z - P.p.z) : 99;
  if (l) P.a = Math.atan2(l.p.x - P.p.x, l.p.z - P.p.z);
  P.slowly = d < 3.6 + (l?.rad || 0); /* no slow motion for hitting the air */ const v = l ? clamp((d - .95 - l.rad) * 6, 0, 7) : 3;
  P.v.x += Math.sin(P.a) * v;
  P.v.z += Math.cos(P.a) * v;
}
// whoever it hits leaves the ground for a moment
const go = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);
function hopE(e, dt) {
  if (!e.hv && !e.hop) return 0;
  e.hv -= 13 * dt;
  e.hop = Math.max(0, (e.hop || 0) + e.hv * dt);
  if (!e.hop) { e.hv = 0; sfx('thud', e.p.distanceTo(P.p)); burst(e.p.clone().setY(e.p.y + .08), 8, DUST, 1.8, .1, 1, .5, 2); }
  return e.hop;
}
// somebody close in front while he sprints: he cuts him down and runs on
function slash() {
  if (!P.sprint || P.strike || P.jump || P.leap > 0 || P.roll > 0 || P.slide || P.swing > 0 || P.st < 8) return false;
  const dir = Math.atan2(P.v.x, P.v.z);
  let e = null, b = 2.7;
  for (const q of enemies) {
    if (q.st === 'dead' || cut(q) || Math.abs(q.p.y - P.p.y) > 1.6) continue;
    const dx = q.p.x - P.p.x, dz = q.p.z - P.p.z, d = Math.hypot(dx, dz) - q.rad;
    if (d < b && Math.abs(angd(dir, Math.atan2(dx, dz))) < 1.25) { b = d; e = q; }
  }
  if (!e) return false;
  P.rel = P.hard = P.eat = 0;
  P.st -= ORK * mele().st * .7;
  P.combo = angd(dir, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)) > 0 ? 1 : 2;
  P.n = 1;
  P.move = null;
  P.ask = P.mash = 0;
  P.sweep = 1;
  P.look = running(P.combo === 2);
  P.swing = .001;
  P.hitDone = false;
  sfx('swing');
  trick('slash');
  return true;
}
const nearest = () => P.lock || enemies.filter(e => e.st !== 'dead' && !(e.lurk && e.st === 'idle') && e.p.distanceTo(P.p) < 4.5).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0];
// the blows for whoever has learnt them, see kombo.js
function special(k) {
  const M = MOVE[k], l = nearest();
  P.st = Math.max(0, P.st - ORK * mele().st * M.st);
  P.rel = P.hard = P.sweep = P.n = 0;
  P.move = k;
  P.combo = k === 'stot' ? 3 : 1;
  P.look = null;
  P.swing = .001;
  P.hitDone = false;
  P.crouch = false;
  sfx('swing');
  if (l && k !== 'varv') P.a = Math.atan2(l.p.x - P.p.x, l.p.z - P.p.z);
  const v = k === 'stot' ? 6 : k === 'lag' ? 4.5 : 1;
  P.v.x += Math.sin(P.a) * v;
  P.v.z += Math.cos(P.a) * v;
}
function away(e) {
  P.st = Math.max(0, P.st - ORK * mele().st);
  P.rel = P.sweep = P.n = P.ask = 0;
  P.hard = 1;
  P.move = 'ivag';
  P.combo = 3;
  P.look = null;
  P.swing = .001;
  P.hitDone = false;
  const x = e.p.x - P.p.x, z = e.p.z - P.p.z, d = Math.hypot(x, z) || 1, v = clamp((d - 1 - e.rad) * 6, 0, 6);
  P.a = Math.atan2(x, z);
  P.v.x = x / d * v;
  P.v.z = z / d * v;
  sfx('swing');
}
// the button held down with something to hit with: as if he clicked, blow after blow with no wait between them, and as quick as for whoever clicks in time. Only the harder blows are for the one who does
let holds = 0; function held(dt) {
  if (!G.lmb && !G.keys.KeyJ) { holds = P.hl = 0; return; }
  if (P.spark || G.aiming || P.dead || P.grab || P.eat || P.jump || P.leap > 0 || P.slide || P.roll > 0 || P.strike || (holds += dt) < .22) return;
  if (P.swing > 0 || P.st < 14) return; P.hl = P.ct > 0 ? Math.min(3, (P.hl || 0) + 1) : 0; P.mash = 1; if (!slash()) melee();
}
function melee() {
  if (P.strike && counter()) return;
  if (P.st >= 8 && !P.roll && (P.swing <= 0 || (P.hard > 1 && P.hitDone && P.swing > .5))) { const e = airborne(2.6 + mele().r); if (e) return away(e); }
  if (P.roll > 0) { P.ask = 1; return; }
  if (P.swing > 0) return early();
  if (P.st < 8) return;
  if (P.rolled > 0) { P.rolled = 0; takt(); return special('lag'); }
  const gap = LINK - P.ct, n = P.ct > 0 ? P.n || 0 : 0;
  if (n === 2 && gap > WAIT) { P.ask = P.mash = 0; return special('varv'); }
  takt();
  P.rel = 0;
  P.move = null;
  P.st = Math.max(0, P.st - ORK * mele().st);
  P.hard = 0;
  P.n = P.combo = n && gap < .45 ? n % 3 + 1 : 1;
  P.look = null;
  P.swing = .001;
  P.hitDone = false;
  sfx('swing');
  const l = nearest();
  if (l && l.h > 2.8 && l.p.distanceTo(P.p) < 3.4 + l.rad && P.n === 2) P.look = 'lag'; /* the tall ones: at the knees */ {
    const h = hugget(P.n, meleeKind());
    if (!P.look) P.look = h;
  } if (l) P.a = Math.atan2(l.p.x - P.p.x, l.p.z - P.p.z);
  const go = stride(P.look);
  P.v.x += Math.sin(P.a) * go;
  P.v.z += Math.cos(P.a) * go;
}
// come from behind and nobody hears a thing
const prey = () => enemies.find(e => !['hund', 'ra', 'stins', 'mas'].includes(e.kind) && e.st === 'idle' && !e.lurk && !e.own && !e.frozen && e.det < 1 && e.p.distanceTo(P.p) < 1.75 && Math.abs(angd(e.a, Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z))) > 1.7 && !cut(e) && rayWalls(P.p.x, P.p.y + 1, P.p.z, e.p.x, e.p.y + 1, e.p.z) === 1);
function grab(e) { P.grab = { e, t: 0 }; P.lock = null; e.st = 'held'; e.lure = 0; sfx('grab'); }
function updGrab(dt) {
  const g = P.grab, e = g.e;
  g.t += dt;
  P.inv = Math.max(P.inv, .3);
  P.a = e.a;
  P.v.set(0, 0, 0);
  P.p.x = lerp(P.p.x, e.p.x - Math.sin(e.a) * .5, Math.min(1, dt * 14));
  P.p.z = lerp(P.p.z, e.p.z - Math.cos(e.a) * .5, Math.min(1, dt * 14));
  if (g.t > .8) { P.grab = null; e.st = 'idle'; sfx('snap'); hurtE(e, e.mini || e.kind === 'jatte' ? 17 : 999, P.p, true, 'grab'); }
}
function use() { const n = G.near; if (n) { n.fn(); G.near = null; } }
export function press(k) {
  if (G.mode !== 'play' || P.dead || wheel()) return;
  if (P.grab) return; if (P.spark) return k === 'jump' ? hoppa() : k === 'use' ? avSpark() : undefined; // both hands on the handlebars
  if (k.startsWith('pick ')) return equip(k.slice(5));
  if (k === 'next' || k === 'prev') {
    const l = SLOTS.filter(owned), i = l.indexOf(P.eq), n = l[i < 0 ? 0 : (i + (k === 'next' ? 1 : -1) + l.length) % l.length];
    if (n !== P.eq) equip(n);
    return;
  }
  if (k === 'heavy') { if (!G.aiming) P.upw = .5; return; }
  if (k === 'jump') return jump(); if (P.jump && (k === 'crouch' || k === 'roll')) { P.next = k; P.nextT = G.t; return; } // done the moment he lands
  if ((k === 'crouch' || k === 'roll') && P.tung > TUNG - .14) return rollOut(P.tungV); // a hair late is in time
  if (k === 'attack' && P.jump && !(G.aiming && hasGun())) return smash();
  if (k === 'attack' && P.jump?.k === 'lina') return; // the bat is what he hangs in
  if (k === 'attack' && P.leap > 0 && P.glid?.k === 'krok' && !P.glid.ole) return; // he has not met the row yet: the blow back comes by itself
  if (k === 'attack' && (P.salva || (P.leap > 0 && P.glid?.k in EGNA && !P.glid.down))) return; // up there he does it himself
  if (k === 'attack' && P.leap > 0 && P.how !== 'dive' && !G.aiming) {
    if (P.leap < .55 || (P.blk && !P.blk.hit)) return;
    P.leap = P.hop = 0;
  } // straight back at him
  if (P.eat && (k === 'attack' || k === 'roll')) P.eat = 0; // not swallowed yet: it goes back in the pocket
  if (k === 'attack') { if (G.aiming && hasGun()) fire(); else if (!slash() && !lunge()) melee(); if (!owned(P.eq)) P.eq = P.was || 'bat'; }
  if (k === 'roll' && P.leap > 0 && P.blk?.hit && raTakt(P.blk.e) && P.evc <= 0) P.leap = 0; /* the last one is caught, and in a quick tune the next is on its way before the arms are down */
  if (k === 'roll' && !P.leap && P.roll <= 0) {
    const m = moveDir();
    if (m.lengthSq() < .1) return evade();
    const key = Math.atan2(m.x, m.z), e = loaded() && threat();
    if (e && Math.abs(angd(key, Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z))) < 2.2) return startDive(e, key);
    const g = gunThreat();
    if (g) return startDive(g, key, true);
  }
  if (k === 'roll' && !P.leap && P.roll <= 0 && P.st >= 18 && P.swing <= 0) {
    const b = threat();
    if (b && big(b) && late(b)) {
      P.beat = b;
      P.beatT = 0;
      b.slam = false;
      b.open = Math.max(b.open || 0, 1.1);
      P.inv = Math.max(P.inv, .7);
      P.gold = .55;
      breath();
      sfx('dodge');
      hitstop = .05;
    } /* right through a big one's blow: it goes past, and he stands open for a moment */ P.st -= ORK * 20;
    P.roll = .001;
    P.park = 0;
    P.slide = 0;
    P.inv = Math.max(P.inv, .52);
    P.crouch = false;
    sfx('swing');
    const m = moveDir();
    if (m.lengthSq() > .1) P.a = Math.atan2(m.x, m.z);
  }
  if (k === 'use') use();
  if (k === 'crouch') { if (P.sprint && !P.slide && !P.roll && P.st >= 12) startSlide(); else if (!P.slide) P.crouch = !P.crouch; }
  if (k === 'reload') reload();
  if (k === 'aimtoggle') G.aimT = !G.aimT;
  if (k === 'kikare' && P.gun === 'studsare' && P.eq === 'studsare') { G.set.kik = G.set.kik ? 0 : 1; G.keep?.(); sfx('click'); ui.toast('studsare = ' + (G.set.kik ? 'lupp' : 'no:lupp'), 1.4); } /* the rifle with or without its telescopic sight */ if (k === 'swap' && hasGun()) {
    const n = nextGun();
    if (n !== P.gun || P.eq !== n) equip(n);
  }
  if (k === 'heal') { if (S.korv > 0 && P.hp < S.hpMax && !P.eat && !P.roll && !P.leap && !P.slide) {
    P.eat = .001;
    P.ate = false;
    P.rel = P.swing = 0;
    G.aimT = false;
  } }
  if (k === 'lock') {
    if (P.lock) P.lock = null;
    else {
      const f = $V(-Math.sin(P.yaw), 0, -Math.cos(P.yaw));
      P.lock = enemies.filter(e => e.st !== 'dead' && (e.kind === 'mas' || Math.abs(e.p.y - P.p.y) < 4.4) && e.p.distanceTo(P.p) < 24 && e.p.clone().sub(P.p).setY(0).normalize().dot(f) > .3 && rayWalls(P.p.x, P.p.y + 1.5, P.p.z, e.p.x, e.p.y + 1.2, e.p.z) === 1).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0] || null;
      if (!P.lock) P.yaw = P.a + Math.PI;
    }
  }
}
// a pill (S.korv, an old name that lives on in saved games) from the pocket to the mouth. It helps at the moment it goes in
function updEat(dt) {
  if (!P.eat) return;
  if (P.dead || P.grab || P.roll || P.leap || P.slide) { P.eat = 0; return; }
  if (P.eat < .01 && (hold.out < .8 || hold.back < .8)) return; /* first what he holds goes up on his back, then the hand is free */ P.eat += dt;
  if (P.eat > .52 && !P.ate) {
    P.ate = true;
    if (S.korv > 0) {
      S.korv--;
      if (!S.q.ate) { S.q.ate = 1; G.save(); }
      P.hp = Math.min(S.hpMax, P.hp + 5);
      sfx('gulp');
      sfx('heal');
      burst(P.r.mouth.getWorldPosition($V()), 10, '#ff6a78', 1.6, .05, 2, .8, -1);
    }
  }
  if (P.eat >= 1) P.eat = 0;
}
// sprint and drop: fast, low under the bullets, and it takes the legs off anybody in the way
// Space at the very moment somebody strikes, with a loaded gun in hand: a leap backwards in slow motion, gun up, instead of a roll
const loaded = () => hasGun() && (P.eq === P.gun || G.aiming) && P.rel <= 0 && S[GUN[P.gun].clip] > 0;
// pressed in the very last moment: the arms are still on their way up. The blow waits for them the few hundredths it takes and lands on them; or it went into the ground, and he stood there with his arms up and nothing came
const snart = e => P.blk?.e === e && P.leap > 0 && !P.blk.hit && P.blk.t <= .07 && !e.leap && !e.done && !e.boom;
const moter = e => (e.kind === 'polis' || raTakt(e)) && P.blk?.e === e && P.leap > 0 && !P.blk.hit;
function threat() {
  const at = e => {
    const d = Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z), off = Math.abs(angd(e.a, Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z))), st = e.boss ? boss?.act : e.st;
    const g = e.glim && (e.mini || e.boss) && !e.rush && !e.done && (st === 'wind' || st === 'swing'); /* it has glinted, so it counts, wherever he looks and a little further off */
    if (e.gun || e.st === 'dead' || (off > 1.2 && !g) || (st !== 'chase' && e.mv?.[e.n] === 'b') /* a car is got away from when it comes, not when it leaves him */ || Math.abs(e.p.y - P.p.y) > (e.kind === 'mas' ? 6 : 2) || cut(e)) return 99;
    return st === 'rush' || (st === 'wind' && e.rush) ? d < 9 ? d : 99 : (st === 'wind' || (st === 'swing' && !e.done)) && d < e.rng + (e.leap || raHop(e) ? 9 : e.kind === 'mas' ? 6 : g ? 4.2 : 1.6) ? d : 99;
  };
  let best = null, m = 99; for (const e of enemies) { const d = at(e); if (d < m) { m = d; best = e; } } return best;
}
// a bullet on its way here, or a finger already on the trigger
function gunThreat() {
  let best = null, m = 14;
  for (const s of shots) {
    const x = P.p.x - s.p.x, z = P.p.z - s.p.z, al = x * s.d.x + z * s.d.z;
    if (!s.safe && s.by && al > 0 && al < m && Math.abs(x * s.d.z - z * s.d.x) < 1.8) { m = al; best = s.by; }
  }
  if (best) return best;
  m = 40;
  for (const e of enemies) {
    const d = e.p.distanceTo(P.p);
    if (d < m && e.st !== 'dead' && (e.gun ? e.see && ((e.st === 'wind' && e.wind - e.t < .45) || (e.st === 'swing' && !e.done)) : e.boss && boss?.act === 'throw' && !e.done && e.t > .35)) { m = d; best = e; }
  }
  return best;
}
const striking = e => {
  const st = e.boss ? boss?.act : e.st;
  return e.st !== 'dead' && (st === 'wind' || st === 'swing' || st === 'rush' || (st === 'throw' && !e.done));
}, big = e => !!(e.mini || e.boss || e.kind === 'jatte');
const lag = e => e.kind === 'ra' || longArm(e) ? raHit(e) : .12; // from the start of the blow until it meets you
// how far in front of him he runs into you: the trolley man has his whole row there
const bump = e => e.kind === 'vagnvakt' ? 3.3 + (e.fas ? .7 : 0) : .9 + e.rad;
// seconds until it lands
export function eta(e) {
  const st = e.boss ? boss.act : e.st;
  return st === 'rush' ? Math.max(0, e.p.distanceTo(P.p) - bump(e)) / (e.kind === 'spark' ? 11 : 15) : st === 'swing' ? e.leap ? raFly(e.p.distanceTo(P.p), e) : Math.max(0, lag(e) - e.t) : e.rush ? 9 : e.wind - e.t + (e.leap ? raFly(e.p.distanceTo(P.p), e) : lag(e));
}
const late = e => eta(e) < (raRow(e) ? NOW : LAST), LAST = .28; // the great ones: from just after the glint on the weapon, the same for every blow, see svep.js
// space and a direction: a roll, or a dive in slow motion with the gun up when somebody strikes or shoots. The way you hold, or the clearest way close to it
function startDive(e, key, shot) {
  const free = a => rayWalls(P.p.x, P.p.y + .9, P.p.z, P.p.x + Math.sin(a) * 5, P.p.y + .9, P.p.z + Math.cos(a) * 5);
  P.how = 'dive';
  P.blk = null;
  P.gunUp = loaded();
  P.leap = .001;
  P.leapT = 1;
  P.leapAt = P.beat = e;
  P.beatT = 0;
  e.slam = false;
  P.la = key + [0, .5, -.5, 1, -1, 1.5, -1.5].reduce((b, t) => free(key + t) > free(key + b) + .05 ? t : b);
  P.inv = Math.max(P.inv, 1.35);
  begun();
  if (shot) { sfx('dodge'); hitstop = .07; }
}
// The picture in a perfect dodge against one of the great ones: from the side and as far off as it takes for the whole of him and the whole of you to be in it, however big he is and wherever he goes. rama: how much of it, 0 to 1. bada: moves the middle of the picture in between the two, and says how far off
// in a perfect dodge the picture and his body are the same whether you were aiming or not: only when it is over do you look along the gun again
const sikt = () => G.aiming && !(P.leap > 0 && P.how === 'duck'), pipa = () => G.aiming && !(P.leap > 0 && P.how === 'duck' && P.glid);
function rama(dt) {
  const e = P.leap > 0 && P.how === 'duck' ? P.leapAt : null;
  if (e && (e.boss || e.mini) && e.gom !== 10) {
    P.ramT = P.glid?.k === 'tjur' ? 1.2 /* he has run on past and lies there */ : .35;
    P.ramE = e;
  } else if (P.ramT > 0 && !(P.hard > 0 && P.swing > 0)) P.ramT -= dt; /* and through the blow back */ if (P.ramE && (P.ramE.st === 'dead' || P.ramE.gom || P.ramE.p.distanceTo(P.p) > 11)) P.ramT = 0;
  const on = P.ramT > 0 && P.ramE && !sikt() && !P.dead;
  P.ram = lerp(P.ram || 0, on ? 1 : 0, Math.min(1, dt * (on ? 8 + 18 * P.aim : 4)));
  if (!on && P.ram < .004) P.ram = 0;
  return P.ram;
}
function bada(pv, ty, cy, sy, rm) {
  const e = P.ramE, h = P.hop || 0, top = Math.max(e.p.y, e.r.root.position.y) + e.h * 1.12, w = e.rad * 1.5, tv = Math.tan(31 * Math.PI / 180),
    th = tv * cam.aspect, lo = Math.min(P.p.y, e.p.y) - .1, hi = Math.max(top, P.p.y + h + 2.1),
    c = $V((P.p.x + e.p.x) / 2, (lo + hi) / 2, (P.p.z + e.p.z) / 2), flat = Math.hypot(ty.x, ty.z);
  k = P.leap > 0 && P.glid?.k;
  let D = k === 'rodeo' ? 8.8 : k in EGNA ? 7.4 : 5.2; // the great ones from further off: the whole of it is to be seen
  for (const [x, y, z, r] of [[P.p.x, P.p.y - .1, P.p.z, .7], [P.p.x, P.p.y + h + 2.1, P.p.z, .7], [e.p.x, e.p.y - .1, e.p.z, w], [e.p.x, top, e.p.z, w]]) {
    const X = x - c.x, Y = y - c.y, Z = z - c.z, side = Math.abs(X * cy - Z * sy) + r, v = Math.abs(Y * flat - (X * sy + Z * cy) * ty.y),
      near = X * ty.x + Y * ty.y + Z * ty.z;
    D = Math.max(D, near + Math.max(side / th, v / tv) * 1.22);
  }
  pv.lerp(c, rm); return Math.min(D, 14);
}
// the perfect dodge gives some of the breath back, and the bar turns gold for a moment
function breath() { P.st = Math.min(100, P.st + 20); P.winded = false; P.shine = 1; }
function begun() {
  P.hard = 0;
  P.strike = null;
  P.from = P.p.clone();
  P.thud = false;
  P.slide = P.swing = P.roll = P.n = P.ask = 0;
  P.move = null;
  P.crouch = false;
  P.cd = 0;
  sfx('swing');
  sfx('slow');
  burst(P.p.clone().setY(P.p.y + .08), 8, DUST, 2.4, .1, 1.4, .6, 3);
  for (const s of shots) { s.safe = true; s.d.applyAxisAngle(UP, (R() < .5 ? -1 : 1) * .05); }
} // what is in the air already goes wide
// space alone: he goes down on his haunches for a moment ('step'). In the very last moment it is the perfect dodge ('duck'): slow motion, and he leans aside, bends over backwards or ducks while the blow goes by. The camera stays where it is
function evade() {
  if (P.evc > 0) return;
  const t = threat(), last = t && late(t), e = last ? t : gunThreat();
  P.gunUp = false;
  pressed(last);
  if (last && (t.mini || t.boss)) learnt();
  if (!e) {
    if (P.st < 10 || P.swing > 0) return;
    P.st -= ORK * 12;
    P.how = 'step';
    P.blk = null;
    P.leap = .001;
    P.leapT = .38;
    P.leapAt = null;
    P.la = P.a + Math.PI;
    P.ed = 0;
    P.ev = 3;
    P.evc = .6;
    P.slide = 0;
    P.crouch = P.thud = false;
    P.inv = Math.max(P.inv, .26);
    return sfx('swing');
  }
  const away = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), rush = e.rush || (e.boss ? boss?.act : e.st) === 'rush', room = (a, d) => {
    const x = P.p.x + Math.sin(a) * d, z = P.p.z + Math.cos(a) * d;
    return isFree2(x, z, P.p.y) && Math.abs(groundY(x, z, P.p.y) - P.p.y) < .5 && rayWalls(P.p.x, P.p.y + .9, P.p.z, x, P.p.y + .9, z) === 1;
  };
  P.ev = rush ? 0 : ((P.ev0 ?? 2) + 1 + (R() < .5 ? 1 : 0)) % 3;
  P.ev0 = P.ev;
  P.blk = last && !rush && (e.mini || e.boss) ? { e, t: 0, hit: 0, lo: raTakt(e) && (e.n + 1 < e.mv.length || (MORSE.includes(e.mv) && (e.mv[e.n] <= '9' || e.kind === 'stins'))) ? .9 /* in a row to a beat the beat is kept */ : longArm(e) ? clamp(eta(e) / .6, .28, .65) : .28 } : null; /* lo: how slow the world gets. A long blow, so less slow: it lands on the arms as soon as anybody else's */ P.ed = [rush ? 1.4 : .85, .5, .6][P.ev];
  const s = R() < .5 ? 1.45 : -1.45, ways = P.ev === 1 ? [0, s, -s] : [s, -s, 0], w = ways.find(a => room(away + a, P.ed));
  P.la = away + (w ?? ways[0]);
  if (w === undefined) P.ed = 0;
  P.met = P.glid = null;
  if (last && (e.mini || e.boss)) {
    let k = rush ? rushWay(e) : wayOf(e), S = fromOf(e);
    { const l = e.mv?.[e.n]; if (l) (e.vn ||= {})[l] = (e.vn[l] || 0) + 1; }
    if (k === 'fot' && e.p.distanceTo(P.p) > e.rad + 2.3) k = 'volt'; /* too far off to get a foot up on him */ if (k in EGNA && !plats(k, e)) k = ISTALLET[k];
    const way = PATH[k];
    if (way) {
      const D = way.d(e.p.distanceTo(P.p)), o = (k === 'volt' ? way.o : [...way.o].sort(() => R() - .5)).find(o => room(away + o, D) && room(away + o, D * .5));
      if (o === undefined) k = rush ? null : k === 'valv' ? 'stolp' : 'kors';
      else { P.sla = away + o; S = Math.sin(angd(away + Math.PI, P.sla)) < 0 ? -1 : 1; }
    }
    P.met = k;
    e.sv_ = (e.sv_ || 0) + 1; /* the next one of the same kind is met another way */ if (P.blk) {
      Object.assign(P.blk, { st: k, x: S });
      e.hejd = ['tak', 'bort', 'vrid', 'kast'].includes(k);
    }
    if (PATH[k] || k in EGNA) P.glid = { k, t: 0, by: 0, x: S, a: k in EGNA ? away : P.sla, rush, tw: 0, gun: k === 'skaft' || k === 'rodeo' || k in SKJUT ? charged() : null };
  } else if (last && !rush && !big(e) && !e.gun && !['mas', 'hund', 'krypa'].includes(e.kind)) {
    const k = SMALL[P.sma = ((P.sma ?? R() * SMALL.length | 0) + 1) % SMALL.length], way = PATH[k],
      o = way && [...way.o].sort(() => R() - .5).find(o => room(away + o, way.d(0)) && room(away + o, way.d(0) * .5));
    if (o !== undefined) {
      P.sla = away + o;
      P.met = k;
      P.glid = { k, t: 0, by: 0, x: Math.sin(angd(away + Math.PI, P.sla)) < 0 ? -1 : 1, a: P.sla, small: 1 };
      P.leapT = .62;
    }
  } // no room at all: he does it where he stands
  P.how = 'duck';
  P.leap = .001;
  P.leapT = last ? clamp(eta(t) * 2.6, .46, .64) : .5;
  P.leapAt = P.beat = e;
  P.beatT = 0;
  P.evc = P.leapT;
  P.inv = Math.max(P.inv, P.leapT + .35);
  e.slam = false;
  begun();
  if (last) {
    reward();
    breath();
    if (big(e) && !(e.kneel > 0) && !(e.boss && boss.stage === 2)) {
      e.miss = (e.miss || 0) + 1;
      if (e.miss >= (e.mini || e.boss ? TIRED + varje(e) : 3)) P.tire = e; /* also in the middle of one of the long ones: the last parry is what does it */
    }
  }
  const mitt = last && P.blk && raTakt(e) && e.n + 1 < e.mv.length; /* in the middle of a row to a beat nothing stops the tune: your blow back comes after the last one */
  P.strike = last && !mitt && !bakat(P.glid) && (!loaded() || P.glid?.k === 'krok') /* the rounds he just got are for the next time */ && !G.rmb ? e : null;
  if (P.blk) { P.ed = 0; P.leapT = .62; P.la = P.glid ? P.glid.a : away; } else if (last) {
    const s = e.st;
    parry(e);
    G.slag = .6;
    if (s !== 'rush' && !e.boss && !e.gun) fooled(e, P.ev);
  } else sfx('dodge');
  if (P.glid) {
    P.la = P.glid.a;
    P.leapT = Math.max(P.leapT, through(P.glid) ? .9 : (P.glid.small ? .7 : .62) + (P.glid.k === 'fot' ? .06 : ['hjul', 'skruv'].includes(P.glid.k) ? .06 : 0));
    P.evc = P.leapT;
    P.inv = Math.max(P.inv, P.leapT + .35);
    sfx('slide');
  }
  hitstop = mitt ? .015 : last ? .05 : .03;
  shake = Math.max(shake, .08);
  // a wall or a shelf at his back: the camera looks for the nearest angle with room, so that you always see him
  const back = o => { const a = P.yaw + o; return rayWalls(P.p.x, P.p.y + 1.7, P.p.z, P.p.x + Math.sin(a) * 4, P.p.y + 1.7, P.p.z + Math.cos(a) * 4, true); };
  P.cy = 0;
  let m = back(0);
  if (e.boss || e.mini) {
    const o = (rush && P.glid?.k === 'tjur' ? [1.5, -1.5, .95, -.95] : [.95, -.95, .6, -.6]).find(o => Math.min(back(o), back(o * .5)) > .75);
    if (o) { P.cy = o; return; }
  } /* a little from the side, or his own back hides the arms */ if (m < .8) for (const o of [.45, -.45, .9, -.9, 1.35, -1.35]) {
    const k = Math.min(back(o), back(o + .15), back(o - .15));
    if (k > m + .08) { m = k; P.cy = o; }
    if (k > .8) break;
  }
}
// The big ones are not dodged but taken: legs apart, forearms crossed before the face, and the world slows down while the blow comes. When it lands it rings, he slides back on his heels and their arm is thrown back
function clash(e) {
  can('parry');
  G.slag = 1;
  const b = P.blk, a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z);
  P.par = e.n && P.parE === e ? (P.par || 0) + 1 : 1;
  if (e.kind === 'polis') e.lj = Math.max(e.lj || 0, 1.6); /* the parry turned him away: that is your opening and not his reason to spin round */
  if (raTakt(e)) { if (MORSE.includes(e.mv)) sfx('morse', 0, e.mv[e.n] > '9'); if (!MORSE.includes(e.mv) || e.n + 1 >= e.mv.length) sfx(e.kind === 'vagnvakt' ? 'pip' : 'not', 0, e.mv[e.n], e.n, e.n + 1 >= e.mv.length); }
  P.parE = e; /* so many in a row without a miss: the blow back is harder for it */ b.hit = b.t;
  P.leap = Math.max(P.leap, .6);
  e.slam = true;
  if (e.boss && boss.stage === 2) met(e, boss);
  if (MISS.has(b.st)) {
    missed(e, b.st, b.x || 1, !e.mv || e.n + 1 >= e.mv.length, sit);
    parry(e, true);
    sfx('dodge');
    if (b.st === 'valv') { sfx('vagn', 0, 1); sfx('klang'); burst(P.p.clone().setY(P.p.y + 1.35), 30, [3.4, 2.4, 1], 8, .035, 3, .5, 7); }
    hitstop = .07;
    shake = Math.max(shake, .3);
    if (raTakt(e) && e.n + 1 < e.mv.length) P.evc = Math.min(P.evc, .06);
    return;
  } /* it never touched him */
  P.la = a + (b.st === 'bort' ? -b.x * .8 : 0);
  e.blk = true;
  parry(e, true);
  sfx('block');
  hitstop = .1;
  shake = Math.max(shake, .5);
  if (raTakt(e) && e.n + 1 < e.mv.length) { OWN[b.st]?.(e, a, b, false); hitstop = raHeavy(e) ? .07 : .035; P.evc = Math.min(P.evc, .06); return; }
  if (OWN[b.st]) return OWN[b.st](e, a, b, !e.mv || e.n + 1 >= e.mv.length);
  e.kb.add($V(-Math.sin(a) * 4, 0, -Math.cos(a) * 4)); burst(P.p.clone().setY(P.p.y + .08), 18, DUST, 4, .11, 1.6, .7, 3);
}
// what it does to the one who struck. end: it was the last one in the row, and then he really loses his footing. The great ones with a name of their own stay on their legs until their breath is gone
const push = (e, a, v) => e.kb.add($V(Math.sin(a) * v, 0, Math.cos(a) * v)), sit = (e, t, kneel) => { if (!e.boss) e.sit = { t: .24, s: t, kneel }; },
  spark = (n, c, v) => burst($V(P.p.x + Math.sin(P.a) * .7, P.p.y + 1.4, P.p.z + Math.cos(P.a) * .7), n, c, v, .04, 4, .55, 6);
const OWN = {
  kil: (e, a, b, end) => {
    sfx('klang');
    sfx('bones');
    hitstop = .13;
    spark(26, [3.6, 2.9, 1.6], 8);
    e.gap = G.t + (end ? 1.25 : .3);
    push(e, a, end ? 0 : -2);
    if (end) sit(e, 1.35, 0);
  },
  slag: (e, a, b, end) => { sfx('klang'); hitstop = .12; spark(34, [2, 2.6, 4], 11); push(e, a, -3); if (end) e.sv = -b.x * 13; },
  tak: (e, a, b, end) => {
    sfx('klang');
    hitstop = .12;
    burst($V(P.p.x + Math.sin(P.a) * .5, P.p.y + 2, P.p.z + Math.cos(P.a) * .5), 32, [4, 2.6, .8], 8, .04, 3, .55, 8);
    burst(P.p.clone().setY(P.p.y + .08), 16, DUST, 4, .1, 1.4, .6, 3);
    push(e, a + b.x * 1.2, 3);
    if (end) e.sv = b.x * 8;
  },
  stolp: (e, a, b, end) => {
    sfx('klang');
    hitstop = .11;
    spark(28, [4, 2.4, .7], 9);
    P.la = a - b.x * .5;
    burst(P.p.clone().setY(P.p.y + .08), 20, DUST, 4, .11, 1.6, .7, 3);
    push(e, a, end ? -6 : -3);
  },
  kast: (e, a, b, end) => {
    sfx('klang'); sfx('thud'); hitstop = .13; shake = Math.max(shake, .6);
    burst($V(P.p.x + Math.sin(P.a) * .5, P.p.y + 1.8, P.p.z + Math.cos(P.a) * .5), 40, [4, 2.6, .8], 9, .045, 3, .6, 8);
    burst(P.p.clone().setY(P.p.y + .08), 26, DUST, 5, .13, 1.8, .8, 3);
    push(e, a + b.x * 1.3, end ? 7 : 2);
    if (end) { e.sv = b.x * 11; sit(e, 1.4, 1.4); }
  },
  mark: (e, a, b, end) => {
    sfx('klang'); sfx('bang', 2); hitstop = .13; shake = Math.max(shake, .7);
    const p = $V(P.p.x + Math.sin(P.a) * .55, P.p.y + .15, P.p.z + Math.cos(P.a) * .55);
    burst(p, 34, [4, 2.4, .7], 9, .04, 5, .6, 9); burst(p, 26, '#6a6670', 6, .12, 6, .9, 14); burst(p, 18, DUST, 4, .13, 1.8, .8, 3);
    push(e, a, end ? -8 : -2.5);
    if (end) sit(e, 1.2, 0);
  },
  ner: (e, a, b, end) => {
    sfx('klang'); sfx('thud'); hitstop = .13; shake = Math.max(shake, .5);
    burst($V(P.p.x + Math.sin(P.a) * .6, P.p.y + .7, P.p.z + Math.cos(P.a) * .6), 36, [4, 2.8, 1], 9, .04, 3, .55, 8);
    push(e, a, end ? 6 : 2);
    if (end) sit(e, 1.3, 1.3);
  },
  vrid: (e, a, b, end) => { sfx('klang'); hitstop = .11; spark(24, [4, 2.4, .7], 8); push(e, a, end ? 4 : 1); if (end) e.sv = -b.x * 9; },
  bort: (e, a, b, end) => { sfx('klang'); hitstop = .11; spark(30, [2, 2.6, 4], 10); push(e, a, -3); if (end) e.sv = -b.x * 7; },
  fastna: (e, a, b, end) => { sfx('klang'); hitstop = .13; spark(26, [3.6, 2.6, 1], 8); push(e, a, 5); if (end) sit(e, 1.1, 0); },
  grepp: (e, a, b, end) => { sfx('klang'); hitstop = .12; spark(30, [4, 1.5, .3], 9); push(e, a + b.x * .5, end ? 8 : 4); if (end) e.sv = b.x * 7; },
  spark: (e, a, b, end) => {
    stick(e, 2.5);
    sfx('bang', 2);
    sfx('klang');
    hitstop = .12;
    shake = Math.max(shake, .7);
    spark(30, [3, 2.4, 1], 10);
    push(e, a, end ? -13 : -5);
    if (end) sit(e, 1.5, 1.5);
  }
};
function reel(e, dt) { if (e.sv) { e.a += e.sv * dt; e.sv *= Math.exp(-dt * 6); if (Math.abs(e.sv) < .3 || (e.boss ? boss?.act : e.st) === 'wind') e.sv = 0; } if (e.sit && (e.sit.t -= dt) <= 0) {
  const q = e.sit;
  e.sit = null;
  if (e.st === 'swing' || e.st === 'chase') {
    e.st = 'stun';
    e.t = q.s;
    e.kneel = q.kneel;
    e.cd = Math.max(e.cd, .8);
    sfx('thud');
    if (q.kneel) burst(e.p.clone().setY(e.p.y + .15), 20, DUST, 5, .14, 2, .8, 4);
  }
} }
// w: how far up the arms are, j: the jolt when it lands
const guard = () => {
  const b = P.blk, S = t => (t = clamp(t, 0, 1)) * t * (3 - 2 * t), h = b.hit ? Math.max(0, b.t - b.hit) : 0;
  const w = S(b.t / .09) * (1 - S((P.leap - .8) / .2));
  return { w, h, j: b.hit ? Math.min(1, h / .03) * Math.exp(-Math.max(0, h - .03) * 9) : 0, st: b.st || 'kors', x: b.x, v: b.hit > 0 ? S(h / .12) : 0, t: b.t, gun: G.aiming, c: MISS.has(b.st) || b.st === 'grepp' || b.st === 'spark' ? 0 : w };
}, glid = () => {
  const g = P.glid, S = t => (t = clamp(t, 0, 1)) * t * (3 - 2 * t);
  return { w: S(g.t / .07) * (1 - S((P.leap - .72) / .28)), j: 0, hg: g.hg, sl: g.sl, st: g.k, x: g.x, v: 0, t: g.t, u: g.u, tw: g.tw, gun: pipa() || P.salva, one: P.salva && !longGun(P.gun), c: 0, ...(g.k === 'krok' ? { v: S(g.v || 0) } : null) };
};
// how far down the gun points on the way over him. In the somersault the whole of him turns, and the arm need not
const down = g => {
  const e = P.leapAt;
  return g.k === 'rodeo' ? .95 : !e ? .1 : clamp(Math.atan2(P.hop + 1.4 - e.h * .6, Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z)) - .3, 0, 1.25);
};
// it rings like steel, a glint of gold where the blow should have landed, and for a moment he stands open: gold round him, and everything you do hurts more
function parry(e, guard) {
  P.gold = 1;
  e.par = 1;
  e.open = 1.5;
  sfx('parry');
  const a = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z), s = guard ? 0 : .35,
    p = $V(P.p.x + Math.sin(a) * .8 + Math.cos(a) * s, P.p.y + (guard ? 1.7 : 1.75), P.p.z + Math.cos(a) * .8 - Math.sin(a) * s);
  G.glint.position.copy(p);
  G.glint.userData.t = 1;
  burst(p, 26, [3.2, 2.1, .5], 9, .03, 3, .55, 5);
  if (e.mini || e.boss) flavour(e, p);
  burst(p, 8, [4, 3.4, 2], 4, .045, 2, .4, 2);
  if (!big(e) && !e.boss && !e.rush && e.kind !== 'mas' && e.kind !== 'skytt') {
    e.st = 'stun';
    e.t = 1.3;
    e.p.addScaledVector($V(Math.sin(a), 0, Math.cos(a)), .25);
  }
}
function updGold(dt) {
  P.gold = Math.max(0, (P.gold || 0) - dt * 1.5);
  const g = G.glint, t = g.userData.t = Math.max(0, (g.userData.t || 0) - dt * 2.6);
  g.visible = t > 0;
  if (g.visible) {
    const k = 1 - t;
    g.quaternion.copy(cam.quaternion);
    g.children[0].scale.set((.5 + 2.4 * Math.min(1, k * 5)) * t, (.4 + 1.5 * Math.min(1, k * 5)) * t, 1);
    g.children[0].rotation.z = .25 + k * .35;
    g.children[1].scale.setScalar(.2 + 1.9 * (1 - t * t * t));
    g.children[1].material.opacity = t * t * .8;
  }
}
function buildGlint() {
  buildSvep(scene); buildVagor(scene); buildVagnar(scene);
  const make = f => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    f(c.getContext('2d'));
    const t = new THREE.CanvasTexture(c);
    return new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(2.2, 1.6, .7), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false }));
  };
  const star = make(g => {
    for (const [a, l, w] of [[0, 126, 7], [Math.PI / 2, 120, 7], [Math.PI / 4, 58, 4], [-Math.PI / 4, 58, 4]]) {
      g.save();
      g.translate(128, 128);
      g.rotate(a);
      const q = g.createLinearGradient(-l, 0, l, 0);
      q.addColorStop(0, 'rgba(255,190,60,0)');
      q.addColorStop(.5, 'rgba(255,250,230,1)');
      q.addColorStop(1, 'rgba(255,190,60,0)');
      g.fillStyle = q;
      g.beginPath();
      g.moveTo(-l, 0);
      g.quadraticCurveTo(0, -w * .25, 0, -w);
      g.quadraticCurveTo(0, -w * .25, l, 0);
      g.quadraticCurveTo(0, w * .25, 0, w);
      g.quadraticCurveTo(0, w * .25, -l, 0);
      g.fill();
      g.restore();
    }
    const q = g.createRadialGradient(128, 128, 0, 128, 128, 46);
    q.addColorStop(0, 'rgba(255,248,220,1)');
    q.addColorStop(1, 'rgba(255,180,40,0)');
    g.fillStyle = q;
    g.fillRect(0, 0, 256, 256);
  });
  const ring = make(g => { for (const [w, a] of [[9, .25], [3, 1]]) {
    g.lineWidth = w;
    g.strokeStyle = `rgba(255,214,110,${a})`;
    g.beginPath();
    g.arc(128, 128, 116, 0, 7);
    g.stroke();
  } });
  G.glint = new THREE.Group();
  G.glint.add(star, ring);
  for (const m of G.glint.children) m.renderOrder = 9;
  G.glint.visible = false;
  scene.add(G.glint);
}
const UP = $V(0, 1, 0), TIRED = 5;
// a perfect dodge pays: a few rounds straight into the gun you carry, the rest in the pocket
function reward() {
  if (P.gun === 'minigun') return;
  const n = { revolver: 3, shotgun: 1, smg: 8, gevar: 6, armborst: 1, pilbage: 1, spikpistol: 6, magnum: 1, studsare: 1, halvauto: 1 }[P.gun], g = GUN[P.gun];
  if (!hasGun() || !owned(P.gun)) return;
  const c = Math.min(n, Math.max(0, g.max() - S[g.clip]));
  S[g.clip] += c;
  S[g.ammo] += n - c;
  S.pilar = Math.min(S.pilar, QUIVER);
  P.gain = { n, k: P.gun === 'shotgun' || P.gun === 'halvauto' ? 'shells' : P.gun === 'spikpistol' ? 'spikar' : P.gun === 'magnum' ? 'grov' : P.gun === 'studsare' ? 'kula' : P.gun === 'armborst' || P.gun === 'pilbage' ? 'pil' : 'ammo', t: 0 };
  sfx('pick');
}
// five blows (three for the big ones without a name) into the empty air and he has no breath left: hands on his knees, and every hit counts double
G.tror = e => TIRED + varje(e); // how many it takes, for the marks over his life (ui.js)
function tire(e, mine) {
  mine ||= !!(e.mini || e.boss) && e.miss >= TIRED + varje(e); /* out of breath just as you had earned it: it is still yours */
  if (mine || !(e.mini || e.boss)) e.miss = 0; /* what you have worked for is kept when he only runs out of breath */ e.matt = mine ? G.t || 1 : 0;
  e.tired = 2;
  const T = e.tiredT = matt(e) ? TID : 2;
  e.tired = e.kneel = T;
  e.cd = Math.max(e.cd, T + .3);
  if (e.boss) { if (boss) { boss.act = null; boss.cd = Math.max(boss.cd, T + .3); } } else { e.st = 'stun'; e.t = T; }
  e.rush = e.leap = false;
  sfx('pant', 2);
}
// P.go, 0..1: how much of the way out of a dodge he has come. The legs are yours again little by little, so that he walks out of it instead of stopping
function updLeap(dt, m, sp) {
  const B = P.blk;
  P.leap += dt / P.leapT;
  if (B) {
    B.t += dt;
    if (!B.hit) {
      if (!(P.glid?.k in EGNA)) rum(B, dt);
      P.leap = Math.min(P.leap, .6);
      P.inv = Math.max(P.inv, .3);
      if (B.e.st === 'dead' || B.t > 1.1 || !striking(B.e)) { B.hit = -9; P.leap = .8; }
    }
  } // he holds until it lands, or until nothing comes of it
  const q = Math.min(1, P.leap), e = P.leapAt, dive = P.how === 'dive', duck = P.how === 'duck',
    low = P.room || storeZone(P.p.x, P.p.z, P.p.y) || (P.p.y - sank(P.p.x, P.p.z) < -2 && !onHill(P.p.x, P.p.z) && !onPit(P.p.x, P.p.z));
  P.hop = dive ? Math.sin(Math.min(1, q / .78) * Math.PI) * (low ? .5 : .8) : 0;
  P.cd -= dt * .67; // the trigger finger keeps real time
  const s = dive ? q < .78 ? lerp(11, 8, q) : lerp(6, .5, (q - .78) / .22) : B ? B.hit > 0 ? 7.5 * clamp(1 - (q - .6) / .3, 0, 1) : 0 : q < .6 ? P.ed * 2 / (.6 * P.leapT) * (1 - q / .6) : 0,
    g = dive ? 0 : clamp((q - (B ? .75 : .3)) / (B ? .25 : .45), 0, 1), w = P.go = g * g * (3 - 2 * g), c = dive ? 1 : 1 - Math.exp(-dt * 24);
  P.v.x = lerp(P.v.x, Math.sin(P.la) * s + m.x * sp * w, c);
  P.v.z = lerp(P.v.z, Math.cos(P.la) * s + m.z * sp * w, c);
  if (duck && (B || P.glid) && e.st !== 'dead' && !(P.glid?.k in EGNA && !P.glid.down)) P.a += angd(P.a, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z)) * Math.min(1, dt * 12); // his face towards whoever strikes
  if (duck && P.glid) { const g = P.glid; g.t += dt; if (through(g) && (g.by || (e.p.x - P.p.x) * Math.sin(g.a) + (e.p.z - P.p.z) * Math.cos(g.a) < -1.2)) g.by += dt; const v = gone(g.k, g.t, g.by) * (1 - w); P.v.x = Math.sin(g.a) * v + m.x * sp * w; P.v.z = Math.cos(g.a) * v + m.z * sp * w; if (g.k === 'trampa' && !g.steg && g.t > .3) { g.steg = 1; sfx('klang'); sfx('thud'); shake = Math.max(shake, .4); burst($V(P.p.x + Math.sin(P.a) * .5, P.p.y + .15, P.p.z + Math.cos(P.a) * .5), 26, [4, 2.2, .5], 7, .035, 3, .5, 7); } if (g.k in EGNA) { if (g.down) { P.v.x = m.x * sp * w; P.v.z = m.z * sp * w; } else { egen(g, e, dt, B); flipp(g, e); } } if (g.k === 'fot' && !g.steg && g.t > FOTEN) { g.steg = 1; sfx('thud'); shake = Math.max(shake, .3); burst($V(P.p.x + Math.sin(P.a) * .5, P.p.y + 1, P.p.z + Math.cos(P.a) * .5), 12, DUST, 3, .1, 1.4, .5, 4); if (e.boss || e.mini) stick(e, g.gun ? 1 : 3); e.kb.add($V(Math.sin(P.a) * (e.boss || e.mini ? 4 : 11), 0, Math.cos(P.a) * (e.boss || e.mini ? 4 : 11))); }
    if (g.k in HUGG) hugg_(g, e, dt); if (g.k in SKJUT) skjut(g, e); if (g.k === 'krok') krok(g, e, B, dt);
    if (g.k === 'tjur' && !g.ole && e.st === 'rush' && g.t < 1.1) P.leap = Math.min(P.leap, .7); /* he stands there until the other one has gone by */ if (g.k === 'tjur' && !g.ole && e.st === 'rush' && (P.p.x - e.p.x) * Math.sin(e.a) + (P.p.z - e.p.z) * Math.cos(e.a) < -.5) { g.ole = 1; e.st = 'stun'; e.t = e.kneel = 1.8; e.cd = 1; e.runs = 0; e.kb.set(Math.sin(e.a) * 13, 0, Math.cos(e.a) * 13); sfx('thud'); sfx('bang', 3); shake = Math.max(shake, .5); burst(e.p.clone().setY(e.p.y + .2), 26, DUST, 6, .16, 2, .9, 4); } /* nothing there to run into: he goes headlong */ P.hop = g.k in EGNA ? g.h || 0 : lift(g.k, g.t) * (low ? .8 : 1); if (!g.down && landed(g.k, g.t)) { g.down = true; sfx('step'); burst(P.p.clone().setY(P.p.y + .06), 12, DUST, 2.6, .1, 1.2, .6, 3); } if ((g.k === 'sida' || g.k === 'genom') && g.t > (g.k === 'sida' ? .2 : .05) && v > 1.5 && R() < dt * 46) burst($V(P.p.x + Math.sin(g.a) * .7, P.p.y + .06, P.p.z + Math.cos(g.a) * .7), 2, DUST, 1.8, .1, 1.1, .5, 2); }
  if (dive && q > .78 && !P.thud) { P.thud = true; sfx('thud'); burst(P.p.clone().setY(P.p.y + .08), 14, DUST, 3, .12, 1.4, .7, 3); }
  if ((dive || (duck && R() < .3)) && R() < dt * 50) burst(P.p.clone().setY(P.p.y + .5 + R() + P.hop), 1, '#ffe9c4', .5, .05, .2, .5, 0);
  if (dive && q < .5 && e.st !== 'dead') {
    const o = cam.position, d = Math.hypot(e.p.x - o.x, e.p.z - o.z), c = Math.min(1, dt * 18);
    P.yaw += angd(P.yaw, Math.atan2(e.p.x - o.x, e.p.z - o.z) + Math.PI) * c;
    P.pitch = lerp(P.pitch, clamp(Math.atan2(e.p.y + e.h * .68 - o.y, d), -.6, .15), c);
  } // the sights find whoever struck, then the mouse is yours
  if (duck && q < .5 && !sikt()) {
    const f = angd(P.yaw, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z) + Math.PI);
    if (Math.abs(f) > .45) P.yaw += (f - Math.sign(f) * .45) * Math.min(1, dt * 9);
  } // only if he is out of the picture
  if (P.leap >= 1) {
    P.leap = P.hop = 0;
    if (duck && P.strike) counter();
    sfx('step');
    if (dive) burst(P.p.clone().setY(P.p.y + .08), 6, DUST, 1.8, .1, 1.2, .5, 3);
  }
}
// On the way under him, past him or over him: he takes the chance. At what moment it comes, how much it takes, and how far off it reaches. The arm is in parad.js, .1 behind
const HUGG = { genom: [0, 3, 2.6], kna: [.12, 2.5, 2.6], bock: [.2, 3, 2] };
function hugg_(g, e, dt) {
  if (g.k === 'bock' && !g.small && !g.down) G.wide = Math.max(G.wide || 0, .3); /* over his back: from further off, or he is all you see */
  if (g.small || (g.gun && g.k in SKJUT) /* he shoots instead */ || !(e.boss || e.mini) || e.st === 'dead') return;
  const [at, n, far] = HUGG[g.k], d = Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z);
  if (g.hg !== undefined) {
    const was = g.hg;
    g.hg += dt;
    if (was < .1 && g.hg >= .1 && d < far + e.rad) { stick(e, n); sfx('thud'); sfx('klang'); e.kb.add($V(Math.sin(g.a) * 1.5, 0, Math.cos(g.a) * 1.5)); }
    return;
  }
  if (g.k === 'genom' ? d < e.rad + 1 : g.k === 'kna' ? g.t > at && P.blk?.hit > 0 && d < far + e.rad : g.t > at) { g.hg = 0; sfx('swing'); }
}
// the club in under the first wheel: the row stops and he does not
function krok(g, e, B, dt) {
  if (g.ole) { g.v = Math.min(1, (g.v || 0) + dt / .14); return; }
  if (e.st === 'dead' || g.t > 1.2) return;
  P.leap = Math.min(P.leap, .66);
  P.inv = Math.max(P.inv, .3);
  const by = (P.p.x - e.p.x) * Math.sin(e.a) + (P.p.z - e.p.z) * Math.cos(e.a);
  if (g.t < .16 || (e.st === 'rush' ? by > 2.4 : !(B?.hit > 0))) return;
  g.ole = 1;
  if (e.st === 'rush' || !e.mv || e.n + 1 >= e.mv.length) {
    e.st = 'stun';
    e.t = e.kneel = 2;
    e.cd = 1;
    e.runs = 0;
    e.rush = false;
    e.kb.set(Math.sin(e.a) * 9, 0, Math.cos(e.a) * 9);
    e.hv = Math.max(e.hv || 0, 4.4);
  } /* more to come in the same row: he only stumbles, and the next one has to be met too */ stick(e, 3);
  sfx('klang');
  sfx('vagn', 0, 1);
  sfx('bang', 3);
  shake = Math.max(shake, .5);
  hitstop = .1;
  const p = P.p.clone().add($V(Math.sin(P.a) * 1.1, .35, Math.cos(P.a) * 1.1));
  burst(p, 30, [3.4, 2.4, 1], 8, .035, 3, .5, 7);
  burst(e.p.clone().setY(e.p.y + .2), 24, DUST, 6, .16, 2, .9, 4);
}
// too close for it to look like anything: back on his heels while the blow comes, and with a wall behind him it is the other one who has to give way
function rum(B, dt) {
  const e = B.e, D = luft(e, B.st);
  if (!D || e.leap) return;
  e.fri = G.t + .12;
  const x = P.p.x - e.p.x, z = P.p.z - e.p.z, d = Math.hypot(x, z) || 1, s = Math.min(D - d, dt * clamp((D - d) * 11, 1.2, 10));
  if (s <= 0) return;
  const ux = x / d, uz = z / d, y = P.p.y, X = P.p.x + ux * s, Z = P.p.z + uz * s;
  if (isFree2(P.p.x + ux * (s + .12), P.p.z + uz * (s + .12), y, .05) && Math.abs(groundY(X, Z, y) - y) < .5 && rayWalls(P.p.x, y + .9, P.p.z, X + ux * .3, y + .9, Z + uz * .3) === 1) {
    P.p.x = X;
    P.p.z = Z;
    if (R() < dt * 60) burst($V(X, y + .06, Z), 2, DUST, 2, .1, 1.2, .5, 2);
  }
  else {
    const ex = e.p.x - ux * s, ez = e.p.z - uz * s;
    if (isFree2(e.p.x - ux * (s + e.rad), e.p.z - uz * (s + e.rad), e.p.y) && rayWalls(e.p.x, e.p.y + .9, e.p.z, ex - ux * e.rad, e.p.y + .9, ez - uz * e.rad) === 1) { e.p.x = ex; e.p.z = ez; }
  }
}
// a blow you got away from never lands, however slowly it comes, and it takes a moment before the next
function updBeat(dt) {
  if (sjalv()) return;
  const t = P.tire, e = P.beat;
  if (t && (genast(t) || (!(P.leap > 0) && (t.st === 'dead' || !striking(t))))) {
    P.tire = null;
    if (t.st !== 'dead' && !P.dead) { tire(t, true); if (sjalv()) return; }
  }
  if (!e) return;
  if ((P.beatT += dt) > 5 || !striking(e)) {
    P.beat = null;
    if (e.st !== 'dead') { e.cd = Math.max(e.cd, .8); if (e.boss && boss) boss.cd = Math.max(boss.cd, .8); }
  }
}
// the blow you got away from goes into the ground, where you were
function slam(e) {
  if (P.beat !== e || e.slam || !big(e)) return;
  if (P.blk?.e === e && P.leap > 0) { if (!P.blk.hit && P.blk.t > .07 && !(e.leap && e.p.distanceTo(P.p) > 2.5)) clash(e); return; }
  e.slam = true;
  shake = Math.max(shake, .3);
  sfx('thud');
  const x = e.p.x + Math.sin(e.a) * (e.rad + 1.1), z = e.p.z + Math.cos(e.a) * (e.rad + 1.1);
  burst($V(x, e.p.y + .1, z), 22, DUST, 4, .12, 3, .8, 6);
}
// one thing after another at speed, and something else each time, gives him his breath back: nobody who moves well has to stop. The same thing twice gives nothing
const CHAIN = 2.6; function trick(k) {
  moved(k);
  const l = G.t - (P.trT ?? -9) < CHAIN && P.tr || [], v = Math.hypot(P.v.x, P.v.z), back = l.indexOf(k);
  P.trT = G.t;
  if (v < 4.5 && !['stomp', 'pole', 'climb'].includes(k)) { P.tr = [k]; P.trN = 0; return; }
  if (l.length && back !== 0) {
    P.trN = (P.trN || 0) + 1;
    P.st = Math.min(100, P.st + (back < 0 ? 14 + Math.min(10, P.trN * 2) : 9));
    P.winded = false;
    P.shine = 1;
  } else if (!l.length) P.trN = 0;
  P.tr = [k, ...l].slice(0, 3);
}
function startSlide() {
  P.slide = .001;
  trick('slide');
  P.st -= ORK * 12;
  P.sa = Math.atan2(P.v.x, P.v.z);
  P.tripped = new Set();
  P.crouch = false;
  sfx('slide');
  sfx('slow');
  hear(P.p, 9, .3);
}
// F is the key for getting about: a jump, over a car or a bench if there is one in the way, along a wall while you hold it, and off the wall if you press it again. C or space in the air is a slide or a roll as he lands
// how high the ceiling of the shops by Coop is over his feet, or null when he is not in there. It is high enough to jump as in the street everywhere but at the low end of the passage in from Solursgången
const butikTak = () => { const q = storeZone(P.p.x, P.p.z, P.p.y); return q ? storeCeil(q, P.p.x, P.p.z) - P.p.y : null; }, lagt = () => { const h = P.room ? null : butikTak(); return h === null ? isLow() : h < 3.2; };
const isLow = () => !!(P.room || storeZone(P.p.x, P.p.z, P.p.y) || (P.p.y - sank(P.p.x, P.p.z) < -2 && !onHill(P.p.x, P.p.z) && !onPit(P.p.x, P.p.z))), solid = (x, z, r, air) => {
  const q = $V(x, P.p.y, z);
  q.me = 1;
  collide(q, r, false, 1, air);
  return Math.hypot(q.x - x, q.z - z) > .02;
};
const quaking = () => enemies.some(e => (e.mini || e.boss) && raRow(e) && raGround(e) && !e.done && (e.boss ? boss?.act : e.st) === 'swing' && e.t < raHit(e) && e.p.distanceTo(P.p) < 8);
function jump() {
  if (P.swing > 0 && !P.jump && P.st >= 8 && (coming(P.p) || quaking())) {
    P.swing = P.hard = P.n = 0;
    P.look = P.move = null;
    P.hitDone = true;
  } /* he lets go of his own blow to get over it */
  if (P.jump) return wallKick();
  if (P.leap > 0 || P.st < 8 || P.swing > 0 || (P.roll > 0 && P.roll < .5)) { P.want = G.t; return; }
  P.want = -9; /* a little too early is remembered, see updPlayer */ const m = moveDir(), on = m.lengthSq() > .1, long = P.slide > 0, v = Math.hypot(P.v.x, P.v.z), a = long ? P.sa : on ? Math.atan2(m.x, m.z) : P.a;
  P.roll = P.slide = 0;
  P.crouch = false;
  P.next = null;
  if (!long && on && slideSeat(a, v)) return;
  if (!long && upOnRail(a, on)) return;
  if (!railAt(P.p.x, P.p.z, P.p.y + .6, Math.sin(a) * 6, Math.cos(a) * 6, calmed()) && vault(a, 1.7)) return; /* along a rail: up on it, not over it */ const max = long ? 10.5 : on ? Math.max(v, 5.1) : 0;
  P.st -= ORK * 8;
  const high = !long && !lagt() && (butikTak() ?? 9) > 3.6 && (!max || coming(P.p) || quaking());
  if (max) { P.v.x = Math.sin(a) * max; P.v.z = Math.cos(a) * max; }
  trick(long ? 'long' : 'jump');
  P.jump = { k: 'jump', t: 0, max, vy: lagt() ? 3.4 : long ? 4.7 : high ? 8 : 5.5, tung: high ? 21 : 15, /* on the spot, or with the ground on its way: well over it, and down again as soon as from any other jump, or the second wave takes him */ wt: 0, no: 0, kicks: 0, wall: 0 };
  sfx('swing');
  burst(P.p.clone().setY(P.p.y + .08), 5, DUST, 1.6, .08, 1, .5, 3);
}
// anything low enough on the way, with room to land behind it: over he goes, a hand on top, and nothing can hit him meanwhile. Is the ground lower on the other side he falls the rest of the way, see land()
const LOWEST = 7, below = (x, z, y) => {
  const g = groundY(x, z, y);
  if (y - g < .4 || y - g > LOWEST) return false;
  if (!gangZone(x, z, g)) return isFree(x, z, .44);
  const q = $V(x, g, z);
  collide(q, .44, false, 1);
  return Math.hypot(q.x - x, q.z - z) < .02;
};
// down in a box of flowers with a wall on every side: he goes on over the far side of it instead
const lada = (x, z) => { for (let i = 0; i < 8; i++) if (rayWalls(x, P.p.y + .4, z, x + Math.sin(i * .785) * 1.7, P.p.y + .4, z + Math.cos(i * .785) * 1.7) === 1) return false; return true; };
function vault(a, reach) {
  if (isLow() || P.roof || P.hop > 2.7 || P.p.y - sank(P.p.x, P.p.z) < -.5) return false; const X = Math.sin(a), Z = Math.cos(a), x0 = P.p.x, z0 = P.p.z; let s = 0, e = 0, down = null;
  if ([0, .6, 1.2].some(d => ledgeAt(x0 + X * d, z0 + Z * d, P.p.y, X, Z)?.low)) return false; // up on the bus, not over the sign beside it
  for (let d = .25; d <= reach + 5.6; d += .2) {
    const x = x0 + X * d, z = z0 + Z * d;
    if (!s) { if (solid(x, z, .42, 0)) s = d; else if (d > reach) return false; }
    if (s) {
      if (d > s && !inCar(x, z) && isFree(x, z, .44) && !trangt(x, z, P.p.y, .42) && Math.abs(groundY(x, z, P.p.y) - P.p.y) < .4 && !lada(x, z)) { e = d; break; }
      if (d > s && d < s + 2.2 && !inCar(x, z) && below(x, z, P.p.y)) { e = d; down = P.p.y; break; }
      if (solid(x, z, .2, 1.2)) return false;
    }
  }
  if (!e || rayWalls(x0, P.p.y + 1.5, z0, x0 + X * e, P.p.y + 1.5, z0 + Z * e) < 1) return false; const v = clamp(Math.hypot(P.v.x, P.v.z), 5.5, 9);
  P.st = Math.max(0, P.st - ORK * 6);
  trick('vault');
  P.jump = { k: 'vault', t: 0, T: clamp(e / v, .34, .85), x0, z0, x: x0 + X * e, z: z0 + Z * e, h: P.hop || 0, a, v, vy: 0, wall: 0 };
  if (down !== null) Object.assign(P.jump, { down, y: down + (P.hop || 0), T: clamp(e / v, .3, .5) });
  P.inv = Math.max(P.inv, P.jump.T + .1);
  P.eat = 0;
  sfx('swing');
  return true;
}
const WALLGAP = .5; // how far from the wall he runs
// the nearest wall within reach, as an angle, or null
function wallAt(r) { const q = nearWall(P.p.x, P.p.z, P.p.y + P.hop, P.p.y + P.hop + .9, r); return q && Math.atan2(q.x, q.z); }
const KANT = .22; // so long after the edge a jump still counts
function wallKick() {
  const j = P.jump;
  if (j.k === 'grind') { if (j.in) j.ask = j.t; return j.lift === undefined && !j.in ? hopRail() : undefined; }
  if (j.k === 'bal') return j.t > .2 ? offBal(true) : undefined;
  if (j.k === 'pole') return offPole(true);
  if (j.k === 'lina' || j.k === 'huvud') return;
  if (j.k !== 'jump' || j.smash) return;
  if (j.fell && j.t < KANT && P.st >= 8) {
    j.fell = 0;
    j.vy = 5.2;
    j.top = P.p.y + P.hop + 1.2;
    P.st -= ORK * 8;
    trick('jump');
    return sfx('swing');
  } /* over the edge a moment ago: it counts */ if (stomp()) return;
  j.ask = j.t;
  P.next = 'jump'; /* pressed a little early: he jumps again as he lands */ if (P.st < 8 || j.kicks > 2) return;
  const w = wallAt(1.25);
  if (w === null) return;
  P.next = null;
  if (upWall(w)) return;
  const m = moveDir(), nx = -Math.sin(w), nz = -Math.cos(w),
    run = j.wall || (j.wt > 0 && j.t - j.on < .3) ? .6 : 0; /* the run along it goes with him */ let x = m.x * .9 + (j.wx || 0) * run,
    z = m.z * .9 + (j.wz || 0) * run;
  const d = x * nx + z * nz, q = Math.max(0, .75 - d);
  x += nx * q;
  z += nz * q;
  const l = Math.hypot(x, z), v = run ? 12 : 10;
  P.v.x = x / l * v;
  P.v.z = z / l * v;
  P.a = Math.atan2(x, z);
  P.st -= ORK * 8;
  trick('kick');
  Object.assign(j, { vy: isLow() ? 3 : 6.2, max: v, wall: 0, wt: 0, ws: 0, no: .22, kicks: j.kicks + 1, upp: 0, ups: 0, ua: w, top: Math.max(j.top || 0, P.p.y + P.hop + 1.4) }); // from one wall to the other and up between them
  sfx('step');
  sfx('swing');
  burst($V(P.p.x - nx * .4, P.p.y + P.hop + .3, P.p.z - nz * .4), 8, DUST, 2, .08, 1, .5, 4);
}
// F once more in the air, straight at a wall: a few steps right up it, and with F still held he has hold of the edge if his hands reach. Pressed near the top of the jump it takes him from a canopy to the roof of the house. Once for each wall, and then he has to kick off to another one
const UPV = 9.4, UPT = .62; function upWall(w) {
  const j = P.jump, m = moveDir(); if (j.ups || (j.ua !== undefined && Math.abs(angd(j.ua, w)) < 1) || isLow() || P.room || !calmed() || P.hop < .2 || m.lengthSq() < .1 || m.x * Math.sin(w) + m.z * Math.cos(w) < .6) return false;
  P.st -= ORK * 10; trick('wall'); Object.assign(j, { ups: 1, upp: .001, ua: w, vy: UPV, tung: 15, wall: 0, wt: 9, no: 0, max: 3, top: P.p.y + P.hop + 3.1 }); sfx('step'); sfx('swing'); return true;
}
function runUp(dt, j) {
  j.upp += dt; const h = P.p.y + P.hop, w = nearWall(P.p.x, P.p.z, h, h + .3, 1.3, 0, 0), s = Math.sin(j.ua), c = Math.cos(j.ua);
  if (!w || w.x * s + w.z * c < .7 || j.upp > UPT) { j.upp = 0; j.vy = Math.min(j.vy, 4); if (!w) { P.v.x = s * 3.4; P.v.z = c * 3.4; } return; } // over the top of it, or no more speed
  j.ua = Math.atan2(w.x, w.z); P.v.x = w.x * (w.d - WALLGAP) * 12; P.v.z = w.z * (w.d - WALLGAP) * 12; P.a += angd(P.a, j.ua) * Math.min(1, dt * 16);
  if ((j.sf = (j.sf || 0) + dt) > .13) { j.sf = 0; sfx('step'); burst($V(P.p.x + w.x * .4, h + .15, P.p.z + w.z * .4), 4, DUST, 1.3, .07, .8, .4, 4); }
}
// F in the air by one of them: a foot on his shoulder and up. A crowd is a flight of stairs
const SOFT = e => !e.boss && !e.mini && !['mas', 'jatte', 'ra', 'polis', 'chef', 'hund'].includes(e.kind) && e.st !== 'held' && e.st !== 'dead';
function stomp(near = 1.75) {
  const j = P.jump, dir = Math.atan2(P.v.x, P.v.z), v = Math.hypot(P.v.x, P.v.z); if (P.hop < .2 || P.hop > 2.3) return false; let e = null, b = near;
  for (const q of enemies) {
    if (!SOFT(q) || cut(q) || Math.abs(q.p.y - P.p.y) > 1.2) continue;
    const dx = q.p.x - P.p.x, dz = q.p.z - P.p.z, d = Math.hypot(dx, dz);
    if (d < b && (d < .8 || v < 1 || Math.abs(angd(dir, Math.atan2(dx, dz))) < 1.3)) { b = d; e = q; }
  }
  if (!e || rayWalls(P.p.x, P.p.y + 1, P.p.z, e.p.x, e.p.y + 1, e.p.z) < 1) return false;
  if (G.keys.KeyF || G.keys.Mouse4) { const v0 = clamp(v, 6.5, 10); P.next = null; P.jump = { k: 'huvud', t: 0, T: clamp(Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) / v0, .1, .3), e, n: 0, been: new Set(), v: v0, x0: P.p.x, z0: P.p.z, y: P.p.y + P.hop, y0: P.p.y + P.hop, lyft: .12, vy: 0, wall: 0, a: dir }; P.inv = Math.max(P.inv, .3); return true; }
  const m = moveDir(), on = m.lengthSq() > .1, s = clamp(v, on ? 7.6 : 3, 11), x = on ? m.x : v > .5 ? P.v.x / v : 0, z = on ? m.z : v > .5 ? P.v.z / v : 0;
  P.v.x = x * s;
  P.v.z = z * s;
  P.next = null;
  Object.assign(j, { vy: isLow() ? 3 : 6.3, max: Math.max(s, 5.1), t: 0, wall: 0, wt: 0, no: .14, kicks: 0, fell: 0, top: P.p.y + Math.max(P.hop, isLow() ? 0 : .9) + (isLow() ? .5 : 1.4) });
  P.inv = Math.max(P.inv, .35);
  trick('stomp');
  hurtE(e, 1.5, P.p, false, 'slide');
  sfx('thud');
  sfx('step');
  hitstop = .045;
  burst($V(e.p.x, e.p.y + e.h * .8, e.p.z), 10, DUST, 2.4, .09, 1, .5, 4);
  if (e.st !== 'dead') { e.st = 'stun'; e.t = Math.max(e.t, 1.5); e.kb.x -= x * 3; e.kb.z -= z * 3; }
  return true;
}
// F still held: he does not come down again but runs on over them, from one pair of shoulders to the next, the way you steer. Whoever he has trodden on goes down. With nobody within a stride it ends in a great leap
const AXEL = .8, nextHead = (j, a) => { let b = null, m = 9; for (const q of enemies) { if (!SOFT(q) || cut(q) || j.been.has(q) || Math.abs(q.p.y - P.p.y) > 1.2) continue; const dx = q.p.x - P.p.x, dz = q.p.z - P.p.z, d = Math.hypot(dx, dz), o = Math.abs(angd(a, Math.atan2(dx, dz))); if (d < .5 || d > 5.8 || o > 1.35 || d + o * 2 > m || rayWalls(P.p.x, P.p.y + 1.6, P.p.z, q.p.x, q.p.y + 1.6, q.p.z) < 1) continue; m = d + o * 2; b = q; } return b; };
function updHuvud(dt, j) {
  const e = j.e, q = Math.min(1, j.t / j.T), x = lerp(j.x0, e.p.x, q), z = lerp(j.z0, e.p.z, q), y = e.p.y + e.h * AXEL; P.v.x = (x - P.p.x) / dt; P.v.z = (z - P.p.z) / dt; const l = Math.hypot(P.v.x, P.v.z); if (l > 13) { P.v.x *= 13 / l; P.v.z *= 13 / l; }
  if (Math.hypot(e.p.x - j.x0, e.p.z - j.z0) > .3) j.a = Math.atan2(e.p.x - j.x0, e.p.z - j.z0); j.y = lerp(j.y0, y, q) + Math.sin(q * Math.PI) * j.lyft; P.inv = Math.max(P.inv, .3); if (q < 1) return;
  j.been.add(e); j.n++; const sx = Math.sin(j.a), sz = Math.cos(j.a); hurtE(e, 1.5, P.p, false, 'slide'); sfx('thud'); sfx('step'); hitstop = .02; burst($V(e.p.x, y, e.p.z), 8, DUST, 2.2, .09, 1, .5, 4); if (e.st !== 'dead') { e.st = 'stun'; e.t = Math.max(e.t, 1.9); e.fall = e.down = 1.9; e.kb.x -= sx * 2; e.kb.z -= sz * 2; } if (j.n > 1) trick('stomp');
  const m = moveDir(), on = m.lengthSq() > .1, a = on ? Math.atan2(m.x, m.z) : j.a, to = (G.keys.KeyF || G.keys.Mouse4) && nextHead(j, a); P.st = Math.min(100, P.st + 2);
  if (to) { const d = Math.hypot(to.p.x - P.p.x, to.p.z - P.p.z); j.v = Math.min(10.5, j.v + .4); Object.assign(j, { e: to, t: 0, T: clamp(d / j.v, .17, .56), x0: P.p.x, z0: P.p.z, y0: y, lyft: .1 + d * .09, fot: -(j.fot || 1) }); return; }
  const v = clamp(j.v, 7.6, 11), h = Math.max(.2, y - P.p.y); P.v.x = Math.sin(a) * v; P.v.z = Math.cos(a) * v; P.hop = h; P.jump = { k: 'jump', t: 0, max: v, vy: isLow() ? 3 : 6.3, wt: 0, no: .4, kicks: 0, wall: 0, top: P.p.y + h + (isLow() ? .5 : 1.4) }; P.next = null; sfx('swing');
}
// the strings of bulbs over the square, with F held: the bat over the string, a hand at each end of it, and away. It is steepest up by the corner. He lets go when F does, feet first into whoever stands below, and by a canopy he swings himself up on it
function onCord(j) {
  if (j.no > 0 || P.room || isLow() || !calmed()) return false; const h = P.p.y + P.hop, q = linaAt(P.p.x, P.p.z, h + HANG); if (!q) return false; const { L, s } = q, r = onLina(L, s), v = Math.hypot(P.v.x, P.v.z), along = P.v.x * L.dx + P.v.z * L.dz, d = Math.abs(along) > v * .35 && v > 1 ? Math.sign(along) : r.dy > 0 ? -1 : 1;
  P.jump = { k: 'lina', t: 0, L, s, v: d * clamp(Math.abs(along) + 2, r.dy * d > -.02 ? 9 : 6.5, 11), y: h, wall: 0, vy: 0, a: Math.atan2(L.dx * d, L.dz * d), ox: P.p.x - r.x, oz: P.p.z - r.z, oy: h - r.y + HANG, tuck: 0 }; L.on = 1; L.at = s; L.v += 2.2; P.next = null; P.eat = 0; P.swing = P.rel = 0; P.roll = P.slide = 0; trick('lina'); sfx('grab'); railSfx('parry'); return true;
}
function updLina(dt, j) {
  const L = j.L, r0 = onLina(L, j.s); { const g = -r0.dy * Math.sign(j.v); j.v += Math.sign(j.v) * (g * (g > 0 ? 24 : 7) - .4) * dt; /* kinder on the way up than it ought to be, or he would never get back to the corner */ } j.v = clamp(j.v, -15, 15); j.s = clamp(j.s + j.v * dt, .9, L.l - .9); L.at = j.s; const r = onLina(L, j.s), k = 1 - Math.min(1, j.t / .16), d = Math.sign(j.v) || 1;
  P.v.x = (r.x + j.ox * k - P.p.x) / dt; P.v.z = (r.z + j.oz * k - P.p.z) / dt; j.y = r.y - HANG + j.oy * k; if (Math.abs(j.v) > 1.5) j.a += angd(j.a, Math.atan2(L.dx * d, L.dz * d)) * Math.min(1, dt * 10); j.fart = Math.abs(j.v);
  const roof = roofAt(r.x, r.z, r.y), front = roofAt(r.x + L.dx * d * 2, r.z + L.dz * d * 2, r.y + 1); j.tuck = lerp(j.tuck, roof !== null && roof > j.y - .1 ? 1 : 0, Math.min(1, dt * 14)); // over a canopy he pulls his legs up
  if ((j.sf = (j.sf || 0) + dt) > .34) { j.sf = 0; railSfx('slide'); hear(P.p, 9, .3); } if (R() < dt * 45) burst($V(r.x, r.y, r.z), 1, [3.4, 2, .5], 2.2, .025, 3, .35, 6);
  const held = G.keys.KeyF || G.keys.Mouse4, end = d > 0 ? j.s > L.l - 1.6 : j.s < 1.6; if (roof === null && front !== null && front > j.y - .3 && front < r.y) return offCord(Math.sqrt(30 * Math.max(.2, front - j.y + .5))); if ((!held && j.t > .12) || end || Math.abs(j.v) < 1.2) offCord(end ? 3 : 2.4, end && linaEnd(L, d));
}
const linaEnd = (L, d) => d < 0; // up by the corner there is a wall: he kicks off from it
function offCord(up, back) {
  const j = P.jump, L = j.L, m = moveDir(), d = (Math.sign(j.v) || 1) * (back ? -1 : 1), r = onLina(L, j.s), x = L.dx * d + m.x * .5, z = L.dz * d + m.z * .5, l = Math.hypot(x, z) || 1, v = clamp(Math.abs(j.v) + .5, back ? 5 : 3, 13), roof = roofAt(P.p.x, P.p.z, r.y); L.on = 0; L.v = -1.5;
  const y = groundY(P.p.x, P.p.z, P.p.y), feet = Math.max(j.y, roof === null ? -99 : roof + .05); P.v.x = x / l * v; P.v.z = z / l * v; P.ch = (P.ch || 0) - (feet - j.y); P.p.y = y; P.hop = Math.max(.05, feet - y); P.jump = { k: 'jump', t: 0, max: v, vy: up, wt: 0, no: .4, kicks: 0, wall: 0, top: feet + 1.8, lina: 1 }; P.next = null; sfx('swing');
}
// F held as he passes a lamp post: he takes hold of it and swings round, and lets go when he is on his way where you steer. Feet first into whoever stands there
const POLE = .92; function poleAt(v) {
  if (v < 4.6 || isLow()) return null;
  for (const q of W.poles) {
    const dx = q.x - P.p.x, dz = q.z - P.p.z;
    if (Math.abs(dx) > 1.5 || Math.abs(dz) > 1.5) continue;
    const d = Math.hypot(dx, dz), on = (dx * P.v.x + dz * P.v.z) / v;
    if (d > 1.45 || d < .3 || on < -.25 || on > 1.15 || Math.abs(groundY(q.x, q.z, P.p.y) - P.p.y) > .5) continue;
    q.ok ??= !W.poles.some(o => o !== q && Math.hypot(o.x - q.x, o.z - q.z) < 3.6) && Array.from({ length: 12 }, (_, i) => i * .5236).every(a => !solid(q.x + Math.sin(a) * 1.05, q.z + Math.cos(a) * 1.05, .3, 0)); /* it stands by itself with room to swing: no stall, no climbing frame */ if (!q.ok) continue;
    for (let i = 0; i < 8; i++) if (rayWalls(q.x, P.p.y + 1.2, q.z, q.x + Math.sin(i * .785) * 1.35, P.p.y + 1.2, q.z + Math.cos(i * .785) * 1.35) < 1) return null;
    return q;
  }
  return null;
}
function onPole(q) {
  const v = Math.hypot(P.v.x, P.v.z), dx = P.p.x - q.x, dz = P.p.z - q.z, s = dx * P.v.z - dz * P.v.x > 0 ? -1 : 1;
  P.jump = { k: 'pole', t: 0, q, s, b: Math.atan2(dx, dz), r: Math.hypot(dx, dz), v: clamp(v, 7.5, 11), turn: 0, h0: P.hop, y: 0, a: 0, vy: 0, wall: s };
  delete P.jump.y;
  P.next = null;
  P.eat = 0;
  P.tripped = new Set();
  trick('pole');
  sfx('grab');
  sfx('swing');
}
function updPole(dt, j) {
  const w = lerp(5.2, 8.2, Math.min(1, j.t / .18)), m = moveDir();
  j.b += j.s * w * dt;
  j.turn += w * dt;
  j.r = lerp(j.r, POLE, Math.min(1, dt * 14));
  P.hop = lerp(P.hop, .62, Math.min(1, dt * 9));
  const x = j.q.x + Math.sin(j.b) * j.r, z = j.q.z + Math.cos(j.b) * j.r;
  P.v.x = (x - P.p.x) / dt;
  P.v.z = (z - P.p.z) / dt;
  j.a = j.b + j.s * 1.5708;
  tripAll(1.5);
  const held = G.keys.KeyF || G.keys.Mouse4, on = m.lengthSq() > .1, off = on ? Math.abs(angd(j.a, Math.atan2(m.x, m.z))) : 9;
  if ((!held && j.t > .12) || (j.turn > .55 && off < .17) || j.turn > 6.4) offPole(false);
}
function offPole(up) {
  const j = P.jump, m = moveDir(), on = m.lengthSq() > .1, a = j.a + (on ? clamp(angd(j.a, Math.atan2(m.x, m.z)), -.6, .6) : 0), v = Math.max(j.v, 9.4);
  P.v.x = Math.sin(a) * v;
  P.v.z = Math.cos(a) * v;
  P.a = a;
  P.next = null;
  P.jump = { k: 'jump', t: 0, max: v, vy: up ? 5 : 2.6, wt: 0, no: .3, kicks: 0, wall: 0, poled: 1 };
  sfx('swing');
}
// the bat from above: straight down, and it is felt all round
function smash() {
  const j = P.jump;
  if (j.k !== 'jump' || j.smash || P.st < 12) return;
  P.st -= ORK * 12;
  P.rel = 0;
  P.hard = P.n = 0;
  P.move = null;
  j.smash = true;
  j.wall = 0;
  j.vy = Math.min(j.vy, 1.5);
  P.look = null;
  P.swing = .001;
  P.combo = 3;
  P.hitDone = true;
  sfx('swing');
}
// at a run: off the ground with the bat behind his head, and down on whoever is in front
const LUNGE = .6; function lunge() {
  if (!P.sprint || P.strike || P.jump || P.leap > 0 || P.roll > 0 || P.slide || P.swing > 0 || P.st < 14) return false;
  const dir = Math.atan2(P.v.x, P.v.z);
  let e = null, b = 9;
  for (const q of enemies) {
    if (q.st === 'dead' || cut(q) || Math.abs(q.p.y - P.p.y) > 2) continue;
    const dx = q.p.x - P.p.x, dz = q.p.z - P.p.z, d = Math.hypot(dx, dz) - q.rad, o = Math.abs(angd(dir, Math.atan2(dx, dz)));
    if (d < 1.5 && o < 1) return false; /* already there: an ordinary blow is quicker */ if (d < 7.2 && o < .6 && d + o * 3 < b && rayWalls(P.p.x, P.p.y + 1, P.p.z, q.p.x, q.p.y + 1, q.p.z) === 1) { b = d + o * 3; e = q; }
  }
  P.st -= ORK * (mele().st + 5);
  P.rel = P.hard = P.eat = P.n = 0;
  P.move = null;
  P.combo = 3;
  P.hitDone = true;
  P.look = null;
  P.swing = .001;
  P.next = null;
  P.jump = { k: 'lunge', t: 0, q: 0, e, a: e ? Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z) : dir, v: 8.2, vy: 0, wall: 0, h: isLow() ? .5 : 1.05 };
  sfx('step');
  burst(P.p.clone().setY(P.p.y + .08), 8, DUST, 2, .09, 1.1, .5, 3);
  return true;
}
function updLunge(dt, j) {
  const q = j.q = Math.min(1, j.t / LUNGE), e = j.e;
  P.look = null;
  P.swing = .001;
  if (e && e.st !== 'dead') {
    const dx = e.p.x - P.p.x, dz = e.p.z - P.p.z;
    j.a += angd(j.a, Math.atan2(dx, dz)) * Math.min(1, dt * 9);
    j.v = clamp((Math.hypot(dx, dz) - e.rad - .95) / Math.max(.06, LUNGE - j.t), 0, 11.5);
  }
  P.a += angd(P.a, j.a) * Math.min(1, dt * 20);
  P.v.x = Math.sin(j.a) * j.v;
  P.v.z = Math.cos(j.a) * j.v;
  P.hop = j.h * (q < .55 ? Math.sin(q / .55 * 1.5708) : 1 - ((q - .55) / .45) ** 2);
  if (q > .6 && !j.down) { j.down = 1; sfx('swing'); }
  if (q < 1) return;
  P.jump = P.next = null;
  P.hop = 0;
  P.dip = 1;
  P.swing = .62;
  P.v.multiplyScalar(.2);
  const M = mele();
  let any = 0;
  burst($V(P.p.x + Math.sin(P.a) * 1.1, P.p.y + .08, P.p.z + Math.cos(P.a) * 1.1), 14, DUST, 3.4, .1, 1.4, .6, 3);
  hear(P.p, 10, .25);
  for (const o of enemies) {
    if (o.st === 'dead' || cut(o) || Math.abs(o.p.y - P.p.y) > 2) continue;
    const d = o.p.clone().sub(P.p).setY(0), l = d.length();
    if (l > 2.2 + M.r + o.rad || (l > .9 && Math.abs(angd(P.a, Math.atan2(d.x, d.z))) > .8 + M.arc) || rayWalls(P.p.x, P.p.y + 1, P.p.z, o.p.x, o.p.y + 1, o.p.z) < 1) continue;
    const un = o.st === 'idle' && o.det < 1 && !o.boss;
    hurtE(o, (o === e || !e ? 4.4 : 2.4) * M.d * (1 + .5 * (S.q.spik || 0)) * (un ? M.sneak : 1), P.p, un, 'bat');
    any = 1;
    burst(o.p.clone().setY(o.p.y + o.h * .7), 12, [3.2, 2.1, .5], 5, .035, 3, .5, 5);
    if (!o.boss && !o.mini && l > .01) o.kb.addScaledVector(d.normalize(), 3);
  }
  if (slaDwellers(2.2 + M.r + .4, .8 + M.arc, 4.4 * M.d)) any = 1;
  shake = Math.max(shake, any ? .2 : .08);
  sfx(any ? 'thud' : 'step');
  hitLiving(2 + M.r, .8 + M.arc);
  if (any) hitstop = .08;
  else alarm(P.p.x, P.p.z);
}
function updJump(dt, m) {
  const j = P.jump;
  j.t += dt;
  j.g = Math.max(j.g ?? -99, j.down ?? P.p.y); /* the highest he has stood */ if (j.k === 'lunge') return updLunge(dt, j);
  if (j.k === 'grind') return updGrind(dt, j);
  if (j.k === 'climb') return updClimb(dt, j);
  if (j.k === 'pole') return updPole(dt, j);
  if (j.k === 'lina') return updLina(dt, j);
  if (j.k === 'huvud') return updHuvud(dt, j);
  if (j.k === 'bal') return updBal(dt, j, m);
  if (j.k === 'jump' && j.t > .1 && (G.keys.KeyF || G.keys.Mouse4) && !j.smash && (onCord(j) || (j.vy < 2.5 && j.no <= 0 && P.hop > .55 && stomp(1.35)))) return;
  if (j.k === 'jump' && j.t > .1 && cling(j, m)) return;
  if (j.k === 'jump' && !j.smash && !j.poled && j.no <= 0 && j.t > .05 && (G.keys.KeyF || G.keys.Mouse4)) {
    const q = poleAt(Math.hypot(P.v.x, P.v.z));
    if (q) return onPole(q);
  }
  if (j.k === 'vault') {
    const q = Math.min(1, j.t / j.T), x = Math.sin(j.a), z = Math.cos(j.a);
    P.hop = lerp(j.h, 0, q) + Math.sin(q * Math.PI) * .95;
    if (q > .35 && !j.hand) { j.hand = 1; sfx('step'); }
    if (j.down !== undefined) {
      j.y = j.down + lerp(j.h, 0, q) + Math.sin(q * Math.PI * .8) * .95;
      if (q >= 1) {
        P.p.x = j.x;
        P.p.z = j.z;
        const y = groundY(j.x, j.z, P.p.y), up = P.p.y - y;
        P.p.y = y;
        if (up > .7) P.ch = (P.ch || 0) + up;
        P.hop = j.y - y;
        P.v.x = x * j.v;
        P.v.z = z * j.v;
        P.jump = { k: 'jump', t: 0, max: j.v, vy: -2, wt: 0, no: .3, kicks: 0, wall: 0, g: j.down };
        return;
      }
    }
    if (q < 1) { P.v.x = (j.x - j.x0) / j.T; P.v.z = (j.z - j.z0) / j.T; } else { P.p.x = j.x; P.p.z = j.z; P.v.x = x * j.v; P.v.z = z * j.v; land(); }
    return;
  }
  if (j.ask !== undefined && j.t - j.ask < .18 && j.t > j.ask && !j.smash && !j.ups) { const w = wallAt(1.25); if (w !== null && upWall(w)) { j.ask = undefined; P.next = null; } } // pressed a moment before the wall was in reach
  const v = Math.hypot(P.v.x, P.v.z), on = m.lengthSq() > .1; if (!j.smash && v > 3 && on && vault(Math.atan2(P.v.x, P.v.z), .5)) return;
  j.no -= dt; const was = j.wall; j.wall = 0; if (j.upp) runUp(dt, j); if (!j.upp && (G.keys.KeyF || G.keys.Mouse4) && !j.smash && j.no <= 0 && j.t > .06 && j.wt < 1.35 && v > 4 && P.st > 0) { // feet on the wall: any wall he passes within reach. It draws him in to arm's length and holds him there, just outside it, and a doorway or a gap on the way is run straight past
    const h = P.p.y + P.hop, w = nearWall(P.p.x, P.p.z, h, h + .9, j.wt ? 1.1 : 1.35, P.v.x / v, P.v.z / v, j.wt ? .6 : .4);
    if (w) { const L = Math.hypot(w.s.bx - w.s.ax, w.s.bz - w.s.az), k = Math.sign((w.s.bx - w.s.ax) * P.v.x + (w.s.bz - w.s.az) * P.v.z) || 1, x = (w.s.bx - w.s.ax) / L * k, z = (w.s.bz - w.s.az) / L * k; if (!j.wt) trick('wall'); j.side = angd(Math.atan2(x, z), Math.atan2(w.x, w.z)) > 0 ? 1 : -1; j.gap = 0; const nx = z * j.side, nz = -x * j.side, d = (P.p.x - w.s.ax) * -nx + (P.p.z - w.s.az) * -nz, to = clamp((d - WALLGAP) * 12, -4, 5), s = clamp(Math.max(v, j.ws || 0), 9, 10.5); j.ws = s; j.wx = x; j.wz = z; P.v.x = x * s + nx * to; P.v.z = z * s + nz * to; j.wall = j.side;
      if ((j.sf = (j.sf || 0) + dt) > .17) { j.sf = 0; sfx('step'); burst($V(P.p.x + nx * .5, P.p.y + P.hop + .15, P.p.z + nz * .5), 3, DUST, 1.2, .07, .8, .4, 4); } }
    else if (was && (j.gap = (j.gap || 0) + dt) < .22) { j.wall = was; P.v.x = j.wx * j.ws; P.v.z = j.wz * j.ws; }
    if (j.wall) { j.on = j.t; j.wt += dt; P.st -= ORK * dt * 14; j.max = j.ws; j.vy = lerp(j.vy, .75 - j.wt, 1 - Math.exp(-dt * 12)); } }
  const vy0 = j.vy; if (j.upp) j.vy -= 15 * dt;
  else if (!j.wall) {
    const c = 1 - Math.exp(-dt * (on ? 3.5 : 1)), s = on ? Math.max(j.max, 3) : 0;
    P.v.x = lerp(P.v.x, m.x * s, c);
    P.v.z = lerp(P.v.z, m.z * s, c);
    j.vy -= (j.smash ? 42 : j.tung || 15) * dt;
  }
  P.hop = Math.min(Math.max(lagt() ? .7 : 2.6, P.hop, j.top ? j.top - P.p.y : 0), P.hop + j.vy * dt + Math.max(0, vy0 - j.vy) * (dt - 1 / 60) / 2 /* as high on a slow computer as on a quick one */);
  { const o = Math.min(overHead(P.p.x, P.p.z, P.p.y + P.hop - j.vy * dt) - P.p.y, butikTak() ?? 99) - 1.85; if (P.hop > o && o > .4) { P.hop = o; j.vy = Math.min(j.vy, 0); j.upp = 0; } } // a canopy over his head
  j.hi = Math.max(j.hi || 0, P.hop);
  if (P.hop <= 0) land();
}
// a rail or the edge of a roof within reach. Rails take him by themselves if he comes down along them, a roof only while F is held
const calmed = () => !boss && !enemies.some(e => (e.mini || e.boss) && e.st !== 'dead' && e.st !== 'idle' && e.p.distanceTo(P.p) < 45);
function cling(j, m) {
  if (j.smash || j.no > 0) return false;
  const held = G.keys.KeyF || G.keys.Mouse4, h = P.p.y + P.hop, r = railAt(P.p.x, P.p.z, h, P.v.x, P.v.z, held && calmed());
  if (r) {
    const v = Math.hypot(P.v.x, P.v.z), a = onRail(r.R, r.s);
    P.jump = { k: 'grind', t: 0, a: Math.atan2(a.dx, a.dz), R: r.R, s: r.s, v: r.R.loop ? clamp(v, 4.5, 13) : clamp(v, 7, 12), y: h, wall: 0, vy: 0, ox: P.p.x - a.x, oy: h - a.y, oz: P.p.z - a.z };
    P.next = null;
    P.tripped = new Set();
    trick('rail');
    railSfx('slide');
    railSfx('parry');
    return true;
  }
  if (!(G.keys.KeyF || G.keys.Mouse4) || P.st < 6 || P.hop < (isLow() ? .25 : .38) || P.room || !calmed()) return false;
  const v = Math.hypot(P.v.x, P.v.z) || 1, on = m.lengthSq() > .1, e = ledgeAt(P.p.x, P.p.z, P.p.y, on ? m.x : P.v.x / v, on ? m.z : P.v.z / v, h) || kant(on ? m.x : P.v.x / v, on ? m.z : P.v.z / v);
  if (!e || rayWalls(...[e.hang[0], e.y + 1 + (e.lip || 0), e.hang[1]], ...[e.on[0], e.y + 1 + (e.lip || 0), e.on[1]]) < 1) return false; // a storey that juts out over the roof
  const q = $V(e.on[0], e.y, e.on[1]); q.high = e.wall ? 0 : e.y;
  collide(q, .3);
  if (Math.hypot(q.x - e.on[0], q.z - e.on[1]) > .5) return false;
  P.st -= ORK * 6;
  P.jump = { k: 'climb', t: 0, T: (v > 6.5 ? .5 : .62) * (e.y - P.p.y < 2.2 ? .8 : 1), low: P.p.y, q: 0, e, v: Math.max(5.1, v), y: h, h0: h, x0: P.p.x, z0: P.p.z, wall: 0, vy: 0 };
  P.next = null;
  P.eat = 0;
  trick('climb');
  sfx('thud');
  return true;
}
// both hands on the edge, up, and one knee over it
function updClimb(dt, j) {
  const q = j.q = Math.min(1, j.t / j.T), e = j.e, S = (a, b) => {
    const t = clamp((q - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }, a = S(0, .22), b = S(.24, .72), c = S(.62, 1), x = lerp(lerp(lerp(j.x0, e.hang[0], a), e.up[0], b), e.on[0], c), z = lerp(lerp(lerp(j.z0, e.hang[1], a), e.up[1], b), e.on[1], c);
  P.v.x = (x - P.p.x) / dt;
  P.v.z = (z - P.p.z) / dt;
  const lip = e.lip || 0;
  j.y = lerp(lerp(lerp(j.h0, Math.max(j.low, e.y + lip - 2.05), a), e.y + lip + .03, b), e.y + .03, S(.82, 1));
  if (q > .7 && !j.knee) { j.knee = 1; sfx('step'); burst($V(e.up[0], e.y + .05, e.up[1]), 6, DUST, 1.4, .08, 1, .5, 3); }
  if (q >= 1) {
    P.p.x = x;
    P.p.z = z;
    P.ch = (P.ch || 0) + P.p.y - e.y; /* the camera is up there already */
    P.p.y = e.y;
    P.p.high = e.wall ? 0 : e.y;
    P.v.x = -e.n[0] * j.v * .7;
    P.v.z = -e.n[1] * j.v * .7;
    P.jump = null;
    P.hop = 0;
    P.dip = .5;
    P.roof = !e.wall;
    P.flow = Math.min(9, j.v);
  }
}
// up on a bench or a low wall with Shift held: along it on his feet and off the other end. Without Shift he goes over it as always
const shift = () => G.keys.ShiftLeft || G.keys.ShiftRight;
function slideSeat(a, v) {
  if (!shift() || P.winded || P.room || isLow() || !calmed()) return false;
  if (G.W.fountains.some(f => Math.hypot(P.p.x - f.x, P.p.z - f.z) < f.R + 1.4)) return false; // between a bench and the water it is the rim he wants
  const q = seatAt(P.p.x, P.p.z, P.p.y, Math.sin(a), Math.cos(a), 2.4); if (!q) return false;
  const r = onRail(q.R, q.s); if (rayWalls(P.p.x, P.p.y + 1.3, P.p.z, r.x, P.p.y + 1.3, r.z) < 1) return false;
  P.st -= ORK * 6; onto(q, clamp(v, 7.5, 12), clamp(Math.hypot(r.x - P.p.x, r.z - P.p.z) / Math.max(v, 7.5), .16, .34)); return true;
}
// through the air to a place on a rail, T seconds away, and he is there when he is there: feet down on it, whichever way it lies. See updGrind
function onto({ R, s }, v, T) {
  const r = onRail(R, s), y = P.p.y + (P.hop || 0), vy = (r.y - y) / T + 7.5 * T;
  P.jump = { k: 'grind', t: 0, a: Math.atan2(r.x - P.p.x, r.z - P.p.z), R, s, v, y, y0: y, in: T, x0: P.p.x, z0: P.p.z, vy: 0, vu: vy, wall: 0, ox: 0, oy: 0, oz: 0, air: { k: 'jump', vy, wall: 0 } };
  P.next = null; P.eat = 0; P.roll = P.slide = 0; sfx('swing');
}
function updOnto(dt, j) {
  const r = onRail(j.R, j.s), q = Math.min(1, j.t / j.in), m = moveDir(), X = r.x - j.x0, Z = r.z - j.z0, l = Math.hypot(X, Z) || 1;
  P.v.x = (lerp(j.x0, r.x, q) - P.p.x) / dt; P.v.z = (lerp(j.z0, r.z, q) - P.p.z) / dt; j.y = j.y0 + j.vu * j.in * q - 7.5 * (j.in * q) ** 2; j.air.vy = j.vu - 15 * j.t;
  if (j.from && q < .7 && (m.x * X + m.z * Z) / l < -.2) { /* no, not there */ P.v.x = X / l * j.v * .6; P.v.z = Z / l * j.v * .6; P.jump = { k: 'jump', t: 0, max: j.v, vy: j.air.vy, wt: 0, no: .3, kicks: 0, wall: 0 }; return; }
  if (q < 1) return;
  const ask = j.ask !== undefined && j.t - j.ask < .2; j.in = 0; j.air = undefined; j.t = .5; j.a = Math.atan2(r.dx, r.dz); j.y = r.y; P.tripped = new Set(); trick(j.R.seat ? 'seat' : 'rail'); P.dip = .35; railSfx('slide'); railSfx('parry'); burst($V(r.x, r.y + .03, r.z), 9, j.R.seat ? DUST : [3.4, 2, .5], 3, .04, 3, .4, 6); if (ask) hopRail();
}
// from one rail to the next: steered at, or straight ahead
function toNext(j, r, m, tight) {
  if (j.lift !== undefined && j.lift > .6 || P.room || isLow() || !calmed()) return false; const on = m.lengthSq() > .1; if (!on || m.x * r.dx + m.z * r.dz < -.3) return false;
  let x = r.dx * .35 + m.x, z = r.dz * .35 + m.z; const l = Math.hypot(x, z), v = clamp(j.v + .8, 8, 13), q = nextRail(r.x, j.y, r.z, v, x / l, z / l, j.R, tight); if (!q) return false;
  const p = onRail(q.R, q.s); for (const h of [.35, 1.4]) if (rayWalls(r.x, j.y + h, r.z, p.x, Math.max(p.y, j.y) + h, p.z) < 1) return false;
  onto(q, q.R.loop ? Math.min(v, 11) : v, q.T); P.jump.from = 1; return true;
}
const RIMDRAG = 1.2, RIMEND = 3; // how fast the rim brakes, and when he steps off it
function updGrind(dt, j) {
  if (j.in) return updOnto(dt, j);
  const r0 = onRail(j.R, j.s);
  /* round a fountain he only has the speed he came with: a jog takes him a bit of the way, a sprint once round and more */
  if (j.R.loop) j.v = Math.max(0, j.v - (j.lift === undefined ? RIMDRAG : 0) * dt);
  else if (j.lift === undefined) j.v = clamp(j.v + (-r0.dy * 15 - .6) * dt, j.R.seat ? 7 : j.R.town ? 9 : 6, 14);
  j.s += j.v * dt;
  const r = onRail(j.R, j.s), q = Math.min(1, j.t / (j.R.loop ? .32 : .2)), k = j.R.loop ? 1 - q * q * (3 - 2 * q) : 1 - q, a = Math.atan2(r.dx, r.dz);
  P.v.x = (r.x + j.ox * k - P.p.x) / dt;
  P.v.z = (r.z + j.oz * k - P.p.z) / dt;
  j.y = r.y + j.oy * k;
  if (j.R.loop) {
    /* round and round: the view turns with him, so that forward stays forward. He lets go when nothing is held, or when he steers out from it */
    const m = moveDir(), sd = j.R.side[0], out = -m.x * r.dz * sd + m.z * r.dx * sd, held = G.keys.KeyF || G.keys.Mouse4;
    P.yaw += angd(j.a, a) + (G.keys.KeyW || G.keys.w8 ? angd(P.yaw, a + Math.PI) * Math.min(1, dt * 3) : 0);
    j.out = j.t > .7 && out > .8 ? (j.out || 0) + dt : 0;
    if (j.lift === undefined && j.v < RIMEND) { j.a = a; j.y = r.y; return offRail(1.6); }
    if (j.lift === undefined && (j.out > .16 || (j.t > .4 && !held && m.lengthSq() < .1))) { j.a = a; j.y = r.y; return offRail(3.4); }
  }
  j.a = a;
  j.dy = r.dy;
  if (j.lift !== undefined) {
    /* off the rail and over it: he follows it through the air and comes down on it again, unless he steers to the side */
    const m = moveDir();
    if (j.vu < RAILUP - 3 && Math.abs(m.x * r.dz - m.z * r.dx) > .75) { j.y += j.lift; return offRail(clamp(j.vu, .5, 4)); }
    j.vu -= 15 * dt;
    j.lift += (j.vu - r.dy * j.v) * dt;
    j.air.vy = j.vu;
    if (j.lift > 0 || j.vu > 0) { j.y += Math.max(0, j.lift); if (!j.R.loop && j.s >= j.R.l) offRail(clamp(j.vu, .5, 4)); return; }
    delete j.lift;
    delete j.air;
    P.dip = .35;
    P.tripped = new Set();
    trick('rail');
    railSfx('slide');
    railSfx('parry');
    burst($V(r.x, r.y + .03, r.z), 9, [3.4, 2, .5], 4.2, .03, 3, .4, 6);
  }
  if (R() < dt * 70) burst($V(r.x, r.y + .03, r.z), 2, [3.4, 2, .5], 3.4, .03, 3, .35, 6);
  if ((j.sf = (j.sf || 0) + dt) > .34) { j.sf = 0; railSfx('slide'); hear(P.p, 9, .3); }
  tripAll();
  if (!j.R.loop && j.s >= j.R.l) offRail(3.4);
}
// off the rail with the speed he has, a little to the side if you steer
// F on a rail: up in the air and down on the same rail, as on a board. If there is too little of it left, or he steers to the side, he jumps off it instead
const RAILUP = 6.6;
function hopRail() {
  const j = P.jump, r = onRail(j.R, j.s), e = onRail(j.R, j.R.l), m = moveDir(), left = j.R.loop ? 99 : j.R.l - j.s, dy = left > 1 ? (e.y - r.y) / left : 0;
  let v = j.v;
  const far = () => v * (RAILUP - dy * v) / 7.5;
  while (far() > left - 1.8 && v > 6) v -= .25;
  if (far() > left - 1.8 || Math.abs(m.x * r.dz - m.z * r.dx) > .6) return offRail(5.2);
  j.v = v;
  j.lift = .01;
  j.vu = RAILUP;
  j.air = { k: 'jump', vy: RAILUP, wall: 0 };
  sfx('swing');
}
function offRail(up) {
  const j = P.jump, r = onRail(j.R, j.s), m = moveDir();
  if (up > 3 && toNext(j, r, m, up < 4)) return;
  let x = r.dx + m.x * .7, z = r.dz + m.z * .7;
  const sd = j.R.side?.[r.i];
  if (sd) {
    /* only one side of it is a place to stand on */ const nx = -r.dz * sd, nz = r.dx * sd, d = x * nx + z * nz;
    if (d < .3) { x += nx * (.3 - d); z += nz * (.3 - d); }
    P.p.x += nx * (j.R.loop ? .76 : .45);
    P.p.z += nz * (j.R.loop ? .76 : .45);
  }
  const l = Math.hypot(x, z) || 1, v = j.R.loop ? clamp(j.v + (up > 4 ? 1.5 : .3), 3, 13) : clamp(j.v + (up > 4 ? 2 : .8), up > 4 ? 10 : 8, 13), y = groundY(P.p.x, P.p.z, P.p.y);
  P.v.x = x / l * v;
  P.v.z = z / l * v;
  P.hop = Math.max(.05, P.p.y + P.hop - y);
  P.p.y = y;
  const n = P.next;
  P.jump = { k: 'jump', t: 0, max: v, vy: isLow() ? Math.min(up, 3) : up, wt: 0, no: j.R.loop && up < 5 ? 3 : .35 /* the speed is spent: with F still held he would only be back on it */, kicks: 0, wall: 0, fell: up < 5 && !j.R.loop ? 1 : 0 /* and a jump just after the end of it counts */ };
  P.next = n;
  sfx('swing');
}
// up on a rail and standing there: you walk along it, run and it becomes a slide, F jumps off, and a step to the side is a step down
const quiet = () => calmed() && !enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && Math.abs(e.p.y - P.p.y) < 2 && e.p.distanceTo(P.p) < 6);
function upOnRail(a, on) {
  if (G.keys.ShiftLeft || G.keys.ShiftRight || P.room || !quiet()) return false;
  const q = railBy(P.p.x, P.p.z, P.p.y, Math.sin(a), Math.cos(a), on); if (!q) return false;
  const r = onRail(q.R, q.s); if (rayWalls(P.p.x, P.p.y + 1.5, P.p.z, r.x, P.p.y + 1.5, r.z) < 1) return false;
  P.st -= ORK * 6;
  trick('rail');
  P.jump = { k: 'bal', t: 0, R: q.R, s: q.s, v: 0, step: 0, a, y: P.p.y, ox: P.p.x - r.x, oy: P.p.y - r.y, oz: P.p.z - r.z, vy: 0, wall: 0 };
  P.eat = 0;
  sfx('swing');
  return true;
}
function updBal(dt, j, m) {
  const r0 = onRail(j.R, j.s), on = m.lengthSq() > .1, along = m.x * r0.dx + m.z * r0.dz, cross = Math.abs(m.x * r0.dz - m.z * r0.dx), up = j.t > .3;
  if (!calmed()) return offBal(false);
  if (!on || Math.abs(along) > .75) j.free = 1; /* he came up with the key held: that is not a step down on the other side */
  if (up && Math.abs(along) > .6 && (G.keys.ShiftLeft || G.keys.ShiftRight) && !P.winded && j.R.rev) {
    const R = along > 0 ? j.R : j.R.rev, s = along > 0 ? j.s : turned(j.R, j.s);
    if (R.loop || R.l - s > 1.5) { const r = onRail(R, s); P.jump = { k: 'grind', t: 0, a: Math.atan2(r.dx, r.dz), R, s, v: R.loop ? 5.5 : 8, y: r.y, wall: 0, vy: 0, ox: 0, oy: 0, oz: 0 }; P.tripped = new Set(); trick('slide'); railSfx('slide'); railSfx('parry'); return; }
  }
  j.v = lerp(j.v, up && Math.abs(along) > .4 ? along * 3.4 : 0, 1 - Math.exp(-dt * 9));
  j.s += j.v * dt;
  j.off = up && j.free && cross > .8 ? (j.off || 0) + dt : 0;
  if (j.off > .14) return offBal(false);
  if (!j.R.loop && (j.s < 0 || j.s > j.R.l)) { j.s = clamp(j.s, 0, j.R.l); if (on && Math.abs(along) > .4) return offBal(false); }
  const r = onRail(j.R, j.s), q = Math.min(1, j.t / .3), k = (1 - q) ** 2;
  if (Math.abs(j.v) > .5) j.a = Math.atan2(r.dx * Math.sign(j.v), r.dz * Math.sign(j.v));
  P.v.x = (r.x + j.ox * k - P.p.x) / dt;
  P.v.z = (r.z + j.oz * k - P.p.z) / dt;
  j.y = r.y + j.oy * k + Math.sin(q * Math.PI) * .22;
  const st = j.step; j.step += Math.abs(j.v) * dt * 2.6;
  if (Math.floor(st / Math.PI) !== Math.floor(j.step / Math.PI)) sfx('step');
  if (up && !j.stood) { j.stood = 1; P.dip = .4; sfx('step'); }
}
function offBal(up) {
  const j = P.jump, r = onRail(j.R, j.s), m = moveDir(), on = m.lengthSq() > .1, sd = j.R.side?.[r.i];
  let x = on ? m.x : Math.sin(P.a), z = on ? m.z : Math.cos(P.a);
  if (sd) { const nx = -r.dz * sd, nz = r.dx * sd, d = x * nx + z * nz, w = j.R.loop ? .76 : .45; if (d < .45) { x += nx * (.45 - d); z += nz * (.45 - d); } P.p.x += nx * w; P.p.z += nz * w; }
  const l = Math.hypot(x, z) || 1, v = up ? on ? 6 : 3 : 3.4, y = groundY(P.p.x, P.p.z, P.p.y);
  P.v.x = x / l * v;
  P.v.z = z / l * v;
  P.hop = Math.max(.05, j.y - y);
  P.p.y = y;
  P.jump = { k: 'jump', t: 0, max: v, vy: isLow() ? 2 : up ? 5 : 1.2, wt: 0, no: up ? .12 : .4, kicks: 0, wall: 0 };
  sfx('swing');
}
// the top of a wall with ground behind it: up from the low side with F, as on a canopy. Not where there is a floor or a bridge over his head
function kant(dx, dz) {
  const y = P.p.y, w = nearWall(P.p.x, P.p.z, y + .2, y + .85, .95);
  if (!w || w.end || w.s.door || w.x * dx + w.z * dz < .5 || w.s.y1 - y > 4.3) return null;
  const at = k => [P.p.x + w.x * (w.d + k), P.p.z + w.z * (w.d + k)], [X, Z] = at(.75), g = groundY(X, Z, y + 4.3);
  if (g - y < .9 || g - y > 4.2 || w.s.y1 < g - 1 || inBuilding(X, Z) || !inside(X, Z, .8) || storeZone(X, Z, g) || roomAt(X, Z) || Math.abs(groundY(P.p.x, P.p.z, g + .6) - y) > .5) return null;
  const q = $V(X, g, Z), lip = Math.max(0, w.s.y1 - g);
  q.me = 1;
  collide(q, .3);
  if (Math.hypot(q.x - X, q.z - Z) > .3 || rayWalls(P.p.x, g + lip + .5, P.p.z, X, g + lip + .5, Z) < 1) return null;
  return { y: g, lip, wall: 1, n: [-w.x, -w.z], hang: at(-.34), up: at(-.2), on: [q.x, q.z] };
}
// where he comes down when he has flown over things: never in the middle of a car, a stall or a bed of flowers, but on the free ground nearest to it, a little further on if there is any
const overPit = (x, z) => { const [t, s] = trenchLocal(x, z); return (Math.abs(s) < 10.5 && t > SPAR.open - 2 && t < SPAR.len + 2) || onPit(x, z, 1); };
const spot = (x, z) => { if (inBuilding(x, z) || inCar(x, z) || overPit(x, z) || !inside(x, z, 1.3)) return false; const y = groundY(x, z, P.p.y), q = $V(x, y, z); q.me = 1; collide(q, .42, false, 1); if (Math.hypot(q.x - x, q.z - z) > .02 || trangt(x, z, y, .42)) return false; for (let i = 0; i < 8; i++) if (rayWalls(x, y + .4, z, x + Math.sin(i * .785) * 5, y + .4, z + Math.cos(i * .785) * 5) === 1) return true; return false; };
function nerom(dt, j) {
  if (j.vy > 0 || P.hop > 3.4 || j.k !== 'jump') return; const x = P.p.x, z = P.p.z, t = (Math.sqrt(j.vy * j.vy + 30 * P.hop) + j.vy) / 15, X = x + P.v.x * t, Z = z + P.v.z * t;
  for (let i = 1; i <= 10; i++) { const u = t * i / 10, h = P.p.y + P.hop + j.vy * u - 7.5 * u * u, r = roofAt(x + P.v.x * u, z + P.v.z * u, h + .3); if (r !== null && h < r + .6) { j.to = null; return; } } // a bus or a shelter is there to land on
  if (!j.to) { if (spot(X, Z)) return; const h = P.p.y + P.hop + .6; let m = 9, v = Math.hypot(P.v.x, P.v.z) || 1; for (let r = .4; r < 6 && r < m; r += .4) for (let i = 0, n = Math.ceil(r * 7); i < n; i++) { const a = i / n * 6.283, sx = Math.sin(a), sz = Math.cos(a), c = r * (1.25 - .25 * (sx * P.v.x + sz * P.v.z) / v); if (c < m && spot(X + sx * r, Z + sz * r) && rayWalls(x, h, z, X + sx * r, h, Z + sz * r) === 1) { m = c; j.to = [X + sx * r, Z + sz * r]; } } if (!j.to) return; }
  const k = Math.max(t, dt); P.v.x = (j.to[0] - x) / k; P.v.z = (j.to[1] - z) / k; const v = Math.hypot(P.v.x, P.v.z); if (v > 13) { P.v.x *= 13 / v; P.v.z *= 13 / v; } j.max = Math.min(j.max, 8.4);
}
const FALL = 2.2; // from higher up than this he rolls off the fall, over one shoulder, and is on his feet again with the speed he had. But only if he asks for it just before he lands (C or space): then he comes out of it faster than he went in. Otherwise he lands heavily and has to get up out of his knees. It never hurts
const TUNG = .5, ROLLT = .45;
function rollOut(v) {
  if (v > 1 && Math.hypot(P.v.x, P.v.z) > .5) P.a = Math.atan2(P.v.x, P.v.z);
  P.tung = 0; P.roll = .001; P.park = clamp(v + 1.6, 7, 12.5); P.slide = 0; P.crouch = false; P.inv = Math.max(P.inv, .45); trick('roll'); P.shine = 1;
  sfx('swing'); sfx('slide');
  burst(P.p.clone().setY(P.p.y + .08), 12, DUST, 2.6, .12, 1.4, .7, 3);
}
function land() {
  const j = P.jump, v = Math.hypot(P.v.x, P.v.z), n = P.next;
  P.jump = P.next = null;
  P.hop = 0;
  P.dip = j.smash ? 1 : .6;
  burst(P.p.clone().setY(P.p.y + .08), j.smash ? 22 : 6, DUST, j.smash ? 4.5 : 1.8, .1, 1.4, .6, 3);
  hear(P.p, j.smash ? 13 : 6, .25);
  if (j.smash) {
    sfx('thud');
    shake = Math.max(shake, .22);
    P.v.multiplyScalar(.2);
    let any = 0;
    for (const e of enemies) {
      if (e.st === 'dead' || cut(e) || Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) > (j.hi > 2.7 ? 3.4 : 2.5) + e.rad || Math.abs(e.p.y - P.p.y) > 2 || rayWalls(P.p.x, P.p.y + 1, P.p.z, e.p.x, e.p.y + 1, e.p.z) < 1) continue;
      hurtE(e, 3 * (j.hi > 2.7 ? 1.7 : 1) * mele().d * (1 + .5 * (S.q.spik || 0)), P.p, false, 'bat');
      any = 1;
    } /* from a roof it is felt further */ if (any) hitstop = j.hi > 2.7 ? .1 : .06;
    else alarm(P.p.x, P.p.z);
    return;
  }
  if ((j.g ?? P.p.y) - P.p.y > FALL && !P.dead && !P.grab) {
    sfx('thud');
    if ((n === 'crouch' || n === 'roll') && G.t - P.nextT < ROLLT) return rollOut(v);
    P.tung = TUNG; P.tungV = v; P.slide = P.flow = 0; P.dip = 1; P.inv = Math.max(P.inv, .3); P.v.multiplyScalar(.35);
    shake = Math.max(shake, .22);
    burst(P.p.clone().setY(P.p.y + .08), 16, DUST, 3, .13, 1.6, .7, 3);
    return;
  }
  if (j.lina) { P.tripped = new Set(); tripAll(1.7); }
  if (v > 6) P.flow = Math.min(v, 12.5);
  sfx('step');
  if (n === 'jump') { if (j.t - j.ask < .28) jump(); } else if (n === 'roll') press('roll');
  else if (n === 'crouch') { if (v > 4 && P.st >= 12) startSlide(); else P.crouch = true; }
}
function updSlide(dt, m, moving) {
  P.slide += dt / .8;
  if (moving) P.sa += clamp(angd(P.sa, Math.atan2(m.x, m.z)), -1.3 * dt, 1.3 * dt);
  const s = lerp(12.6, G.keys.ShiftLeft || G.keys.ShiftRight ? 8.4 : 4.6, P.slide ** 1.6);
  P.v.x = Math.sin(P.sa) * s;
  P.v.z = Math.cos(P.sa) * s;
  if (R() < dt * 45) burst(P.p.clone().setY(P.p.y + .06), 2, DUST, 1.6, .08, 1.2, .5, 3);
  tripAll(); if (P.slide >= 1) { P.slide = 0; P.crouch = !!G.keys.KeyC; }
}
// feet first into whoever is in the way
function tripAll(r = 1) {
  for (const e of enemies) {
    if (e.st === 'dead' || e.st === 'held' || e.boss || e.mini || P.tripped.has(e) || ['mas', 'jatte', 'ra', 'polis'].includes(e.kind) || Math.abs(e.p.y - P.p.y) > 1 || Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) > r + e.rad || cut(e)) continue;
    P.tripped.add(e);
    hurtE(e, 1.5, P.p, false, 'slide');
    sfx('thud');
    hitstop = .04;
    if (e.st !== 'dead') { e.st = 'stun'; e.t = 1.4; }
  }
}
function moveDir() {
  const k = G.keys, f = (k.KeyW || k.w8 ? 1 : 0) - (k.KeyS ? 1 : 0), s = (k.KeyD ? 1 : 0) - (k.KeyA ? 1 : 0),
    v = $V(-Math.sin(P.yaw) * f + Math.cos(P.yaw) * s, 0, -Math.cos(P.yaw) * f - Math.sin(P.yaw) * s);
  if (v.lengthSq()) v.normalize();
  return v;
}
export function look(dx, dy) {
  if (G.mode !== 'play' || aimWheel(dx, dy)) return;
  const s = .0023 * G.set.sens * (G.aiming ? .6 - .42 * (G.kikar || 0) : 1);
  P.yaw -= dx * s;
  P.pitch = clamp(P.pitch - dy * s, -1.15, .75);
}
function updPlayer(dt) {
  const k = G.keys, act = G.mode === 'play' && !P.dead && !P.grab, m = act ? moveDir() : $V(), moving = m.lengthSq() > .1;
  for (const L of LINOR) if (L.on && P.jump?.L !== L) L.on = 0; /* whatever took him from it */
  if (P.spark) { if (P.dead || P.grab) avSpark('flyg'); else if (P.room || P.roof || P.jump || !['out', 'gang', 'gst'].includes(zoneOf(P.p)) || !calmed()) avSpark(); } // out of doors only, and never against a boss
  if (P.dead || P.grab) { P.leap = P.hop = 0; P.jump = null; }
  P.dip = Math.max(0, (P.dip || 0) - dt * 4); P.tung = Math.max(0, (P.tung || 0) - dt); if (P.tung) P.dip = Math.max(P.dip, Math.min(1, P.tung * 3.2));
  G.aiming = act && !P.spark && hasGun() && (G.rmb || G.aimT || (P.leap > 0 && P.gunUp)) && !P.eat && !P.roll && !P.swing;
  P.light = lerp(P.light || 0, lightAt(P.p), Math.min(1, dt * 6));
  if (act) {
    const q = 2.1 * dt;
    if (k.ArrowLeft) P.yaw += q;
    if (k.ArrowRight) P.yaw -= q;
    if (k.ArrowUp) P.pitch = Math.min(.75, P.pitch + q * .6);
    if (k.ArrowDown) P.pitch = Math.max(-1.15, P.pitch - q * .6);
  }
  if (P.lock) {
    const e = P.lock, d = e.p.distanceTo(P.p);
    if (e.st === 'dead' || d > 28) P.lock = null;
    else {
      P.yaw += angd(P.yaw, Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z) + Math.PI) * Math.min(1, dt * 9);
      P.pitch = lerp(P.pitch, clamp(Math.atan2(e.p.y + e.h * .62 - cam.position.y, d + 3), -.6, .6), dt * 6);
    }
  }
  const sprint = act && (k.ShiftLeft || k.ShiftRight) && moving && !P.winded && !G.aiming && !P.crouch && !P.slide && !P.spark;
  let sp = P.crouch ? 2.5 : G.aiming ? 2.7 : sprint ? 8.4 : 5.1;
  P.flow = sprint ? Math.max(0, (P.flow || 0) - dt * 2.6) : 0;
  if (P.flow > sp) sp = P.flow; /* speed from a jump, a slide or a rail runs out slowly */ if (P.swing <= 0) P.sweep = 0;
  if (P.swing > 0) sp *= P.sweep ? .94 : .35;
  if (P.tung > 0) sp *= .3 + .5 * (1 - P.tung / TUNG);
  if (sprint) { P.st -= ORK * 9 * dt; if (P.st <= 0) { P.st = 0; P.winded = true; } } else P.st = Math.min(100, P.st + (P.swing || P.roll ? 0 : 27) * dt);
  if (P.st > 35) P.winded = false;
  P.sprint = sprint;
  if (G.t - (P.want ?? -9) < .16 && act && !P.jump && !(P.leap > 0) && P.swing <= 0 && !(P.roll > 0 && P.roll < .5) && P.st >= 8) jump();
  if (sprint && (k.KeyF || k.Mouse4) && !P.jump && !P.slide && !(P.leap > 0) && P.roll <= 0 && P.swing <= 0 && P.st >= 14 && P.hop <= 0 && Math.hypot(P.v.x, P.v.z) > 6) { /* F held while he runs: over and up by himself, whatever comes in his way */
    const x = m.x, z = m.z;
    if (solid(P.p.x + x * .9, P.p.z + z * .9, .42, 0) && !vault(Math.atan2(x, z), 1.1) && calmed() && !P.room && (kant(x, z) || ledgeAt(P.p.x, P.p.z, P.p.y, x, z)?.lip)) jump();
  }
  if (P.spark) rulla(dt, act);
  else if (P.jump) updJump(dt, m);
  else if (P.roll > 0) {
    P.roll += dt / (P.park ? .62 : .48);
    const s = P.park ? P.park * (1 - P.roll * .2) : 10.5 * (1 - P.roll * .45);
    P.v.x = Math.sin(P.a) * s;
    P.v.z = Math.cos(P.a) * s;
    if (P.roll >= 1) { if (P.park) P.flow = P.park; P.roll = P.park = 0; P.rolled = .3; if (P.ask) melee(); }
  } else if (P.leap > 0) updLeap(dt, m, sp);
  else if (P.slide > 0) updSlide(dt, m, moving);
  else { const c = 1 - Math.exp(-dt * 11); P.v.x = lerp(P.v.x, m.x * sp, c); P.v.z = lerp(P.v.z, m.z * sp, c); }
  if (P.roll <= 0 && P.swing <= 0 && !P.dead) {
    const ta = P.spark ? P.spark.a : ['vault', 'grind', 'pole', 'bal'].includes(P.jump?.k) ? P.jump.a : P.jump?.k === 'climb' ? Math.atan2(-P.jump.e.n[0], -P.jump.e.n[1]) : sikt() ? P.yaw + Math.PI : P.jump && Math.hypot(P.v.x, P.v.z) > 1 ? Math.atan2(P.v.x, P.v.z) : P.leap > 0 && !(P.how !== 'dive' && moving && P.go > .3) ? !P.leapAt ? P.a : Math.atan2(P.leapAt.p.x - P.p.x, P.leapAt.p.z - P.p.z) : P.lock ? Math.atan2(P.lock.p.x - P.p.x, P.lock.p.z - P.p.z) : P.slide ? P.sa : moving ? Math.atan2(m.x, m.z) : P.a;
    P.a += angd(P.a, ta) * Math.min(1, dt * (sikt() ? 22 : 12));
  }
  if (P.grab) updGrab(dt);
  if (P.dead) { P.slide = 0; P.v.set(0, 0, 0); P.dead = Math.min(1, P.dead + dt * 1.6); }
  const bx = P.p.x, bz = P.p.z;
  P.p.high = P.roof ? P.p.y : 0;
  P.p.me = 1; if (['vault', 'grind', 'climb', 'pole', 'bal'].includes(P.jump?.k)) { P.p.x += P.v.x * dt; P.p.z += P.v.z * dt; } else glida(P.p, P.v.x * dt, P.v.z * dt, .42, false, boss ? 1 : 0, P.spark ? P.hop || 0 : P.jump?.k === 'jump' && P.roof ? P.hop : P.jump && !P.roof && (P.jump.over || (P.hop > 2.6 && !overPit(P.p.x, P.p.z))) ? P.hop : 0); /* the rails stop him, the dead get through them */ if (!['vault', 'grind', 'climb', 'pole', 'bal'].includes(P.jump?.k)) {
    /* from a roof he flies over what stands in the street: only what is as high as he is stops him, see nerom() */ const j = P.jump; if (j && P.hop > 2.6 && !overPit(P.p.x, P.p.z)) j.over = 1; if (j?.over && !P.roof) nerom(dt, j);
    collide(P.p, .42, false, boss ? 1 : 0, P.spark ? P.hop || 0 : j && (P.roof ? j.k === 'jump' : j.over) ? P.hop : 0);
  }
  if ((P.roof || P.hop > 2.6 || P.jump?.over) && !['climb', 'grind', 'lina'].includes(P.jump?.k)) { const h = (P.jump?.y ?? P.p.y + (P.hop || 0)) + .3, bare = (x, z) => inBuilding(x, z) && roofAt(x, z, h) === null; if (bare(P.p.x, P.p.z) && !bare(bx, bz)) { P.p.x = bx; P.p.z = bz; } } // a house with no roof to stand on: its wall goes on upwards
  if (P.roof && !P.jump && !sprint && !(P.leap > 0) && !(P.roll > 0) && !(P.slide > 0) && !(P.hop > 0) && !k.KeyF && pahus(bx, bz, P.p.y + .1)) { // walking he stops at the edge and stands there and looks. Running, jumping or with F he goes over it
    const off = (x, z) => Math.max(roofAt(x, z, P.p.y + .3) ?? -99, groundY(x, z, P.p.y)) < P.p.y - 1.4;
    if (off(P.p.x, P.p.z)) { if (!off(P.p.x, bz)) P.p.z = bz; else if (!off(bx, P.p.z)) P.p.x = bx; else { P.p.x = bx; P.p.z = bz; } }
  }
  if (P.slide > .1 && Math.hypot(P.p.x - bx, P.p.z - bz) < 2 * dt) { P.slide = 0; sfx('thud'); }
  { const R = roomAt(P.p.x, P.p.z); P.room = W.room = R && (P.jump?.y ?? P.p.y + (P.hop || 0)) > (R.y0 || 0) + (R.hog || 3) ? null : R; } // not when he is on the roof over it
  { const h = (P.jump?.y ?? P.p.y + (P.hop || 0)) + .3; if (P.jump?.k !== 'climb' && !inside(P.p.x, P.p.z) && udda(bx, bz, h) && !udda(P.p.x, P.p.z, h)) { P.p.x = bx; P.p.z = bz; P.v.x = P.v.z = 0; } }
  if (!(!inside(P.p.x, P.p.z) && udda(P.p.x, P.p.z, (P.jump?.y ?? P.p.y + (P.hop || 0)) + .3)) && fenceIn(P.p) && !(P.bt > G.t)) { P.bt = G.t + 7; ui.toast('rad x'); }
  const J = P.jump, was = P.roof, H = J?.y !== undefined ? J.y : P.p.y + (P.hop || 0), low0 = groundY(P.p.x, P.p.z, P.p.y),
    top = H > LOW && P.p.y - sank(P.p.x, P.p.z) > -1 && J?.k !== 'climb' ? roofAt(P.p.x, P.p.z, H) : null, gy = J?.k === 'climb' && !J.e.wall && J.q > .7 ? J.e.y /* over the edge: he is on the roof now, not in the shop under it */ : top !== null && top > low0 + 1 ? top : low0;
  P.roof = gy !== low0;
  const py = P.p.y;
  if (J?.y !== undefined) { P.p.y = gy; P.hop = J.y - gy; } else if ((was || P.roof || J?.over) && Math.abs(gy - P.p.y) > .7) {
    P.p.y = gy;
    P.hop = Math.max(0, H - gy);
    if (!J && P.hop > .7) {
      P.jump = { k: 'jump', t: 0, max: Math.hypot(P.v.x, P.v.z), vy: 0, wt: 0, no: .2, kicks: 0, wall: 0, fell: 1, g: H };
      P.roll = P.slide = P.leap = 0;
    }
  } else P.p.y = lerp(P.p.y, gy, Math.min(1, dt * 18));
  if (P.jump && Math.abs(py - P.p.y) > .7) P.ch = (P.ch || 0) + py - P.p.y; /* the camera goes up and down with him, not before */ const speed = Math.hypot(P.v.x, P.v.z);
  P.sf = (P.sf || 0) + speed * dt;
  if (P.sf > (sprint ? 2.5 : 1.8) && !P.roll && !P.slide && !P.leap && !P.jump && !P.spark) {
    P.sf = 0;
    if (!P.crouch) { sfx('step'); if (!sprint) hear(P.p, 4.5, .16); }
    if (sprint) { burst(P.p.clone().setY(P.p.y + .08), 3, DUST, 1.2, .08, .8, .5, 2); hear(P.p, 11, .4); noise(3.5); }
  }
  P.salva = P.leap > 0 && (P.glid?.k === 'rodeo' ? !!P.glid.gun && P.glid.u > .3 && P.glid.u < RITT : bakat(P.glid) && P.glid.u > SPARK || !!skjuter(P.glid));
  P.inv -= dt;
  P.cd -= dt;
  P.evc = (P.evc || 0) - dt;
  P.ct = (P.ct || 0) - dt;
  P.hurt = Math.max(0, P.hurt - dt * 1.8);
  P.shine = Math.max(0, (P.shine || 0) - dt * 1.4);
  P.kick = Math.max(0, (P.kick || 0) - dt * 6);
  if ((P.gun === 'smg' || P.gun === 'spikpistol') && !P.salva && G.aiming && (G.lmb || G.keys.KeyJ) && P.cd <= 0 && P.rel <= 0 && S[GUN[P.gun].clip] > 0) fire();
  held(dt);
  updMini(dt, fire);
  updBow(dt);
  updTri(dt);
  swapDry();
  updBeat(dt);
  if (P.rel > 0) { P.rel -= dt; if (P.rel <= 0) { P.rel = 0; load(P.gun); } }
  updFly(dt);
  P.rolled = (P.rolled || 0) - dt;
  upper(dt);
  if (P.swing > 0) {
    const M = mele(), Q = MOVE[P.move];
    P.swing += dt * haste() / (Q ? Q.T * (.5 + .5 * M.s) : P.hard ? .5 * (.6 + .4 * M.s) : SLAG.T[slagI()] * M.s);
    if (P.swing > (Q ? Q.at : landAt()) && !P.hitDone) {
      P.hitDone = true;
      let any = 0;
      for (const e of enemies) {
        if (e.st === 'dead' || cut(e)) continue;
        const d = e.p.clone().sub(P.p).setY(0), l = d.length();
        if (l < 2.35 + M.r + (Q ? Q.r : 0) + (P.hard === 1 ? .45 : 0) /* he throws himself after it */ + e.rad && Math.abs(e.p.y - P.p.y) < 2 && (l < .9 || Math.abs(angd(P.a, Math.atan2(d.x, d.z))) < (Q ? Q.arc : P.sweep ? 1.9 : P.combo === 3 ? .7 : 1.25) + M.arc) && rayWalls(P.p.x, P.p.y + 1, P.p.z, e.p.x, e.p.y + 1, e.p.z) === 1) {
          const unaware = e.st === 'idle' && e.det < 1 && !e.boss;
          const soft = !e.boss && !e.mini && !['jatte', 'mas'].includes(e.kind);
          let D = (Q ? Q.d : slagD()) * force() * M.d * (1 + .5 * (S.q.spik || 0)) * (unaware ? M.sneak : 1) * (P.hard ? P.hard > 1 ? 1.15 : 1.7 * (P.move ? 1 : P.row || 1) : 1);
          if (P.lift && soft && !unaware) D = Math.min(D, Math.max(.1, e.hp - .5)); /* he has to live to be sent on */ const winding = e.st === 'wind';
          hurtE(e, D, P.p, unaware, 'bat');
          any = 1;
          if (Q && e.st !== 'dead' && (soft || (P.move === 'stot' && e.kind === 'jatte' && winding && !e.rush))) {
            e.st = 'stun';
            e.t = Q.stun;
            e.kb.addScaledVector(d.clone().normalize(), Q.kb * 4);
          }
          if (P.move === 'ivag' && soft && l > .01) send(e, d.x / l, d.z / l);
          if (P.hard) {
            const at = e.p.clone().setY(e.p.y + e.h * .65);
            burst(at, 14, [3.2, 2.1, .5], 6, .035, 3, .5, 5);
            if (!e.boss && !e.mini) {
              e.kb.addScaledVector(d.normalize(), P.hard > 1 ? 1 : 5);
              if (P.lift) e.kb.multiplyScalar(.2); /* straight up */ if (P.hard > 1 && !['jatte', 'mas', 'polis', 'vagnvakt', 'styrelsen', 'grannfru', 'galt'].includes(e.kind)) e.hv = P.lift ? 5.6 : 4;
              if (e.st === 'stun') e.t = Math.max(e.t, 1.1);
            }
          }
        }
      }
      if (slaDwellers(2.35 + M.r + (Q ? Q.r : 0) + .4, (Q ? Q.arc : P.sweep ? 1.9 : P.combo === 3 ? .7 : 1.25) + M.arc, (Q ? Q.d : slagD()) * force() * M.d * (P.hard ? 1.5 : 1))) any = 1;
      if (!any) alarm(P.p.x + Math.sin(P.a) * 1.6, P.p.z + Math.cos(P.a) * 1.6);
      hitLiving(2.1 + M.r + (Q ? Q.r : 0), (Q ? Q.arc : P.combo === 3 ? .7 : 1.1) + M.arc);
      const back = P.hard === 1 && !P.move;
      const last = !P.hard && !P.move && P.combo === 3;
      if (any) hitstop = back ? .13 : P.hard ? .09 : last ? .12 : P.sweep ? .05 : .08;
      if (any && !P.hard) { shake = Math.max(shake, last ? .26 : .12); if (last) sfx('tung'); }
      if (any && P.hard) { sfx(back ? 'tung' : 'thud'); shake = Math.max(shake, back ? .34 : .22); }
    }
    if (P.swing >= 1) { P.swing = P.hard = P.sweep = P.lift = 0; P.move = P.look = null; P.ct = LINK; if (P.ask) { if (P.n || P.rhy) melee(); P.ask = 0; } }
  }
  wear(P.w.bat, P.back);
  {
    const wood = meleeKind() !== 'kniv';
    for (const m of P.up.spik) m.visible = wood && S.q.spik > 0;
    for (const m of P.up.tråd) m.visible = wood && S.q.spik > 1;
  } P.up.damp[0].visible = !!S.q.damp;
  if (!owned(P.eq)) P.eq = P.was || 'bat';
  const swing = P.swing > 0, gun = !swing && !P.spark && (G.aiming || P.salva || P.rel > 0 || P.kick > 0 || P.eq === P.gun);
  P.out = gun;
  const inR = hasGun();
  for (const g in GUN) P.w[g].visible = inR && P.gun === g && !P.spark;
  P.prop = go(P.prop || 0, (G.aiming && !longGun(P.gun)) || (P.rel > 0 && hold.out <= 0 && !swing) ? 1 : 0, dt / .18);
  updHands(dt);
  updReload(dt);
  stowed(dt);
  const bow = stance();
  updEat(dt);
  P.lh.pill.visible = P.eat > .1 && P.eat < .52;
  P.r.root.position.copy(P.p);
  P.r.root.position.y += P.hop || 0;
  P.r.root.rotation.y = P.a - (((P.look || P.move) === 'varv' || rund(P.look)) && P.swing > 0 ? (q => q * q * (3 - 2 * q))(clamp(P.look ? ((rund(P.look) ? beatAt(P.swing, landAt(), 1) : P.swing) - .04) / .42 : (P.swing - .12) / .66, 0, 1)) * TAU * (rund(P.look) || 1) : 0) + (P.leap > 0 ? whirl(P.glid) : 0);
  const flat = P.how === 'dive';
  animate(P.r, { hop: P.hop || 0, ev: P.leap > 0 && !flat ? P.leap : 0, evk: P.ev, evb: P.guard = P.leap > 0 && !flat && P.how === 'duck' ? P.glid ? glid() : P.blk ? guard() : null : null, dive: P.leap > 0 && flat ? P.leap : 0, to: P.leap > 0 ? angd(P.a, P.la) : 0, speed: P.spark ? 0 : P.leap > 0 ? flat ? 0 : speed * P.go : P.jump && !P.jump.wall ? 0 : speed, air: P.jump?.air || P.jump, t: G.t, dip: P.dip, dt, eat: P.eat, gurn: P.eat ? Math.min(1, P.eat * 9, (1 - P.eat) * 9) : 0, idle: P.still = speed < .1 && !P.spark && !P.eat && !P.crouch && !G.aiming && !P.swing && !P.roll && !P.dead && !P.grab && !(P.leap > 0) && !P.jump && !P.rel ? Math.min(1, (P.still || 0) + dt * .6) : 0, crouch: P.crouch && !P.grab, aim: pipa() || P.salva || !!P.grab, two: P.grab ? true : longGun(P.gun) && (pipa() || P.salva), left: 1, armed: inR, prop: P.prop, over: hold.over, rk: P.rk, bow, spin: P.spin > 0 ? Math.min(1, P.spin * 8, (.55 - P.spin) * 12) : 0, slide: P.slide > 0, rel: P.rel > 0 ? 1 - P.rel / P.relT : 0, pitch: P.salva ? down(P.glid) - P.kick * .25 : -P.pitch - .1 - P.kick * .25, swing: P.swing, move: P.swing > 0 ? P.look || P.move : null, hard: P.look === 'haka' ? 2 : P.hard, land: landAt(), on: !!P.ask, runs: P.sweep, combo: hold.drew ? 3 : P.combo, roll: P.roll, park: P.park, dead: P.dead, hurt: P.hurt * .4 });
  if (P.spark) staPa(dt);
  carry();
  showBow(dt, bow);
  kjol();
  flash(P.r, P.hurt * .5, (P.gold || 0) ** 2);
  // camera
  const rm = rama(dt);
  P.aim = lerp(P.aim, P.leap > 0 && P.how !== 'step' && P.leap < (P.how === 'duck' ? .55 : .9) ? .2 : sikt() ? 1 : 0, Math.min(1, dt * (P.how === 'duck' && P.leap > 0 ? 7 : 12)));
  P.co = lerp(P.co || 0, P.leap > 0 && P.how === 'duck' && (P.ramT > 0 || P.leap < .7) && !sikt() ? P.glid?.sid !== undefined ? 0 : P.cy : 0, Math.min(1, dt * 7));
  {
    const g = P.leap > 0 && P.glid && !P.glid.small && P.glid, q = W.sikt.value;
    q.set(P.p.x, P.p.y + 1.1 + (P.hop || 0), P.p.z, lerp(q.w, g && P.leapAt && (P.leapAt.mini || P.leapAt.boss) ? 3 : 0, Math.min(1, dt * 9)));
  } const yaw = P.yaw + P.co, cy = Math.cos(yaw), sy = Math.sin(yaw), pt = lerp(P.pitch, -.13, rm), cp = Math.cos(pt), wide = (G.wide = Math.max(0, (G.wide || 0) - dt / 1.5)) && Math.min(1, G.wide * 2.2) * (1 - P.aim), near = P.near = lerp(P.near || 0, P.eat && P.eat < .85 ? speed < 1 ? 1 : .35 : 0, Math.min(1, dt * 6)), D0 = lerp(P.kb = lerp(P.kb ?? 5, P.spark ? 5.6 : P.slide ? 4.4 : P.crouch ? 4 : P.lock?.boss ? 6.4 : lerp(5, 6.4, G.big || 0), Math.min(1, dt * 7)), 2.7, P.aim) * (1 - .42 * near) * (1 - .93 * (G.kikar = P.gun === 'studsare' && G.aiming && !(P.rel > 0) ? clamp((P.aim - .55) / .4, 0, 1) * (P.kik = clamp((P.kik ?? G.set.kik) + (G.set.kik ? dt : -dt) * 7, 0, 1)) : (P.kik = G.set.kik, 0))) + 4 * wide, sh = lerp(P.sh = lerp(P.sh ?? .45, P.lock ? 1.15 : .45, Math.min(1, dt * 8)), .95, P.aim) * (1 - G.kikar) + wide * .9, pv = $V(P.p.x, P.p.y + (P.ch = lerp(P.ch || 0, P.jump ? P.hop * .55 + Math.max(0, P.hop - 2.6) * .45 /* high up along a wall it goes all the way with him */ + ((P.jump.down ?? P.jump.g ?? -99) - P.p.y > FALL ? clamp(P.hop - .8, 0, 1.8) * .45 : 0) : P.leap > 0 && P.glid?.k === 'surf' ? P.hop * .4 : P.leap > 0 && (P.glid?.k === 'arm' || P.glid?.k === 'horn') ? P.hop * .5 : 0, Math.min(1, dt * 10))) + lerp(1.72, 1.62, P.aim) - Math.max(P.r.cr || 0, (P.r.sl || 0) * 1.5) * .45, P.p.z);
  let f = rayWalls(pv.x, pv.y, pv.z, pv.x + cy * (sh + .3), pv.y, pv.z - sy * (sh + .3), true);
  const s2 = Math.max(0, sh * f - .02);
  pv.x += cy * s2;
  pv.z -= sy * s2;
  const ty = $V(sy * cp, -Math.sin(pt), cy * cp);
  let D = D0;
  const need = rm > .01 ? bada(pv, ty, cy, sy, rm) : 0;
  D = lerp(D, need, rm);
  f = rayWalls(pv.x, pv.y, pv.z, pv.x + ty.x * (D + .4), pv.y + ty.y * (D + .4), pv.z + ty.z * (D + .4), true);
  const want = Math.max(.5, Math.min((D + .4) * f - .4, P.room && ty.y > .02 ? (headroom(P.room) + (P.room.y0 || 0) - .22 - pv.y) / ty.y : 99, P.room?.logo === 'tju' ? tjuFri(pv, ty, 12) : 99)); /* never up through the ceiling of a shop */ /* a corner soon to come between them: the camera is on its way in before it is there, instead of leaping a metre in one picture */
  if (rm > .01) { P.dist = want < P.dist ? want : lerp(P.dist, want, Math.min(1, dt * 7)); P.kv = 0; P.kh = 0; }
  else if (dt > 0) { /* a corner on its way in between them: the camera is moving in before it is there, stays a moment and glides out again, instead of leaping a metre in one picture */
    const turn = clamp(angd(P.camyaw ?? yaw, yaw) / dt, -4, 4), d0 = Math.min(P.kr ?? 1, 1) * D, mx = clamp((P.p.x - bx) / dt, -12, 12), mz = clamp((P.p.z - bz) / dt, -12, 12); let need = 0;
    if (!P.room && want > 1 && d0 > 1) for (const T of [.12, .2]) {
      const vx = mx * T, vz = mz * T, k = Math.max(0, rayWalls(pv.x, pv.y, pv.z, pv.x + vx * 1.2, pv.y, pv.z + vz * 1.2, true) - .1), x = pv.x + vx * k, z = pv.z + vz * k, u = Math.sin(yaw + turn * T) * cp, v = Math.cos(yaw + turn * T) * cp,
        s = clamp((D + .4) * rayWalls(x, pv.y, z, x + u * (D + .4), pv.y + ty.y * (D + .4), z + v * (D + .4), true) - .4, .5, want);
      if (s < d0 - .02) need = Math.max(need, (d0 - s) / T);
    }
    P.kh = need > 0 ? .3 : (P.kh || 0) - dt;
    P.kv = (P.kv || 0) + clamp((need > 0 ? -need * 1.15 : P.kh > 0 ? 0 : clamp((want - d0) * 5, 0, 9)) - (P.kv || 0), -110 * dt, 60 * dt);
    if (P.kv < 0 && need <= 0) P.kv = lerp(P.kv, 0, Math.min(1, dt * 20));
    let e = d0 + P.kv * dt;
    if (e > want) { if (d0 - want > .02) P.kh = .3; e = want; P.kv = Math.max(-6, Math.min(0, (e - d0) / dt)) * .3; }
    P.dist = Math.max(Math.min(.5, want), e);
  }
  P.kr = P.dist / D; P.camyaw = yaw;
  P.high = lerp(P.high || 0, wide * (1 - rm), Math.min(1, dt * 7));
  cam.position.copy(pv).addScaledVector(ty, P.dist);
  cam.position.y = Math.max(cam.position.y, groundY(cam.position.x, cam.position.z, P.p.y) + .25) + P.high * 1.9;
  shake = Math.max(0, shake - dt * 1.6);
  cam.position.x += (R() - .5) * shake * .25;
  cam.position.y += (R() - .5) * shake * .25;
  cam.rotation.set(pt - P.high * .16, yaw, 0, 'YXZ');
  const fv0 = lerp(P.leap > 0 && P.leap < .55 && P.how === 'duck' ? 56 : P.slide ? 72 : P.spark ? 62 + 14 * clamp(P.spark.v / TOPP, 0, 1) : sprint ? 67 : 62, P.gun === 'pilbage' ? 50 - 9 * (P.draw || 0) : P.gun === 'studsare' ? lerp(46, 13, G.kikar) : 46, P.aim) - 13 * (1 - (G.sakta ?? 1)) - 7 * (G.hv || 0) - 6 * (G.slag = Math.max(0, (G.slag || 0) - dt * 3.5)), fv = lerp(fv0, clamp(114.6 * Math.atan(.6 * Math.max(1, need / Math.max(1, P.dist))), 62, 82) - 3 * G.slag, rm); /* no room to go back: a wider picture instead */ if (Math.abs(cam.fov - fv) > .1) { cam.fov = lerp(cam.fov, fv, Math.min(1, dt * 9)); cam.updateProjectionMatrix(); } {
    const q = storeZone(P.p.x, P.p.z, P.p.y);
    if (q) cam.position.y = Math.min(cam.position.y, storeCeil(q, P.p.x, P.p.z) - .25, q === 'coop' ? storeCeil(q, cam.position.x, cam.position.z) - .25 : 9);
    else {
      const h = ceilAt(P.p.x, P.p.z, P.p.y), h2 = ceilAt(cam.position.x, cam.position.z, P.p.y);
      if (h !== null || (h2 !== null && P.p.y < -1.8)) cam.position.y = Math.min(cam.position.y, Math.min(h ?? 99, h2 ?? 99) - .22);
    }
    if (P.roof) cam.position.y = Math.max(cam.position.y, P.p.y + .3, (roofAt(cam.position.x, cam.position.z, P.p.y + .3) ?? -99) + .3); /* looking up he does not see in through the tar */
    if (P.room) cam.position.y = Math.min(cam.position.y, (P.room.y0 || 0) + (P.room.flat || P.room.logo === 'bio' ? headroom(P.room) - .22 : 2.68));
  } P.r.root.visible = P.dist > .9 && !(G.kikar > .5);
  // the nearest thing to interact with
  let best = 2.6;
  G.near = null;
  if (act) for (const i of inter) {
    if ((i.if && !i.if()) || Math.abs(i.y - P.p.y) > 2.6) continue;
    const d = Math.hypot(i.x - P.p.x, i.z - P.p.z);
    if (d < (i.r || 2.4) && d < best) { best = d; G.near = i; }
  }
  if (act && !G.aiming) G.near = sore() || G.near;
  if (act && !G.aiming && !P.roll && !P.swing) { const e = prey(); if (e) G.near = { label: 'Fäll tyst', fn: () => grab(e) }; }
  lagg(); if (P.spark) G.near = P.spark.t < 3 && act ? { label: 'Kliv av', fn: avSpark } : null; else if (act && !G.aiming && !P.jump && !P.roof && !P.room && calmed()) G.near ||= narSpark();
}

// ------------------------------------------------------------------ enemies
// how fast people were in life still shows: old-timers shuffle, the young nearly run
const GAIT = { 0: 1.3, 1: 1.2, 2: 1.12, tant: .85, gubbe: .92, bygg: 1.05, kontor: 1.2, sjal: 1.15, mamma: 1.35, ung: 1.5, coop: 1.15, coop2: 1.3, hemkop: 1.2, sl: 1.1, apotek: 1.15, apotek2: 1.3, ...PACE };
export const KIND = { galt: { hp: 190, sp: 4.6, rad: 1, h: 2, rng: 3.2, dmg: 4, wind: .95, view: 26, sc: 1, mini: 'VILDSVINET' }, grannfru: { hp: 180, sp: 4.1, rad: .6, h: 2.55, rng: 3.1, dmg: 4, wind: .8, view: 20, sc: 1.42, mini: 'GRANNFRUN' }, lopare: { hp: 4, sp: 7, rad: .36, h: 1.72, rng: 2.6, dmg: 1, wind: .32, view: 30 }, jatte: { hp: 28, sp: 2.9, rad: .7, h: 2.55, rng: 2.5, dmg: 4, wind: .85, view: 24, sc: 1.42 }, polis: { hp: 200, sp: 3.4, rad: .95, h: 3.45, rng: 3.3, dmg: 4, wind: .75, view: 26, sc: 1.95, mini: 'POLISEN' }, mas: { hp: 2, sp: 9, rad: .5, h: .7, rng: 1, dmg: 1, wind: .75, view: 20 }, gast: { hp: 6, sp: 3.7, rad: .4, h: 1.75, rng: 1.75, dmg: 2, wind: .55, view: 21 }, skytt: { hp: 5, sp: 2.8, rad: .4, h: 1.8, rng: 23, dmg: 2, wind: .95, view: 32, gun: 1 }, hund: { hp: 4, sp: 7.6, rad: .42, h: 1.05, rng: 2.5, dmg: 1, wind: .32, view: 25 }, ra: { hp: 190, sp: 3.9, rad: .95, h: 4.2, rng: 4.2, dmg: 3, wind: .7, view: 28, sc: 2.24, mini: 'SKOGSRÅET' }, skrik: { hp: 4, sp: 4.9, rad: .36, h: 1.7, rng: 1.7, dmg: 1, wind: .5, view: 28 }, blind: { hp: 12, sp: 5.4, rad: .46, h: 1.95, rng: 2, dmg: 4, wind: .5, view: 20 }, chef: { hp: 60, sp: 4.4, rad: .46, h: 2.2, rng: 2.2, dmg: 4, wind: .6, view: 22, sc: 1.24, mini: 'BUTIKSCHEFEN' }, vagnvakt: { hp: 170, sp: 4.9, rad: .85, h: 3.05, rng: 3.6, dmg: 4, wind: .7, view: 24, sc: 1.72, mini: 'VAGNVAKTEN' }, styrelsen: { hp: 190, sp: 4, rad: 1.2, h: 3.7, rng: 3.7, dmg: 4, wind: .8, view: 16, sc: 2.05, mini: 'STYRELSEN' }, stins: { hp: 260, sp: 4.2, rad: 1.05, h: 4.5, rng: 4.6, dmg: 4, wind: .85, view: 90, sc: 2.35, boss: 1 }, ...SORTER };
// the body of one of them with what he carries, and nothing more: spawn() puts somebody in it, tips.js only shows it
export function bodyOf(kind, o = {}) {
  const r = MAKE[kind] ? figure(kind, MAKE[kind]) : kind === 'vagnvakt' ? figure(kind, vagnvakt) : kind === 'galt' ? figure(kind, galt) : kind === 'grannfru' ? figure(kind, grannfru) : kind === 'styrelsen' ? figure(kind, styrelsen) : kind === 'stins' ? stins() : kind === 'hund' ? figure('hund', dog) : kind === 'mas' ? figure('mas', gull) : kind === 'gast' ? (n => figure('gast' + n, () => n < 3 ? armed(SKINS.gast[n], weapon.cleaver, 1.2) : human(SKINS.gast[n])))(o.skin ?? (R() * SKINS.gast.length | 0)) : figure(kind, () => kind === 'skytt' ? armed(SKINS.skytt, weapon.rifle, 1.5) : kind === 'polis' ? armed(SKINS.polis, weapon.baton, 1.2) : kind === 'chef' ? armed(chefen(), weapon.cleaver, 1.2) : human(SKINS[kind]));
  if (kind === 'stins') { const w = weapon.spade(); w.rotation.x = .9; r.hand.add(w); r.staff = w; r.handL.add(weapon.lantern()); }
  if (kind === 'polis' && !r.sign) {
    r.sign = W.sign(0, 0, 0, Math.PI, .62, 'POLIS', { bg: '#e4f030', fg: '#0c1020', font: 'bold 60px Arial', em: .5 });
    r.sign.position.set(0, .02, -.06);
    r.back.add(r.sign);
  }
  return r;
}
function spawn(kind, x, z, o = {}) {
  [x, z] = o.raw ? [x, z] : place(x, z, .9);
  const k = KIND[kind], r = bodyOf(kind, o);
  const e = { kind, ...k, max: k.hp, r, p: $V(x, groundY(x, z, o.y), z), home: $V(x, groundY(x, z, o.y), z), a: R() * 6, st: 'idle', t: R() * 4, det: 0, lost: 0, cd: 0, v: $V(), sp: k.sp * (.88 + R() * .24), kb: $V(), ...o };
  if (kind === 'gast') { const n = +r.key.slice(4); e.gang = gait(n < 3 ? '' : DEAD[n - 3], o.spot?.id || '' + enemies.length); }
  if (kind === 'gast') e.sp *= GAIT[+r.key.slice(4) < 3 ? r.key.slice(4) : DEAD[r.key.slice(4) - 3]] || 1;
  scene.add(r.root);
  r.root.position.copy(e.p);
  if (SORTER[kind]) born(e);
  enemies.push(e);
  return e;
}
const armed = (skin, w, a) => { const r = skin.root ? skin : human(skin), g = w(); g.rotation.x = a; r.hand.add(g); return r; };
const PACK = [ // hand-placed around the real places
  ['gast', -143, 2], ['gast', -158, -4], ['gast', -174, 3], ['gast', -120, -46], ['gast', -104, -36], ['gast', -90, -66], ['gast', -112, -96], ['skytt', -128, -78], ['gast', -40, -36], ['gast', -8, -50], ['gast', 14, 74], ['gast', 40, 96], ['gast', 12, -52], ['gast', 30, -36], ['skytt', 48, -20], ['gast', 62, -4], ['gast', 78, 14], ['hund', 90, 24], ['gast', 26, -22],
  ['skytt', 118, 200], ['skytt', 136, 236], ['skytt', 108, 238], ['gast', 104, 212], ['gast', 126, 226], ['gast', 92, 190], ['hund', 84, 224], ['gast', 60, 150], ['gast', 78, 128], ['hund', 178, 14], ['hund', 184, 26], ['hund', 192, 20], ['gast', 170, 40], ['skytt', 196, -24], ['gast', 140, -52], ['gast', 112, -150], ['gast', 178, -116], ['skytt', 84, -106],
  ['hund', 86, -160], ['hund', 140, -170], ['gast', 74, -190], ['hund', 60, -214], ['gast', 40, -160], ['gast', 0, -164], ['skytt', -28, -148], ['gast', -56, -130], ['hund', -120, -210], ['gast', -96, -196], ['gast', 22, 222], ['hund', 6, 236], ['hund', -14, 226], ['gast', -38, 118], ['gast', -58, 92], ['skytt', -30, 146], ['gast', -90, 90], ['hund', -120, 120], ['hund', -108, 160], ['gast', -190, 60], ['gast', -212, 0], ['skytt', -206, -60], ['gast', -196, -100], ['gast', 220, 70], ['hund', 210, 110]];
// places where they stand packed: x, z, radius, count, dogs, riflemen
const HORDES = [[36, -40, 17, 15, 1, 1], [-104, -66, 14, 11, 0, 1], [22, 112, 20, 15, 2, 1], [104, 92, 16, 11, 0, 1], [122, 222, 17, 9, 1, 0], [102, -176, 20, 13, 2, 1], [66, -112, 13, 11, 1, 0]];
const INDOORS = [['gast', 21, 11], ['gast', 6, 22], ['gast', 32.5, 22], ['gast', 36.5, 38], ['gast', 29, 47.6], ['gast', 47, 15], ['gast', 57, 20], ['gast', 61, 33], ['gast', 69, 22], ['gast', 73, 34], ['gast', 77, 13], ['gast', 82, 28], ['gast', 56, 28.5]];
// every enemy has a fixed place and a stable id; figures only exist near the player
const SPOTS = G.spots = [];
function mkSpots() {
  const r = rng(1954), put = (id, kind, x, z, raw) => {
    const out = !raw && !inside(x, z), look = r() * 3 | 0;
    if (out) return; /* beyond the fence */ if (!raw) [x, z] = place(x, z, .9);
    if (!inside(x, z)) return;
    SPOTS.push({ id, kind, x, z, zone: storeZone(x, z), y: raw === 'low' ? -4.6 : raw === 'gang' ? -4 : raw === 'gh' ? DEEP : 0, skin: look, e: null });
  };
  PACK.forEach(([k, x, z], i) => put('p' + i, k, x, z));
  HORDES.forEach(([x, z, R0, n, h, s], j) => { for (let i = 0; i < n; i++) {
    const a = r() * TAU, l = Math.sqrt(r()) * R0;
    put(`h${j}_${i}`, i < h ? 'hund' : i < h + s ? 'skytt' : 'gast', x + Math.cos(a) * l, z + Math.sin(a) * l);
  } });
  metroSpots.forEach(([t, s], i) => put('t' + i, i === 7 || i === 10 ? 'skytt' : 'gast', ...trenchWorld(t, s), 'low'));
  INDOORS.forEach(([k, u, v], i) => put('b' + i, k, ...storeWorld(u, v), 1));
  put('ra', 'ra', 134, -192);
  [[44, -30], [30, 104], [98, 98], [114, 216], [96, -166], [-98, -58], [-44, 100]].forEach(([x, z], i) => put('s' + i, 'skrik', x, z));
  [[-22, -30], [70, -100], [10, 90], [168, -122], [-140, 30], [124, -178]].forEach(([x, z], i) => put('n' + i, 'blind', x, z));
  [[6, 4.4], [24.5, 2.4], [27.5, 5]].forEach(([u, n], i) => put('v' + i, 'gast', ...stairWorld(u, n), 1));
  [[29, 47], [36, 56], [27, -92]].forEach(([x, z], i) => put('a' + i, 'gast', x, z));
  [[-62, -44], [48, -28], [30, -14], [70, 16], [16, 84], [100, 84], [116, 230], [66, -122], [90, -180], [-108, -58], [-44, 108], [160, 60]].forEach(([x, z], i) => put('l' + i, 'lopare', x, z));
  [[52, 6], [88, -6]].forEach(([t, s], i) => put('lt' + i, 'lopare', ...trenchWorld(t, s), 'low'));
  [[58, -88], [112, 212], [22, 66], [-118, -92], [102, -152]].forEach(([x, z], i) => put('j' + i, 'jatte', x, z));
  // gulls are rare: one at a time, far apart and never near the square where you start
  [[114, 212], [104, -186], [190, 20], [-114, -90], [-90, 150]].forEach(([x, z], i) => put('g' + i, 'mas', x, z, 1));
  [['gast', 31.5, 12.6], ['gast', 40.4, 30], ['blind', 28.7, 38]].forEach(([k, u, v], i) => put('bh' + i, k, ...storeWorld(u, v), 1));
  [['gast', 13, -41], ['blind', 20, -39], ['gast', 76, -24], ['gast', 90, -40]].forEach(([k, t, s], i) => put('kt' + i, k, ...trenchWorld(t, s), 'gang'));
  [[33, 6], [100, -6]].forEach(([t, s], i) => put('nt' + i, 'blind', ...trenchWorld(t, s), 'low'));
  [[65, 27.2], [77, 40.5], [36.5, 25]].forEach(([u, v], i) => put('nb' + i, 'blind', ...storeWorld(u, v), 1));
  put('polis', 'polis', -11, 89);
  [['gast', 49, .5], ['gast', 56, 2.4], ['blind', 60, -.4], ['gast', 40, 2]].forEach(([k, t, s], i) => put('u' + i, k, ...gangWorld(t, s), 'gang'));
  if (OPEN) {
    [['gast', 20, 8], ['blind', 47, 8.4], ['gast', 62, 7.6], ['blind', 82, 8.2]].forEach(([k, u, v], i) => put('sg' + i, k, ...garWorld(u, v), 1));
    [['gast', 74, 20], ['blind', 92, 32], ['gast', 76, 33]].forEach(([k, u, v], i) => put('sh' + i, k, ...garWorld(u, v), 'gh'));
  }
  {
    const q = rng(2026);
    FLOCKS.forEach(([x, z, n, ...odd], j) => { for (let i = 0; i < n + odd.length; i++) {
      const a = i * 2.4 + q(), l = 1.2 + Math.sqrt(i) * 1.7 + q();
      put(`k${j}_${i}`, i < n ? 'gast' : odd[i - n], x + Math.cos(a) * l, z + Math.sin(a) * l);
    } });
  } { const [x, z] = W.willys.home; put('vagnvakt', 'vagnvakt', x, z); } HALL_DEAD.forEach(([k, x, z], i) => put('hw' + i, k, x, z, 1));
  for (const k in HEM) HEM[k].forEach(([x, z, y], i) => put(k + i, k, ...(k === 'plank' ? trenchWorld(x, z) : k === 'kassa' ? storeWorld(x, z) : [x, z]), y === 'low' ? 'low' : 1));
  put('styrelsen', 'styrelsen', -121.6, 69.4);
  put('grannfru', 'grannfru', ...frunHome(), 1);
  put('galt', 'galt', -104, -136, 1); // last, so that everybody else keeps his place and looks
}
const dress = () => themes(SPOTS, G.polisAt);
export const unspawn = e => drop_(e);
function drop_(e) {
  dropLoot(e);
  scene.remove(e.r.root);
  retire(e.r);
  if (e.spot) e.spot.e = null;
  const i = enemies.indexOf(e);
  if (i >= 0) enemies.splice(i, 1);
  if (P.lock === e) P.lock = null;
}
// the dead lie where they fell for a minute and then sink into the ground. They stay dead: S.dead keeps x, z, turn, y and the time it happened, and a place with an entry there never gets anybody new
const BODY = 30, SINK = 3, stamp = e => [+e.p.x.toFixed(1), +e.p.z.toFixed(1), +e.a.toFixed(2), +e.p.y.toFixed(1), Math.round(e.died ??= G.stats.time)];
function stream(all) {
  const t = vak(), deep = zoneOf(P.p) === 'coop';
  let n = all ? 1e9 : 3;
  for (let i = enemies.length - 1; i >= 0; i--) { const e = enemies[i]; if (e.spot && Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) > 96) drop_(e); }
  if (boss || G.hunt) return; for (const s of SPOTS) { if (s.e || n <= 0) continue; const c = S.dead[s.id], gone = c && !(G.stats.time - c[4] < BODY), d = gone ? 1e9 : Math.hypot((c ? c[0] : s.x) - P.p.x, (c ? c[1] : s.z) - P.p.z); if (d > (s.zone ? 55 : c ? 62 : 80) || (deep && !s.zone) || (!c && (Math.hypot(s.x - t.x, s.z - t.z) < 14 || hemfrid(s)))) continue; n--;
    const e = s.e = spawn(s.kind, c ? c[0] : s.x, c ? c[1] : s.z, { raw: 1, y: c ? c[3] ?? 0 : s.y, spot: s, skin: s.skin, zone: s.zone }); if (c) { if (SORTER[s.kind]) risen(e); e.st = 'dead'; e.t = 9; e.died = c[4]; e.a = c[2]; e.r.root.rotation.y = e.a; for (let i = 0; i < 4; i++) animate(e.r, { speed: 0, dt: 1, dead: 1 }); freeze(e); } else if (s.kind === 'styrelsen') gomma(e); else if (s.kind === 'grannfru') gomFru(e); else if (s.kind === 'galt') gomGalt(e); else if (s.kind === 'mas') { e.p.y = 9 + R(); e.r.root.position.y = e.p.y; } }
}
function freeze(e) {
  e.frozen = true;
  flash(e.r, 0);
  if (e.r.mesh) e.r.mesh.castShadow = false;
  if (e.spot) S.dead[e.spot.id] = stamp(e);
  else {
    const l = enemies.filter(o => o.frozen && !o.spot);
    if (l.length > 14) l[0].died = Math.min(l[0].died, G.stats.time - BODY);
  } /* those a boss calls in can be many: then the first ones go sooner */
}
function rot(e) { const t = G.stats.time - e.died - BODY; if (t > SINK) drop_(e); else if (t > 0) e.r.root.position.y = e.p.y - t * .4; }
export function spawnAll() {
  endDuel();
  avSpark('bort');
  clearLosa();
  clearPlates();
  calmVagnar();
  hemBilar();
  nyPort(S.dead.styrelsen);
  nyFrun();
  slut();
  clearScene();
  forget();
  clearWave();
  clearReload();
  clearBow();
  hold.out = hold.wait = P.prop = 0;
  Object.assign(G, { jag, bli, kjol, ut, startHunt, hold, loose, wave, startWave, hidden });
  endChef();
  clearLures();
  for (const e of [...enemies]) drop_(e);
  for (const s of shots) scene.remove(s.m);
  shots.length = 0;
  for (const q of ROOMS) if (q.broken) mend(q);
  endBoss();
  stream(true);
}
// some of the perfect dodges hit back: n is how many hundredths of his health it takes
export function stick(e, n) {
  if (!e || e.st === 'dead' || (e.gom && e.gom === 10)) return;
  hurtE(e, e.max * n / 100, P.p, false, 'stick');
  hitstop = Math.max(hitstop, .06);
  shake = Math.max(shake, .3);
  burst($V(lerp(e.p.x, P.p.x, .4), P.p.y + (P.hop || 0) + .9, lerp(e.p.z, P.p.z, .4)), 14, BLOOD, 5, .09, 3, .7, 8);
  sfx('hit');
  sar(e, n);
}
// what he does to them in the middle of a dodge is seen on them: it sprays, bits of bone fly, the body gives way, and they bleed on the ground for a while
function sar(e, n) {
  if (e.st === 'dead' || e.gom) return;
  const k = Math.min(1.6, .6 + n * .3), a = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z), y = clamp(P.p.y + (P.hop || 0) + .9, e.p.y + .6, e.p.y + e.h * .85),
    p = $V(e.p.x - Math.sin(a) * e.rad * .7, y, e.p.z - Math.cos(a) * e.rad * .7);
  burst(p, 20 * k | 0, BLOOD, 6.5 * k, .13, 5, .9, 13);
  burst(p, 7 * k | 0, BONE, 6, .08, 5, .9, 13);
  if (raRow(e)) jolt(e, P.p, 2 + n, 'stick');
  e.blod = Math.max(e.blod || 0, .9 + n * .3);
  sfx('bones');
  G.slag = Math.max(G.slag || 0, .5);
}
function updBlod(dt) { for (const e of enemies) if (e.blod > 0) {
  const was = e.blod;
  e.blod -= dt;
  if (e.st === 'dead') { e.blod = 0; continue; }
  const a = R() * 6.28;
  if (R() < dt * 34) burst($V(e.p.x + Math.sin(a) * e.rad * .5, e.p.y + e.h * (.55 + R() * .2), e.p.z + Math.cos(a) * e.rad * .5), 1, BLOOD, 1.4, .11, 1, .8, 12);
  if ((was / .45 | 0) !== (e.blod / .45 | 0)) decal(e.p.x + Math.sin(a) * e.rad, e.p.y, e.p.z + Math.cos(a) * e.rad, .16 + R() * .2);
} }
export function alertE(e) {
  e.st = 'chase';
  e.lost = 0;
  if (!e.boss) {
    const d = e.p.distanceTo(P.p);
    sfx(e.kind === 'hund' ? 'growl' : e.kind === 'ra' || e.kind === 'chef' || e.kind === 'polis' || e.kind === 'vagnvakt' || e.kind === 'styrelsen' || e.kind === 'grannfru' ? 'roar' : e.kind === 'galt' ? 'gaRoar' : e.kind === 'mas' ? 'gull' : e.kind === 'jatte' ? 'growl' : 'groan', d * .6);
    if (e.kind === 'skrik') e.scr = 0;
    sfx('alert', d);
    for (const o of enemies) if (o !== e && o.st === 'idle' && !o.lurk && o.p.distanceTo(e.p) < 7 && !thick(o.p, e.p)) { o.st = 'chase'; o.lost = 0; o.det = 1; }
  }
}
function hurtE(e, d, from, crit, by) {
  if (e.gom) return e.gom === 10 ? sistaSlag(e, by) : undefined; // still behind his door
  if (e.st === 'dead' || (e.dying && !e.said) || (e.boss && (!boss || boss.intro > 0))) return;
  if ((e.kind === 'skold' && shielded(e, from, by)) || basket(e, from, by, crit)) return;
  if (by !== 'rush' && by !== 'shot' && !enemies.some(q => q !== e && q.p === from)) e.arg = G.t + 9; /* he hits back, see respekt.js */ if (e.foe) mine(e);
  if (by === 'stick') { /* in the middle of a dodge: just so much, however he stands */ } else if (e.boss && boss.stage === 2) { const k = meets(e, boss, by); if (!k) return; d *= k; } else {
    if (e.kneel > 0) d *= 2;
    else if (e.open > 0) d *= 1.5;
    else if (e.andas > 0) d *= 1.2;
    else if (by === 'gun' && (e.boss || (e.mini && e.kind !== 'chef' && e.st !== 'idle'))) {
      d *= .5;
      burst(e.p.clone().setY(e.p.y + e.h * .7), 6, [2.4, 2.2, 1.8], 5, .03, 2, .25, 6);
    } /* bullets bite when he stands open */ if (e.kind === 'chef' && by !== 'grab' && e.st !== 'idle' && e.st !== 'stun') d *= .3;
  }
  e.hp -= d;
  if (raRow(e)) jolt(e, from, d, by);
  scored(e, by);
  if (P.slide > 0 && by === 'gun') can('glid');
  if (e.boss || e.mini) e.struck = (e.struck || 0) + 1;
  if (e.boss && boss.stage === 1 && e.hp <= e.max / 2) { e.hp = e.max / 2; return alone(e); }
  e.fl = 1;
  e.bar = 4;
  const y = e.p.y + e.h * (crit ? .85 : .6), pt = e.p.clone().setY(y);
  burst(pt, crit ? 22 : 11, BLOOD, crit ? 6 : 4);
  burst(pt, 5, BONE, 4, .07);
  sfx('hit', e.p.distanceTo(P.p) * .3);
  const v = e.p.clone().sub(from).setY(0).normalize();
  if (!e.boss) e.kb.addScaledVector(v, (e.mini ? 2 : 6) * (by === 'bat' ? mele().kb : .6));
  if (by !== 'shot' && by !== 'rush') G.hitm = 1;
  if (e.hp <= 0 && (reser(e) || lastWords(e))) return;
  if (e.hp <= 0) {
    if (e.kind === 'mas') { burst(pt, 26, '#d8d8d0', 5, .1, 3, 1.3, 3); if (dropLoot(e)) drop('korv', e.p); }
    e.st = 'dead';
    e.t = 0;
    if (SORTER[e.kind]) fell(e);
    sfx('bones', e.p.distanceTo(P.p) * .4);
    G.stats.kills++;
    e.died = G.stats.time;
    if (e.spot) { S.dead[e.spot.id] = stamp(e); G.save(); }
    decal(e.p.x, e.p.y, e.p.z, .5 + R() * .5);
    if (P.lock === e) P.lock = null;
    if (e.boss || e.mini) beaten(e.kind);
    if (e.boss) return win();
    const n = e.mini ? 12 : 1 + (R() * 3 | 0);
    for (let i = 0; i < n; i++) drop('kr', e.p);
    if (hasGun() && R() < (e.kind === 'skytt' ? .9 : .38)) drop(S.q.studsare && R() < .14 ? 'kula' : S.q.magnum && R() < .16 ? 'grov' : S.q.spikpistol && R() < .3 ? 'spikar' : (S.q.shotgun || S.q.halvauto) && R() < .35 ? 'shells' : 'ammo', e.p);
    else if (R() < .13) drop('korv', e.p);
    if (e.kind === 'ra' || e.kind === 'polis' || e.kind === 'vagnvakt' || e.kind === 'styrelsen' || e.kind === 'grannfru' || e.kind === 'galt') { S.q[e.kind] = 1; P.hp = S.hpMax; sfx('secret'); }
    for (const k in LOOTS) if (LOOTS[k].from === e.kind && !S.q[k]) dropSpecial(k, e.p.clone(), SPECIAL[k]);
    if (e.kind === 'chef') chefDead();
    if (e.mini) {
      let i = 0;
      for (const q of picks) if (q.special ? LOOTS[q.k]?.from === e.kind : !q.t) {
        q.mine = q.t + (q.special ? .3 + i++ * 1.2 : .3 + R() * .5);
        q.m.visible = false;
      }
    } /* what a boss had is yours at once: nothing is seen to fall */ return;
  }
  if (e.kind === 'styrelsen') { if (crit) skalle(e); if (e.st === 'dead') return; }
  if (e.mini && by !== 'shot' && by !== 'rush') announce(e, true); /* hit from far off he makes his entrance at once */ if (e.st === 'idle' && !e.own) alertE(e);
  e.det = 1;
  if (!e.boss && (!e.mini || (crit && R() < .5 && e.st !== 'wind' && e.st !== 'swing')) && e.st !== 'stun' && e.kind !== 'polis' && e.kind !== 'vagnvakt' && e.kind !== 'styrelsen' && e.kind !== 'grannfru' && e.kind !== 'galt' && (e.kind !== 'jatte' || d > 9)) { e.st = 'stun'; e.t = .38; }
}
export function shoot(e, tx, ty, tz) {
  const safe = P.beat === e; if (safe) { P.from ||= P.p.clone(); /* over him with a leap before he has ever dodged anything */ const a = Math.atan2(P.from.x - e.p.x, P.from.z - e.p.z), k = R() < .5 ? -.9 : .9; tx = P.from.x + Math.cos(a) * k; tz = P.from.z - Math.sin(a) * k; } const o = $V(e.p.x + Math.sin(e.a) * .9, e.p.y + 1.35, e.p.z + Math.cos(e.a) * .9), m = new THREE.Mesh(box, shotMat); m.scale.set(.09, .09, .55); m.position.copy(o); const d = $V(tx, ty, tz).sub(o).normalize(); m.lookAt(o.clone().add(d)); scene.add(m); shots.push({ m, p: m.position, d, sp: 27, t: 3, dmg: e.dmg, by: e, safe }); sfx('rifle', e.p.distanceTo(P.p) * .7); burst(o, 5, '#ff9040', 2, .06, 1, .15, 0); }
const shotMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1, .3) });
let frame = 0, streamT = 0, beat = 0; const R_ = R;
// ways between the street, the hall and the two shops: from, to, u, v, direction
const way = (f, a, b, u, v, du, dv) => { const p = f(u, v), q = f(u + du, v + dv); return [a, b, ...p, q[0] - p[0], q[1] - p[1]]; };
const WAYS = [['out', 'hall', 5.8, 0, 0, 1], ['hall', 'hemkop', 23, 7.3, 1, 0], ['hall', 'hemkop', 23, 27, 1, 0], ['hall', 'ramp', 15, 9, 0, 1], ['ramp', 'down', 18.5, 29.5, 1, 0], ['ramp', 'down', 11.5, 29.5, -1, 0], ['ramp', 'down', 15, 34, 0, 1], ['down', 'coop', 24, 29.9, 1, 0], ['down', 'pass', 7.5, 38.55, -1, 0], ['hall', 'out', 11.5, 50.4, 0, 1]].map(w => way(storeWorld, ...w)).concat([['out', 'mhall', -30.2, 0, 1, 0], ['mhall', 'out', 9.3, 0, 1, 0], ['out', 'mgw', -10.4, -32.15, 0, 1], ['mgw', 'mhall', -10.4, -3.6, 0, 1], ['out', 'mge', -10.4, 26.6, 0, -1], ['mge', 'mhall', -10.4, 3.6, 0, -1], ['mhall', 'mr', ...LANES.mr], ['mhall', 'ml', ...LANES.ml], ['mr', 'mlow', 3.9, 6.2, 1, 0], ['ml', 'mlow', 3.9, -6.2, 1, 0]].map(w => way(trenchWorld, ...w)), gangWays.map(w => way(gangWorld, ...w)), garWays.map(w => way(garWorld, ...w)), korWays.map(w => way(trenchWorld, ...w)), hallWays.map(w => way((x, z) => [x, z], ...w)), kolWays.map(w => way((x, z) => [x, z], ...w)));
for (const w of WAYS) if (w[1] === 'mr' || w[1] === 'ml' || w[0] === 'gst' || w[1] === 'gst' || w[1] === 'gar' || w[1] === 'gr' || w[1] === 'gh') w.line = [1.2, .35, 1];
else if (w[0] === 'out' && w[1] === 'hall') w.line = [1.4, 2.2, 1];
else if (w[1] === 'mlow') w.line = [8.5, 4.2, 0]; // narrow: line up this far in front, unless already past, both ways
// is a closed door between this one and the player?
const cut = e => { const a = P.room || null, b = e.room || null; return a !== b && !(a || b).broken; };
function bang(e, d) {
  const R = P.room;
  e.bt = 1 + R_() * 1.1;
  e.ba = .38;
  R.shake = .3;
  sfx('bang', d * .5);
  if (e.see && (R.hp -= e.kind === 'jatte' || e.kind === 'polis' || e.kind === 'vagnvakt' || e.kind === 'styrelsen' || e.kind === 'grannfru' || e.kind === 'galt' ? 3 : 1) <= 0) {
    R.broken = true;
    R.seg.on = false;
    sfx('glass');
    sfx('thud');
    shake = .4;
    burst($V(R.x, 1.3, R.z), 26, '#b8d8d8', 5, .07);
  }
}
// round the two holes in the street, when both are up there
// down in the park the ground is five metres below the square, and all the ways below take that for being under it. So they are asked as if both stood level with the town
const route = (e, g) => {
  const s = sank(e.p.x, e.p.z), k = sank(g.x, g.z);
  if (!s && !k) return route0(e, g);
  const y = e.p.y, h = { x: g.x, y: g.y - k, z: g.z };
  e.p.y = y - s;
  const q = route0(e, h);
  e.p.y = y;
  return q === h ? g : q;
};
const route0 = (e, g) => {
  const t = trappWay(e.p, g);
  if (t) return t;
  const q = way2(e, g), z = zoneOf(e.p);
  return z === 'out' ? gangAround(e.p, parkWay(e, q)) : z === 'hall' ? wellWay(e.p, q) : z === 'hemkop' ? aisleWay(e.p, q) : z === 'coop' || z === 'down' ? gateWay(e.p, q) : z === 'pass' ? passWay(e.p, q) : hallWay(e.p, q);
};
function way2(e, g) {
  const ra = e.room, rb = roomAt(g.x, g.z);
  { const t = (ra?.logo === 'tju' || rb?.logo === 'tju') && tjuWay(e.p, g); if (t) return t; }
  if (ra && ra !== rb) return front(ra);
  if (rb && ra !== rb) {
    const [u, v] = roomLocal(rb, e.p.x, e.p.z);
    if (rb.broken && Math.abs(u - (rb.mid || 0)) < (rb.mid ? .4 : 1.3) && v > -2.4) { const [x, z] = roomWorld(rb, rb.mid || 0, 1.6); return { x, z }; }
    g = front(rb, rb.broken ? rb.mid || 0 : e.off ??= (R_() - .5) * (rb.lo ? 1 : 4));
  }
  const st = stairWay(e.p, g) || solWay(e.p, g) || lagWay(e.p, g) || kolWay(e.p, g) || baronWay(e.p, g) || learysWay(e.p, g) || metroWay(e.p, g) || korWay(e.p, g);
  if (st) return st;
  const a = zoneOf(e.p), b = zoneOf(g);
  if (a === b) return e.kind === 'chef' && a === 'coop' ? nav(e, g) : g;
  const G1 = [g.x, g.z], walk = (z, u, v, seen) => {
    if (z === b) return [Math.hypot(G1[0] - u, G1[1] - v), null];
    let best = [1e9, null];
    for (const w of WAYS) {
      const f = w[0] === z ? 1 : w[1] === z ? -1 : 0, n = f > 0 ? w[1] : w[0];
      if (!f || seen.includes(n)) continue;
      const q = walk(n, w[2], w[3], [...seen, n]), l = q[0] + Math.hypot(w[2] - u, w[3] - v);
      if (l < best[0]) best = [l, w, f];
    }
    return best;
  };
  const [, w, f] = walk(a, e.p.x, e.p.z, [a]);
  if (!w) return g;
  if (w.line && (f > 0 || w.line[2])) {
    const [k, lim] = w.line, dx = e.p.x - w[2], dz = e.p.z - w[3], along = (dx * w[4] + dz * w[5]) * f;
    if (along < -lim && Math.abs(dx * w[5] - dz * w[4]) > .4) return { x: w[2] - w[4] * f * k, z: w[3] - w[5] * f * k };
  }
  return { x: w[2] + w[4] * f * 1.3, z: w[3] + w[5] * f * 1.3 };
}
// a car or something else low right in front of him: the policeman brakes, only a real wall stops him cold
const carAhead = e => {
  const u = Math.sin(e.a), v = Math.cos(e.a), y = e.p.y;
  return [1.4, 2.4].some(k => {
    const x = e.p.x + u * k, z = e.p.z + v * k;
    return blocked(x, z, y, e.rad * .8) && rayWalls(e.p.x, y + 1.75, e.p.z, e.p.x + u * 3.6, y + 1.75, e.p.z + v * 3.6) === 1;
  });
};
const BIG = ['polis', 'jatte', 'ra', 'vagnvakt', 'styrelsen', 'grannfru', 'galt']; // too wide to slip past a car
// red when he is hit, gold when he stands open. It has to fade also in a film and while he is hidden or makes his last charge, or he stays red all through it
const glow = (e, dt) => {
  e.fl = Math.max(0, (e.fl || 0) - dt * 6);
  e.lit = e.fl > 0 || e.open > 0;
  flash(e.r, e.fl * .5, e.open > 0 ? Math.min(1, e.open * 2) * (.6 + .2 * Math.sin(G.t * 14)) * (1 - Math.min(1, e.fl * 1.6)) /* red for every hit, also when he is gold */ : 0, e.rays ? e.rays * (.8 + .2 * Math.sin(G.t * 2.2 + e.rays * 40)) : 0);
};
// a film stops everything that otherwise lets the red and the gold go out, on him, on them and over the whole picture
const slockna = dt => {
  for (const e of enemies) if (e.lit || e.fl > 0) { e.open = Math.max(0, (e.open || 0) - dt * 3); glow(e, dt); }
  if (!(P.gold > 0 || P.hurt > 0)) return;
  P.gold = Math.max(0, (P.gold || 0) - dt * 3);
  P.hurt = Math.max(0, P.hurt - dt * 3);
  flash(P.r, P.hurt * .5, P.gold ** 2);
};
function updEnemies(dt) {
  let hot = 0, atk = 0;
  frame++;
  const pz = zoneOf(P.p), full = dt;
  if ((streamT -= dt) < 0) { streamT = .12; stream(); }
  for (const e of enemies) if (!e.gun && (e.st === 'wind' || e.st === 'swing')) atk++;
  respekt(enemies, dt);
  letaVag();
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i], dx = P.p.x - e.p.x, dz = P.p.z - e.p.z, d = Math.hypot(dx, dz), ez = e.frozen ? e.ez ||= zoneOf(e.p) : zoneOf(e.p),
      vis = d < (G.level > 1 ? 90 : 60) && !(pz === 'coop' && ez === 'out') && !(ez === 'coop' && pz === 'out');
    e.r.root.visible = vis && !(e.gone > 0);
    e.lat = 0;
    if (e.frozen) { rot(e); continue; }
    if (!vis && !e.boss && !e.own && (e.st === 'idle' || d > 90)) continue;
    if (e.andas > 0) e.andas -= dt; if (e.gom && e.lit) { e.open = Math.max(0, (e.open || 0) - full); glow(e, full); } if (e.gom && (e.kind === 'galt' ? svin : e.kind === 'grannfru' ? frun : porten)(e, full)) continue;
    dt = full;
    if (e.r.mesh) {
      e.r.mesh.castShadow = d < 34;
      if (d > 42 && e.st === 'idle') { e.acc = (e.acc || 0) + dt; if ((frame + i) % 4) continue; dt = Math.min(.12, e.acc); }
      e.acc = 0;
    } // far away and calm: a quarter of the updates
    e.cd -= dt;
    e.bar = (e.bar || 0) - dt;
    if (e.open > 0) e.open -= dt;
    glow(e, dt);
    if (e.tired > 0) {
      e.tired -= dt;
      if (e.st !== 'dead' && R() < dt * 16) burst($V(e.p.x + Math.sin(e.a) * .5 + (R() - .5) * .5, e.p.y + e.h * .72, e.p.z + Math.cos(e.a) * .5 + (R() - .5) * .5), 1, '#a8d8ff', 1.2, .07, 2, .7, 7);
    }
    if (e.st === 'dead') {
      e.died ??= G.stats.time;
      e.t += dt;
      if (e.kind === 'mas') e.p.y = Math.max(groundY(e.p.x, e.p.z, e.p.y) + .04, e.p.y - dt * (3 + e.t * 18));
      lighten(e);
      if (e.fall > 0 && !SORTER[e.kind]) { e.fall = 0; e.r.body.rotation.x = 0; }
      animate(e.r, { speed: 0, dt, dead: Math.min(1, e.t * 2.4) });
      if (e.r.tw && e.kind !== 'galt') weigh(e, dt);
      e.r.root.position.copy(e.p).y += hopE(e, dt);
      if (e.t > 1.2 && !e.hop) freeze(e);
      continue;
    }
    if (e.kind === 'mas') { e.room = null; if (watches(e)) e.cd = Math.max(e.cd, 1.5); hot = Math.max(hot, updGull(e, dt, d)); continue; }
    if (SORTER[e.kind] && !watches(e) && sortStep(e, dt, d, Math.atan2(dx, dz))) { if (e.st === 'wind' || e.st === 'swing') hot = 1; continue; }
    e.room = roomAt(e.p.x, e.p.z);
    const to = Math.atan2(dx, dz), apart = cut(e), alive = !P.dead && G.mode === 'play',
      los = () => rayWalls(e.p.x, e.p.y + e.h * .8, e.p.z, P.p.x, P.p.y + (P.crouch ? .8 : 1.4), P.p.z) === 1;
    let speed = 0, wind = 0, swing = 0;
    e.lt = (e.lt || 0) - dt;
    if (e.lt <= 0) {
      e.lt = .15 + R() * .1;
      e.see = alive && d < e.view * 1.5 && Math.abs(P.p.y - e.p.y) < 4.4 && (!apart || d < (P.crouch ? 1.5 : 2.4 + 7 * P.light)) && !under(e.p, P.p) && (e.kind !== 'blind' || d < (P.v.lengthSq() < .3 ? .7 : P.crouch ? 1 : P.sprint ? 14 : 7)) && los();
      if (e.kind === 'blind' && d < 11 && e.st === 'idle' && R() < .06) sfx('sniff', d);
    }
    if (e.lure > 0) e.lure -= dt;
    if (e.mini && e.see && d < (e.kind === 'styrelsen' ? 12 : e.kind === 'grannfru' ? 14 : 22) && e.st !== 'idle' && e.kind !== 'chef') announce(e); // his entrance waits until you can see each other
    if (e.own) { const q = e.own(e, dt, d, route); if (!q) continue; [speed, wind, swing] = q; } // a scene moves it
    else if (e.st === 'foe') [speed, wind, swing] = foeStep(e, dt, route, d);
    else if (e.st === 'idle') {
      const bl = e.kind === 'blind', off = Math.abs(angd(e.a, to)),
        range = bl ? 99 : (e.lure > 0 ? .55 : 1) * e.view * (P.crouch ? .42 : P.sprint ? 1.15 : .85) * (.38 + .8 * P.light),
        noticed = e.see && (bl || off < 1.05 || (d < 2.2 && !P.crouch)) && d < range, cone = bl || off < 1.05 || (d < 2.2 && !P.crouch);
      if (e.see && cone && d < range) {
        e.det += dt * (.55 + 2.6 * (1 - d / range)) * (P.crouch ? .6 : 1);
        if (e.det > .5) { e.sus = outer(P.p); e.srch = 7; }
      } else e.det = Math.max(e.srch > 0 ? .12 : 0, e.det - dt * .22);
      if (e.det >= 1) alertE(e);
      e.t -= dt;
      if (e.srch > 0 && !e.go && !e.sus) e.srch = 0;
      if (e.srch > 0 && !noticed) {
        e.srch -= dt;
        e.sus ||= e.go;
        const g = e.go || e.sus, w = route(e, g), l = Math.hypot(w.x - e.p.x, w.z - e.p.z);
        if (w === g && l < 1 && e.lure > 0) e.a += angd(e.a, Math.atan2(e.sus.x - e.p.x, e.sus.z - e.p.z)) * Math.min(1, dt * 5);
        else if (w === g && l < 1) { e.go = $V(e.sus.x + (R() - .5) * 11, 0, e.sus.z + (R() - .5) * 11); } else {
          e.a += angd(e.a, Math.atan2(w.x - e.p.x, w.z - e.p.z) + (e.stuck > 0 ? e.side : 0)) * Math.min(1, dt * 4);
          speed = (e.kind === 'hund' ? 3 : 2) * (e.lure > 0 ? 1.45 : 1);
        }
        if (e.srch <= 0) { e.go = e.home.clone(); e.t = 25; }
      } else if (e.det > .25) { e.a += angd(e.a, to) * dt * 2.5; } else if (e.t < 0) {
        e.t = e.kind === 'chef' ? 9 : 2 + R() * 5;
        e.go = e.kind === 'chef' ? patrol(e) : e.kind === 'styrelsen' || e.kind === 'grannfru' || e.kind === 'galt' ? (Math.hypot(e.home.x - e.p.x, e.home.z - e.p.z) > 1 ? e.home.clone() : null) /* he stays at his door */ : R() < .6 ? $V(e.home.x + (R() - .5) * 11, 0, e.home.z + (R() - .5) * 11) : null;
      } else if (e.go) {
        const w = route(e, e.go), gx = w.x - e.p.x, gz = w.z - e.p.z;
        if (w === e.go && Math.hypot(gx, gz) < .6) { e.go = null; if (e.kind === 'chef') e.t = .5 + R(); } else {
          e.a += angd(e.a, Math.atan2(gx, gz)) * dt * 3;
          speed = e.kind === 'hund' ? 1.8 : e.kind === 'chef' ? 2.4 : 1;
        }
      }
    } else if (e.st === 'held') { }
    else if (e.st === 'scream') {
      hot = 1;
      e.t += dt;
      e.a += angd(e.a, to) * Math.min(1, dt * 5);
      if (e.t > .95 && !e.done) {
        e.done = true;
        sfx('scream', d * .4);
        shake = Math.max(shake, .3);
        for (const o of enemies) if (o !== e && o.st === 'idle' && !o.frozen) {
          const q = o.p.distanceTo(e.p) / muffle(o, e.p);
          if (q < 44 && thick(o.p, e.p)) continue;
          if (q < 17) { o.st = 'chase'; o.lost = 0; o.det = 1; o.last = outer(P.p); } else if (q < 44) {
            o.det = Math.max(o.det, .6);
            o.sus = outer(P.p);
            o.srch = 10;
            o.go = null;
          }
        }
      }
      if (e.t > 1.9) { e.st = 'chase'; e.scr = 12; }
    }
    else if (e.boss) {
      [speed, wind, swing] = updBoss(e, dt, d, to);
      if (boss?.stage === 2 && !boss.act && !(e.kneel > 0) && !(boss.intro > 0)) smyg(e, d, dt);
      e.act = boss?.act;
      e.guard = boss?.stage === 2 && !(e.andas > 0) && !boss.act && !(e.kneel > 0) && d < 9;
    }
    else if (watches(e) && !apart) {
      hot = Math.max(hot, .3);
      speed = ring(e, dt, d, { route, free: isFree2, clear: (p, x, z) => rayWalls(p.x, p.y + 1, p.z, x, p.y + 1, z) === 1 });
    }
    else if (e.st === 'chase' && e.kind === 'skrik' && e.see && d < 24 && (e.scr = (e.scr || 0) - dt) <= 0) {
      e.st = 'scream';
      e.t = 0;
      e.done = false;
      sfx('inhale', d * .4);
    }
    else if (e.st === 'chase') { if (raRow(e)) { raGreedy(e, d, P); e.t0 ??= G.stats.time; }
      hot = Math.max(hot, 1 - d / 40);
      if (e.see) { e.lost = 0; e.last = P.p.clone(); } else if ((e.lost += dt) > 6 || (!alive && e.lost > 2.5)) {
        e.st = 'idle';
        e.det = .5;
        e.sus = e.last ? outer(e.last) : e.p.clone();
        e.srch = P.room ? 13 : 10;
        e.go = null;
      }
      const g0 = e.kind === 'plank' && (e.see || e.lost < 2.5) && !apart && Math.abs(P.p.y - e.p.y) < 1 ? P.p : route(e, e.last || P.p),
        g = BIG.includes(e.kind) ? around(e, g0, dt) : e.boss || e.mini || e.kind === 'plank' || ez !== pz || e.room !== P.room || e.room?.logo === 'tju' ? g0 : omvag(e, g0, e.last || P.p, dt), tg = Math.atan2(g.x - e.p.x, g.z - e.p.z), gd = Math.hypot(g.x - e.p.x, g.z - e.p.z);
      e.a += angd(e.a, e.stuck > 0 ? tg + e.side : tg) * Math.min(1, dt * (e.kind === 'skold' && !e.bare ? 1.9 : 7)); /* the one with the shield is slow to turn */
      if (e.see && d < e.rng && e.cd <= 0 && e.only !== 'rush' && (e.gun || (atk < 3 && !apart))) {
        if (!e.gun) atk++;
        e.st = 'wind';
        e.t = 0;
        if (e.gun) sfx(e.kast ? 'grab' : 'click', d);
        if (raRow(e)) raBegin(e, d);
      } else if (e.gun && e.see && d < 9) { speed = -1.8; } else if (e.gun && e.see && d < 17) { speed = 0; } else if (g !== e.last && g !== P.p) speed = e.sp;
      else if (gd > e.rng * .72 || !e.see) speed = gd > .8 ? e.sp * (e.kind === 'ra' && d > 5 ? 1.7 : 1) /* he comes at a gallop */ : 0;
      if (e.lj > 0) e.lj -= dt;
      if (P.room && apart && e.last && roomAt(e.last.x, e.last.z) === P.room && Math.hypot(P.room.x - e.p.x, P.room.z - e.p.z) < 2.9) {
        e.a += angd(e.a, Math.atan2(P.room.x - e.p.x, P.room.z - e.p.z)) * Math.min(1, dt * 9);
        if ((e.bt = (e.bt ?? .4) - dt) < 0) bang(e, d);
      }
      if (e.ba > 0) { e.ba -= dt; swing = clamp(1 - e.ba / .38, .01, 1); }
      if (e.kind === 'lopare' && (e.run = (e.run ?? 4.5) - dt) < 0) {
        speed *= .3;
        if (!e.gasp) { e.gasp = true; sfx('pant', d); }
        if (e.run < -1.2) { e.run = 3.5 + R() * 2; e.gasp = false; }
      } // out of breath every now and then
      if (e.back > 0) { e.back -= dt; speed = -5; }
      if (e.mini && raRow(e) && ((e.see && !apart) || e.gone > 0) && e.st === 'chase') speed = steg(e, d, to, speed, dt, isFree2);
      if (e.kind === 'vagnvakt' && e.st === 'chase' && !apart && e.see && d > 6 && d < 15 && e.cd <= 0 && !(e.lj > 0) && R() < .5 && lane(e.p, P.p, .5, 1.4)) raBegin(e, d, 'Z'); // too far off for the row: then one of them comes by itself
      if (e.kind === 'chef' && e.st === 'chase' && !apart && !e.only && e.see && d > 3.2 && d < 9 && e.cd <= 0 && !(e.lj > 0) && lane(e.p, P.p, e.rad + .1, 1.4)) { raBegin(e, d, raAngry(e) ? '0qVD' : '0CK'); e.lj = raAngry(e) ? 3.5 : 5; } // the cleaver dragged over the floor behind him, all the way to you
      if (e.kind === 'grannfru' && e.st === 'chase' && !apart && e.see && d > e.rng + 1 && d < 12 && e.cd <= 0 && !(e.lj > 0) && lane(e.p, P.p, e.rad + .1, 1.4)) {
        raBegin(e, d, raAngry(e) && R() < .5 ? 'sy' : 's');
        e.lj = 5;
      } // the axe after her, and up with it when she is there
      if (e.kind === 'vagnvakt' && e.st === 'chase' && !apart && e.see && d > e.rng + .8 && d < 7 && e.cd <= 0 && !(e.lj > 0) && lane(e.p, P.p, e.rad + .1, 1.4)) raBegin(e, d, 'X'); // from a few steps away he comes with the row in front of him
      if ((e.kind === 'jatte' || e.kind === 'polis' || (e.kind === 'vagnvakt' && d > 7) || (e.kind === 'galt' && d > 6.2 && !(e.lj > 0))) && e.st === 'chase' && !apart && (!e.only || e.only === 'rush') && e.see && d > 4.5 && d < (e.kind !== 'jatte' ? 26 : 17) && e.cd <= 0 && lane(e.p, P.p, e.rad + .1, 1.4)) {
        e.st = 'wind';
        e.t = 0;
        e.snap = false;
        e.rush = true;
        e.wind = e.kind === 'polis' ? SATS : KIND[e.kind].wind; e.skrap = 0;
        if (e.kind === 'galt') { e.mv = null; e.lj = 3.5; }
        sfx('stomp', d * .4);
      }
    } else if (e.st === 'wind') { hot = 1; e.t += dt; wind = Math.min(1, e.t / e.wind); if (raRow(e) && !e.rush) speed = raWind(e, d); else if (e.rush) speed = satsSteg(e); if ((e.vand || moter(e)) && !e.rush) e.a += angd(e.a, to) * Math.min(1, dt * 11); else e.a += (P.beat === e || (raRow(e) && !raTurn(e)) ? 0 : 1) * angd(e.a, to) * Math.min(1, dt * (e.gun ? 8 : e.kind === 'chef' && e.n ? 13 : e.kind === 'ra' && e.n ? 10 : 4) * (1 - wind * .6)); if (wind >= 1 && e.rush) { e.rush = false; e.st = 'rush'; e.t = 0; e.done = false; if (P.beat !== e) e.a = to; sfx('growl', d * .3); } else if (wind >= 1) { e.st = 'swing'; e.t = 0; e.done = false; if (raRow(e) && !e.leap) raSwing(e, d); else if (!e.gun) sfx('swing', d); } }
    else if (e.st === 'rush') { // like a bull: hard to turn, flattens anybody in the way, and a wall stops it cold
      hot = 1;
      e.t += dt;
      if (P.beat !== e) { const q = dt * (e.kind === 'spark' ? .22 : .8); e.a += clamp(angd(e.a, to), -q, q); }
      speed = e.kind === 'spark' ? 11 : e.kind !== 'jatte' ? 15 : 13;
      if (e.kind === 'polis' && P.beat !== e && (e.done || d > 4 || Math.abs(angd(e.a, to)) > .6) && carAhead(e)) {
        e.st = 'chase';
        e.cd = 1.3;
        speed = 0;
        sfx('thud', d * .5);
        burst(e.p, 10, DUST, 3, .12, 1.8, .6, 5);
      }
      if (e.kind !== 'spark') shake = Math.max(shake, .12);
      if (e.kind !== 'spark' && (e.sf = (e.sf || 0) - dt) < 0) { e.sf = .16; sfx('thud', d); burst(e.p, 4, DUST, 2, .1, 1.5, .5, 4); }
      if (!e.done && d < bump(e) && (e.kind !== 'vagnvakt' || d < .9 + e.rad || Math.abs(Math.sin(angd(e.a, to))) * d < .85 && Math.cos(angd(e.a, to)) > 0) && Math.abs(P.p.y - e.p.y) < 1.8 && !apart) {
        e.done = true;
        if (P.inv <= 0) { hurtPlayer(e.dmg, e.p); P.v.addScaledVector($V(Math.sin(e.a), 0, Math.cos(e.a)), 9); }
      }
      if (e.kind !== 'spark') mow(e);
      if (e.t > (e.kind !== 'jatte' ? 1.9 : 1.5)) { if (!again(e, d)) {
        e.st = 'chase';
        e.cd = e.kind === 'vagnvakt' ? 1.9 : e.kind !== 'polis' ? 3 : e.hp < e.max / 2 ? 1.6 : 2;
      } } // hurt, the policeman hardly rests between charges
    }
    else if (e.st === 'swing') {
      hot = 1;
      e.t += dt;
      stuck(e, dt);
      if (e.mini) mow(e);
      if (longArm(e) && snart(e)) e.t = Math.min(e.t, raHit(e) - .001);
      const ra = longArm(e), met = ra ? e.t >= raHit(e) : e.t / (e.leap ? JT : .38) > .3;
      swing = Math.min(1, e.t / (e.leap ? JT : ra ? raAll(e) : .38));
      if (ra) { speed = raStep(e, d); if (moter(e)) { /* you were right in time, so the two of you meet: he comes the last bit and it lands on your guard, never beside you */ if (e.t < raHit(e)) { e.a += angd(e.a, to) * Math.min(1, dt * 16); const n = e.fri > G.t ? 3.45 /* you have got yourself some room and keep it, see rum() */ + (e.kind === 'vagnvakt' ? .1 + (e.fas ? .3 : 0) : 0) : e.kind === 'vagnvakt' ? 3.2 : 2.6; speed = d > n + .1 ? Math.min(20, Math.max(speed, (d - n) / Math.max(.03, raHit(e) - e.t))) : 0; } } else if (raAim(e) && P.beat !== e) e.a += angd(e.a, to) * Math.min(1, dt * 7); }
      if (met) {
        slam(e);
        if (raRow(e) && !e.boom) {
          e.boom = true;
          if (ra && leapt(e, P.p, P.hop)) e.done = true;
          impact(e, d);
          crush(e);
          if (e.kind === 'vagnvakt' && e.mv?.[e.n] === 'Z') kickCart(e, raAngry(e));
          if (e.kind === 'galt' && e.mv?.[e.n] === 'r') stampa(e, e.done || P.beat === e);
        }
      }
      if (e.gun) { if (!e.done) {
        e.done = true;
        const s = .35;
        if (e.kast) kasta(e);
        else shoot(e, P.p.x + P.v.x * d / 60 + (R() - .5) * s, P.p.y + 1.15, P.p.z + P.v.z * d / 60 + (R() - .5) * s);
      } } else { if (e.kind === 'hund' || e.kind === 'lopare' || e.leap) { speed = e.leap ? jumpOf(e) : 11; if (d < (e.leap ? 2.1 : 1.4)) speed = 0; } if ((met || e.leap) && !e.done && !apart && !(e.kind === 'styrelsen' && duckar(e)) && d < (ra || e.kind === 'ra' ? raReach(e) : e.rng + .35) && Math.abs(angd(e.a, to)) < raArc(e) && Math.abs(P.p.y - e.p.y) < 1.8) {
        e.done = true;
        const hp = P.hp;
        hurtPlayer(ra || e.kind === 'ra' ? raDmg(e) : e.dmg, e.p);
        if (e.kind === 'grannfru' && P.hp < hp) drar(e);
      } }
      if (swing >= 1 && !(raRow(e) && alive && raNext(e, d, P))) {
        e.st = 'chase';
        if (snurrig(e)) { yr(e); }
        const wide = e.leap, rest = raRow(e) && raRest(e) * (e.kind === 'chef' ? .8 : 1);
        e.leap = false;
        if (rest && !wide) pusta(e, d);
        e.cd = rest ? Math.max(rest, (e.andas || 0) + .3) : e.kind === 'polis' ? (e.back = 1.1) + .05 : e.gun ? 1.5 + R() * 1.3 : e.kind === 'hund' ? .9 + R() * .7 : .55 + R() * .7;
      }
    }
    else if (e.st === 'stun') { hot = 1; e.t -= dt; if (e.kneel > 0) e.kneel -= dt; if (e.t <= 0) { e.st = 'chase'; e.cd = Math.max(e.cd, .15); } }
    if (e.sv || e.sit) reel(e, dt);
    const ox = e.p.x, oz = e.p.z;
    e.kb.multiplyScalar(Math.exp(-dt * 7));
    const mv = e.stuck > 0 ? e.a : e.a;
    glida(e.p, (Math.sin(mv) * speed + Math.cos(mv) * e.lat + e.kb.x) * dt, (Math.cos(mv) * speed - Math.sin(mv) * e.lat + e.kb.z) * dt, e.rad, e.boss, e.st === 'idle' ? 0 : 1, e.kind === 'plank' && e.leap ? .9 : 0);
    const kx = e.p.x, kz = e.p.z;
    if (d < 50) for (const o of enemies) if (o !== e && o.st !== 'dead' && Math.abs(o.p.x - e.p.x) < 2 && Math.abs(o.p.y - e.p.y) < 2) {
      const ex = e.p.x - o.p.x, ez = e.p.z - o.p.z, l = Math.hypot(ex, ez), q = e.rad + o.rad;
      if (l < q && l > .01) { e.p.x += ex / l * (q - l) * .5; e.p.z += ez / l * (q - l) * .5; }
    }
    const q = e.rad + .35;
    if (d < q && d > .01 && !P.roll && !P.grab && !(P.leap > 0 && through(P.glid)) && Math.abs(P.p.y - e.p.y) < 2) { e.p.x -= dx / d * (q - d); e.p.z -= dz / d * (q - d); }
    if (e.p.x !== kx || e.p.z !== kz) { const X = e.p.x - kx, Z = e.p.z - kz; e.p.x = kx; e.p.z = kz; collide(e.p, e.rad, e.boss, e.st === 'idle' ? 0 : 1, e.kind === 'plank' && e.leap ? .9 : 0); glida(e.p, X, Z, e.rad, e.boss, e.st === 'idle' ? 0 : 1, e.kind === 'plank' && e.leap ? .9 : 0); } // his own step and the shove together would carry him past the middle of a wall: each is felt for itself
    e.stuck = (e.stuck || 0) - dt;
    const wall = collide(e.p, e.rad, e.boss, e.st === 'idle' && !(e.srch > 0) && (ez === 'out') === !e.zone ? 2 : 1, e.kind === 'plank' && e.leap ? .9 : 0) && speed > 1 && Math.hypot(e.p.x - ox, e.p.z - oz) < speed * dt * (e.st === 'rush' ? .88 : .45);
    if (wall && e.st === 'rush') {
      e.st = 'stun';
      e.t = e.kneel = 2.8;
      e.cd = 2;
      e.runs = 0;
      shake = Math.max(shake, .7 / (1 + d * .1));
      sfx('thud', d * .5);
      sfx('bang', d * .5);
      burst(e.p.clone().setY(e.p.y + 1.4), 24, DUST, 6, .14, 3, .8, 8);
      alarm(e.p.x + Math.sin(e.a), e.p.z + Math.cos(e.a));
    } else if (wall && e.stuck <= 0) { e.stuck = .7 + R() * .6; e.side = (R() < .5 ? 1 : -1) * (1.2 + R() * .7); }
    e.p.y = lerp(e.p.y, groundY(e.p.x, e.p.z, e.p.y), Math.min(1, dt * 14));
    e.r.root.position.copy(e.p).y += hopE(e, dt) + (raRow(e) ? raLift(e) : 0) + leapY(e) - (e.upp > 0 ? 1.75 * Math.min(1, e.upp -= dt) ** 2 : 0);
    e.r.root.rotation.y = e.a + raSpin(e);
    if (e.blk) { if (!swing) e.blk = false; else if (swing > .3) swing = .3 - (swing - .3) * .35; } /* stopped, and thrown back the way it came */ lighten(e);
    animate(e.r, { e, gap: e.gap > G.t, kil: P.blk?.e === e && P.blk.st === 'kil', buck: e.buck, speed: Math.hypot(speed, e.lat), dt, wind: (e.gun && !e.kast) || e.kind === 'ra' || longArm(e) || (e.kind === 'polis' && e.rush) ? 0 : wind, swing: (e.gun && !e.kast) || e.kind === 'ra' || longArm(e) ? 0 : swing, combo: 3, aim: e.gun && !e.kast && (e.st === 'wind' || e.st === 'swing' || e.st === 'chase'), two: (e.gun && !e.kast) || e.boss, tired: e.tired > 0 ? Math.min(1, ((e.tiredT || 2) - e.tired) * 5, e.tired * 5) : e.andas > 0 && !wind && !swing ? Math.min(.8, (e.andasT - e.andas) * 4, e.andas * 4) : 0, gang: e.gang, zombie: !(e.tired > 0 || e.andas > 0) && (['gast', 'ra', 'skrik', 'blind', 'jatte', 'polis', 'krypa', 'mossa'].includes(e.kind) || ((e.kind === 'rulla' || e.kind === 'spark') && !e.har)) && e.st !== 'rush', hurt: (e.st === 'stun' && !(e.tired > 0)) || (e.foe && e.lag > 0) || e.st === 'held' || e.st === 'scream' ? 1 : 0, kneel: e.kneel > 0 && !(e.tired > 0) });
    if (raRow(e) && e.kind !== 'galt') { raPose(e, dt); weigh(e, dt, Math.hypot(speed, e.lat)); }
    satsa(e, dt); hanar(e);
    if (e.kind === 'vagnvakt') vakta(e, dt);
    if (e.kind === 'styrelsen') styra(e, dt);
    if (e.kind === 'grannfru') yxan(e, dt, Math.hypot(speed, e.lat));
    if (e.kind === 'galt') galta(e, dt, Math.hypot(speed, e.lat));
    hanar(e, 1);
    if (SORTER[e.kind]) sortDress(e, dt); else if (e.fall > 0) trampad(e, dt);
  } losaStep(full); updPlates(dt); danger = hot; G.hot = hot;
  // holding your breath while they look for you
  if (P.room && G.mode === 'play' && (beat -= dt) < 0) {
    const n = enemies.reduce((m, e) => e.st !== 'dead' && (e.st !== 'idle' || e.srch > 0) ? Math.min(m, e.p.distanceTo(P.p)) : m, 99);
    if (n < 15) { beat = .62 + n * .035; sfx('heart'); if (R() < .16) sfx('groan', n); } else beat = .3;
  }
}
function updShots(dt) { for (let i = shots.length - 1; i >= 0; i--) { const s = shots[i], a = s.p.clone(), b = a.clone().addScaledVector(s.d, s.sp * dt); s.t -= dt; const w = rayWalls(a.x, a.y, a.z, b.x, b.y, b.z), hit = Math.hypot(b.x - P.p.x, b.z - P.p.z) < .5 && b.y > P.p.y && b.y < P.p.y + (P.slide ? .8 : P.crouch ? 1.25 : 1.85) && P.roll <= 0 && !s.safe; if (s.safe && !s.whiz && b.distanceTo(P.p) < 3.5) { s.whiz = true; sfx('whiz'); } s.p.copy(b);
  // a bullet does not care whose side you are on
  const mate = !hit && enemies.find(o => {
    if (o === s.by || o.st === 'dead' || !o.r.root.visible) return false;
    const vx = b.x - a.x, vz = b.z - a.z, k = clamp(((o.p.x - a.x) * vx + (o.p.z - a.z) * vz) / (vx * vx + vz * vz || 1), 0, 1), y = a.y + (b.y - a.y) * k;
    return k <= w && y > o.p.y && y < o.p.y + o.h && Math.hypot(a.x + vx * k - o.p.x, a.z + vz * k - o.p.z) < o.rad + .06;
  });
  if (mate) { hurtE(mate, s.dmg * 2, a, false, 'shot'); scene.remove(s.m); shots.splice(i, 1); continue; }
  if (hit) hurtPlayer(s.dmg, a); if (hit || w < 1 || s.t < 0 || b.y < groundY(b.x, b.z, a.y)) { if (!hit) burst(a, 5, DUST, 2, .06); scene.remove(s.m); shots.splice(i, 1); } } }

// ------------------------------------------------------------------ boss: Stinsen
let bossLight; const square = [[-97, -47], [-58, -92], [-14, -48], [-31, 2], [8, 40], [-2, 60], [-20, 44], [-44, 46], [-60, 26], [-54, 12], [-80, -12]];
export const quake = v => { shake = Math.max(shake, v); };
export function startBoss() {
  endBoss();
  for (const e of [...enemies]) if (!e.frozen) drop_(e);
  const open = (x, z) => [0, 1, 2, 3, 4, 5, 6, 7].every(i => isFree2(x + Math.cos(i * .785) * 3.4, z + Math.sin(i * .785) * 3.4)) && rayWalls(P.p.x, 1.6, P.p.z, x, 1.6, z) === 1, tries = Array.from({ length: 48 }, (_, i) => {
    const a = i * 2.4, d = 11 + i % 5 * 2;
    return [P.p.x + Math.cos(a) * d, P.p.z + Math.sin(a) * d];
  }), [x, z] = tries.find(q => open(...q)) || place(P.p.x - 6, P.p.z - 15, 1.4), e = spawn('stins', x, z, { raw: 1, boss: 1 });
  boss = { e, stage: 1, intro: 3.2, cd: 2.5, train: null, ph: 0, sum: 0 };
  e.st = 'chase';
  e.det = 1;
  sfx('roar');
  sfx('bell');
  announce(e);
  G.rage = 1;
  shake = 1;
  if (S.q.st2) { rise(e, boss); e.hp = e.max / 2; } // he goes on from where he was
}
// half beaten he sends the others away and does it himself
function alone(e) { S.q.st2 = 1; if (boss.train) { scene.remove(boss.train.m, boss.train.r); boss.train = null; } rise(e, boss, true); G.save(); }
export const hold_ = v => { hitstop = Math.max(hitstop, v); }, sfx_ = (...a) => sfx(...a);
// You need not be perfect. Whoever gets away from a whole row by rolling, jumping or stepping aside has worn him out just as well: he stands and pants, bullets bite, and Stinsen holds his staff down. The fifth time (Stinsen on his own: the third) he has to rest his hands on his knees
function pusta(e, d) {
  if (!(e.mini || e.boss) || e.kind === 'galt' && e.gom || e.only || e.tog || e.par || P.dead || d > 10 || e.kneel > 0 || e.tired > 0) return;
  e.andas = e.andasT = raAngry(e) ? 1.25 : 1.5;
  sfx('pant', 2);
  if ((e.und = (e.und || 0) + 1) < (e.boss && boss.stage === 2 ? 3 : 5)) return;
  e.und = 0;
  e.andas = 0;
  if (e.boss) boss.crit = 0;
  tire(e);
}
// his blows with the spade
function spade(e, dt, d, to) {
  const B = boss;
  e.t += dt;
  mow(e);
  if (B.act === 'wind') {
    const q = Math.min(1, e.t / e.wind), v = raWind(e, d);
    e.a += (P.beat === e || !raTurn(e) ? 0 : 1) * angd(e.a, to) * Math.min(1, dt * 4 * (1 - q * .6));
    if (q >= 1) { B.act = 'swing'; e.t = 0; e.done = false; raSwing(e, d); }
    return [v, q, 0];
  }
  if (snart(e)) e.t = Math.min(e.t, raHit(e) - .001);
  const v = raStep(e, d), q = Math.min(1, e.t / raAll(e));
  if (raAim(e) && P.beat !== e) e.a += angd(e.a, to) * Math.min(1, dt * 7);
  if (e.t >= raHit(e)) {
    slam(e);
    if (!e.done) {
      e.done = true;
      impact(e, d);
      crush(e);
      ground(e, B);
      if (d < raReach(e) && Math.abs(angd(e.a, to)) < raArc(e) && Math.abs(P.p.y - e.p.y) < 2 && !leapt(e, P.p, P.hop)) hurtPlayer(Math.min(raDmg(e), B.stage === 2 ? 3 : 9), e.p);
    }
  } /* more of them, so each one a little less */
  if (q >= 1) {
    if (!P.dead && raNext(e, d, P)) B.act = 'wind';
    else {
      B.act = null;
      B.cd = (.7 + R() * .6 + (e.mv.length > 1 ? .4 : 0)) * (raAngry(e) ? .65 : .85);
      pusta(e, d);
      if (e.andas > 0) B.cd = Math.max(B.cd, e.andas + .3);
    }
  }
  return [v, 0, q];
}
function endBoss() { if (boss) { hush(boss); calmGround(); if (boss.train) scene.remove(boss.train.m, boss.train.r); } boss = null; G.boss = null; G.rage = 0; }
function mkTrain(e) {
  const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z) + (R() - .5) * .3, g = new THREE.Group(), b = new Batch(), c = [.35, .95, .6];
  for (let i = 0; i < 3; i++) {
    const z = -i * 11;
    b.box(0, 1.9, z, 2.7, 2.7, 10.4, 0, c);
    b.box(0, 3.35, z, 2.3, .3, 10, 0, [.2, .6, .4]);
    for (let k = -4; k <= 4; k++) b.box(0, 2.25, z + k * 1.1, 2.76, .9, .8, 0, [1, 1, .55]);
  }
  b.box(0, 2.3, 5.25, 2.2, 1, .1, 0, [1, 1, .6]);
  for (const s of [-.9, .9]) b.box(s, 1, 5.25, .35, .3, .1, 0, [3, 3, 2]);
  const m = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .55, depthWrite: false }), false);
  m.receiveShadow = false;
  g.add(m);
  g.rotation.y = a;
  g.visible = false;
  const o = P.p.clone(),
    r = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 110).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.3, 2, 1), transparent: true, opacity: .2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  r.position.set(o.x, .05, o.z);
  r.rotation.y = a;
  scene.add(g, r);
  boss.train = { m: g, r, o, d: $V(Math.sin(a), 0, Math.cos(a)), t: 0 };
  sfx('train');
}
function updBoss(e, dt, d, to) {
  const B = boss;
  G.boss = e;
  if (!B) return [0, 0, 0];
  talk(e, B, dt);
  hot(e, B, dt);
  warn(e, B);
  if (d > 60 && !B.act) { const [x, z] = place(-52, -26, 2); e.p.set(x, 0, z); }
  if (B.intro > 0) { B.intro -= dt; e.a += angd(e.a, to) * dt * 3; return [0, B.intro > 1 ? .8 : 0, 0]; }
  B.ph = e.hp < e.max * .66 ? 2 : e.hp < e.max * .83 ? 1 : 0;
  danger = 1;
  if (B.train) {
    const T = B.train;
    T.t += dt;
    T.r.material.opacity = T.t < 1.3 ? .15 + .3 * Math.abs(Math.sin(T.t * 9)) : .1;
    if (T.t > 1.3) {
      T.m.visible = true;
      const s = -62 + (T.t - 1.3) * 52;
      T.m.position.copy(T.o).addScaledVector(T.d, s);
      const r = P.p.clone().sub(T.o), al = r.dot(T.d), si = Math.abs(r.x * T.d.z - r.z * T.d.x);
      if (si < 1.75 && al < s + 5.5 && al > s - 28) hurtPlayer(4, P.p.clone().add($V(T.d.z, 0, -T.d.x)));
      shake = Math.max(shake, .25);
      if (s > 90) { scene.remove(T.m, T.r); B.train = null; }
    }
  }
  if (B.twice > 0 && (B.twice -= dt) <= 0) eld(e.p.x, e.p.y, e.p.z, 14, 2);
  if (e.kneel > 0) { B.twice = 0; e.kneel -= dt; return [0, 0, 0]; } if (B.act === 'swing' || B.act === 'wind') return spade(e, dt, d, to);
  if (B.act === 'cast') {
    e.t += dt;
    if (e.t > (B.kind === 'train' ? 2.9 : 1.6)) {
      B.act = null;
      B.cd = 2.6 - B.ph * .4;
      if (B.kind === 'train' && B.stage === 1) { e.kneel = 3; ui.toast('bat f.stins !'); }
    }
    if (B.kind !== 'train') return [0, .9, 0];
    e.a += angd(e.a, to) * Math.min(1, dt * 5);
    return [d > e.rng * .9 ? 2.6 : 0, e.t < .9 ? .9 : 0, 0];
  }
  if (B.stage === 2) return duelStep(e, dt, d, to, B, () => cast(e, d));
  if (B.sum < B.ph) { B.sum = B.ph; sfx('bell'); quake(.6); } // he gets angrier and faster, but calls nobody: it is only the two of you
  raGreedy(e, d, P, B);
  e.t0 ??= G.stats.time;
  B.cd -= dt;
  e.a += angd(e.a, to + (e.stuck > 0 ? e.side : 0)) * Math.min(1, dt * 5);
  if (e.lj > 0) e.lj -= dt;
  if (B.cd < .3 && d > e.rng + .8 && d < 10 && !(e.lj > 0) && Math.abs(angd(e.a, to)) < .5) {
    raBegin(e, d, (B.far = !B.far) ? 'H' : 'N');
    B.act = 'wind';
    return [0, 0, 0];
  }
  if (d < e.rng && B.cd < .5 && (B.sw || 0) < 5) { e.hurry = B.ph; raBegin(e, d); B.sw = (B.sw || 0) + e.mv.length; B.act = 'wind'; return [0, 0, 0]; }
  if (B.cd <= 0 && d < 20) return cast(e, d);
  return [d > e.rng * .8 ? (e.sp + B.ph * .8) * (d > 12 ? 1.7 : 1) : 0, 0, 0];
}
// nothing on the ground to stand and wait for: he stamps, and now and then he calls the train and comes walking while it does
function cast(e, d) {
  const B = boss;
  B.sw = 0;
  if ((B.n = (B.n || 0) + 1) % 3 && d < 10) { raBegin(e, d, 'M'); B.act = 'wind'; return [0, 0, 0]; }
  if (B.n % 3 && B.stage === 1) { B.cd = .6; return [e.sp * 1.7, 0, 0]; }
  e.t = 0; B.act = 'cast'; B.kind = 'train'; mkTrain(e); ui.toast('train ! run'); return [0, 0, 0];
}
function win() {
  const e = boss.e;
  if (G.hunt) { endBoss(); e.boss = 0; sfx('roar'); shake = 1; huntWon(); return; }
  S.q.win = 1;
  S.q.igen = 0;
  G.save();
  G.nyss = vunnit();
  const p = e.p.clone();
  endBoss();
  if (!S.q.minigun) dropSpecial('minigun', p, SPECIAL.minigun);
  { const q = picks.find(q => q.k === 'minigun'); if (q) { q.mine = .5; q.m.visible = false; } } /* his at once, before the credits */ G.dawnT = 1;
  S.clock = DAWN;
  for (const s of SPOTS) if (!S.dead[s.id]) S.dead[s.id] = [+s.x.toFixed(1), +s.z.toFixed(1), 0, s.y];
  G.save();
  for (const x of enemies) if (x.st !== 'dead') { x.st = 'dead'; x.t = 0; }
  sfx('roar');
  shake = 1;
  for (let i = 0; i < 5; i++) setTimeout(() => {
    burst(p.clone().setY(p.y + 1 + i * .5), 40, i % 2 ? '#ffb050' : BONE, 9, .16, 9, 1.4, 6);
    sfx('burst');
  }, i * 260);
  const mine = S, show = () => { if (S !== mine || G.hunt) return; /* he has begun another game meanwhile */ if (G.mode !== 'play') return void setTimeout(show, 400); sfx('relic'); ui.ending(G.stats); }; setTimeout(show, 5200);
}

// ------------------------------------------------------------------ pickups, chests, quests
const pg = {};
function pickMesh(k) {
  if (k === 'pil') { const m = weapon.pil(); m.rotation.z = -.5; return m; }
  if (!pg[k]) {
    const b = new Batch();
    if (k === 'kr') b.geom(new THREE.CylinderGeometry(.13, .13, .035, 9).rotateX(Math.PI / 2), null, [1.6, 1.1, .35]);
    if (k === 'ammo') { for (let i = -1; i < 2; i++) {
      b.cyl(i * .09, 0, 0, .035, .035, .2, 6, [1.3, .85, .3]);
      b.cyl(i * .09, .13, 0, .012, .034, .08, 6, [.7, .4, .3]);
    } }
    if (k === 'shells') for (let i = -1; i < 2; i += 2) {
      b.cyl(i * .06, .03, 0, .05, .05, .2, 7, [1.2, .15, .1]);
      b.cyl(i * .06, -.08, 0, .055, .055, .07, 7, [1.3, .85, .3]);
    }
    if (k === 'spikar') {
      for (let i = -3; i < 4; i++) {
        b.cyl(i * .045, 0, 0, .012, .004, .26, 5, [1.1, 1.15, 1.25]);
        b.cyl(i * .045, .135, 0, .028, .028, .015, 6, [1.1, 1.15, 1.25]);
      }
      b.box(0, .05, 0, .34, .03, .03, 0, [1.2, .85, .1]);
    }
    if (k === 'kula') for (let i = -1; i < 2; i++) {
      b.cyl(i * .11, -.04, 0, .042, .046, .3, 8, [1.4, 1, .4]);
      b.cyl(i * .11, .125, 0, .028, .042, .04, 8, [1.4, 1, .4]);
      b.cyl(i * .11, .215, 0, .004, .028, .15, 8, [1.25, .6, .35]);
    }
    if (k === 'grov') for (let i = -1; i < 2; i++) {
      b.cyl(i * .12, -.02, 0, .052, .052, .22, 8, [1.4, 1, .4]);
      b.cyl(i * .12, -.13, 0, .06, .06, .02, 8, [1.2, .8, .3]);
      b.cyl(i * .12, .14, 0, .02, .05, .11, 8, [1, 1.05, 1.15]);
    }
    if (k === 'korv') {
      const h = (s, c) => { b.cyl(0, s * .08, 0, .1, .1, .16, 12, c); b.geom(new THREE.SphereGeometry(.1, 12, 8), mat4(0, s * .16, 0), c); };
      h(1, [1.25, .12, .16]);
      h(-1, [1.2, 1.2, 1.15]);
    }
    pg[k] = b;
  }
  return (pm[k] ||= pg[k].mesh(new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x3a2208, flatShading: true }))).clone(); // all of a kind share one shape: made anew for every game they were never thrown away
}
const pm = {};
function drop(k, p, still) {
  if (k === 'pil') { p = p.clone(); if (fenceIn(p)) still = true; } /* one that flew over the fence lies at the foot of it, where he can reach it */ const m = new THREE.Group();
  m.add(pickMesh(k));
  m.position.set(p.x, p.y + .7, p.z);
  scene.add(m);
  picks.push({ k, m, v: still ? $V() : $V((R() - .5) * 4, 3 + R() * 2, (R() - .5) * 4), t: 0 });
}
const SPECIAL = { halvauto: () => weapon.halvauto(), studsare: () => weapon.studsare(), magnum: () => weapon.magnum(), spikpistol: () => weapon.spikpistol(), armborst: () => weapon.armborst(), smg: () => weapon.smg(), gevar: () => weapon.gevar(), minigun: () => weapon.minigun() };
function take(q) {
  if (q.special) {
    S.q[q.k] = 1;
    if (q.k === 'smg') { S.ammo += 48; S.mclip = 24; }
    if (q.k === 'armborst') { S.pilar = Math.min(QUIVER, S.pilar + 5); S.bclip = 1; }
    if (q.k === 'spikpistol') { S.spikar += 60; S.nclip = 20; }
    if (q.k === 'magnum') { S.grova += 18; S.sexa = 6; }
    if (q.k === 'studsare') { S.kulor += 16; S.lclip = 4; }
    if (q.k === 'halvauto') { S.shells += 24; S.hclip = 8; }
    if (q.k === 'gevar') { S.ammo += 60; S.kclip = 30; }
    sfx('secret');
    ui.title(q.k, '', 3);
    equip(q.k); /* in his hand at once */ G.save();
    return;
  }
  sfx(q.k === 'kr' ? 'coin' : 'pick');
  if (q.room !== undefined) { S.q['r' + q.room] = 1; G.save(); }
  if (q.k === 'kr') S.kr += 1;
  if (q.k === 'ammo') S.ammo += S.q.smg || S.q.gevar ? 8 : 3;
  if (q.k === 'shells') S.shells += 2;
  if (q.k === 'spikar') S.spikar += 10;
  if (q.k === 'grov') S.grova += 3;
  if (q.k === 'kula') S.kulor += 2;
  if (q.k === 'pil') S.pilar = Math.min(QUIVER, S.pilar + 1);
  if (q.k === 'korv') { S.korv++; pillTip(); }
}
// how to take a pill, shown with every new one until the first has been taken
function pillTip() { if (!S.q.ate) ui.toast('k:1 = korv heart'); }
function updPicks(dt) { for (let i = picks.length - 1; i >= 0; i--) {
  const q = picks[i];
  q.t += dt;
  const g = groundY(q.m.position.x, q.m.position.z, q.m.position.y - .6) + (q.special ? 1 + Math.sin(q.t * 2) * .1 : .35);
  if (!q.still) {
    q.v.y -= 14 * dt; const m = q.m.position, l = Math.hypot(q.v.x, q.v.z);
    if (l > .05) { const X = m.x + q.v.x * (dt + .2 / l), Z = m.z + q.v.z * (dt + .2 / l); if (rayWalls(m.x, m.y, m.z, X, m.y, Z) < 1 || groundY(X, Z, m.y - .6) < g - 1.3) q.v.x = q.v.z = 0; } // not through a wall, nor over an edge
    m.addScaledVector(q.v, dt);
    if (q.m.position.y < g) { q.m.position.y = g; q.v.set(q.v.x * .3, Math.abs(q.v.y) > 2 ? -q.v.y * .35 : 0, q.v.z * .3); }
  } else q.m.position.y = g;
  q.m.rotation.y += dt * 2;
  const d = Math.hypot(q.m.position.x - P.p.x, q.m.position.z - P.p.z);
  q.m.visible = d < 45 && !q.mine;
  if (q.mine && q.t > q.mine && !P.dead && G.mode === 'play' && (!q.special || !(P.swing > 0 || P.leap > 0) || q.t > q.mine + 1.5)) /* a new weapon waits for the blow to be over */ { take(q); scene.remove(q.m); picks.splice(i, 1); continue; }
  if (q.t > .5 && d < 3.2 && !q.still) q.m.position.lerp(P.p.clone().setY(P.p.y + .9), Math.min(1, dt * 9));
  if (q.t > .5 && d < 1.1 && !P.dead) { take(q); scene.remove(q.m); picks.splice(i, 1); }
} }
function chest(id, x, z, label, give, cond, turn) {
  let y;
  if (id !== 'C' && turn === undefined) /* turned to a wall it stands where it is told */ [x, z] = place(x, z, 1.1);
  y = groundY(x, z);
  const g = new THREE.Group(), b = new Batch(), wd = [.16, .32, .95], ir = [.78, .78, .78];
  b.box(0, .3, 0, 1.1, .6, .7, 0, wd);
  for (const s of [-.16, 0, .16]) b.box(s, .3, 0, .08, .56, .73, 0, ir);
  g.add(b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, map: W.tex.noise })));
  const lid = new THREE.Group(), c = new Batch();
  c.geom(new THREE.CylinderGeometry(.35, .35, 1.1, 8, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(0), mat4(0, 0, .35, 0, 0, 0), wd);
  for (const s of [-.16, 0, .16]) c.geom(new THREE.CylinderGeometry(.36, .36, .08, 8, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), mat4(s, 0, .35), ir);
  c.box(0, .4, .35, .5, .05, .07, 0, [.15, .15, .18]);
  lid.add(c.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, map: W.tex.noise, side: 2 })));
  lid.position.set(0, .6, -.35);
  g.add(lid);
  g.position.set(x, y, z);
  g.rotation.y = turn ?? 2.3;
  g.scale.y = .72;
  scene.add(g);
  addCircle(x, z, .65, 1, y - sank(x, z) < -2);
  const o = { id, x, z, lid, g, cond, open: () => !!S.q['c_' + id] };
  chests.push(o);
  W.lamps.push({ x, y: y + 1.4, z, c: 0xffc060, i: 7, f: 0, on: () => !o.open() && (!cond || cond()) });
  inter.push({ x, z, label: 'Öppna väskan', r: 2.2, if: () => !o.open(), fn() {
    if (cond && !cond()) { sfx('dry'); ui.toast(label); return; }
    S.q['c_' + id] = 1;
    sfx('door');
    setTimeout(() => sfx('secret'), 250);
    give(o);
    G.save();
  } });
  return o;
}
function item(n, d) { ui.title(n, d, 3); }
const heart = () => { S.hpMax += 2; P.hp = S.hpMax; item('heart +1', ''); };
// How somebody behaves while there is talk: the speaker waves and flaps, whoever listens pulls faces behind their back,
// and now and then the two turn to each other and mumble. role: 'say', 'gurn' or nothing.
export function manner(n, dt, role) {
  const s = n.gab && role ? n.gab : role ? G.say : null, e = s ? G.t - s.t : 0;
  n.seed ||= 1 + (R() * 90 | 0);
  n.chat = !!s && !n.gab && n.mate && e % 4.4 > 2.3;
  if (s) {
    const k = s.i * 5 + (e / 1.5 | 0) + n.seed;
    if (n.mk !== k) { n.mk = k; n.mug = ((n.mug ?? n.seed) + 1 + (R() * 5 | 0)) % 7; if (role === 'gurn') n.style = R() * 6 | 0; }
    if (role === 'say') n.style = s.i + n.seed;
  }
  const loud = role === 'say' && e < s.len, to = (k, v, r = 7) => n[k] = lerp(n[k] || 0, v, Math.min(1, dt * r));
  return { talk: to('tk', !s ? 0 : role === 'say' ? loud ? 1 : .4 : n.chat ? .35 : n.mk % 3 ? .75 : .1), say: to('sy', s && (loud || n.chat) ? 1 : 0, 12), gurn: to('gu', s && !loud && !n.chat ? 1 : 0, 9), mug: n.mug, style: n.style, flag: n.flag };
}
const voice = who => G.npcs.find(n => n.who === who) || (G.with?.r ? G.with : null), ME = 'DU',
  me = { me: 1, get r() { return P.r; }, get x() { return P.p.x; }, get y() { return P.p.y; }, get z() { return P.p.z; } },
  speaker = () => G.say && (G.say.who === ME ? me : voice(G.say.who));
let wasMe = false; // our own man has the floor
function updMe(dt) {
  const s = speaker();
  if (!s) return;
  const mn = manner(me, dt, s === me ? 'say' : 'gurn'), g = cam.position;
  if (s === me) { const t = Math.atan2(g.x - P.p.x, g.z - P.p.z); P.r.root.rotation.y += angd(P.r.root.rotation.y, t) * (wasMe ? Math.min(1, dt * 6) : 1); }
  for (const k in P.w) P.w[k].visible = false;
  for (const k in P.lh) P.lh[k].visible = false;
  putAway();
  animate(P.r, { speed: 0, dt, ...mn });
  carry();
  P.w.bat.visible = false; // hands free: he needs them
}
let tcam = null, tk = 0; const tq = new THREE.Quaternion(), tp = $V(), tl = new THREE.Object3D();
// step aside so that you see who is talking, hands and all
function talkCam(dt) {
  if (call() && call().st !== 'ring') { tk = 0; tcam = null; wasMe = false; return; }
  const n = G.mode === 'talk' && speaker();
  if (wasMe && !n) tk = 0;
  if (G.mode === 'play') tcam = null;
  else if (!tcam) tcam = { p: cam.position.clone(), q: cam.quaternion.clone() };
  if (n) {
    const y = n.y ?? .03 + (n.R?.y0 || 0) + (n.at === 'in' && n.h || 0) /* the shops on the hill have their floor up there */, m2 = n.who && n.mate, mx = m2 ? lerp(n.x, m2.x, .42) : n.x, mz = m2 ? lerp(n.z, m2.z, .42) : n.z, side = G.say.i % 2 ? 1 : -1,
      far = (m2 ? 2.75 : n === me ? 1.75 : 2.15) - Math.min(.5, (G.t - G.say.t) * .07), o = n === me && voice(G.say.to), cut = (n === me) !== wasMe,
      reach = q => Math.min(1, ...(n === G.with ? [1.5, 1.32] : [1.5]).map(h => rayWalls(mx, y + h, mz, mx + Math.sin(q) * far, y + h, mz + Math.cos(q) * far, true))),
      a0 = o ? Math.atan2(o.x - mx, o.z - mz) + (o.hatch ? 1.3 : .7) * side : n.hatch ? n.a + .16 * side : Math.atan2(P.p.x - mx, P.p.z - mz) + .5 * side,
      a = a0 + (n !== G.with ? 0 : G.say.turn ??= [0, -.5, .5, -1, 1, -1.5, 1.5, -2.1, 2.1, 3].find(q => reach(a0 + q) * far > 1.65) ?? 0),
      f = n.hatch ? 1 : reach(a), d = n.hatch ? far + .55 : Math.max(1.3, far * f - (f < 1 ? .3 : 0)), h = 1.75 * (n.r.root.scale.y || 1),
      e = tk < .01 || cut ? 1 : Math.min(1, dt * 5), c = $V(mx + Math.sin(a) * d, y + h * .8, mz + Math.cos(a) * d);
    tl.position.copy(c);
    tl.up.set(0, 1, 0);
    const m = new THREE.Matrix4().lookAt(c, $V(mx, y + h * (n === me ? .75 : .66), mz), tl.up);
    tl.quaternion.setFromRotationMatrix(m);
    tl.rotateZ(side * .075);
    tp.lerp(c, e);
    tq.slerp(tl.quaternion, e);
    if (n === me) tk = 1;
  }
  wasMe = n === me; // between him and the others it cuts, as in a film
  tk = clamp(tk + (n ? dt : -dt) * 3.2, 0, 1);
  if (tk <= 0) return;
  const e = tk * tk * (3 - 2 * tk), b = tcam || { p: cam.position.clone(), q: cam.quaternion.clone() };
  cam.position.lerpVectors(b.p, tp, e);
  cam.quaternion.slerpQuaternions(b.q, tq, e);
  if (G.mode === 'talk') P.r.root.visible = (n === me || e < .35);
}
function npc(skin, x, z, a, label, fn, cond, who) {
  const r = SKINS[skin].fyll ? figure('npc:' + skin, () => human(SKINS[skin])) : human(SKINS[skin]);
  if (r.mesh) { r.mesh.castShadow = true; r.mesh.material.emissive.setRGB(.05, .045, .04); }
  r.root.position.set(x, groundY(x, z), z);
  r.root.rotation.y = a;
  scene.add(r.root);
  const c = r.mesh ? null : addCircle(x, z, .5, 1.8), n = { r, c, x, z, a, who, y: groundY(x, z) };
  if (label) inter.push(n.use = { x, z, label, r: 3, if: cond, fn: () => { if (n.fest) G.with = n; fn(); } });
  (G.npcs ||= []).push(n);
  return n;
}
function buildQuests() {
  {
    const [x, z] = sweetsAt();
    inter.push({ x, z, r: 1.5, label: 'Ta godis', if: () => P.p.y - sank(P.p.x, P.p.z) > -1 && P.hp < S.hpMax && !(G.stats.time < S.q.godis), fn() {
      S.q.godis = G.stats.time + 180;
      P.hp = Math.min(S.hpMax, P.hp + 2);
      sfx('prassel');
      sfx('pick');
    } });
  } // a handful of sweets, every third minute
  inter.push({ x: LOOT.korv[0], z: LOOT.korv[1], r: 1.8, label: 'Ta piller', if: () => !S.q.coopkorv, fn() {
    S.q.coopkorv = 1;
    S.korv += 3;
    sfx('pick');
    pillTip();
    G.save();
  } });
  W.totems.forEach((t, i) => {
    const h = HOSTS[i], n = npc(h.skin, t.x, t.z, t.a, null, null, null, h.who);
    if (!i) npc('amina', t.x2, t.z2, t.a, null, null, null, 'AMINA');
    n.post = t.c;
    inter.push(n.use = { x: i ? t.x : (t.x + t.x2) / 2, z: i ? t.z : (t.z + t.z2) / 2, r: 3.4, if: () => !boss && !G.hunt?.train, label: h.label || 'Prata med Gunilla och Amina', fn: () => { if (n.fest) G.with = n; hostTalk(t, i); } });
  });
  chest('rev', -146.93, 23, '', () => { S.ammo += 24; item('ammo +24', ''); }, null, -2.23);
  chest('gun', 51.4, 196, '', () => { S.shells += 12; item('shells +12', ''); });
  chest('punch', 178, 22, '', () => { S.ammo += 24; S.shells += 6; item('ammo +24 shells +6', ''); });
  chest('h1', -119.6, 75.6, '', heart, null, 2.356); chest('h2', -106, -186, '', heart); chest('h3', 200, 99, '', heart); chest('h4', -196, 5, '', heart);
  chest('A', 121, 224, '', heart);
  // the metro stands open from the start; the guard has stayed at his post
  const [vx, vz] = trenchWorld(-14.3, -2.75), v = npc('vakt', vx, vz, 2.35, 'Tala med spärrvakten', () => {
    const l = S.q.vakt && sistaTips(G.vakt);
    if (l) return ui.talk('SPÄRRVAKTEN', l);
    if (S.q.vakt) return ui.talk('SPÄRRVAKTEN', ['Du igen. Inga tåg än.', 'Fler döda, däremot.']);
    S.q.vakt = 1;
    G.save();
    ui.talk('SPÄRRVAKTEN', ['Spärren är trasig. Gå bara.', [ME, 'Gratis? På riktigt?'], 'Inget går längre. Utom de döda där nere.', 'En väska står längst in på perrongen.', [ME, 'Och ingen har tagit den?'], 'Ingen har kommit upp igen.']);
  }, null, 'SPÄRRVAKTEN');
  G.vakt = v;
  W.lamps.push({ x: vx + Math.sin(2.35) * 1.9, y: 2.5, z: vz + Math.cos(2.35) * 1.9, c: 0xffe0b8, i: 4, f: 2 });
  chest('C', ...trenchWorld(146, 6), '', heart);
  { const c = chests.at(-1); c.g.rotation.y = -.78; }
  npc('korv', ...W.korv.slice(0, 3), 'Handla hos Korv-Göte', shop, null, 'KORV-GÖTE').hatch = 1;
}
// Short and plain: first that the game is saved, then what to do next.
// before the last fight: every weapon you own full, and nobody loses what they already have
function stock() {
  const l = [];
  for (const g in GUN) if (owned(g)) {
    const u = GUN[g];
    S[u.clip] = Math.max(S[u.clip], u.max());
    S[u.ammo] = Math.max(S[u.ammo], u.ammo === 'shells' ? 20 : u.ammo === 'pilar' ? QUIVER : 90);
    l.push(u.ammo === 'pilar' ? 'pil' : u.ammo);
  }
  P.rel = 0;
  G.save();
  sfx('pick');
  ui.toast([...new Set(l)].join(' ') + ' full', 4);
}
const ready = () => (S.q.ready && !S.q.igen) || alla();
function hostTalk(t, i) {
  if (G.hunt?.train) return;
  const party = G.with?.fest && G.with.who === HOSTS[i].who && G.with;
  S.kiosk = 0;
  S.totem = party ? 0 : i; /* at the party you wake up by the square */ P.hp = S.hpMax;
  fickan();
  sfx('bell');
  burst($V(party ? party.x : t.x, 1, party ? party.z : t.z), 24, '#ffc070', 3, .07, 4, 1.2, -1);
  const h = HOSTS[i], SAVED = ['Sparat. Stick nu.', 'Du igen? Sparat.', 'Sparat. Säg tack.'][Math.random() * 3 | 0], FULL = 'Och hel är du. Synd på plåster.';
  if (i) {
    const first = !S.q['host' + i];
    S.q['host' + i] = 1;
    G.save();
    h.n = (h.n ?? -1) + 1;
    return ui.talk(h.who, [...(first ? [...h.hi, 'Här sparar du spelet.', 'Dör du så vaknar du hos mig. Tyvärr.', [ME, 'Tack.']] : [SAVED, FULL, [ME, 'Något tips?']]), h.tips[h.n % h.tips.length], bossTip()].filter(Boolean), () => S.q.win && fraga(h.who));
  }
  // the task is yours from the start; met only says whether they have introduced themselves
  if (ready() || S.q.win) S.q.met = S.q.ringt = 1;
  G.save();
  const A = 'AMINA', two = l => {
    let j = 0;
    return l.map(q => Array.isArray(q) || !(j++ % 2) ? q : [A, q]);
  }, say = (l, done) => ui.talk('GUNILLA', two(l), done);
  if (S.q.win && S.q.igen === 2 && alla()) return say([SAVED, 'Alla sju igen? Då kommer Stinsen också.', [ME, 'Kom an.']], () => { stock(); startBoss(); });
  if (S.q.win) return say(S.q.igen ? [SAVED, FULL] : ['Du klarade det. Ren tur.', 'Vällingby är räddat. Gå hem nu.', [ME, 'Jag har en minigun kvar.']], () => fraga('GUNILLA'));
  // a boss has fallen already: whoever plays like that has been here before, so not a word about the bomb and the rest
  if (!S.q.met && FLAG.some(k => S.q[k])) return say(kvar() ? ['Du har visst varit ute redan.', 'Då slipper jag prata med dig.', 'Sparat. Stick nu.'] : ['Gunilla. Du har visst varit här förut.', 'Amina. Då slipper vi prata med dig.', 'Sparat. Stick nu.'], () => { S.q.met = 1; G.save(); });
  if (!S.q.met) return say([...({ gote: ['Göte. Du luktar flott.', 'Vi blev sjuka av din korv.'], gunilla: ['Där är du ju. Du skulle bara köpa mjölk.'], amina: ['Där är du ju. Kaffet blev kallt.'], algen: ['Gunilla. Har du horn på huvudet?', 'Amina. Det luktar blöt älg.'] }[jag()] || ['Gunilla. Stå inte så nära.', 'Amina. Du luktar.']), [ME, 'Vad har hänt?'], 'En bomb föll. Nu går de döda omkring.', 'Sju bossar styr stan. De syns på kompassen.', [ME, 'Och jag ska ta dem?'], 'Alla sju. Kom inte tillbaka innan dess.', 'Och smyg. De hör dig, klumpeduns.', 'Här sparar du. Dör du så vaknar du här.', [ME, { gote: 'Ni får ingen rabatt.', gunilla: 'Vakta min väska.', amina: 'Rör inte min termos.', algen: 'Jag tog med en minigun.' }[jag()] || 'Trevligt att träffas.']], () => { S.q.met = 1; G.save(); ui.toast('k:M map', 4); });
  if (ready()) return S.q.st2 ? say([SAVED, 'Stinsen är halvdöd och sur. Nu parerar han också.', 'Parera hans svar fem gånger, så går han ner på knä.', 'Här. Ammo till allt du bär. Sikta den här gången.', [ME, 'Kom an.']], () => { stock(); startBoss(); }) : say(['Alla sju? Det tog sin tid.', 'Nu kommer Stinsen. Ditt fel.', 'Lyser marken? Spring, dumbom.', 'Stampar han? Hoppa. Högt, om du orkar.', 'Här. Ammo till allt du bär. Missa inte.', [ME, 'Kom an.']], () => { S.q.boss = 1; stock(); startBoss(); });
  say([SAVED, FULL, ...[!S.q.polis && 'Polisen håller till i centrum. Rusar han, kliv åt sidan.', !S.q.ra && 'Skogsrået bor i Soluret. Han är långsam. Det är du med.', !S.q.chef && 'Chefen väntar på Coop. Går du in så stänger han bakom dig.', !S.q.vagnvakt && 'Vagnvakten är vid Lidl. Rör inte vagnarna. Eller jo.', !S.q.styrelsen && 'Styrelsen har möte i en källare vid höghusen. Knacka hårt.', !S.q.grannfru && 'Grannfrun bor nära Soluret. Trampa på gräset.', !S.q.galt && 'Något stort bor på parkeringen vid bussarna. Titta uppåt.'].filter(Boolean).slice(0, 3) /* the next three, not a whole list */]);
}
const HEART = '<i>♥</i>', pay = b => { if (S.kr < b.kr) { sfx('dry'); return false; } S.kr -= b.kr; b.get(); sfx('coin'); G.save(); return true; };
// pic: what is drawn on the card, n: the small mark on it, name: only for screen readers
function shop() {
  const list = () => [
    { pic: 'korv', name: 'Piller', kr: 5, get: () => { S.korv++; pillTip(); } }, { pic: 'ammo', n: '×6', name: '6 patroner', kr: 6, get: () => S.ammo += 6, ok: S.q.revolver }, { pic: 'shells', n: '×4', name: '4 hagelpatroner', kr: 8, get: () => S.shells += 4, ok: S.q.shotgun }, { pic: 'pil', n: '×2', name: '2 pilar', kr: 8, get: () => S.pilar = Math.min(QUIVER, S.pilar + 2), ok: S.pilar < QUIVER }, { pic: 'spikar', n: '×20', name: '20 spikar', kr: 6, get: () => S.spikar += 20, ok: S.q.spikpistol }, { pic: 'grov', n: '×6', name: '6 grova patroner', kr: 14, get: () => S.grova += 6, ok: S.q.magnum }, { pic: 'kula', n: '×4', name: '4 älgkulor', kr: 16, get: () => S.kulor += 4, ok: S.q.studsare },
    { pic: S.q.spik ? 'spik2' : 'spik1', name: S.q.spik ? 'Taggtråd runt träet' : 'Spik i träet', kr: S.q.spik ? 40 : 20, get: () => S.q.spik = (S.q.spik || 0) + 1, ok: !(S.q.spik > 1) }, { pic: 'damp', name: 'Ljuddämpare', kr: 30, get: () => S.q.damp = 1, ok: !S.q.damp }, { pic: 'mag', n: '10', name: 'Större magasin', kr: 25, get: () => S.q.mag = 1, ok: !S.q.mag }, { pic: 'rulle', n: '+' + HEART, name: 'Tunnbrödrulle, ett hjärta till', kr: 30, get: () => { S.hpMax += 2; P.hp = S.hpMax; S.q.rulle = 1; }, ok: !S.q.rulle }
  ].filter(b => b.ok === undefined || b.ok), open = () => ui.shop('KORV-GÖTE', list, () => S.kr, pay);
  if (S.q.tips) { const l = sistaTips(shop, true); return l ? ui.talk('KORV-GÖTE', l, open) : open(); }
  S.q.tips = 1;
  ui.talk('KORV-GÖTE', jag() === 'gote' ? ['Nästa!', [ME, 'Det här är min grill.'], 'Var. Du gick ut.', [ME, 'Jag skulle bara kissa.'], 'Personalen betalar fullt pris.', 'Chefen på Coop har pengar i kassaskåpet. Tjata på honom.'] : ['Vad glor du på?', [ME, 'Har du korv?'], 'Slut. Du får piller.', 'Inga pengar, inga varor.', 'Chefen på Coop har pengar i kassaskåpet. Tjata på honom.'], open);
}

// the pharmacist patches you up; the first time it is on the house
function pharmacy() {
  const list = () => [{ pic: 'aid', n: HEART.repeat(3), name: 'Full hälsa', kr: S.q.apotek ? 4 : 0, get: () => { P.hp = S.hpMax; S.q.apotek = 1; sfx('heal'); }, ok: P.hp < S.hpMax || !S.q.apotek }, { pic: 'vitamin', n: '+' + HEART, name: 'Vitaminer, ett hjärta till', kr: 25, get: () => { S.hpMax += 2; P.hp = S.hpMax; S.q.vitamin = 1; }, ok: !S.q.vitamin }, { pic: 'korv', name: 'Piller', kr: 5, get: () => { S.korv++; pillTip(); }, ok: 1 }].filter(b => b.ok);
  ui.shop('APOTEKAREN', list, () => S.kr, pay);
}

export function objective() {
  const m = [];
  if (G.hunt && !boss) return ['', m];
  if (boss) { return ['Besegra Stinsen', m]; }
  if (S.q.win && S.q.igen !== 2) return [S.q.igen ? 'De är vakna igen. Kör hårt.' : 'Vällingby sover. Strosa fritt.', m];
  const T = W.totems[0], at = (o, c, t) => m.push({ x: o.x, z: o.z, y: o.gy ??= groundY(o.x, o.z), c, t });
  if (ready()) { at(T, '!', paret()); return ['Gå tillbaka till ' + paret(), m]; }
  const p = SPOTS.find(s => s.id === 'polis'), deep = zoneOf(P.p) === 'coop', [cx, cz] = storeWorld(...(deep ? [52.6, 42] : [5.8, 0])), foe = (k, x, z, y, t) => {
    if (!S.q[k]) m.push({ x, z, y, c: 'boss', k, t, still: k === 'chef' && deep });
  }; /* inside Coop he comes by himself: no ring in the air over a place where there is nothing to do */
  foe('polis', p.x, p.z, 0, 'Polisen');
  foe('ra', 134, -192, 0, 'Skogsrået');
  foe('chef', cx, cz, deep ? P.p.y : 0, 'Butikschefen');
  for (const [k, t] of [['vagnvakt', 'Vagnvakten'], ['styrelsen', 'Styrelsen'], ['grannfru', 'Grannfrun'], ['galt', 'Vildsvinet']]) {
    const s = SPOTS.find(q => q.id === k);
    if (s) foe(k, s.x, s.z, s.gy ??= groundY(s.x, s.z), t);
  }
  const n = m.length;
  return [n > 1 ? `Besegra ${['två', 'tre', 'fyra', 'fem', 'sex', 'sju'][n - 2]} bossar` : 'Besegra en boss till', m];
}

// ------------------------------------------------------------------ save, loop
// into another body in the middle of a game. In the boss hunt and the training only the looks change, the town does not
// beaten once: the antlered one is let out, for good. And he always has his minigun, whether he begins with it or is chosen on the way
const vunnit = () => {
  if (G.set.vunnit) return false;
  G.set.vunnit = 1;
  G.keep?.();
  return true;
}, beltad = () => { S.q.minigun = 1; S.gclip = RUNDOR; S.gband = 999; };
G.oppen = oppen;
G.byt = k => {
  if (G.hunt) return bli(jag(), k);
  S.vem = k;
  bli(k);
  if (k === 'algen' && !S.q.minigun) beltad(); /* somebody may have come back to where you stand */ for (const n of G.npcs) {
    const x = P.p.x - n.x, z = P.p.z - n.z, d = Math.hypot(x, z);
    if (d > .95 || Math.abs(P.p.y - (n.y || 0)) > 1.5) continue;
    P.p.x = n.x + (d > .05 ? x / d : Math.sin(n.a));
    P.p.z = n.z + (d > .05 ? z / d : Math.cos(n.a));
  }
  G.save();
};
G.save = () => {
  if (G.hunt) return; /* a boss hunt leaves no trace */ try { localStorage.setItem('blod-i-vasterort', JSON.stringify({ S, stats: G.stats })); } catch { }
};
G.hasSave = () => { try { return !!localStorage.getItem('blod-i-vasterort'); } catch { return false; } };
// a save that is broken: what cannot be used is as in a new game, and with nothing left to use it is a new game
const hel = d => {
  if (!d?.S || typeof d.S !== 'object') return undefined;
  const ny = FRESH(), ok = (v, n) => typeof n === 'number' ? Number.isFinite(v) : !!v && typeof v === 'object';
  for (const k in ny) if (k in d.S && !ok(d.S[k], ny[k])) delete d.S[k];
  if (!(d.S.hpMax > 0)) delete d.S.hpMax;
  if (d.S.totem !== undefined && !W.totems[d.S.totem]) d.S.totem = 0;
  const s = d.stats;
  d.stats = Object.fromEntries(['kills', 'deaths', 'time'].map(k => [k, Number.isFinite(s?.[k]) ? s[k] : 0]));
  return d;
};
G.begin = (cont, vem) => { if (!cont) lugna(); if (!G.hunt?.train) endTraning(); startAudio(); callOff(); tipsOff(); ui?.closeTalk(); /* a talk left open would go on taking the keys */ ui?.deathOff(); let d; if (cont) try { d = hel(JSON.parse(localStorage.getItem('blod-i-vasterort'))); } catch { } S = G.S = Object.assign(FRESH(), d?.S); for (const k of ['cans', 'bangs', 'kotteN', 'surN']) delete S[k]; /* a save from when he could throw things */ if (!S.q.revolver) { S.q.revolver = 1; S.ammo += 12; } if (!S.q.shotgun) { S.q.shotgun = 1; S.shells += 4; S.sclip = 2; } if (!S.q.pilbage) { S.q.pilbage = 1; S.pilar = Math.max(S.pilar, 7); S.pclip = 1; } if (!S.q[P.gun]) P.gun = 'revolver'; // everyone starts with the pistol, the shotgun and the bow
  if (!d && vem) S.vem = vem; if (S.q.win && !G.hunt) vunnit(); if (d && !G.manual && !G.hunt) S.vem ||= 'bla'; /* a game saved before you could choose */ bli(S.vem, G.hunt && !G.hunt.train ? dela() : S.vem); if (!d && !G.hunt) { P.eq = P.was = 'bat'; P.gun = 'revolver'; } /* what he held in the game before is not in his hand in a new one */ anew(); lugnt(); if (!d && !G.hunt && vem === 'algen') { beltad(); P.gun = P.eq = 'minigun'; } if (d) G.stats = d.stats; else { G.stats = { kills: 0, deaths: 0, time: 0 }; renewWalkers(); } for (const q of picks) scene.remove(q.m); picks.length = 0; for (const q of fx) scene.remove(q.m); fx.length = 0; stadaLosa(); for (const c of chests) c.lid.rotation.x = c.open() ? -1.9 : 0; { const q = S.q, r = S.relics; if ((r.B && !q.igen) || S.dead.ra) q.ra = 1; if (q.ra) S.dead.ra ||= [134, -192, 0]; if (q.fallen && !q.chef) { q.chef = 1; S.kr += 40; if (!q.win) S.hpMax += 2; } delete q.fallen; /* the game was closed while the manager said his last words */ if (S.dead.polis) q.polis = 1; if (S.dead.vagnvakt) q.vagnvakt = 1; if (S.dead.styrelsen) q.styrelsen = 1; if (S.dead.grannfru) q.grannfru = 1; if (S.dead.galt) q.galt = 1; if ((r.A && r.B && r.C) || q.ringt || q.boss || q.st2 || q.win) q.ready = 1; /* he was on his way already when three were enough */ } for (const q of ROOMS) if (!S.q['r' + q.n]) { const [x, z] = q.loot ? roomWorld(q, ...q.loot) : roomWorld(q, q.kind === 'port' ? -.2 : q.lo ? -1.9 : 1.6, q.d - .8); drop(['korv', 'ammo', 'shells', 'kr'][q.n % 4], $V(x, 0, z), true); Object.assign(picks.at(-1), { room: q.n, still: 1 }); } for (const [k, x, z, n] of HALL_LOOT) if (!S.q['r' + n]) { drop(k, $V(x, 0, z), true); Object.assign(picks.at(-1), { room: n, still: 1 }); } if (S.q.win && !S.q.igen) for (const s of SPOTS) S.dead[s.id] ||= [+s.x.toFixed(1), +s.z.toFixed(1), 0, s.y]; G.dawnT = S.q.win ? 1 : 0; clearLures(); clearWild(); clearOdd(); layAll(); G.lmb = false; toTotem(); if (!d) hemma(); spawnAll(); owed(k => SPECIAL[k]()); { let i = 0; for (const q of picks) if (q.special) { q.mine = 1.2 + i++ * 1.2; q.m.visible = false; } } /* what he has won is his, also after a pause */ G.mode = 'play'; G.tip = 0; if (!d && G.hunt && !G.hunt.train && G.set.tips && !G.set.ror) G.vapenTip(); };
// how to change weapon: once, for whoever has not seen the film of how to move (tips.js), never in every new game
G.vapenTip = () => { G.tip = G.t + 8; ui.toast('Håll in k:Tab = revolver shotgun pilbage bat', 8); };
let lampT = 0, shop3d = null; const near = [];
// the interior is drawn only while you are close to it, and the town is skipped while you are down in Coop
function loadStore(zn, dt) {
  const f = G.mode === 'title' ? cam.position : P.p, [u, v] = storeLocal(f.x, f.z), d = Math.hypot(Math.max(0, 1 - u, u - 85), Math.max(0, -v, v - 51));
  shop3d.visible = d < 60;
  W.plug.visible = !shop3d.visible;
  W.out.visible = zn !== 'coop';
  ren.shadowMap.autoUpdate = zn !== 'coop';
  if (d < 40) moveDoors(W, dt, q => Math.hypot(q.x - P.p.x, q.z - P.p.z) < 5 || enemies.some(e => e.st !== 'dead' && (e.st !== 'idle' || e.srch > 0) && Math.hypot(q.x - e.p.x, q.z - e.p.z) < 3.5));
}
function ambience(dt) {
  sky.u.uT.value += dt;
  const c = P.p, zn = G.mode === 'title' ? null : storeZone(c.x, c.z, c.y);
  loadStore(zn, dt);
  if (G.mode !== 'title') moveHall(scene, c);
  sky.sky.position.copy(cam.position);
  sky.far.position.x = cam.position.x;
  sky.far.position.z = cam.position.z;
  updDay(dt);
  const day = G.day * (1 - G.rg || 0);
  G.rg = lerp(G.rg || 0, G.rage || 0, dt * 1.2);
  sky.u.dawn.value = G.dawn;
  sky.u.day.value = G.day;
  sky.far.material.color.set(0x16152c).lerp(TMP.set(0x7487a0), G.day);
  sky.u.rage.value = G.rg;
  FOG.set('#2c2a4e').lerp(TMP.set('#c98a5c'), G.dawn).lerp(TMP.set('#a9bccb'), G.day).lerp(TMP.set('#3a0806'), G.rg * .8);
  scene.fog.color.copy(FOG);
  scene.fog.density = lerp(.0105, .006, G.dawn);
  G.ind = lerp(G.ind || 0, !zn ? 0 : zn === 'hall' ? .45 : 1, Math.min(1, dt * 4));
  hemi.intensity = lerp(HEMI, 3.4, G.dawn) * (1 - .66 * G.ind);
  G.rm = lerp(G.rm || 0, P.room ? P.room.kind === 'port' ? .74 : .5 : G.mode !== 'title' && (ceilAt(c.x, c.z, c.y) ?? 9) < 5 ? c.y < -1.8 ? .62 : .4 : 0, Math.min(1, dt * 5));
  hemi.intensity *= 1 - G.rm;
  G.bo = lerp(G.bo || 0, G.blackout && zn === 'coop' ? 1 : 0, Math.min(1, dt * 6));
  hemi.intensity *= (1 - .84 * G.bo) * (1 - .97 * (G.svart || 0));
  moon.intensity = (1 - G.rm) * 1.25 * (1 - .8 * G.ind);
  moon.intensity *= 1 - day;
  sun.intensity = zn === 'coop' ? 0 : lerp(2.7, 4.2, G.dawn) * (1 - (G.svart || 0));
  G.dust.visible = !zn && !P.room && !metroZone(c.x, c.z, c.y);
  moveRooms(dt, G.mode === 'title' ? cam.position : c, !!boss);
  if (P.room?.click) sfx('door', 4);
  for (const q of ROOMS) q.click = false;
  sun.color.set('#ffa486').lerp(TMP.set('#ffd9a0'), G.dawn).lerp(TMP.set('#fff4e2'), G.day).lerp(TMP.set('#ff3018'), G.rg * .7);
  const f = G.mode === 'title' ? cam.position : c;
  aimSun(f.x, f.z);
  if (G.relight) { G.relight = 0; lampT = 0; }
  if ((lampT -= dt) < 0) {
    lampT = zn ? .1 : .25;
    near.length = 0;
    for (const l of W.lamps) {
      if ((l.on && !l.on()) || (zn === 'coop' && !!l.dark !== !!G.blackout) || (l.dark && zn !== 'coop') || (P.room && G.mode !== 'title' && !l.on) || (!zn && (l.y - sank(l.x, l.z) < -1) !== (c.y - sank(c.x, c.z) < -1.8 && !onHill(c.x, c.z))) || (zn && zn !== 'hall' ? l.in === undefined : l.in && zn !== 'hall')) continue;
      const d = (l.x - f.x) ** 2 + (l.z - f.z) ** 2 + ((l.y - f.y) * 2) ** 2;
      if (d < 3200) near.push([d, l]);
    }
    near.sort((a, b) => a[0] - b[0]);
    W.cullSigns(f);
    W.cullSmall(f, G.far);
  }
  lights.forEach((L, i) => {
    const n = near[i];
    if (!n) { L.intensity = 0; return; }
    const l = n[1], fd = clamp((3000 - n[0]) / 1400, 0, 1);
    L.position.set(l.x, l.y, l.z);
    L.color.setHex(l.c);
    L.intensity = l.i * (1 - .8 * day * (1 - G.ind) * (1 - Math.min(1, G.rm * 2.5))) * (wasMe ? clamp((Math.hypot(l.x - P.p.x, l.z - P.p.z) - .4) / 3.5, .12, 1) : 1) * fd * (.86 + .14 * Math.sin(G.t * 9 + l.f) * Math.sin(G.t * 5.3 + l.f * 2)) * (l.flick && Math.sin(G.t * 23 + l.f) * Math.sin(G.t * 3.1 + l.f) > .72 ? .15 : 1) * (1 - (G.svart || 0));
  });
  updChef(lights);
  G.muzzle.intensity *= Math.exp(-dt * 26);
  const q = G.dust.geometry.attributes.position, a = q.array;
  for (let i = 0; i < a.length; i += 3) {
    a[i] += dt * (1.1 + Math.sin(i + G.t) * .5);
    if ((a[i + 1] -= dt * (.45 + (i % 7) * .06)) < 0) a[i + 1] += 9;
    a[i + 2] += dt * .4;
    if (a[i] - f.x > 25) a[i] -= 50;
    if (a[i] - f.x < -25) a[i] += 50;
    if (a[i + 2] - f.z > 25) a[i + 2] -= 50;
    if (a[i + 2] - f.z < -25) a[i + 2] += 50;
  }
  q.needsUpdate = true;
  let ch = false;
  parts.a.forEach((p, i) => {
    if (p.l <= 0) return;
    ch = true;
    p.l -= dt;
    p.v.y -= p.g * dt;
    p.p.addScaledVector(p.v, dt);
    const g = groundY(p.p.x, p.p.z, p.p.y) + .03;
    if (p.p.y < g && p.g > 0) { p.p.y = g; p.v.multiplyScalar(.4); p.v.y = 0; }
    const s = p.l <= 0 ? 0 : p.s * Math.min(1, p.l / p.L * 2);
    M4.compose(p.p, QQ, TMPV.set(s, s, s));
    parts.m.setMatrixAt(i, M4);
  });
  parts.m.visible = ch;
  if (ch) parts.m.instanceMatrix.needsUpdate = true;
  for (let i = fx.length - 1; i >= 0; i--) if ((fx[i].t -= dt) < 0) { scene.remove(fx[i].m); fx.splice(i, 1); }
  W.you = P.p;
  for (const u of W.update) u(dt);
  updFlags(dt);
  updGab(dt); updLiv(dt);
  updBaron(dt);
  updJm();
  updTeg(dt); updBio(dt); updTju();
  updFest(dt, f);
  updPeople(dt, f);
  updWalkers(dt, f);
  updDwellers(dt);
  updWild(dt);
  updOdd(dt);
  W.lit.value = lerp(.32, .05, clamp(G.rm * 2, 0, 1));
  for (const o of chests) { const t = o.open() ? -1.9 : 0; o.lid.rotation.x = lerp(o.lid.rotation.x, t, Math.min(1, dt * 5)); }
  const sp = speaker(), at = G.mode === 'talk' ? cam.position : c, fw = cam.getWorldDirection(FWD);
  let nr = 0;
  for (const n of G.npcs || []) {
    nr++;
    if ((call()?.open > 0 || tips()) && n.who && G.npcs.indexOf(n) < 2) continue; /* they are on the phone, see call.js */ if (n.fest) continue; /* at the party, see fest.js */ const d = Math.hypot(n.x - c.x, n.z - c.z);
    n.r.root.visible = d < 90;
    const role = n.gab ? n.gab.who === n ? 'say' : null : !sp ? null : n === sp ? 'say' : Math.hypot(n.x - sp.x, n.z - sp.z) < 4 ? 'gurn' : null;
    if (sp) n.mate = role === 'say' ? G.npcs.find(q => q !== n && Math.hypot(q.x - n.x, q.z - n.z) < 4) : role && sp;
    const mn = manner(n, dt, role), g = n.gab ? n.gab.who === n ? n.gab.to : n.gab.who : role && n.chat ? n.mate : at,
      t = d < 7 || n.flag ? Math.atan2(g.x - n.x, g.z - n.z) : n.a;
    n.r.root.rotation.y += angd(n.r.root.rotation.y, t) * Math.min(1, dt * (role ? 6 : 3));
    if (d < 90) {
      n.acc = (n.acc || 0) + dt;
      if (!role && (d > 42 || (d > 9 && (n.x - cam.position.x) * fw.x + (n.z - cam.position.z) * fw.z < -2)) && (frame + nr) % 4) continue; /* far off, or behind the camera: a quarter of the movements */ const t = Math.min(.12, n.acc);
      n.acc = 0;
      animate(n.r, { speed: 0, dt: t, ...mn });
      if (!n.hatch && (festive() || n.dans)) glad(n, n.r, t, !role && !sp && !n.flag && d < 50, .55);
    }
  }
  if (G.mode === 'talk' && !call()) updMe(dt);
  updCall(dt);
  updAuras(dt);
}
export const isFree2 = (x, z, y, m = .45) => {
  if (!inside(x, z)) return false;
  const p = $V(x, groundY(x, z, y), z);
  collide(p, .42);
  return Math.hypot(p.x - x, p.z - z) < m;
};
const TMP = new THREE.Color(), TMPV = $V(), FWD = $V();
const HEAVY = .5; // how much slower still
export function step(dt) {
  const real = dt;
  if (updWheel(dt)) return;
  G.t += dt;
  if (G.mode === 'title') {
    G.tcam += dt;
    const a = Math.sin(G.tcam * .07) * .72 - .28; /* further to the right stands a market tent */ cam.position.set(-37 + a * 2.5, 2.6 + a * .4, -21 - a * 2.5);
    cam.lookAt(-55 + a * 2, 6.4, 14 + a * 2);
    P.r.root.visible = true;
    P.r.root.position.set(P.p.x, 0, P.p.z);
    for (const e of enemies) { e.r.root.visible = e.p.distanceTo(cam.position) < 80; if (e.kind === 'mas' && !e.frozen) updGull(e, dt, 99); }
    ambience(dt);
    return;
  }
  updGold(dt);
  updBlod(dt);
  updSvep(dt);
  if (hitstop > 0) updVagor(dt * .08);
  else updVagor(dt);
  updVagnar(hitstop > 0 ? dt * .08 : dt);
  updBilar(hitstop > 0 ? dt * .08 : dt);
  updPorten(hitstop > 0 ? dt * .08 : dt);
  updFrun(dt);
  if (hitstop > 0) { hitstop -= dt; dt *= .08; }
  if (G.hunt?.slow < 1 && G.mode === 'play') dt *= G.hunt.slow; // in training it waits for you
  tipDue(real); if (G.mode === 'tips') { updTips(real); audio.rate = 1; ambience(real); return; }
  filmDue(); if (G.mode === 'film') { slockna(dt); updFilm(dt); audio.rate = 1; ambience(dt); return; }
  // sliding slows the world down, and you a little less
  if (G.mode === 'play' && P.hard && (P.hard < 2 || P.slowly) && P.swing > 0 && P.swing < .6 || (G.mode === 'play' && P.jump?.e && P.jump.q > .34 && P.jump.q < .74)) G.sm = G.sm > .5 ? Math.max(.5, G.sm - dt * 4) : Math.min(.5, (G.sm || 0) + dt * 9);
  else G.sm = clamp((G.sm || 0) + dt * (G.mode === 'play' && (P.slide > 0 || (P.leap > 0 && P.how !== 'step' && !(P.how === 'duck' && P.leap > (P.blk ? .75 : .65)))) ? P.leap > 0 ? 14 : 8 : -4), 0, 1);
  const sm = G.sm * G.sm * (3 - 2 * G.sm);
  let pd = dt * lerp(1, P.leap > 0 && (bakat(P.glid) && P.glid.u > SPARK) && !P.glid.down ? .45 : .6, sm);
  dt *= lerp(1, P.leap > 0 && P.blk ? P.blk.lo : .28, sm);
  audio.rate = lerp(1, .5, sm);
  if (G.sakta < 1 && G.mode === 'play') {
    const k = G.sakta,
      w = real > 0 ? dt / real : 1; /* two pictures can carry the same time: 0 / 0 is not a number, and then the camera and the boar were gone for good while the sound went on */ pd = Math.min(pd, real * lerp(1, .62, (1 - k) / .8));
    dt = real * Math.min(w, k);
    audio.rate = Math.min(audio.rate, lerp(.5, 1, (k - .2) / .8));
  }
  G.real = real; // the boar's last charge (sista.js)
  // the blow after a perfect parry: he winds up at speed, and just as it goes in the world is heavy for a moment, for both of them alike
  G.hv = clamp((G.hv || 0) + (G.mode === 'play' && P.hard === 1 && !P.move && P.swing > .24 && P.swing < .6 ? 11 : -5) * real, 0, 1);
  { const h = G.hv * G.hv * (3 - 2 * G.hv), k = lerp(1, HEAVY, h); pd *= k; dt *= k; audio.rate *= lerp(1, .8, h); }
  if (G.mode === 'play' || G.mode === 'end') {
    G.stats.time += dt;
    updPlayer(pd);
    updHan(dt); updEnemies(dt);
    updHunt(dt);
    updWave(dt);
    updScene(dt);
    updShots(dt);
    updLures(dt);
    updPicks(dt);
  }
  talkCam(dt);
  ambience(dt);
  showPlatform(W, cam.position);
  showKlotter(cam.position);
}
// the light over at theirs is that of the street, whatever cellar he is standing in himself
function half(draw, at_ = eyes.position) {
  const T = W.totems[0], u = fin.uniforms,
    keep = [hemi.intensity, moon.intensity, sun.intensity, u.expo.value, u.low.value, u.sneak.value, W.out.visible, shop3d.visible, W.plug.visible],
    at = lights.map(l => [l.position.clone(), l.color.getHex(), l.intensity]),
    l = W.lamps.map(l => [Math.hypot(l.x - T.x, l.z - T.z), l]).filter(([d, l]) => d < 30 && l.y - sank(l.x, l.z) > -1 && !l.in && (!l.on || l.on())).sort((a, b) => a[0] - b[0]);
  hemi.intensity = lerp(HEMI, 3.4, G.dawn);
  moon.intensity = 1.25 * (1 - G.day);
  sun.intensity = lerp(2.7, 4.2, G.dawn);
  u.expo.value = 1.06;
  u.low.value = u.sneak.value = 0;
  W.out.visible = true;
  shop3d.visible = false;
  W.plug.visible = true;
  W.cullSigns(T);
  W.cullSmall(T, G.far);
  lights.forEach((q, i) => {
    const n = l[i];
    if (!n) { q.intensity = 0; return; }
    q.position.set(n[1].x, n[1].y, n[1].z);
    q.color.setHex(n[1].c);
    q.intensity = n[1].i * .4 * (1 - .8 * G.day);
  });
  sky.sky.position.copy(at_); const f = sky.far.position.clone(); sky.far.position.x = at_.x; sky.far.position.z = at_.z; draw();
  sky.sky.position.copy(cam.position);
  sky.far.position.copy(f);
  [hemi.intensity, moon.intensity, sun.intensity, u.expo.value, u.low.value, u.sneak.value, W.out.visible, shop3d.visible, W.plug.visible] = keep;
  lights.forEach((q, i) => { q.position.copy(at[i][0]); q.color.setHex(at[i][1]); q.intensity = at[i][2]; });
  W.cullSigns(P.p);
  W.cullSmall(P.p, G.far);
}
export function render(dt) {
  const u = fin.uniforms;
  u.uT.value = G.t % 100;
  u.hurt.value = P.hurt;
  u.slow.value = G.sm || 0;
  u.expo.value = 1.06 + 1.15 * Math.min(1, (G.ind || 0) * 1.4) * (1 - .55 * (G.bo || 0)) * (1 - .6 * (G.svart || 0)) + .8 * (G.rm || 0);
  u.lum.value = G.set.lum;
  u.gold.value = P.gold ? P.gold * P.gold : 0;
  u.low.value = G.mode === 'play' && P.hp <= 4 ? 1 : 0;
  u.sneak.value = lerp(u.sneak.value, P.crouch ? 1 : 0, Math.min(1, dt * 8));
  comp.render(dt);
}

export { picks, pickMesh, scene, P, W, inter, enemies, burst, muffle, outer, hurtE, noise, hear, spawn, drop, drop_, ui };
// every rail in the town, see racken.js. Asked for when everything stands where it shall
G.layRails = () => {
  const q = $V(), at = (x, z, y, r) => { q.set(x, y, z); collide(q, r); return Math.hypot(q.x - x, q.z - z); };
  const seats = findSeats({ ground: groundY, clear: (a, b) => rayWalls(a[0], a[1] + .7, a[2], b[0], b[1] + .7, b[2]) === 1, walk: (x, z, y) => !inBuilding(x, z) && inside(x, z, .5) && at(x, z, y, .42) < .3, free: (x, y, z) => { if (inBuilding(x, z)) return false; q.high = 1; const d = at(x, z, y, .26); q.high = 0; return d < .02; } });
  moreRails(L => findRails({ ground: groundY, clear: (a, b) => rayWalls(a[0], a[1] + 1, a[2], b[0], b[1] + 1, b[2]) === 1, walk: (x, z, y) => !inBuilding(x, z) && inside(x, z, .5) && at(x, z, y, .42) < .3, room: (x, y, z) => {
    if (inBuilding(x, z)) return false;
    q.high = Math.max(.01, y - groundY(x, z, y - 1));
    const d = at(x, z, y, .26);
    q.high = 0;
    return d < .02;
  } }, L).filter(([p]) => { const i = p.length >> 1, a = p[i - 1], b = p[i], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, z = (a[2] + b[2]) / 2, l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return !nearWall(x + (b[2] - a[2]) / l * .05, z - (b[0] - a[0]) / l * .05, y + .5, y + 1.2, .12); }) /* the sill under a wall of glass is no rail */, W.fountains, W.entreRails, seats);
  // a rail that nothing stopped him at gets something that does. Only him, see collide
  const thin = (R, k, s) => { const a = R.p[k - 1], b = R.p[k], l = Math.hypot(b[0] - a[0], b[2] - a[2]), nx = (b[2] - a[2]) / l * s, nz = -(b[0] - a[0]) / l * s, x = (a[0] + b[0]) / 2, z = (a[2] + b[2]) / 2, y = (a[1] + b[1]) / 2; q.set(x + nx * .9, 0, z + nz * .9); q.y = groundY(q.x, q.z, y - .9); if (y - q.y < .35 || y - q.y > 1.75) return false; for (let i = 0; i < 15; i++) { q.x -= nx * .12; q.z -= nz * .12; collide(q, .42); } return (q.x - x) * nx + (q.z - z) * nz < -.1; };
  for (const R of allRails()) if (!R.back && !R.loop) for (let k = 1; k < R.p.length; k++) { const a = R.p[k - 1], b = R.p[k]; if (Math.hypot(b[0] - a[0], b[2] - a[2]) < .15 || !(thin(R, k, 1) || thin(R, k, -1))) continue; const y = Math.min(a[1], b[1]); addSeg(a[0], a[2], b[0], b[2], y - 1.4 - Math.abs(a[1] - b[1]), y - .12, false).rack = 1; }
  trimTops(allSegs());
};
Object.assign(G, { spawnAll, raBegin, VILA, spark: { ta: taSpark, av: avSpark, nar: narSpark, slapp }, hear, hanState, LINOR, skugga, updPicks, tju, lugn: LUGN, onRail, allTops, kant, TAKT, MORSE, segs: allSegs, nearWall, animate, spelat, visaAntal, frun: frunState, slappFru, inView, thick, tips, visaRor, tipKey, tipLines, learnt, tipAt: PLACE, slappUt, portDor, portHal: broken, bilar, HUV, skallar, hemBilar, lanaBilar, inBuilding, losa, vack, sov, fraga, awake, alertE, emptied, bulk, varning, raBegin, fest, hugger, rows, startTraning, KAPITEL, ROPEN, klar, endBoss: () => endBoss(), NOW, SEE, glimt, eta, collide, hallZone, hallState, hallAt, hallUv, HALLSHOPS, hallNow: () => moveHall(scene, P.p, true), WILD, arrows, vagor, vagnar, met, stock, quake, odd, sendMan, sendCart, clearOdd, wildNoise: startle, angry, callsNow, FLOCKS, noise, wave, ostAt, ostFall, BLOWS, MOVES, HELD, wayOf, dod, hurt: hurtPlayer, raHit, roofs, roofAt, allRails, scene_, coopScene, trainScene, train_, storeLocal, fire, hillY, drop, inside, edge, FENCE, backWorld, onHill, call, callDue, answer, callLines, tear, eyes, redness, yieldNow, gabbing, bossTip, sistaTips, sist, SISTA, TIPS: BOSSTIPS, KT, KOL, PIT, onPit, kirAt, walkY, onRoad, trenchLocal, wild, sendRat, gullsAt, lightOf, isFree, garOpen: OPEN, garWorld, garLocal, garZone, gangWorld, gangLocal, gangZone, folkLines: [...folkLines, ...walkLines], stroll, roomLocal, MELEE, meleeSpots, film, skipFilm, announce, pic, arms, GUN, SLOTS, speaker, SKINS, wheel, owned, equip, objective, shots, spawn, shoot, folk, dwellers, stairWorld, cars, chef, lures, alarm, attract, trenchWorld, SCRIBBLES, duel, startDuel, walk: isFree2, inCar, free: (x, z) => !inCar(x, z) && isFree(x, z, .44), step, render, enemies, inter, chests, startBoss, press, getBoss: () => boss, stream, ROOMS, roomWorld, roomAt, zoneOf, storeWorld, storeZone, KIND, hurtE, groundY, rayWalls, picks, look, toTotem });
