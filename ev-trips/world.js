// The 3D world: one relief map of South India, used as a map and as the ground you drive on.
// 1 km = 6 units. Heights are exaggerated 4x while driving and more on the map.
import * as T from '../assets/vendor/three.min.js';
import {BOX, TRIPS} from './data.js';
import {geo} from './planner.js';
import {createLook, picture} from './look.js';
import {curvv} from './car.js';
import * as M from './props.js';
import {routeLine, mapClouds, birds, cable, gunCable} from './motion.js';
import {createCamera} from './camera.js';

const K = 6, V = .024, LON0 = 76.8, LAT0 = 12.2, KX = 111.32*Math.cos(12.2*Math.PI/180)*K, KZ = 110.9*K, MET = .36;   // MET: how big one metre of car, tree or house is drawn
const px = lon => (lon-LON0)*KX, pz = lat => -(lat-LAT0)*KZ;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a+(b-a)*t, smooth = (a, b, v) => { v = clamp((v-a)/(b-a), 0, 1); return v*v*(3-2*v); };
const rnd = s => { s = Math.sin(s*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const h2 = (x, y) => { const s = Math.sin(x*127.1+y*311.7)*43758.5453; return s-Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x-i, v = y-j; u = u*u*(3-2*u); v = v*v*(3-2*v); return mix(mix(h2(i, j), h2(i+1, j), u), mix(h2(i, j+1), h2(i+1, j+1), u), v); };
const C = c => new T.Color(c);

// let the page breathe between two pieces of heavy work
const breathe = () => new Promise(r => setTimeout(r));
// a big shape cut into squares of ground, so the parts outside the picture are not drawn. All parts share the same points
function split(g, size, stride = 3){ const p = g.attributes.position.array, ix = g.index?.array, n = ix ? ix.length : p.length/3, B = new Map(); for(let i = 0; i < n; i += stride){ const v = ix ? ix[i] : i, k = Math.floor(p[v*3]/size)*4096+Math.floor(p[v*3+2]/size); let l = B.get(k); if(!l) B.set(k, l = []); for(let j = 0; j < stride; j++) l.push(ix ? ix[i+j] : i+j); }
  return [...B.values()].map(l => part(g, new Uint32Array(l))); }
function part(g, ix){ const o = new T.BufferGeometry(), p = g.attributes.position.array, b = new T.Box3(), v = new T.Vector3(); for(const n in g.attributes) o.setAttribute(n, g.attributes[n]); o.setIndex(new T.BufferAttribute(ix, 1)); for(const i of ix) b.expandByPoint(v.set(p[i*3], p[i*3+1], p[i*3+2])); o.boundingSphere = b.getBoundingSphere(new T.Sphere()); return o; }
// things that never move need their place worked out only once
const freeze = g => { g.updateMatrixWorld(true); g.updateMatrixWorld = () => {}; return g; };

// a painted board, for places without a photo
function sign(t){ const c = document.createElement('canvas'); c.width = 705; c.height = 465; const x = c.getContext('2d'); x.fillStyle = '#1b4a42'; x.fillRect(0, 0, 705, 465); x.strokeStyle = '#f7b500'; x.lineWidth = 10; x.strokeRect(22, 22, 661, 421); x.fillStyle = '#fbfdfc'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '68px "Yatra One", serif'; const L = ['']; for(const w of t.split(' ')){ if(x.measureText(L.at(-1)+w).width > 570 && L.at(-1)) L.push(''); L[L.length-1] += w+' '; } L.forEach((l, i) => x.fillText(l.trim(), 352, 232+(i-(L.length-1)/2)*84)); const q = new T.CanvasTexture(c); q.colorSpace = T.SRGBColorSpace; return q; }

// the brown sign Indian highways use for sights
function brown(a, b){ const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#6f3414'; x.fillRect(0, 0, 512, 256); x.strokeStyle = '#fff'; x.lineWidth = 7; x.strokeRect(12, 12, 488, 232); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let f = 52, L; do { x.font = `700 ${f}px Mukta, sans-serif`; L = ['']; for(const w of a.split(' ')){ if(x.measureText(L.at(-1)+w).width > 450 && L.at(-1)) L.push(''); L[L.length-1] += w+' '; } f -= 5; } while(L.length > 2 && f > 28); L = L.slice(0, 3); const h = f+9; L.forEach((l, i) => x.fillText(l.trim(), 256, 104+(i-(L.length-1)/2)*h)); x.font = '400 38px Mukta, sans-serif'; x.fillText(b, 256, 210); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }

export async function createWorld(canvas, labelBox, {photo, onTick = () => {}, onPick = () => {}, onStop = () => {}, calm = false} = {}){
  const want = new URLSearchParams(location.search).get('quality'), small = want ? want === 'low' : matchMedia('(max-width:760px)').matches || (navigator.hardwareConcurrency||8) <= 4;   // ?quality=high or low
  const R = new T.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
  let dpr = Math.min(devicePixelRatio, small ? 1.5 : 2);
  R.debug.checkShaderErrors = new URLSearchParams(location.search).has('debug');   // asking after every shader makes the page wait for the graphics driver; ?debug turns it on
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(46, 1, .3, 20000), look = await createLook(R, scene, small), sun = look.sun;

  // heights
  const im = new Image(); im.src = new URL('./terrain.png', import.meta.url); await im.decode();
  const HW = im.width, HH = im.height, cv = document.createElement('canvas'); cv.width = HW; cv.height = HH; const cx = cv.getContext('2d', {willReadFrequently:true}); cx.drawImage(im, 0, 0);
  const raw = cx.getImageData(0, 0, HW, HH).data, H = new Float32Array(HW*HH); for(let i = 0; i < H.length; i++){ const v = raw[i*4]; H[i] = v ? Math.max(3, ((v-5)/250)**2*2700) : -160; }
  const X0 = px(BOX.x0), X1 = px(BOX.x1), Z0 = pz(BOX.y1), Z1 = pz(BOX.y0);
  const metres = (x, z) => { const u = clamp((x-X0)/(X1-X0)*HW-.5, 0, HW-1.01), v = clamp((z-Z0)/(Z1-Z0)*HH-.5, 0, HH-1.01), i = u|0, j = v|0, a = u-i, b = v-j, q = j*HW+i; return mix(mix(H[q], H[q+1], a), mix(H[q+HW], H[q+HW+1], a), b); };

  const west = (x, z) => smooth(px(77.6), px(76.45), x+(z > pz(11) ? 0 : (pz(11)-z)*.28));   // wet side of the Ghats
  const PAL = {dryG:C('#8d8746'), midG:C('#77833a'), wetG:C('#50762b'), hillG:C('#53803a'), topG:C('#6d8a47'), forest:C('#2f4a20'), sand:C('#d3bf93'), red:C('#a05a36'), brown:C('#a58a63'), lat:C('#87492c')};
  // what grows and lies here: grass colour, soil colour, share of grass
  const cover = {g:C('#fff'), s:C('#fff'), a:0, wet:0};
  const region = (m, x, z) => { const w = west(x, z), n = noise(x*.035, z*.035), n2 = noise(x*.12+7, z*.12), wet = Math.max(w*smooth(3, 14, m), smooth(1000, 1500, m)); cover.wet = wet;
    cover.g.copy(PAL.dryG).lerp(PAL.midG, clamp(n2*.8+smooth(700, 1000, m)*.4, 0, 1)).lerp(m > 1100 ? PAL.hillG : PAL.wetG, wet).lerp(PAL.topG, smooth(1900, 2500, m)*.7); if(m < 160 && w < .5) cover.g.lerp(PAL.wetG, .55*(1-w));
    cover.s.copy(PAL.brown).lerp(PAL.red, smooth(.35, .75, n)).lerp(PAL.lat, wet*.7); cover.a = mix(.54+.4*(n2-.5)+.12*smooth(700, 950, m), .86, wet); if(m < 160 && w < .5) cover.a = Math.max(cover.a, .62);
    if(m < 14){ const k = smooth(14, 5, m); cover.s.lerp(PAL.sand, k); cover.a *= 1-k; } return cover; };

  // slopes and the shelf of the sea, as a picture for the shaders
  const HT = (() => { const d = new Uint8Array(HW*HH*4), cw = (X1-X0)/HW, ch = (Z1-Z0)/HH; let L = Float32Array.from(H, v => v > 0 ? 1 : 0); for(let k = 0; k < 2; k++) for(const st of [1, HW]){ const o = L.slice(); for(let i = 2*st; i < L.length-2*st; i++) o[i] = (L[i-2*st]+L[i-st]+L[i]+L[i+st]+L[i+2*st])/5; L = o; }
    const h = (i, j) => Math.max(0, H[clamp(j, 0, HH-1)*HW+clamp(i, 0, HW-1)])*V; let F = Float32Array.from(H, v => Math.max(0, v)); for(let k = 0; k < 5; k++) for(const st of [1, HW]){ const o = F.slice(); for(let i = 3*st; i < F.length-3*st; i++) o[i] = (F[i-3*st]+F[i-2*st]+F[i-st]+F[i]+F[i+st]+F[i+2*st]+F[i+3*st])/7; F = o; }
    for(let j = 0; j < HH; j++) for(let i = 0; i < HW; i++){ const q = (j*HW+i)*4, sx = (h(i-1, j)-h(i+1, j))/(2*cw)*1.5, sz = (h(i, j-1)-h(i, j+1))/(2*ch)*1.5; d[q] = clamp(sx, -1, 1)*127+128; d[q+1] = clamp(sz, -1, 1)*127+128; d[q+2] = L[j*HW+i]*255; d[q+3] = clamp(.484+(Math.max(0, H[j*HW+i])-F[j*HW+i])/900, .22, .66)*255; }
    const t = new T.DataTexture(d, HW, HH); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; t.box = new T.Vector4(X0, Z0, 1/(X1-X0), 1/(Z1-Z0)); return t; })();
  // whole region; near the car it is cut away, because the detailed ground is drawn there
  const hole = look.U.hole, land = new T.Group(); scene.add(land);
  { const nx = small ? 220 : 400, nz = small ? 270 : 492, g = new T.BufferGeometry(), w = nx+1, n = w*(nz+1), p = new Float32Array(n*3), up = new Int8Array(n*4), col = new Float32Array(n*3), soil = new Float32Array(n*3), sp = new Float32Array(n*2);
    for(let i = 0; i < n; i++){ if(i%(w*70) === 0) await breathe(); const x = mix(X0, X1, i%w/nx), z = mix(Z0, Z1, (i/w|0)/nz), m = metres(x, z), c = region(m, x, z), f = clamp(c.wet*1.1-.15+(noise(x*.05, z*.05)-.5)*.9, 0, 1)*smooth(20, 90, m); p[i*3] = x; p[i*3+1] = m*V; p[i*3+2] = z; up[i*4+1] = 127; c.g.lerp(PAL.forest, f*.75); col.set([c.g.r, c.g.g, c.g.b], i*3); soil.set([c.s.r, c.s.g, c.s.b], i*3); sp.set([c.a, 1], i*2); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('soil', new T.BufferAttribute(soil, 3)); g.setAttribute('sp', new T.BufferAttribute(sp, 2)); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(up, 4, true));   // the slopes come from the picture HT
    const m = look.mat.landMat(HT), TX = 7, TZ = 8; for(let a = 0; a < TX; a++) for(let b = 0; b < TZ; b++){ const x0 = nx*a/TX|0, x1 = nx*(a+1)/TX|0, z0 = nz*b/TZ|0, z1 = nz*(b+1)/TZ|0, ix = new Uint32Array((x1-x0)*(z1-z0)*6); let q = 0; for(let j = z0; j < z1; j++) for(let i = x0; i < x1; i++){ const k = j*w+i; ix[q++] = k; ix[q++] = k+w; ix[q++] = k+1; ix[q++] = k+w; ix[q++] = k+w+1; ix[q++] = k+1; } const o = new T.Mesh(part(g, ix), m); o.renderOrder = 7; land.add(o); } }
  const sea = new T.Mesh(new T.PlaneGeometry(30000, 30000).rotateX(-Math.PI/2), look.mat.sea(HT)); sea.position.y = -.12; sea.renderOrder = 8; scene.add(sea);
  sun.castShadow = true; Object.assign(sun.shadow.camera, {left:-26, right:26, top:26, bottom:-26, near:1, far:190}); sun.shadow.camera.updateProjectionMatrix();
  const spot = new T.SpotLight('#fff0da', 0, 44, .52, .8, 1.5); scene.add(spot, spot.target);

  // routes on the map
  await breathe(); const lines = {}, pins = [];
  const mapPath = id => { const g = geo(id), a = []; for(let i = 0; i < g.n; i += 3){ const x = px(g.lon[i]), z = pz(g.lat[i]); a.push(new T.Vector3(x, Math.max(metres(x, z), g.z[i])*V+2.2, z)); } return new T.CatmullRomCurve3(a); };
  for(const id in TRIPS){
    const curve = mapPath(id), m = routeLine(curve, Math.round(TRIPS[id].km/4)); scene.add(m); lines[id] = m; m.curve = curve;
    pins.push({id, name:TRIPS[id].name.split(/ with | and /)[0], sub:`${Math.round(TRIPS[id].km)} km`, at:curve.getPoint(1)});
  }
  pins.push({id:'', name:'Bengaluru', sub:'Start', at:mapPath('mysuru').getPoint(0)});

  const sky2 = mapClouds(look); scene.add(sky2); const toy = curvv(0); toy.mats.forEach((m, i) => look.haze(m, 'toy'+i)); scene.add(toy); toy.visible = false; let toyT = 0;
  await breathe();
  // everything that belongs to one drive
  const drive = new T.Group(); scene.add(drive); drive.visible = false;
  await breathe(); const {mat, kinds, card} = look, prop = mat.prop;
  const G = {find:M.merge([[M.rbox(1.98, 1.02, .06, .05), '#e9ebe6', 0, 1.27, 0], ...[-.62, .62].map(x => [M.cyl(.035, .04, 3, 10), '#8b9294', x, -.15, -.05])]), face:new T.PlaneGeometry(1.9, .95), post:M.charger().scale(MET, MET, MET), stone:M.kmStone().scale(MET*1.5, MET*1.5, MET*1.5), tower:M.gopuram().scale(MET, MET, MET), pole:M.pole().scale(MET, MET, MET), lamp:M.lampPost().scale(MET, MET, MET), bulb:new T.BoxGeometry(.2, .012, .08).translate(-1.9*MET, 7.62*MET, 0), pool:new T.PlaneGeometry(5.4, 5.4).rotateX(-Math.PI/2).translate(-2.4*MET, .13, 0), tank:M.tank().scale(MET, MET, MET), parapet:M.parapet(), gable:M.gable(), gend:M.gableEnd(), rock:M.boulder(1, small ? 3 : 5), rock2:M.boulder(9, small ? 3 : 5), hedge:M.hedge(), box:new T.BoxGeometry(1, 1, 1).translate(0, .5, 0)};
  const station = M.station(); for(const k in station) station[k].scale(MET, MET, MET);
  const lit = new T.MeshBasicMaterial({color:C('#cfe6ff').multiplyScalar(1.1)}), shiny = look.haze(new T.MeshStandardMaterial({vertexColors:true, roughness:.1, metalness:.1}), 'shiny'), wire = new T.LineBasicMaterial({color:'#16181a', transparent:true, opacity:.55});
  wire.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFar;').replace('#include <project_vertex>', '#include <project_vertex>\nvFar=length(mvPosition.xyz);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFar;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a*=1.-smoothstep(25.,85.,vFar);'); };   // thin wires melt into the air
  await breathe(); const car = curvv(small ? 0 : 1, undefined, true); car.mats.forEach((m, i) => look.haze(m, 'car'+i)); car.scale.setScalar(MET); drive.add(car); const flock = birds(look, small ? 9 : 16); drive.add(flock); const cord = cable(); scene.add(cord.group);
  // the two people and the cabin come in after the road is up, so the first picture is not held back
  let duo = null, asked = false; const rope = gunCable(MET); rope.group.visible = false; scene.add(rope.group); rope.mats.forEach((m, i) => look.haze(m, 'rope'+i));
  const people = () => { if(asked || navigator.connection?.saveData) return; asked = true; import('./couple.js').then(async m => { const d = await m.createCouple(car, calm); let i = 0; const done = new Set(); for(const g of [d.cab.group, d.cab.door, d.him.scene, d.her.scene]) g.traverse(o => { for(const q of [].concat(o.material||[])) if(!done.has(q)){ done.add(q); if(!q.isMeshBasicMaterial) look.haze(q, 'cab'+i++); } }); d.room = (await import('./people.js')).room; const all = [d.him.scene, d.her.scene, d.cab.group]; for(const o of all) o.visible = false; await ready(all); duo = d; }).catch(e => console.warn('No people in the car:', e.message)); };
  // oncoming traffic: lorries, buses, autos, other cars
  await breathe(); const traffic = []; { const mk = ([a, b]) => { const g = new T.Group(), o = new T.Mesh(a, prop); o.castShadow = true; g.add(o, new T.Mesh(b, shiny)); return g; }, list = [mk(M.lorry()), mk(M.bus()), mk(M.auto()), mk(M.lorry('#b8322a', '#d9d2bf'))]; if(!small) list.push(mk(M.bus('#1f5f8b', '#e9e6dc')), mk(M.auto()), mk(M.lorry('#e0a51f', '#2f6a4a'))); for(const c of small ? ['#e6e6e2'] : ['#e9e9e5', '#5a5f63', '#8a1f22']){ const k = curvv(0, c); k.mats.forEach((m, i) => look.haze(m, 'tc'+i)); list.push(k); }
    list.forEach((g, i) => { g.scale.setScalar(MET); drive.add(g); traffic.push({g, km:-99, v:.55+rnd(i)*.35, i}); }); }
  let trip = null, back = false, P = null, Y = null, Br = null, N = 0, KM = 0, items = [], chunks = new Map(), queue = [], hash = null, extra = null, boards = [], signs = [];

  // points every 0.1 km, softened, so the road has no kinks
  const EXT = 40; let ends = [0, 0];
  function trace(id, rev){
    const g = geo(id), n = g.n, x = [], z = [], y = [];
    for(let i = 0; i < n; i++){ const j = rev ? n-1-i : i; x.push(px(g.lon[j])); z.push(pz(g.lat[j])); y.push(Math.max(2, g.z[j])*V); }
    const soft = (a, t) => { for(let k = 0; k < t; k++){ const b = a.slice(); for(let i = 1; i < n-1; i++) a[i] = (b[i-1]+2*b[i]+b[i+1])/4; } }; soft(x, 7); soft(z, 7); soft(y, 7);
    N = (n-1)*5+1; P = new Float32Array((N+2*EXT)*2); Y = new Float32Array(N+2*EXT); KM = (n-1)/2;
    const cr = (a, i, t) => { const p = a[Math.max(0, i-1)], q = a[i], r = a[Math.min(n-1, i+1)], s = a[Math.min(n-1, i+2)]; return .5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t*t*t); };
    for(let k = 0; k < N; k++){ const i = Math.min(n-2, k/5|0), t = k/5-i; P[k*2] = cr(x, i, t); P[k*2+1] = cr(z, i, t); Y[k] = cr(y, i, t)+.1; }
    // over open water the road climbs onto a bridge
    Br = new Float32Array(N+2*EXT); let wet = Float32Array.from({length:N}, (_, k) => metres(P[k*2], P[k*2+1]) < 1.5 ? 1 : 0); for(let k = 0; k < N; k++) if(wet[k]) for(let j = Math.max(0, k-9); j <= Math.min(N-1, k+9); j++) Br[j] = 1; for(let t = 0; t < 4; t++){ const b = Br.slice(0, N); for(let k = 0; k < N; k++){ let s = 0; for(let j = -4; j <= 4; j++) s += b[clamp(k+j, 0, N-1)]; Br[k] = s/9; } } for(let k = 0; k < N; k++) Y[k] = Math.max(Y[k], Br[k]*1.35);
    // the road runs on a little past both ends, so it never just stops behind or ahead of the car: points N.. lead back from the start, N+EXT.. lead on from the end
    ends = [0, 0]; for(const e of [0, 1]){ const i = e ? N-1 : 0, j = e ? N-7 : 6, l = Math.hypot(P[i*2]-P[j*2], P[i*2+1]-P[j*2+1])||1, ux = (P[i*2]-P[j*2])/l*K/10, uz = (P[i*2+1]-P[j*2+1])/l*K/10; for(let k = 1; k <= EXT; k++){ const q = N+e*EXT+k-1, x = P[i*2]+ux*k, z = P[i*2+1]+uz*k; if(metres(x, z) < 3) break; P[q*2] = x; P[q*2+1] = z; Y[q] = Y[i]; ends[e] = k; } }
    hash = new Map(); for(let k = 0; k < N+2*EXT; k += 2){ if(k >= N && (k-N)%EXT >= ends[(k-N)/EXT|0]) continue; const q = cell(Math.floor(P[k*2]/12), Math.floor(P[k*2+1]/12)); if(!hash.has(q)) hash.set(q, []); hash.get(q).push(k); }
  }
  const v3 = () => new T.Vector3(), cell = (a, b) => (a+8192)*16384+b+8192;
  function where(km, side = 0, out = v3()){
    const f = clamp(km*10, 0, N-1.001), i = f|0, t = f-i, a = Math.max(0, i-4), b = Math.min(N-1, i+5); let dx = P[b*2]-P[a*2], dz = P[b*2+1]-P[a*2+1]; const l = Math.hypot(dx, dz)||1; dx /= l; dz /= l;
    out.set(mix(P[i*2], P[i*2+2], t)-dz*side, mix(Y[i], Y[i+1], t), mix(P[i*2+1], P[i*2+3], t)+dx*side); out.dx = dx; out.dz = dz; return out; }  // side: + is right of travel
  function nearRoad(x, z){ const a = Math.floor(x/12), b = Math.floor(z/12); let best = 1e9, k = -1; for(let i = -1; i < 2; i++) for(let j = -1; j < 2; j++){ const l = hash.get(cell(a+i, b+j)); if(l) for(const q of l){ const d = (P[q*2]-x)**2+(P[q*2+1]-z)**2; if(d < best){ best = d; k = q; } } } return [Math.sqrt(best), k]; }
  const FLAT = small ? 3.6 : 2.6;   // level strip beside the road, wider than a cell of the ground mesh so no slope can cut the road
  function ground(x, z){
    const m = metres(x, z), rough = smooth(300, 1500, m)*2.4+.7; let y = m < 1 ? -1.2 : m*V+(noise(x*.06, z*.06)-.5)*3*rough*smooth(1, 40, m)+(noise(x*.21, z*.21)-.5)*.9+(noise(x*.55, z*.55)-.5)*.22;
    const [d, k] = nearRoad(x, z); if(k >= 0 && d < 12.5) y = mix(Y[k]-.10, y, Math.max(smooth(FLAT, 12.5, d), Br[k] > .5 ? smooth(4, 1, m) : 0)); else if(m > 1) y = Math.max(y, .1);
    for(const b of busy) if(b[3]){ const r = Math.hypot(x-b[3].x, z-b[3].z); if(r < 7) y = mix(b[3].y-.16, y, Math.max(smooth(3.6, 7, r), 1-smooth(1.36, 1.9, d))); }   // level ground under a charging station
    return [y, d, m, k]; }

  function ribbon(w, dy, mat, uv){
    const [e0, e1] = ends, L = N+e0+e1, at = i => i < e0 ? N+e0-1-i : i < e0+N ? i-e0 : EXT+i-e0, p = new Float32Array(L*6), t = new Float32Array(L*4), ix = new Uint32Array((L-1)*6);
    for(let n = 0; n < L; n++){ const i = at(n), a = at(Math.max(0, n-2)), b = at(Math.min(L-1, n+2)); let dx = P[b*2]-P[a*2], dz = P[b*2+1]-P[a*2+1]; const l = Math.hypot(dx, dz)||1; dx /= l; dz /= l;
      p.set([P[i*2]+dz*w, Y[i]+dy, P[i*2+1]-dx*w, P[i*2]-dz*w, Y[i]+dy, P[i*2+1]+dx*w], n*6); t.set([0, n*uv, 1, n*uv], n*4); if(n < L-1) ix.set([n*2, n*2+1, n*2+2, n*2+1, n*2+3, n*2+2], n*6); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('uv', new T.BufferAttribute(t, 2)); g.setIndex(new T.BufferAttribute(ix, 1)); g.computeVertexNormals();
    const o = new T.Mesh(g, mat); o.receiveShadow = true; o.frustumCulled = false; return o; }
  const CH = 40, CELLS = small ? 20 : 34, M4 = new T.Matrix4(), Q4 = new T.Quaternion(), UP = new T.Vector3(0, 1, 0), S3 = v3(), tmp = v3();
  const walls = ['#f0e2c4', '#cfe3dc', '#f0c9a0', '#f6f1e6', '#e7b7a0', '#bcd8e6', '#f2e29a', '#e39d8c', '#c9dba8', '#e8d5e4'].map(C);
  let towns = [], busy = []; const TEA = .44, teaG = C('#5b8f2e');
  // list items: x, y, z, turn, size x, y, z, colour
  function inst(group, geom, material, list, {colored = false, cast = true, recv = false, near = 0} = {}){
    if(!list.length) return null; const m = new T.InstancedMesh(geom, material, list.length), A = m.instanceMatrix.array, K = colored ? new Float32Array(list.length*3) : null; if(!geom.boundingSphere) geom.computeBoundingSphere(); const g = geom.boundingSphere, gr = g.radius+g.center.length(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9, big = 0, i = 0;
    for(const q of list){ const [x, y, z, a, s] = q, sy = q[5]??s, sz = q[6]??s, c = Math.cos(a), n = Math.sin(a), o = i*16; A[o] = c*s; A[o+2] = -n*s; A[o+5] = sy; A[o+8] = n*sz; A[o+10] = c*sz; A[o+12] = x; A[o+13] = y; A[o+14] = z; A[o+15] = 1; if(K) q[7].toArray(K, i*3); if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y; if(z < z0) z0 = z; if(z > z1) z1 = z; big = Math.max(big, Math.abs(s), Math.abs(sy), Math.abs(sz)); i++; }   // everything here only turns about the upright, so the matrix is written straight in
    if(K) m.instanceColor = new T.InstancedBufferAttribute(K, 3); m.boundingSphere = new T.Sphere(new T.Vector3((x0+x1)/2, (y0+y1)/2, (z0+z1)/2), Math.hypot(x1-x0, y1-y0, z1-z0)/2+gr*big); m.castShadow = cast; m.receiveShadow = recv; m.userData.near = near; group.add(m); return m; }
  const clear = (km, s) => busy.every(b => Math.abs(b[0]-km) > b[2] || b[1] !== s);
  // one square of land with all that stands on it. It stops for breath at every yield, so the work is spread over many frames
  function* makeChunk(a, b){
    const g = new T.Group(), ox = a*CH, oz = b*CH, n = CELLS, st = CH/n, cnt = (n+3)**2, pos = new Float32Array(cnt*3), col = new Float32Array(cnt*3), soil = new Float32Array(cnt*3), sp = new Float32Array(cnt*2), ix = [];
    const trees = {}; for(const k of look.names) trees[k] = []; const L = {rock:[], rock2:[], tea:[], blade:[], turf:[], wall:[], flat:[], gable:[], gend:[], tank:[], lamp:[]}, seed = a*91.7+b*37.3, lat = LAT0-(oz+CH/2)/KZ, lon = LON0+(ox+CH/2)/KX, inTown = km => towns.some(t => Math.abs(t-km) < 1.6);
    const count = small ? 110 : 230;
    for(let k = 0; k < count; k++){ if(k%60 === 59) yield;
      const x = ox+rnd(seed+k)*CH, z = oz+rnd(seed+k+.37)*CH, [y, d, m, q] = ground(x, z); if(m < 3 || d < 3) continue; const r = rnd(seed+k+.71), s = .72+r*.6, km = q < 0 ? -99 : q/10; if(d < 13 && inTown(km)) continue; if(d < 6.5 && km > -1 && busy.some(b => Math.abs(b[0]-km) < b[2]+.5)) continue;
      const w = west(x, z), wet = Math.max(w*smooth(4, 60, m), smooth(1000, 1500, m)), p = [x, y-.06, z, r*40, s], wood = noise(x*.05, z*.05), far = d > 3.8;
      if(lat > 14.6 && lon > 75.9 && r < .5){ L[k%2 ? 'rock' : 'rock2'].push([x, y-.15, z, r*20, .5+r*r*7, (.5+r*r*7)*(.7+rnd(k)*.4), .5+r*r*6]); continue; }
      if(m > 1500){ if(wood > .3) (r < .5 ? trees.pine : r < .8 && far ? trees.oak : trees.bush).push(p); }
      else if(m < 140 && (w > .2 || rnd(seed+k+.9) < .4)){ if(r < .78) trees.palm.push([x, y-.05, z, r*40, .8+rnd(k+seed)*.45]); else if(far) trees.mango.push(p); }
      else if(wet > .45){ if(wood > .22 || r < .3) (r < .2 ? trees.bush : !far ? trees.bush : r < .45 ? trees.oak : r < .75 ? trees.mango : r < .8 && m < 700 ? trees.palm : trees.rain).push(p); }
      else if(wood > .5 && far) (r < .4 ? trees.mango : r < .62 ? trees.rain : trees.bush).push(p); else if(r < .34) trees.bush.push([x, y-.04, z, r*40, .5+r*1.6]); else if(r > .955) L.rock.push([x, y-.2, z, r*70, .3+rnd(k)*.9]); }
    // rows of tea on the high wet slopes
    if(lat < 12.6){ const nr = small ? 36 : 62, nc = small ? 30 : 46; for(let r = 0; r < nr; r++) for(let c = 0; c < nc; c++){ if(c === 0 && r%8 === 7) yield; const x = ox+(c+rnd(r*7+c)*.3)*CH/nc, z = oz+r*CH/nr+Math.sin(x*.22)*.9; if(noise(x*.045+9, z*.045) < TEA) continue; const [y, d, m] = ground(x, z); if(m > 1050 && m < 2100 && d > 2.2 && west(x, z) > .15) L.tea.push([x, y-.05, z, Math.cos(x*.22)*-.2, CH/nc*1.02, .82+rnd(c+r)*.3, CH/nr*.98]); } if(L.tea.length > 60) for(const k of ['rain', 'mango', 'bush', 'pine']) trees[k] = trees[k].filter((_, i) => i%6 === 0); }
    // verge: big shade trees, then long grass
    for(let i = 0; i < 2; i++) for(const list of [hash]) for(let gx = Math.floor(ox/12); gx <= Math.floor((ox+CH)/12); gx++) for(let gz = Math.floor(oz/12); gz <= Math.floor((oz+CH)/12); gz++) for(const q of list.get(cell(gx, gz))||[]){ if(q%4) continue; if(i && q%16 === 0) yield; const km = q/10;
      if(i === 0){ if(q%8 || small && q%16) continue; for(const s of [-1, 1]){ const r = rnd(q*.31+s); if(r > .62 || inTown(km) || !clear(km, s) || !clear(km+.5, s) || !clear(km-.5, s)) continue; const p = where(km+r*.4, s*(2.75+r*.9), v3()); if(p.x < ox || p.x >= ox+CH || p.z < oz || p.z >= oz+CH) continue; const [y, , m] = ground(p.x, p.z); if(m < 20 || m > 1300) continue; trees[m < 140 ? 'palm' : r < .36 ? 'rain' : 'mango'].push([p.x, y-.05, p.z, r*90, .72+r*.35]); } }
      else for(const s of [-1, 1]) for(let j = 0; j < (small ? 3 : 9); j++){ const r = rnd(q*1.7+j*3.1+s), p = where(km+rnd(q+j)*.4, s*(1.42+r*r*4.6), tmp); if(p.x < ox || p.x >= ox+CH || p.z < oz || p.z >= oz+CH) continue; const [y, d1, m] = ground(p.x, p.z); if(m < 4 || d1 < 1.39 || busy.some(b => b[2] === 1.35 && b[1] === s && Math.abs(b[0]-km) < 1.15)) continue; region(m, p.x, p.z); if(rnd(q+j*.7) > cover.a+.3) continue; const k = .14+rnd(j+q*.3)*.26, dry = rnd(q*.9+j); L.blade.push([p.x, y-.02, p.z, r*30, k*1.5, k*(cover.wet > .5 ? 1.5 : 1.15), k*1.5, cover.g.clone().lerp(cover.s, dry*.25).multiplyScalar(.85+dry*.45)]); } }
    // towns: a street front of whole storeys, looser rows behind, tiled roofs on the wet side
    for(const tk of towns){ const c0 = where(tk, 0, v3()); if(Math.abs(c0.x-ox-CH/2) > CH/2+18 || Math.abs(c0.z-oz-CH/2) > CH/2+18) continue; const kerala = west(c0.x, c0.z) > .4;
      for(const s of [-1, 1]) for(let row = 0; row < 3; row++){ let k = tk-1.4+rnd(tk+row+s)*.1; while(k < tk+1.4){ const r = rnd(k*31.7+row*5+s), bays = 1+(r*3|0), wd = bays*1.16, dp = 1.6+rnd(k*7)*1.2, kk = k+wd/12; k += wd/6+(row ? .12+r*.35 : r < .3 ? .16 : .02); if(!clear(kk, s) && row < 2) continue; if(row && r < .25) continue;
          const p = where(kk, s*(2.25+dp/2+row*(3.1+r*.5)), v3()); if(p.x < ox || p.x >= ox+CH || p.z < oz || p.z >= oz+CH) continue; const [y, d] = ground(p.x, p.z); if(d < 1.75+dp/2) continue; const rot = Math.atan2(p.dx, p.dz), r2 = rnd(k*13+row), paint = walls[(r2*10)|0], tiled = r2 < (kerala ? .62 : .14), fl = tiled ? 1+(r > .6) : 1+(rnd(k*3+tk)*(row ? 2.4 : 3.4)|0), hgt = fl*1.12, q = [p.x, y-.12, p.z, rot+Math.PI/2, wd, hgt, dp, paint];
          L.wall.push(q); if(tiled){ const e = [p.x, y-.12+hgt, p.z, rot+Math.PI/2, wd, 1.15, dp]; L.gable.push(e); L.gend.push([...e, paint]); } else { L.flat.push([p.x, y-.12, p.z, rot+Math.PI/2, wd, hgt, dp]); if(r2 > .4) L.tank.push([p.x+(r-.5)*wd*.4, y-.12+hgt, p.z+(r2-.7)*dp*.4, r*6, 1]); } } }
      yield; for(let k = tk-1.4; k < tk+1.4; k += .75) for(const s of [-1]){ const p = where(k, s*1.75, v3()); if(p.x >= ox && p.x < ox+CH && p.z >= oz && p.z < oz+CH) L.lamp.push([p.x, ground(p.x, p.z)[0], p.z, Math.atan2(p.dx, p.dz), 1]); } }
    const low = [], shade = []; for(const k of ['rain', 'mango', 'oak', 'pine']) for(const t of trees[k]) shade.push([t[0], t[2], kinds[k].r*t[4]*.85]); for(const t of L.wall) shade.push([t[0], t[2], Math.max(t[4], t[6])*.75]);
    let i = 0; for(let r = -1; r <= n+1; r++, yield) for(let c = -1; c <= n+1; c++, i++){ const skirt = r < 0 || c < 0 || r > n || c > n, x = ox+c*st, z = oz+r*st, [y, d, m, q] = ground(x, z); pos.set([x, y, z], i*3); if(skirt) low.push(i); const cv = region(Math.max(m, 0), x, z); let am = cv.a, ao = 1; if(m > 1050 && m < 2100 && lat < 12.6 && noise(x*.045+9, z*.045) > TEA && west(x, z) > .15){ cv.g.lerp(teaG, .7); am = 1; ao = .92; } if(d < 4.5) am *= smooth(1.2, 4.5, d)*.75+.25; if(q >= 0 && d < 8 && inTown(q/10)) am *= .3; for(const s of shade){ const e = (x-s[0])**2+(z-s[1])**2; if(e < s[2]*s[2]) ao = Math.min(ao, .52+.48*Math.sqrt(e)/s[2]); }
      col.set([cv.g.r, cv.g.g, cv.g.b], i*3); soil.set([cv.s.r, cv.s.g, cv.s.b], i*3); sp.set([am, ao], i*2); if(r <= n && c <= n){ const w = n+3; ix.push(i, i+w, i+1, i+1, i+w, i+w+1); } }
    // turf: many small tufts within a few metres of the road, set on the ground mesh itself
    { const nn = n+3, hgt = (x, z) => { const u = clamp((x-ox)/st, 0, n-.001)+1, v = clamp((z-oz)/st, 0, n-.001)+1, i = u|0, j = v|0, a = u-i, b = v-j, q = j*nn+i; return [a+b < 1 ? pos[q*3+1]+(pos[q*3+4]-pos[q*3+1])*a+(pos[(q+nn)*3+1]-pos[q*3+1])*b : pos[(q+nn+1)*3+1]+(pos[(q+nn)*3+1]-pos[(q+nn+1)*3+1])*(1-a)+(pos[(q+1)*3+1]-pos[(q+nn+1)*3+1])*(1-b), q]; };
      const per = small ? 12 : 72; for(let gx = Math.floor(ox/12); gx <= Math.floor((ox+CH)/12); gx++) for(let gz = Math.floor(oz/12); gz <= Math.floor((oz+CH)/12); gz++) for(const k0 of hash.get(cell(gx, gz))||[]){ if(k0 >= N || Br[k0] > .3) continue; if(k0%6 === 0) yield; const town = inTown(k0/10), bay = busy.filter(b => Math.abs(b[0]-k0/10) < 1.15 && b[2] === 1.35).map(b => b[1]); for(let j = 0; j < per; j++){ const a = rnd(k0*3.17+j*1.93), b = rnd(k0*1.31+j*5.71), sd = j%2 ? 1 : -1; if(bay.includes(sd)) continue; const e = where(k0/10+b*.2, sd*(1.40+a*a*7.2), tmp); if(e.x < ox || e.x >= ox+CH || e.z < oz || e.z >= oz+CH || nearRoad(e.x, e.z)[0] < 1.39) continue; const [y, q] = hgt(e.x, e.z), am = Math.min(1, sp[q*2]*1.9), c = rnd(k0+j*.77), patch = noise(e.x*.9, e.z*.9); if(y < .15 || c > am*.95+(patch-.5)*.9+.1-(town ? .5 : 0)-(a < .1 ? .35 : 0)) continue;
        const h = (.08+c*.07+patch*.13)*(sp[q*2] > .8 ? 1.3 : 1), w = .19+b*.20, br = .8+b*.45; L.turf.push([e.x, y-.015, e.z, c*40, w, h/.55, w, new T.Color(col[q*3]*br*1.05, col[q*3+1]*br, col[q*3+2]*br)]); } } }
    yield; const t = new T.BufferGeometry(); t.setAttribute('position', new T.BufferAttribute(pos, 3)); t.setAttribute('color', new T.BufferAttribute(col, 3)); t.setAttribute('soil', new T.BufferAttribute(soil, 3)); t.setAttribute('sp', new T.BufferAttribute(sp, 2)); t.setIndex(ix); t.computeVertexNormals(); for(const i of low) pos[i*3+1] -= .5;   // the border hangs down to hide gaps; lit as if it did not
    const mesh = new T.Mesh(t, mat.ground); mesh.receiveShadow = true; mesh.renderOrder = 6; g.add(mesh); yield;
    { const all = [], row = []; for(const k of look.names) for(const q of trees[k]){ all.push(q); row.push(kinds[k].row); } const m = inst(g, card, mat.card, all, {cast:false}); if(m){ row.forEach((v, i) => { m.instanceMatrix.array[i*16+3] = v; }); m.boundingSphere.radius += 4; } }
    yield;     inst(g, G.rock, mat.stone, L.rock, {recv:true}); inst(g, G.rock2, mat.stone, L.rock2, {recv:true}); inst(g, G.hedge, mat.hedge, L.tea, {cast:false, recv:true, near:1}); inst(g, look.bladeGeo, mat.blades, L.blade, {cast:false, recv:true, near:1, colored:true}); yield; inst(g, look.bladeGeo, mat.blades, L.turf, {cast:false, recv:true, near:2, colored:true});
    yield; inst(g, G.box, mat.wall, L.wall, {colored:true, recv:true}); inst(g, G.parapet, prop, L.flat, {cast:false}); inst(g, G.gable, mat.tile, L.gable); inst(g, G.gend, plaster, L.gend, {colored:true, cast:false}); inst(g, G.tank, prop, L.tank); inst(g, G.lamp, prop, L.lamp); inst(g, G.bulb, bulb, L.lamp, {cast:false}); inst(g, G.pool, pool, L.lamp, {cast:false});
    g.trees = trees; g.mid = [ox+CH/2, oz+CH/2]; return freeze(g); }
  const bulb = new T.MeshBasicMaterial({color:'#555'}), pool = new T.MeshBasicMaterial({color:'#000', transparent:true, blending:T.AdditiveBlending, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-6, map:(() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, '#fff'); q.addColorStop(.35, '#777'); q.addColorStop(1, '#000'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })()});
  const concrete = look.std({color:'#a9a59b', roughness:.9, side:T.DoubleSide}, 'concrete');
  const plaster = look.std({roughness:.9, side:T.DoubleSide}, 'plaster');
  const drop = g => { drive.remove(g); g.children.forEach(o => { if(o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); }); };
  let job = null, turfAt = 0, cover0 = 0; const RING = small ? 2 : 3;   // cover0: how far the detailed ground reaches without a gap
  // make the missing squares, nearest first. ms: how long it may work now; no limit: until all are there
  function stream(ms = Infinity){
    const p = car.position, r = RING, a = Math.floor(p.x/CH), b = Math.floor(p.z/CH), end = performance.now()+ms; let made = false;
    for(;;){
      if(!job){ let best = null; for(const [px, pz] of [[p.x, p.z], [p.x+p.dx*16, p.z+p.dz*16]]){ const a = Math.floor(px/CH), b = Math.floor(pz/CH); for(let i = -r; i <= r; i++) for(let j = -r; j <= r; j++){ if(i*i+j*j > (r+.4)**2) continue; const k = (a+i)+','+(b+j); if(chunks.has(k)) continue; const s = i*i+j*j-(i*p.dx+j*p.dz)*.6; if(!best || s < best[0]) best = [s, a+i, b+j, k]; } }   // also the squares needed a little further on
        if(!best) break; job = {k:best[3], g:makeChunk(best[1], best[2])}; }
      let q; do q = job.g.next(); while(!q.done && performance.now() < end); if(!q.done) break;
      chunks.set(job.k, q.value); drive.add(q.value); job = null; made = true; if(performance.now() >= end) break; }
    cover0 = 1e9; for(let i = -r-1; i <= r+1; i++) for(let j = -r-1; j <= r+1; j++) if(!chunks.has((a+i)+','+(b+j))){ const x = (a+i)*CH-p.x, z = (b+j)*CH-p.z; cover0 = Math.min(cover0, Math.hypot(Math.max(x, 0, -x-CH), Math.max(z, 0, -z-CH))); }
    if(made || turfAt++%6 === 0) for(const [k, g] of chunks){ const [i, j] = k.split(','); if(Math.abs(i-a) > r+1 || Math.abs(j-b) > r+1){ drop(g); chunks.delete(k); made = true; } else for(const o of g.children) if(o.userData.near) o.visible = Math.hypot(g.mid[0]-p.x, g.mid[1]-p.z) < (o.userData.near === 2 ? turfR : 68); }
    if(turfAt%6 === 1) for(const o of still) o.visible = Math.hypot(o.boundingSphere.center.x-p.x, o.boundingSphere.center.z-p.z)-o.boundingSphere.radius < o.userData.far;
    forest(made); return !job; }
  // does a tree stand between the camera and the car?
  function blocked(p, c, f){ const dx = c.x-p.x, dz = c.z-p.z, L2 = dx*dx+dz*dz||1; for(const g of chunks.values()){ if(Math.abs(g.mid[0]-p.x) > CH/2+4 || Math.abs(g.mid[1]-p.z) > CH/2+4) continue; for(const k of ['rain', 'mango', 'oak', 'pine', 'palm']) for(const t of g.trees[k]){ const r = (k === 'palm' ? .25 : kinds[k].r*f)*t[4], ax = t[0]-p.x, az = t[2]-p.z, u = clamp((ax*dx+az*dz)/L2, 0, 1), x = ax-dx*u, z = az-dz*u; if(x*x+z*z < r*r && p.y+(c.y-p.y)*u < t[1]+kinds[k].h*t[4]) return true; } } return false; }
  // full 3D trees around the car, the same trees as flat pictures further away
  const NEAR = {}, cap = small ? 26 : 90; for(const k of look.names){ const o = {all:0, seen:0, list:[], mark:''}; for(const p of ['bark', 'leaf']){ const m = new T.InstancedMesh(kinds[k].geo[p], mat[p], cap); m.count = 0; m.visible = false; m.frustumCulled = false; m.boundingSphere = new T.Sphere(); m.castShadow = true; m.receiveShadow = p === 'leaf'; m.instanceMatrix.setUsage(T.DynamicDrawUsage); drive.add(m); o[p] = m;
      m.onBeforeShadow = () => { m.count = o.all; }; m.onBeforeRender = () => { m.count = o.seen; }; } o.leaf.instanceMatrix = o.bark.instanceMatrix; NEAR[k] = o; }   // every tree near by throws its shade, but only those in the picture are drawn: they stand first in the list
  let reach = small ? 13 : 27, turfR = 62, ring = 0; const FULL = reach, fp = new T.Vector2(1e9, 0), fc = new T.Vector2(), LAG = 2.5, view3 = new T.Frustum(), ball = new T.Sphere();
  function forest(force){
    const x = car.position.x+car.position.dx*reach*.45, z = car.position.z+car.position.dz*reach*.45; fc.set(x, z); if(!force && Math.hypot(x-fp.x, z-fp.y) < LAG) return; if(Math.hypot(x-fp.x, z-fp.y) > 20) ring = 1e9; fp.set(x, z); const R1 = reach+LAG; let R0 = R1; const got = {};
    for(const k of look.names){ const l = []; for(const g of chunks.values()){ if(Math.abs(g.mid[0]-x) > CH/2+R1 || Math.abs(g.mid[1]-z) > CH/2+R1) continue; for(const t of g.trees[k]){ const d = Math.hypot(t[0]-x, t[2]-z); if(d < R1) l.push([d, t]); } } if(l.length > cap){ l.sort((a, b) => a[0]-b[0]); R0 = Math.min(R0, l[cap][0]-.001); } got[k] = l; }
    for(const k of look.names){ const s = kinds[k].s, o = NEAR[k]; o.list = got[k].filter(q => q[0] < R0).map(([, t]) => ({m:M4.compose(tmp.set(t[0], t[1], t[2]), Q4.setFromAxisAngle(UP, t[3]), S3.setScalar(t[4]*s)).toArray(), x:t[0], y:t[1]+kinds[k].h*t[4]*.5, z:t[2], r:Math.max(kinds[k].h*.55, kinds[k].r*1.15)*t[4]+.3})); o.all = o.list.length; o.mark = ''; o.bark.visible = o.leaf.visible = o.all > 0; }
    fp.r = R0; }
  // each frame: how far the full trees go (it glides, so no tree jumps from picture to tree), and which of them are in the picture
  function trees3(dt){
    ring = Math.min(ring+dt*5, reach, fp.r-Math.hypot(fc.x-fp.x, fc.y-fp.y)); look.U.uNear.value.set(fc.x, fc.y, ring); view3.setFromProjectionMatrix(M4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for(const k of look.names){ const o = NEAR[k]; if(!o.all) continue; const a = [], b = []; o.list.forEach((q, i) => (view3.intersectsSphere(ball.set(tmp.set(q.x, q.y, q.z), q.r)) && Math.hypot(q.x-fc.x, q.z-fc.y) < ring ? a : b).push(i)); o.seen = a.length; const mark = a.join(); if(mark === o.mark) continue; o.mark = mark; const m = o.bark.instanceMatrix; let n = 0; for(const l of [a, b]) for(const i of l) m.array.set(o.list[i].m, n++*16); m.needsUpdate = true; } }

  // things to see along the road
  function build(p){
    job = null; warm.at = 0; warm.wait = 50; still = []; chunks.forEach(drop); chunks.clear(); if(extra){ drive.remove(extra); extra.traverse(o => { if(o.isInstancedMesh) o.dispose(); else if(o.userData.own) o.geometry.dispose(); }); }
    boards.forEach(b => b.tex?.dispose()); boards = []; signs.forEach(s => s.tex.dispose()); signs = [];
    trace(p.id, p.back); trip = p.id; back = p.back; extra = new T.Group(); drive.add(extra);
    const t = TRIPS[p.id], flip = km => p.back ? t.km-km : km; towns = t.towns.map(x => flip(x[0])).filter(k => k > 2); busy = p.stops.map(s => [s.km, s.side === 'L' ? -1 : 1, 1.35, where(s.km, (s.side === 'L' ? -1 : 1)*3.05, v3()).setY(where(s.km).y)]);
    const s2 = ribbon(1.33, 0, mat.road, .6/5.33); s2.userData.own = true; s2.renderOrder = 1; extra.add(freeze(s2));
    const face = (o, w) => { o.rotation.y = Math.atan2(w.dx, w.dz); return o; }, solid = (g, w, y, m = prop) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.position.copy(w); o.position.y = y ?? ground(w.x, w.z)[0]; extra.add(face(o, w)); return o; };
    items = []; const stops = new Set(p.stops.map(s => s.i));
    const pts = []; for(const c of p.all){ if(stops.has(c.i)) continue; const s = c.side === 'L' ? -1 : 1, by = p.stops.find(q => q.side === c.side && Math.abs(q.km-c.km) < .75), w = where(by ? clamp(by.km+(c.km < by.km ? -.8 : .8), 0, KM) : c.km, s*(2.2+Math.min(c.off, 3)*1.8)), y = ground(w.x, w.z)[0]; pts.push([w.x, y, w.z, Math.atan2(w.dx, w.dz)+(s < 0 ? Math.PI/2 : -Math.PI/2), 1]); items.push({t:'c', km:c.km, side:c.side, at:w.setY(y+1.1), a:c.op||c.name, b:`${c.kw ? c.kw+' kW' : 'Fast'}${c.price ? ', ₹'+Math.round(c.price) : ''}`, ref:c}); }
    along(G.post, prop, pts, 420, {recv:true}); const st = []; for(let k = 10; k < KM; k += 10){ const w = where(k, -1.72), y = ground(w.x, w.z)[0]; st.push([w.x, y, w.z, Math.atan2(w.dx, w.dz)+Math.PI, 1]); items.push({t:'k', km:k, side:'L', at:w.setY(y+.75), a:`${k} km`}); } along(G.stone, prop, st, 420, {recv:true});
    for(const s of p.stops){ const q = s.side === 'L' ? -1 : 1, w = where(s.km, q*3.05), y = where(s.km).y-.1, o = solid(station.solid, w, y), l = new T.Mesh(station.glow, lit); o.rotation.y += q < 0 ? -Math.PI/2 : Math.PI/2; l.position.copy(o.position); l.rotation.copy(o.rotation); extra.add(l); items.push({t:'s', km:s.km, side:s.side, at:where(s.km, q*3.05).setY(y+2.1), a:`Charge: ${s.op||s.name}`, b:`${s.kw} kW`, ref:s}); }
    t.towns.forEach(([k, n]) => { const km = flip(k); if(km > 2 && km < KM-1) items.push({t:'t', km, at:where(km).add(tmp.set(0, 5, 0)), a:n}); });
    towns.forEach((k, i) => { if(i%2 === 0){ const w = where(k+1.75, 4.6); solid(G.tower, w).rotation.y += Math.PI/2; } });
    const near = []; for(const q of t.places){ let km = clamp(flip(q.km), .8, KM-.4), s = (q.s === 'L') !== p.back ? -1 : 1; const step = km > KM/2 ? -.5 : .5; let moved = false; while(near.some(k => Math.abs(k-km) < 2.4) && km > 1 && km < KM){ km += step; moved = true; } if(moved && near.length%2) s = -s; near.push(km);
      const w = where(km, s*5.2), y = ground(w.x, w.z)[0], o = new T.Group(), fr = new T.Mesh(M.merge([[M.rbox(4.96, 3.36, .16, .08), '#f4f5f2', 0, 3.1, 0], [M.box(4.8, .1, .5), '#5d686b', 0, 1.36, .2], ...[-1.7, 1.7].flatMap(x => [[M.cyl(.08, .09, 6.4, 12), '#6b7579', x, -.4, -.12]])]), prop), pic = new T.Mesh(new T.PlaneGeometry(4.7, 3.1), new T.MeshBasicMaterial({color:'#9fb0ae', toneMapped:false}));
      fr.castShadow = fr.receiveShadow = true; fr.userData.own = pic.userData.own = true; pic.position.set(0, 3.1, .09); o.add(fr, pic); o.position.set(w.x, y, w.z); extra.add(o); o.boundingSphere = new T.Sphere(o.position.clone(), 6); o.userData.far = 900; still.push(o); boards.push({km, o, pic, id:q.id, side:s, place:q}); busy.push([km-.55, s, 1.75]);
      items.push({t:'p', km, side:(q.s === 'L') !== p.back ? 'L' : 'R', at:v3().set(w.x, y+5.4, w.z), a:q.n, b:q.off > 1.5 ? `${Math.round(q.off)} km off the road` : '', ref:q}); }
    towns.forEach((k, i) => { if(i%2 === 0) busy.push([k+1.75, 1, .9]); }); roadside();
    // brown tourist signs for the small stops, the chosen ones larger
    signs = []; const taken = [...boards.map(b => b.km), ...p.stops.map(s => s.km)];
    for(const o of p.options||[]){ if(o.main || o.there && !p.mine.has(o.key)) continue; let km = clamp(o.km, 1.2, KM-1), n = 0; while(taken.some(k => Math.abs(k-km) < .75) && n++ < 14) km += (km > KM/2 ? -.8 : .8); if(km < 1 || km > KM-.6) continue; taken.push(km);
      const s = o.side === 'L' ? -1 : 1, on = p.mine.has(o.key), z = on ? 1.35 : 1, w = where(km, s*2.55), y = ground(w.x, w.z)[0], g = new T.Group(), post = new T.Mesh(G.find, prop), tex = brown(o.n, o.x <= 1 ? 'on your way' : `${o.x} km`), f = new T.Mesh(G.face, look.haze(new T.MeshStandardMaterial({map:tex, roughness:.55})));
      post.castShadow = true; f.position.set(0, 1.27, .045); g.add(post, f); g.scale.setScalar(z); f.userData.own = true; g.position.set(w.x, y-.05, w.z); extra.add(face(g, w)); g.rotation.y += Math.PI; f.geometry = G.face.clone(); g.boundingSphere = new T.Sphere(g.position.clone(), 3); g.userData.far = 420; still.push(g); signs.push({...o, at:km, tex}); busy.push([km, s, .5]);
      items.push({t:'f', km, side:o.side, at:v3().set(w.x, y+2.0*z, w.z), a:o.n, b:on ? 'your stop' : o.x <= 1 ? 'on your way' : `${o.x} km extra`, ref:o, on}); }
    labels.forEach(l => l.el.remove()); labels.clear(); st8.km = 0; st8.lane = 0; first = true; stream8(); }
  // many copies of one thing along the whole road, kept in squares: only those in the picture and near enough to matter are drawn
  let still = []; function along(geom, material, list, far, o){ const B = new Map(); for(const q of list){ const k = Math.floor(q[0]/150)+','+Math.floor(q[2]/150); if(!B.has(k)) B.set(k, []); B.get(k).push(q); } for(const l of B.values()){ const m = inst(extra, geom, material, l, o); m.userData.far = far; freeze(m); still.push(m); } }
  const pieces = (g, size, material, far, o) => { for(const p of split(g, size)){ const m = new T.Mesh(p, material); Object.assign(m, o); m.userData = {own:true, far}; m.boundingSphere = p.boundingSphere; extra.add(freeze(m)); still.push(m); } };
  // crash barriers on bends and drops, power line with sagging wires
  function roadside(){
    const P2 = [], N2 = [], I2 = [], posts = [], prof = [[0, .155], [.022, .175], [.022, .20], [-.004, .222], [-.004, .238], [.022, .26], [.022, .285], [0, .305]], blocked = (km, s) => busy.some(b => Math.abs(b[0]-km) < b[2]+.3 && b[1] === s) || towns.some(t => Math.abs(t-km) < 1.8);
    for(const s of [-1, 1]){ let run = 0; for(let i = 0; i < N-6; i += 2){ const km = i/10, a = where(km, 0, tmp), ax = a.dx, az = a.dz, b = where(km+.5, 0, tmp), bend = Math.abs(ax*b.dz-az*b.dx), m = metres(a.x, a.z); let on = !blocked(km, s) && m > 30; if(on){ const w = where(km, s*4.2, tmp), dropY = Y[i]-(metres(w.x, w.z)*V); on = m > 420 && (bend > .30 && (ax*b.dz-az*b.dx)*s < 0 || dropY > 1.1); }
        if(!on){ run = 0; continue; } const w = where(km, s*1.52, v3()), base = P2.length/3; for(const [o, h] of prof){ P2.push(w.x+w.dz*o*s, w.y+h, w.z-w.dx*o*s); N2.push(w.dz*s, .1, -w.dx*s); } if(run) for(let j = 0; j < prof.length-1; j++){ const q = base+j, u = q-prof.length; I2.push(u, q, u+1, u+1, q, q+1); } run++; if(i%4 === 0) posts.push([w.x-w.dz*.03*s, w.y-.12, w.z+w.dx*.03*s, 0, .045, .40, .045]); } }
    if(I2.length){ const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P2, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N2, 3)); g.setIndex(I2); g.computeVertexNormals(); mat.metal.side = T.DoubleSide; pieces(g, 150, mat.metal, 600, {castShadow:true}); along(G.box, mat.metal, posts, 300, {cast:false}); }
    // bridges: deck, kerbs with railings, piers in the water
    { const P3 = [], I3 = [], pier = [], rail = [], prof = [[-1.5, .16], [-1.5, -.34], [1.5, -.34], [1.5, .16], [1.38, .16], [1.38, .0]], prof2 = [[-1.38, 0], [-1.38, .16], [-1.5, .16]]; let run = 0; for(let i = 0; i < N; i += 2){ if(Br[i] < .45){ run = 0; continue; } const km = i/10, w = where(km, 0, v3()), rot = Math.atan2(w.dx, w.dz); for(const pr of [prof, prof2]) for(const [o, h] of pr) P3.push(w.x-w.dz*o, w.y+h-.04, w.z+w.dx*o); if(run){ const b = P3.length/3-9, a = b-9; for(let j = 0; j < 8; j++) if(j !== 5) I3.push(a+j, b+j, a+j+1, a+j+1, b+j, b+j+1); } run++;
        for(const s of [-1, 1]){ const c = where(km, s*1.44, v3()); rail.push([c.x, c.y+.1, c.z, rot, .05, .36, .05], [c.x, c.y+.42, c.z, rot, .045, .04, 1.24], [c.x, c.y+.28, c.z, rot, .03, .025, 1.24]); } if(i%16 === 0 && metres(w.x, w.z) < 2) for(const s of [-.8, .8]){ const c = where(km, s, v3()); pier.push([c.x, -2, c.z, rot, .34, c.y+1.7, .5]); } if(i%16 === 0 && metres(w.x, w.z) < 2) pier.push([w.x, w.y-.62, w.z, rot, 2.7, .3, .62]); }
      if(I3.length){ let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P3, 3)); g.setIndex(I3); g = g.toNonIndexed(); g.computeVertexNormals(); pieces(g, 150, concrete, 1200, {castShadow:true, receiveShadow:true}); along(G.box, concrete, pier, 900, {recv:true}); along(G.box, concrete, rail, 420, {recv:true}); } }
    const poles = [], L2 = []; let prev = null; for(let km = 1; km < KM-1; km += 1.35){ const s = 1, w = where(km, s*(3.05+rnd(km)*.3), v3()), y = ground(w.x, w.z)[0]; if(!clear(km, s) || metres(w.x, w.z) < 6 || towns.some(t => Math.abs(t-km) < 1.5)){ prev = null; continue; } const rot = Math.atan2(w.dx, w.dz); poles.push([w.x, y-.1, w.z, rot, 1]); const tips = [-.85, 0, .85].map(o => [w.x-w.dz*-o*MET*-1, y-.1+7.95*MET, w.z+w.dx*-o*MET*-1]); if(prev) tips.forEach((t, j) => { const u = prev[j]; for(let e = 0; e < 8; e++) for(const f of [e/8, (e+1)/8]) L2.push(mix(u[0], t[0], f), mix(u[1], t[1], f)-.34*4*f*(1-f), mix(u[2], t[2], f)); }); prev = tips; }
    along(G.pole, prop, poles, 900); if(L2.length){ const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(L2, 3)); for(const p of split(g, 90, 2)){ const o = new T.LineSegments(p, wire); o.userData = {own:true, far:90}; o.boundingSphere = p.boundingSphere; extra.add(freeze(o)); still.push(o); } } }
  const stream8 = () => { where(0, 0, car.position); };

  // labels are HTML so they stay sharp and can be clicked
  const labels = new Map(), used = [];
  function label(it, key, cls){ let l = labels.get(key); if(!l){ const el = document.createElement(it.t === 'k' || it.t === 't' ? 'span' : 'button'); el.className = 'lb lb-'+(cls||it.t); if(it.a){ const b = document.createElement('b'); b.textContent = it.a; el.append(b); } if(it.b||it.side && 'cpsf'.includes(it.t)){ const s = document.createElement('small'); s.textContent = [it.b, it.side && 'cpsf'.includes(it.t) ? (it.side === 'L' ? 'left' : 'right') : ''].filter(Boolean).join(', '); el.append(s); } if(el.tagName === 'BUTTON'){ el.type = 'button'; el.tabIndex = -1; el.onclick = () => onPick(it); } labelBox.append(el); l = {el, w:el.offsetWidth, h:el.offsetHeight, on:false}; labels.set(key, l); } return l; }
  function place(it, key, cls, at){
    tmp.copy(at||it.at).project(cam); const l = label(it, key, cls), x = (tmp.x+1)/2*W, y = (1-tmp.y)/2*HGT; let ok = tmp.z < 1 && x > -20 && x < W+20 && y > 20 && y < HGT-safe;
    const r = [clamp(x-l.w/2, 6, W-l.w-6), y-l.h-6]; if(ok) for(const u of used) if(r[0] < u[2]+4 && r[0]+l.w > u[0]-4 && r[1] < u[3]+3 && r[1]+l.h > u[1]-3){ ok = false; break; }
    if(ok){ used.push([r[0], r[1], r[0]+l.w, r[1]+l.h]); l.el.style.transform = `translate(${r[0].toFixed(1)}px,${r[1].toFixed(1)}px)`; } if(l.on !== ok){ l.on = ok; l.el.classList.toggle('on', ok); } l.seen = tick; }

  const rig = createCamera(), body = {p:0, pv:0, r:0, rv:0, y:0, yv:0};
  let aside = 0, keep = [], W = 1, HGT = 1, safe = 0, mode = 'map', first = true, tick = 0, sel = null, onMap = true, yaw = 0, pitch = 0, zoom = 1, view = 'chase', running = true, last = 0;
  const st8 = {km:0, playing:false, speed:1, lane:0, hold:0, stop:null, soc:80, v:0};
  let P0 = null;                               // the plan being driven
  const camP = v3(), camT = v3(), a1 = v3(), a2 = v3(), sunDir = v3(), sx = v3(), sy = v3();
  const DAY = [[5.5, 0], [7.5, .1], [12, .45], [16, .76], [18, .92], [19, 1]], dayPart = h => { h %= 24; if(h < 5.5) return 1; for(let i = 1; i < DAY.length; i++) if(h < DAY[i][0]) return mix(DAY[i-1][1], DAY[i][1], (h-DAY[i-1][0])/(DAY[i][0]-DAY[i-1][0])); return 1; };
  function setSky(p, map){ look.S.wind = map ? .010 : .030; look.U.uCS.value.x = map ? .0021 : .021; look.U.uCS.value.y = map ? .5 : .58*(1-smooth(.90, .97, p))*smooth(-.02, .10, p); look.light(p, map, map ? -1.15 : mix(1.35, -1.35, p)); sunDir.copy(look.S.sunDir); if(sunDir.y < .12) sunDir.setY(.12).normalize(); const n = map ? 0 : Math.max(look.S.night, smooth(.90, .965, p)*.6); car.lamp.value = .12+n; for(const t of traffic) if(t.g.lamp) t.g.lamp.value = n; spot.intensity = map ? 0 : n*85; bulb.color.setRGB(.5+n*7, .5+n*5.2, .5+n*3); pool.color.setRGB(n*.11, n*.075, n*.035); pool.visible = n > .02; }

  // the lane: left side of the road, easing across into the charging bay and out again
  const laneAt = km => { let l = -.48; for(const s of P0.stops) l = mix(l, (s.side === 'L' ? -1 : 1)*2.6, smooth(2, .05, Math.abs(s.km-km))); return l; };
  // the driver gets out: where the charger, its gun and the floor are, in the car's own metres
  function arrive(s){ const q = s.side === 'L' ? -1 : 1; seat(s.km, 1); car.updateMatrixWorld(true); const c = where(s.km, q*3.05, v3()), rot = Math.atan2(c.dx, c.dz)+(q < 0 ? -Math.PI/2 : Math.PI/2), deck = where(s.km, 0, a2).y-.1; let best = null;
    const at = (x, y, z) => car.worldToLocal(v3().set(c.x+(x*Math.cos(rot)+z*Math.sin(rot))*MET, deck+y*MET, c.z+(z*Math.cos(rot)-x*Math.sin(rot))*MET)); for(const x of [-3.3, 0, 3.3]){ const m = at(x, 0, -2.4), d = Math.hypot(m.x, m.z-2.2); if(!best || d < best.d) best = {d, x, m}; }
    const p = v3(), b = v3(); return duo.visit({side:-q, charger:{x:best.m.x, z:best.m.z}, hol:at(best.x-.22, 1.16, -2.08), foot:at(best.x-.22, .75, -2.12), port:car.port, floor(x, z){ car.localToWorld(p.set(x, 0, z)); b.set(p.x-c.x, 0, p.z-c.z); const u = b.x*Math.cos(rot)-b.z*Math.sin(rot), w = b.x*Math.sin(rot)+b.z*Math.cos(rot), g = Math.abs(u) < 5.5*MET && Math.abs(w) < 3.7*MET ? deck+.155*MET : ground(p.x, p.z)[0]; return (g-car.position.y)/MET; }}); }
  function endStop(){ if(!st8.stop) return; st8.done = st8.stop.i; drop8(); st8.soc = P0.soc(st8.km); onStop(null); }
  function drop8(){ st8.stop = st8.visit = st8.phase = null; st8.f = 0; if(duo?.stop) duo.leave(); rope.group.visible = false; if(cord.on) cord.off(); }
  // put the car on the road at this kilometre: level with the tarmac, or down on the floor of the charging station
  function seat(km, k){ where(km, st8.lane, car.position); const p = car.position, l = Math.abs(st8.lane), d0 = {x:p.dx, z:p.dz}, off = smooth(1.05, 1.5, l), on = P0.stops.some(s => Math.abs(s.km-km)*K < 5.6*MET); let y = p.y+.005; if(off > 0) y = mix(y, on ? where(km, 0, a2).y-.1+.155*MET : Math.max(ground(p.x, p.z)[0], p.y-.11)+.004, off); car.sink = car.sink == null || k === 1 ? y-p.y : mix(car.sink, y-p.y, k); p.y += car.sink;
    const dl = (laneAt(km+.06)-laneAt(km-.06))/(.12*K), up = Math.atan2(where(km+.35, 0, a1).y-where(km-.1, 0, a2).y, 2.7)*(1-off); car.rotation.set(-up, Math.atan2(d0.x, d0.z)-Math.atan(dl), 0, 'YXZ'); return d0; }

  const near = v => { const o = mode === 'drive' ? safe*(HGT < 560 && !st8.visit && !rig.see && !rig.inner ? 1 : .42)-(cam.aspect < .8 && (rig.see || st8.visit) && !document.body.classList.contains('film') ? 75 : 0) : 0, sx = mode === 'drive' && st8.visit && !document.body.classList.contains('film') ? -aside/2 : 0; if(cam.near !== v || cam.off !== o || cam.offX !== sx){ cam.near = v; cam.off = o; cam.offX = sx; if(o || sx) cam.setViewOffset(W, HGT, sx, o, W, HGT); else cam.clearViewOffset(); cam.updateProjectionMatrix(); } };
  // keeps the picture smooth: a device that cannot follow gets fewer pixels and effects, step by step, and gets them back when it has time to spare. A single hitch changes nothing
  const TOP = dpr, STEPS = [[2, 1, 62], [1.6, 1, 62], [1.25, 1, 62], [1.25, .75, 40, 1], [.95, .75, 40, 1], [.95, .4, 24, 1], [.75, .4, 24, 1, 1], [.6, .4, 24, 1, 1]]; let level = 0, slow = .017, wait = 90, good = 0, floor = 0;
  const step = n => { const [d, r, t, a, b] = STEPS[n]; return [Math.min(TOP, d), FULL*r, t, !a && !small, !b]; };
  function setLevel(n){ level = n; const [d, r, t, a, b] = step(n); dpr = d; reach = r; turfR = t; look.q.ao = look.q.dof = a; look.q.bloom = look.q.rays = b; fp.x = 1e9; size(); slow = .017; wait = 60; good = 0; }
  function pace(raw){
    if(wait-- > 0) return; slow = slow*.96+Math.min(raw, .07)*.04;
    if(slow > .034){ let n = level+1; while(n < STEPS.length && ''+step(n) === ''+step(level)) n++; if(n < STEPS.length){ if(good < 0) floor = n; setLevel(n); } else slow = .017; }
    else if(slow < .0205 && level){ if((good += raw) > 12){ let n = level-1; while(n > 0 && ''+step(n) === ''+step(n-1)) n--; if(n >= floor){ setLevel(n); good = -8; } } } else if(good > 0) good = 0; else if(good < 0) good = Math.min(0, good+raw); }

  function frame(now){
    requestAnimationFrame(frame); if(!running) { last = now; return; }
    const raw = (now-last)/1000, dt = Math.min(.05, raw); last = now; tick++; used.length = 0; if(tick%20 === 1){ const o = canvas.getBoundingClientRect(); keep = [...document.querySelectorAll('[data-keep]')].filter(e => e.checkVisibility?.({visibilityProperty:true}) ?? e.offsetParent).map(e => { const q = e.getBoundingClientRect(); return [q.left-o.left, q.top-o.top, q.right-o.left, q.bottom-o.top]; }); } used.push(...keep);
    if(!want && raw < .5) pace(raw);
    // the flight between map and road passes through a cloud; the two worlds are swapped inside it
    const ease = 1-Math.exp(-dt*3.2), e0 = rig.tick(dt), swap = rig.flying && e0 < .5, map = (mode === 'map') !== swap; look.S.flash = rig.flying ? Math.exp(-(((e0-.5)/.13)**2))*.96 : 0; look.S.blur = 0; let tall = map ? 3.2 : 1;
    land.scale.y = tall; land.position.y = map ? 0 : -1.5; for(const k in lines) lines[k].visible = map; if(map){ near(6); look.S.aoR = .62; look.S.lift = 1; } drive.visible = !map; sky2.visible = toy.visible = map && !calm; if(map) toy.visible = !!sel; cord.group.visible = !map;
    if(map){ hole.value.z = 0; setSky(.79, true); look.U.uMist.value.x = 0; look.U.uFogD.value = .10/Math.max(700, camP.distanceTo(camT)); if(sun.castShadow) sun.castShadow = false; sun.position.copy(camT).addScaledVector(sunDir, 3000); sun.target.position.copy(camT); }
    if(map && mode === 'drive'){ const c = where(st8.km, 0, tmp); c.y *= 3.2; a1.set(c.x-c.dx*5.6, c.y+1.7, c.z-c.dz*5.6); a2.set(c.x+c.dx*5, c.y+.9, c.z+c.dz*5); rig.path(c, a1, a2, camP, camT); stream(14); }
    if(map) onMap = true; if(mode === 'map' && !rig.flying) warm();
    if(mode === 'map'){
      const L = sel ? TRIPS[sel] : null, g = L && geo(sel); let cx = 0, cz = 180, d = 4300;
      if(g){ let a = 1e9, b = -1e9, c = 1e9, e = -1e9; for(let i = 0; i < g.n; i += 8){ const x = px(g.lon[i]), z = pz(g.lat[i]); a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); e = Math.max(e, z); } cx = (a+b)/2; cz = (c+e)/2; d = Math.max(950, Math.max((b-a)/Math.min(1.25, cam.aspect), (e-c)*1.12)*1.65); }
      const an = (calm ? .1 : Math.sin(now*.00007)*.3)+yaw, el = clamp((cam.aspect < .8 ? 1.24 : .86)+pitch, .3, 1.45); d *= zoom*(cam.aspect < .8 ? 1.12 : 1); a1.set(cx+Math.sin(an)*Math.cos(el)*d, Math.sin(el)*d, cz+Math.cos(an)*Math.cos(el)*d); a2.set(cx-(cam.aspect > 1.2 ? d*.13 : 0), 0, cz+(cam.aspect > 1.2 ? -d*.02 : -d*.13));
      rig.fov = cam.aspect < .8 ? 58 : 46;
      if(rig.flying){ tmp.copy(car.position); if(swap) tmp.y = car.position.y; else tmp.y *= 3.2; rig.path(tmp, a1, a2, camP, camT); } else { const e2 = first ? 1 : 1-Math.exp(-dt*1.9); camP.lerp(a1, e2); camT.lerp(a2, e2); } first = false; }
    else {
      if(st8.stop){ const q = st8.stop, sp = dt*Math.max(1, st8.speed*.7);
        if(duo && !calm && !st8.visit && st8.hold === 8){ st8.visit = arrive(q); }
        if(st8.visit){ const v = st8.visit; st8.pace = sp; st8.f = v.f||0; st8.phase = v.phase||'park'; st8.soc = mix(q.arrive, q.leave, st8.f); if(v.t >= v.total) endStop(); }
        else { st8.hold -= sp; st8.f = smooth(.22, .9, clamp(1-st8.hold/8, 0, 1)); st8.phase = st8.f > 0 && st8.f < 1 ? 'charge' : 'park'; st8.soc = mix(q.arrive, q.leave, st8.f); if(st8.hold <= 0) endStop(); } }
      else if(st8.playing && !(rig.flying && e0 < .72)){
        const nx = P0.stops.find(s => s.km > st8.km-.05 && s.i !== st8.done), nb = boards.find(b => Math.abs(b.km-st8.km-1.2) < 3.4); let v = 1.9*st8.speed*(nb ? .42 : 1);
        { const u = where(st8.km+.15, 0, tmp), ux = u.dx, uz = u.dz, w = where(st8.km+.95, 0, tmp); v *= mix(1, .52, smooth(.25, 1.1, Math.acos(clamp(ux*w.dx+uz*w.dz, -1, 1)))); }   // ease off for bends
        if(nx && nx.km-st8.km < 5) v = Math.min(v, .25+(nx.km-st8.km)*.7*Math.sqrt(st8.speed)); if(KM-st8.km < 5) v = Math.min(v, .25+(KM-st8.km)*.6);
        st8.v += (v-st8.v)*(1-Math.exp(-dt*(v > st8.v ? 1.1 : 3))); let k = st8.km+st8.v*dt; if(nx && k >= nx.km-.02){ k = nx.km; st8.stop = nx; st8.hold = 8; st8.f = 0; st8.phase = 'park'; st8.v = 0; onStop(nx); } if(k >= KM-.05){ k = KM; st8.playing = false; } st8.km = k; }
      else if(!st8.playing) st8.v = 0;
      st8.lane = laneAt(st8.km); if(!st8.stop) st8.soc = P0.soc(st8.km); }
    if(!map){
      const km = st8.km, go = st8.stop || !st8.playing ? 0 : st8.v; const fresh = Math.abs(km-(car.km??km)) > .5, d0 = seat(km, fresh || first ? 1 : 1-Math.exp(-dt*14));
      const roll = (km-(car.km??km))*K/(.35*MET); car.km = km; if(!fresh) for(const w of car.wheels) w.rotation.x += roll*w.dir; car.spin(dt > 0 && !fresh ? Math.abs(roll) : 0);
      const e1 = where(km+.35, st8.lane, tmp), bend = Math.atan2(d0.x*e1.dz-d0.z*e1.dx, d0.x*e1.dx+d0.z*e1.dz); { const st = clamp(bend*-.9, -.45, .45); for(const h of car.steer) h.rotation.y += (h.base+st-h.rotation.y)*(1-Math.exp(-dt*9)); }
      // springs: nose dips under braking, leans out of bends, small bumps from the road
      { const acc = fresh || !dt ? 0 : clamp((go-(car.pv??go))/dt, -3, 3), n = Math.max(1, Math.ceil(dt/.012)), h = dt/n, tp = -acc*.011, tr = clamp(bend*go*.055, -.05, .05), bump = go ? (noise(km*21, 3)-.5)*.022*Math.min(1.4, go) : 0; car.pv = go; for(let i = 0; i < n; i++){ body.pv += ((tp-body.p)*95-body.pv*9)*h; body.p += body.pv*h; body.rv += ((tr-body.r)*70-body.rv*9)*h; body.r += body.rv*h; body.yv += ((bump-body.y)*160-body.yv*12)*h; body.y += body.yv*h; } if(calm){ body.p = body.r = body.y = 0; } car.body.rotation.set(clamp(body.p, -.03, .035), 0, clamp(body.r, -.05, .05)); car.body.position.y = clamp(body.y, -.03, .03); }
      spot.position.set(car.position.x+d0.x*.75, car.position.y+.3, car.position.z+d0.z*.75); spot.target.position.set(car.position.x+d0.x*9, car.position.y-.25, car.position.z+d0.z*9);
      car.brake.value = mix(car.brake.value, st8.stop || !st8.playing || st8.v < st8.pv-.002 ? 1 : 0, ease); st8.pv = st8.v; look.U.uCar.value.set(car.position.x, car.position.z, clamp(go*.7, 0, 1));
      for(const t of traffic){ t.km -= t.v*dt; if(t.km < km-3 || t.km > km+26){ t.km = km+9+rnd(now*.001+t.i*7.3)*15; if(traffic.some(o => o !== t && Math.abs(o.km-t.km) < 1)) t.km += 40; } t.g.visible = t.km < KM && t.km > 0 && t.km < km+24; if(!t.g.visible) continue; where(t.km, .56, t.g.position); const e = t.g.position, u = Math.atan2(where(t.km+.2, 0, tmp).y-where(t.km-.2, 0, a2).y, .4*K); t.g.rotation.set(u, Math.atan2(-e.dx, -e.dz), Math.sin(now*.004+t.i*2)*.006, 'YXZ'); if(e.distanceTo(cam.position) < (rig.inner ? .5 : view === 'film' ? 2.6 : 2.2)) t.g.visible = false; if(t.g.fine){ const far = e.distanceToSquared(cam.position) > 3600; if(far !== t.far){ t.far = far; for(const o of t.g.fine) o.visible = !far; } } if(t.g.wheels) for(const w of t.g.wheels) w.rotation.x += t.v*dt*K/(.35*MET)*w.dir; }
      const day = dayPart(P0.hour ? P0.hour(km) : km/KM*13+5.5); stream(onMap && !calm ? Infinity : first || fresh ? 45 : cover0 < CH ? 24 : cover0 < CH*2-8 ? 9 : 3.5); onMap = false; hole.value.set(car.position.x, car.position.z, clamp(cover0-1, 0, small ? 58 : 96)); setSky(day, false);
      { const m = metres(car.position.x, car.position.z), wet = Math.max(west(car.position.x, car.position.z)*smooth(200, 700, m), smooth(1100, 1700, m)), dawn = smooth(.16, 0, day); look.U.uFogD.value = small ? .0036 : .0026; const u = look.U.uMist.value, q = first || fresh ? 1 : 1-Math.exp(-dt*.6); u.x = mix(u.x, .0002+dawn*.0045+wet*(.0006+dawn*.004+smooth(.8, .92, day)*.0015), q); u.y = mix(.055, .11, wet); u.z = mix(u.z, car.position.y-1.5, q); }   // mist lies in the valleys at dawn and on the wet hills
      flock.tick(now*.001, car.position, d0, calm);
      let hx = 0, hz = 0; for(let i = 0; i < 5; i++){ where(km-1+i*.9, 0, a2); hx += a2.dx; hz += a2.dz; } const hl = Math.hypot(hx, hz)||1; hx /= hl; hz /= hl;
      const nb = boards.find(b => Math.abs(b.km-km-1) < 1.6), stopSide = st8.stop ? (st8.stop.side === 'L' ? -1 : 1) : 0;
      if(stopSide && !st8.visit){ if(!cord.on){ car.updateMatrixWorld(true); const s = st8.stop, q = stopSide, c = where(s.km, q*3.05, v3()), rot = Math.atan2(c.dx, c.dz)+(q < 0 ? -Math.PI/2 : Math.PI/2); c.y = where(s.km, 0, a2).y-.1; const nose = car.localToWorld(car.port.clone()); let best = null; for(const x of [-3.3, 0, 3.3]) for(const o of [-.22]){ const lx = (x+o)*MET, lz = -2.08*MET, w = v3().set(c.x+lx*Math.cos(rot)+lz*Math.sin(rot), c.y+1.16*MET, c.z-lx*Math.sin(rot)+lz*Math.cos(rot)); if(!best || w.distanceTo(nose) < best.distanceTo(nose)) best = w; } cord.plug(best, nose, v3().set(d0.x, 0, d0.z)); } cord.tick(dt, st8.hold); } else if(cord.on) cord.off();
      // the people: only worked out when the camera is close enough to see them
      if(duo){ const far = !st8.visit && cam.position.distanceTo(car.position) > 13; for(const o of [duo.him.scene, duo.her.scene, duo.cab.group]) o.visible = !far; car.updateMatrixWorld(true);
        if(!far || st8.visit){ const nt = look.S.night; duo.room.uRoomC.value.setRGB(...[.05, .06, .075].map((c, i) => c*nt+[.15, .15, .155][i]*(1-nt))); duo.update(st8.visit ? st8.pace||dt : dt, {go, bend, playing:st8.playing, near:cam.position.distanceTo(car.position) < 7});
          if(tick%12 === 0){ const s = st8.stop, n = P0.stops.find(x => x.km > km+.05), tm = h => { h = (h%24+24)%24; const q = Math.round(h*12)*5%1440; return `${(q/60|0)%12||12}:${String(q%60).padStart(2, '0')} ${q < 720 ? 'am' : 'pm'}`; }, road = [], a = Math.atan2(d0.x, d0.z), b = v3(); for(let i = 0; i < 26; i++){ where(km+i*.22, 0, b); const x = b.x-car.position.x, z = b.z-car.position.z; road.push([-(x*Math.cos(a)-z*Math.sin(a))*7|0, (x*Math.sin(a)+z*Math.cos(a))*7|0]); }
            duo.cab.light(clamp(.62/Math.max(.3, look.S.exposure), .4, 1.3)); duo.cab.show({soc:Math.round(st8.soc*10)/10, kmh:Math.round(clamp(go/1.9/Math.max(.5, st8.speed), 0, 1.05)*78/2)*2, left:Math.round(st8.soc/100*(P0.range||400)/5)*5, clock:tm(P0.hour ? P0.hour(km) : 8), nextA:n ? 'Charge in' : 'Arrive in', nextB:`${Math.round((n ? n.km : KM)-km)} km`, nextC:n ? `${n.op||n.name}, ${n.kw} kW, on the ${n.side === 'L' ? 'left' : 'right'}` : 'No more charging needed', at:Math.round(km*4)/4, road, night:nt > .5 ? 1 : 0, ...(s && st8.phase === 'charge' ? {charging:1, kw:s.kw, target:s.leave, mins:Math.ceil(s.minutes*(1-st8.f))} : {})}); } } }
      { const v = st8.visit; rope.group.visible = !!v && v.gun !== 'gone' && !!v.gun; if(rope.group.visible) rope.tick(dt, car.localToWorld(tmp.copy(v.foot)), duo.gun, duo.gunF, car.position.y+v.floor(v.hol.x*.6, v.hol.z)*MET, v); }
      let turn = 0; if(nb && view === 'chase') turn = nb.side*.24*(1-Math.abs(nb.km-km-1)/1.6);
      if(mode === 'drive'){
        const rise = clamp((where(km+1.3, 0, tmp).y-car.position.y)*.7, -1.1, .45);
        rig.frame({dt, now, car:car.position, hx, hz, side:v3(), rise, turn, stop:stopSide, hold:st8.hold, go, km, KM, yaw, pitch, zoom:zoom*(cam.aspect < .8 ? 1.3 : 1), tallScreen:cam.aspect < .8, calm, board:nb, blocked, free:(k, s) => boards.some(b => Math.abs(b.km-k) < 2 && b.side === s) ? -s : s, body:car.body, visit:st8.visit, duo:!!duo && !calm, shade:safe/HGT, ground:(x, z) => ground(x, z)[0], where:(k, o) => where(k, o, v3()), out:[a1, a2]});
        if(rig.flying){ tmp.copy(car.position); if(swap) tmp.y *= 3.2; rig.path(tmp, a1, a2, camP, camT); } else { camP.copy(a1); camT.copy(a2); } first = false; look.U.uClear.value = view === 'side' ? 4.2 : 1.5; look.S.focus = rig.focus; look.S.blur = rig.blur; } const held = mode === 'drive' && !rig.flying; near(held && rig.inner ? .022 : held && rig.see ? .06 : .12); look.S.aoR = held && rig.inner ? .11 : .62; look.S.lift = held ? rig.lift : 1; look.S.shaft = held && (rig.inner || rig.see) ? .15 : 1; car.see.set(...(held && rig.see || (st8.visit ? [.30, .45, .6] : [.36, .62, .8])));
      sun.castShadow = true; { const c = tmp.set(car.position.x+hx*13, car.position.y, car.position.z+hz*13), tx = 52/sun.shadow.mapSize.x; for(const a of [sx.crossVectors(UP, sunDir).normalize(), sy.crossVectors(sunDir, sx)]){ const d = c.dot(a); c.addScaledVector(a, Math.round(d/tx)*tx-d); } sun.target.position.copy(c); sun.position.copy(c).addScaledVector(sunDir, 95); }
      for(const b of boards){ const dk = b.km-km; if(dk < 30 && dk > -4){ b.o.rotation.y = Math.atan2(cam.position.x-b.o.position.x, cam.position.z-b.o.position.z); if(!b.tex){ const u = photo(b.id); b.tex = {dispose(){}}; const board = () => { b.tex = sign(b.place.n); b.pic.material.map = b.tex; b.pic.material.color.set('#fff'); b.pic.material.needsUpdate = true; }; if(!u) board(); else picture(u).then(t => { t.colorSpace = T.SRGBColorSpace; const r = t.image.width/t.image.height, w = 4.7/3.1; if(r > w){ t.repeat.x = w/r; t.offset.x = (1-w/r)/2; } else { t.repeat.y = r/w; t.offset.y = (1-r/w)/2; } b.tex = t; b.pic.material.map = t; b.pic.material.color.set('#fff'); b.pic.material.needsUpdate = true; }).catch(board); } } }
    }
    cam.position.copy(camP); if(Math.abs(cam.fov-rig.fov) > .01){ cam.fov = rig.fov; cam.updateProjectionMatrix(); } cam.lookAt(camT); if(rig.roll) cam.rotateZ(rig.roll); cam.updateMatrixWorld(); sea.position.x = camP.x; sea.position.z = camP.z;
    if(map){
      for(const k in lines) lines[k].tick(now*.001, dt, W, HGT); sky2.tick(camT, camP.distanceTo(camT), rig.flying ? e0 : 0);
      if(sel && toy.visible){ toyT += dt*.055; if(toyT > 1.12) toyT = -.05; const t = clamp(toyT, 0, 1), c = lines[sel].curve, q = c.getPointAt(t, a1), u = c.getTangentAt(clamp(t, .01, .985), a2), f = smooth(-.05, .02, toyT)*(1-smooth(1.05, 1.1, toyT)); lines[sel].at(t); toy.scale.setScalar(Math.max(.001, camP.distanceTo(camT)*.0125*f)); toy.position.set(q.x, q.y*3.2+6, q.z); toy.rotation.set(-Math.atan2(u.y*3.2, Math.hypot(u.x, u.z))*.5, mix(toy.head??Math.atan2(u.x, u.z), Math.atan2(u.x, u.z), 1), 0, 'YXZ'); for(const w of toy.wheels) w.rotation.x += dt*6*w.dir; toy.lamp.value = .3; }
      if(mode === 'map' && !rig.flying) for(const q of pins){ a2.copy(q.at); a2.y = q.at.y*3.2+10; if(!sel || q.id === sel || !q.id) place({t:'m', a:q.name, b:q.sub, ref:q}, 'm'+q.id, q.id === sel ? 'm on2' : 'm', a2); }
      if(mode === 'map' && !rig.flying && sel) for(const q of pins) if(q.id && q.id !== sel){ a2.copy(q.at); a2.y = q.at.y*3.2+10; place({t:'m', a:q.name, b:q.sub, ref:q}, 'm'+q.id, 'm', a2); }
    } else if(!rig.flying && !document.body.classList.contains('film') && !rig.inner && !rig.see && !st8.visit){ const km = st8.km, show = items.filter(i => i.km > km-.4 && i.km < km+({c:7, k:4, t:16, p:15, s:22, f:i.on ? 14 : 8})[i.t]).sort((a, b) => 'sptfk c'.indexOf(a.t)-'sptfk c'.indexOf(b.t)||a.km-b.km); let nc = 0; for(const i of show){ if(i.t === 'c' && ++nc > (small ? 3 : 5)) continue; place(i, i.t+items.indexOf(i)); } }
    for(const [k, l] of labels) if(l.on && l.seen !== tick){ l.on = false; l.el.classList.remove('on'); }
    if(!map) trees3(dt); look.render(cam, now*.001, !map); onTick(st8, mode); }

  // while the visitor looks at the map, the start of the drive is made ready in small bites: ground, pictures, shaders, then a first draw of each part at the size of a stamp. The drive then begins without a stop
  const asDrive = f => { const c = sun.castShadow, v = drive.visible, t = R.getRenderTarget(), m = R.toneMapping; sun.castShadow = drive.visible = true; R.toneMapping = T.NoToneMapping; R.setRenderTarget(look.main); try { return f(); } finally { sun.castShadow = c; drive.visible = v; R.toneMapping = m; R.setRenderTarget(t); } };
  const ready = async list => { for(const o of list) o.traverse(q => { for(const m of [].concat(q.material||[])) for(const t of [m.map, m.normalMap, m.roughnessMap]) if(t?.image && !t.up){ t.up = true; pics.push(t); } }); while(pics.length){ await breathe(); R.initTexture(pics.pop()); } await Promise.all(asDrive(() => list.map(o => R.compileAsync(o, cam, scene)))); }, pics = [];
  let stamp = null, eye = null;
  const press = o => asDrive(() => { stamp ||= new T.WebGLRenderTarget(16, 16, {type:T.HalfFloatType, samples:4}); eye ||= new T.PerspectiveCamera(60, 1, .1, 3000); const show = [...scene.children, ...drive.children].map(q => [q, q.visible]), cull = []; for(const q of scene.children) q.visible = !!q.isLight || q === drive; for(const q of drive.children) q.visible = q === o; if(o.parent === scene) o.visible = true; o.traverse(q => { if(q.isMesh || q.isLine){ cull.push([q, q.frustumCulled]); q.frustumCulled = false; } });
    const p = car.position; eye.position.set(p.x, p.y+3, p.z); eye.lookAt(p.x+p.dx*9, p.y, p.z+p.dz*9); eye.updateMatrixWorld(); sun.target.position.copy(p); sun.position.copy(p).addScaledVector(sunDir, 95); R.setRenderTarget(stamp); R.render(scene, eye); for(const [q, v] of show) q.visible = v; for(const [q, v] of cull) q.frustumCulled = v; });
  function warm(){
    if(!P0 || calm || navigator.connection?.saveData || warm.at > 2 || warm.wait-- > 0) return;
    if(!warm.at){ where(st8.km, 0, car.position); if(stream(3)) warm.at = 1; return; }
    if(warm.at === 1){ warm.at = 2; const seen = new Set(), l = warm.list = []; if(!warm.once){ warm.once = true; for(const t of look.textures) l.push(() => R.initTexture(t)); drive.traverse(o => { if(!o.material || o.isSprite) return; const k = o.material.id+(o.isInstancedMesh ? 'i' : '')+(o.instanceColor ? 'c' : ''); if(!seen.has(k)){ seen.add(k); l.push(() => asDrive(() => R.compile(o, cam, scene))); } }); l.push(() => asDrive(look.warm)); for(let i = 0; i < 30; i++) l.push(() => {}); }   // the pause gives the driver time to finish
      for(const o of drive.children) if(o !== extra) l.push(() => { if(o.parent) press(o); }); l.push(() => press(extra)); return; }
    const f = warm.list.shift(); if(f) f(); else warm.at = 3; }
  warm.at = 0; warm.wait = 50;

  function size(){ const r = canvas.parentElement.getBoundingClientRect(); W = r.width; HGT = r.height; R.setPixelRatio(1); R.setSize(Math.round(W*dpr), Math.round(HGT*dpr), false); look.size(W*dpr, HGT*dpr); cam.aspect = W/HGT; cam.off = -1; cam.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(canvas.parentElement); size();
  new IntersectionObserver(e => { running = e[0].isIntersecting; }).observe(canvas); document.addEventListener('visibilitychange', () => { last = performance.now(); });

  // drag to look around
  let drag = null; canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pitch]; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', e => { if(!drag) return; yaw = drag[2]-(e.clientX-drag[0])*.006; pitch = clamp(drag[3]+(e.clientY-drag[1])*.004, -.28, .9); });
  for(const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; });
  canvas.addEventListener('wheel', e => { if(!e.ctrlKey && !document.fullscreenElement && !document.body.classList.contains('show')) return; e.preventDefault(); zoom = clamp(zoom*Math.exp(e.deltaY*.001), .45, 2.4); }, {passive:false});

  requestAnimationFrame(t => { last = t; frame(t); });
  return {
    state:st8, get mode(){ return mode; }, get cost(){ return {...look.S.info, level, dpr, reach, shot:rig.shot}; }, get km(){ return KM; },
    select(id){ sel = id; toyT = -.12; for(const k in lines) lines[k].pick(k === id, !!id, calm); },
    setPlan(p){ const same = trip === p.id && back === p.back, km = st8.km, was = mode; P0 = p; build(p); if(same){ st8.km = Math.min(km, KM); first = was === 'drive'; } else first = was === 'drive'; drop8(); st8.done = null; st8.soc = p.soc(st8.km); },
    go(m){ if(m === mode) return; if(!calm) rig.fly(camP, camT, m === 'drive' ? 3.4 : 2.6); mode = m; yaw = pitch = 0; zoom = 1; first = calm; if(m === 'drive'){ people(); where(st8.km, 0, car.position); stream(calm ? Infinity : 6); st8.v = 0; rig.cut(); } },
    seek(km){ st8.km = clamp(km, 0, KM); if(st8.stop){ drop8(); onStop(null); } st8.v = 0; st8.done = P0.stops.find(s => Math.abs(s.km-st8.km) < .1)?.i ?? null; if(mode === 'drive'){ const p0 = car.position.clone(); where(st8.km, 0, car.position); if(p0.distanceTo(car.position) > 60){ stream(45); first = true; rig.cut(true); } } },
    play(v){ st8.playing = v; if(v && st8.km >= KM-.1){ this.seek(0); } }, speed(v){ st8.speed = v; }, skip(){ endStop(); }, get duo(){ return duo; }, view(v){ view = v; yaw = pitch = 0; zoom = 1; rig.view(v); }, safe(v, x = 0){ safe = v; aside = x; }, turn(y, p){ yaw += y; pitch = clamp(pitch+p, -.28, .9); },
    zoom(f){ zoom = clamp(zoom*f, .45, 2.4); }, look, shoot(n){ rig.jump(n); }, boards:() => boards, finds:() => signs, shot(){ look.render(cam, 0, mode === 'drive'); return canvas.toDataURL('image/png'); }
  };
}
