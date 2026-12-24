// The 3D world: one relief map of South India, used as a map and as the ground you drive on.
// 1 km = 6 units. Heights are exaggerated 4x while driving and more on the map.
import * as T from '../assets/vendor/three.min.js';
import {BOX, TRIPS} from './data.js';
import {geo} from './planner.js';

const K = 6, V = .024, LON0 = 76.8, LAT0 = 12.2, KX = 111.32*Math.cos(12.2*Math.PI/180)*K, KZ = 110.9*K;
const px = lon => (lon-LON0)*KX, pz = lat => -(lat-LAT0)*KZ;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a+(b-a)*t, smooth = (a, b, v) => { v = clamp((v-a)/(b-a), 0, 1); return v*v*(3-2*v); };
const rnd = s => { s = Math.sin(s*127.1+311.7)*43758.5453; return s-Math.floor(s); };
const h2 = (x, y) => { const s = Math.sin(x*127.1+y*311.7)*43758.5453; return s-Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x-i, v = y-j; u = u*u*(3-2*u); v = v*v*(3-2*v); return mix(mix(h2(i, j), h2(i+1, j), u), mix(h2(i, j+1), h2(i+1, j+1), u), v); };
const C = c => new T.Color(c);

// several simple shapes in one mesh, painted per part
function merge(parts){
  const P = [], N = [], Q = [];
  for(const [g0, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]] of parts){
    const g = (g0.index ? g0.toNonIndexed() : g0.clone()).applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(...s)));
    g.computeVertexNormals(); const p = g.attributes.position.array, col = C(c);
    P.push(...p); N.push(...g.attributes.normal.array); for(let i = 0; i < p.length; i += 3) Q.push(col.r, col.g, col.b);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(Q, 3));
  return g;
}
const box = (a, b, c) => new T.BoxGeometry(a, b, c), cyl = (a, b, h, n = 6) => new T.CylinderGeometry(a, b, h, n), ico = r => new T.IcosahedronGeometry(r, 0), cone = (r, h, n = 6) => new T.ConeGeometry(r, h, n);

function carModel(){
  const g = new T.Group(), prof = pts => { const s = new T.Shape(); pts.forEach(([x, y, cx, cy], i) => i ? cx !== undefined ? s.quadraticCurveTo(cx, cy, x, y) : s.lineTo(x, y) : s.moveTo(x, y)); return s; };
  const solid = (s, w, b, m) => { const e = new T.ExtrudeGeometry(s, {depth:w-2*b, bevelEnabled:true, bevelSize:b, bevelThickness:b, bevelSegments:3, curveSegments:10}); e.translate(0, 0, -(w-2*b)/2); const o = new T.Mesh(e, m); o.castShadow = true; return o; };
  const paint = new T.MeshPhysicalMaterial({color:'#c4202e', metalness:.35, roughness:.34, clearcoat:1, clearcoatRoughness:.12}), glass = new T.MeshStandardMaterial({color:'#10191d', metalness:.6, roughness:.15}), dark = new T.MeshStandardMaterial({color:'#1b2124', roughness:.7});
  // body side: bonnet, high waist and the coupe tail
  g.add(solid(prof([[-2.1, .42], [-2.14, .95], [-2.02, 1.13, -2.15, 1.1], [-.9, 1.12], [.95, 1.08], [1.95, .92, 1.8, 1.05], [2.13, .68, 2.13, .86], [2.1, .42]]), 1.78, .07, paint));
  g.add(solid(prof([[-1.98, 1.1], [-.5, 1.6, -1.3, 1.56], [.15, 1.56, -.1, 1.63], [1.05, 1.06, .7, 1.4]]), 1.5, .08, glass));
  const roof = solid(prof([[-1.5, 1.5], [-.5, 1.72, -1.1, 1.7], [.15, 1.7, -.1, 1.75], [.42, 1.6, .32, 1.66], [.12, 1.6], [-.5, 1.62], [-1.4, 1.42]]), 1.34, .03, paint); g.add(roof);
  const add = (m, w, h, d, x, y, z) => { const o = new T.Mesh(box(w, h, d), m); o.position.set(x, y, z); g.add(o); return o; };
  add(dark, 3.9, .22, 1.8, 0, .42, 0);
  const lamp = new T.MeshBasicMaterial({color:'#fdf6df'}), tail = new T.MeshBasicMaterial({color:'#ff3b30'});
  add(lamp, .05, .045, 1.55, 2.13, .86, 0); add(lamp, .08, .14, .2, 2.12, .66, .68); add(lamp, .08, .14, .2, 2.12, .66, -.68); add(tail, .05, .06, 1.6, -2.17, 1.0, 0);
  const tyre = new T.CylinderGeometry(.37, .37, .24, 20).rotateX(Math.PI/2), rim = new T.CylinderGeometry(.24, .24, .26, 8).rotateX(Math.PI/2), alloy = new T.MeshStandardMaterial({color:'#c9d0d2', metalness:.8, roughness:.3, flatShading:true});
  g.wheels = []; for(const x of [-1.28, 1.3]) for(const z of [-.82, .82]){ const w = new T.Group(); w.add(new T.Mesh(tyre, dark), new T.Mesh(rim, alloy)); w.position.set(x, .37, z); w.children[0].castShadow = true; g.add(w); g.wheels.push(w); }
  const beam = new T.Mesh(new T.PlaneGeometry(9, 4.6).translate(6.6, 0, 0).rotateX(-Math.PI/2), new T.MeshBasicMaterial({color:'#ffe9b0', transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending, map:glow()})); beam.position.y = .12; g.add(beam); g.beam = beam;
  const inner = new T.Group(); while(g.children.length) inner.add(g.children[0]); inner.rotation.y = -Math.PI/2; inner.scale.setScalar(.36);   // drawn pointing +x, travels towards +z
  g.add(inner); return g;
}
function glow(){ const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(30, 64, 4, 50, 64, 62); g.addColorStop(0, '#fff'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); }

// a painted board, for places without a photo
function sign(t){ const c = document.createElement('canvas'); c.width = 705; c.height = 465; const x = c.getContext('2d'); x.fillStyle = '#1b4a42'; x.fillRect(0, 0, 705, 465); x.strokeStyle = '#f7b500'; x.lineWidth = 10; x.strokeRect(22, 22, 661, 421); x.fillStyle = '#fbfdfc'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '68px "Yatra One", serif'; const L = ['']; for(const w of t.split(' ')){ if(x.measureText(L.at(-1)+w).width > 570 && L.at(-1)) L.push(''); L[L.length-1] += w+' '; } L.forEach((l, i) => x.fillText(l.trim(), 352, 232+(i-(L.length-1)/2)*84)); const q = new T.CanvasTexture(c); q.colorSpace = T.SRGBColorSpace; return q; }

const SKY = [ // progress, zenith, horizon, sun colour, sun power, ambient, sun height
  [0, '#3a5f86', '#f3c7a2', '#ffc99a', 1.9, .95, .16], [.1, '#4d93c4', '#e8dcc6', '#ffe6c2', 2.7, 1.25, .4], [.45, '#3f94d2', '#cfe4ea', '#fff6e4', 3.2, 1.5, .95],
  [.76, '#4a86b8', '#f0d9b0', '#ffdca0', 2.9, 1.25, .42], [.92, '#4a5f93', '#f5ab78', '#ffae70', 2.4, 1.2, .16], [1, '#1f2c52', '#a8738a', '#c7b3d8', 1.3, 1.15, .2]];

export async function createWorld(canvas, labelBox, {photo, onTick = () => {}, onPick = () => {}, onStop = () => {}, calm = false} = {}){
  const small = matchMedia('(max-width:760px)').matches || (navigator.hardwareConcurrency||8) <= 4;
  const R = new T.WebGLRenderer({canvas, antialias:!small || devicePixelRatio < 2, powerPreference:'high-performance'});
  let dpr = Math.min(devicePixelRatio, small ? 1.6 : 2); R.setPixelRatio(dpr);
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = !small; R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(46, 1, .3, 20000); scene.fog = new T.Fog('#cfe4ea', 60, 300);

  // heights
  const im = new Image(); im.src = new URL('./terrain.png', import.meta.url); await im.decode();
  const HW = im.width, HH = im.height, cv = document.createElement('canvas'); cv.width = HW; cv.height = HH; const cx = cv.getContext('2d', {willReadFrequently:true}); cx.drawImage(im, 0, 0);
  const raw = cx.getImageData(0, 0, HW, HH).data, H = new Float32Array(HW*HH); for(let i = 0; i < H.length; i++){ const v = raw[i*4]; H[i] = v ? Math.max(3, ((v-5)/250)**2*2700) : -160; }
  const X0 = px(BOX.x0), X1 = px(BOX.x1), Z0 = pz(BOX.y1), Z1 = pz(BOX.y0);
  const metres = (x, z) => { const u = clamp((x-X0)/(X1-X0)*HW-.5, 0, HW-1.01), v = clamp((z-Z0)/(Z1-Z0)*HH-.5, 0, HH-1.01), i = u|0, j = v|0, a = u-i, b = v-j, q = j*HW+i; return mix(mix(H[q], H[q+1], a), mix(H[q+HW], H[q+HW+1], a), b); };

  const ramp = [[0, '#ead9a0'], [12, '#8fbf5c'], [80, '#7cb552'], [350, '#a9bf60'], [650, '#cfbd6c'], [880, '#c0bd68'], [1150, '#6ba352'], [1700, '#4a8f57'], [2600, '#9ab48c']].map(([m, c]) => [m, C(c)]);
  const west = (x, z) => smooth(px(77.6), px(76.45), x+(z > pz(11) ? 0 : (pz(11)-z)*.28));   // wet side of the Ghats
  const lush = C('#43924a'), red = C('#d59a62');
  const tint = (m, x, z, out) => { let i = 1; while(i < ramp.length-1 && ramp[i][0] < m) i++; const [a, ca] = ramp[i-1], [b, cb] = ramp[i]; out.copy(ca).lerp(cb, clamp((m-a)/(b-a), 0, 1)); out.lerp(lush, west(x, z)*.62*smooth(5, 60, m)); const n = noise(x*.035, z*.035); if(n > .55) out.lerp(red, (n-.55)*1.1*(1-west(x, z))); return out.multiplyScalar(.9+noise(x*.3, z*.3)*.2); };

  // whole region; near the car it is cut away, because the detailed ground is drawn there
  const hole = {value:new T.Vector3(0, 0, 0)};
  const land = new T.Group(); scene.add(land);
  { const nx = small ? 200 : 320, nz = small ? 246 : 394, g = new T.PlaneGeometry(X1-X0, Z1-Z0, nx, nz).rotateX(-Math.PI/2); g.translate((X0+X1)/2, 0, (Z0+Z1)/2);
    const p = g.attributes.position, col = new Float32Array(p.count*3), c = C('#fff');
    for(let i = 0; i < p.count; i++){ const x = p.getX(i), z = p.getZ(i), m = metres(x, z); p.setY(i, m*V); tint(m, x, z, c); col.set([c.r, c.g, c.b], i*3); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
    const lm = new T.MeshLambertMaterial({vertexColors:true, flatShading:true}); lm.onBeforeCompile = q => { q.uniforms.hole = hole; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position.xz;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;uniform vec3 hole;').replace('void main() {', 'void main() {\nif(distance(vW,hole.xy)<hole.z)discard;'); };
    const o = new T.Mesh(g, lm); o.frustumCulled = false; land.add(o); }
  const sea = new T.Mesh(new T.PlaneGeometry(30000, 30000).rotateX(-Math.PI/2), new T.MeshLambertMaterial({color:'#1f86a3'})); sea.position.y = -.12; scene.add(sea);

  const skyU = {a:{value:C('#fff')}, b:{value:C('#fff')}, s:{value:C('#fff')}, d:{value:new T.Vector3(0, 1, 0)}};
  const sky = new T.Mesh(new T.SphereGeometry(15000, 32, 20), new T.ShaderMaterial({side:T.BackSide, depthWrite:false, fog:false, uniforms:skyU,
    vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 a,b,s,d;varying vec3 v;void main(){vec3 n=normalize(v);float h=clamp(n.y,0.,1.);vec3 c=mix(b,a,pow(h,.55));float k=max(dot(n,d),0.);c+=s*(pow(k,900.)*1.6+pow(k,24.)*.28+pow(k,5.)*.1);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'})); sky.frustumCulled = false; scene.add(sky);
  const hemi = new T.HemisphereLight('#dcefff', '#77694a', 1.4), sun = new T.DirectionalLight('#fff', 3); scene.add(hemi, sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, {left:-34, right:34, top:34, bottom:-34, near:1, far:220}); sun.shadow.bias = -.0012; sun.shadow.normalBias = .05;

  // routes on the map
  const lines = {}, pins = [];
  const mapPath = id => { const g = geo(id), a = []; for(let i = 0; i < g.n; i += 3){ const x = px(g.lon[i]), z = pz(g.lat[i]); a.push(new T.Vector3(x, Math.max(metres(x, z), g.z[i])*V+2.2, z)); } return new T.CatmullRomCurve3(a); };
  for(const id in TRIPS){
    const curve = mapPath(id), n = Math.round(TRIPS[id].km/2.2), m = new T.Mesh(new T.TubeGeometry(curve, n, 5, 5), new T.MeshBasicMaterial({color:'#fbfdfc', transparent:true, opacity:.8, fog:false, toneMapped:false})); land.add(m); lines[id] = m; m.curve = curve; m.n = n; m.frustumCulled = false;
    pins.push({id, name:TRIPS[id].name.split(/ with | and /)[0], sub:`${Math.round(TRIPS[id].km)} km`, at:curve.getPoint(1)});
  }
  pins.push({id:'', name:'Bengaluru', sub:'Start', at:mapPath('mysuru').getPoint(0)});

  // everything that belongs to one drive
  const drive = new T.Group(); scene.add(drive); drive.visible = false;
  const lamb = new T.MeshLambertMaterial({vertexColors:true, flatShading:true});
  const G = {
    palm:merge([[cyl(.05, .09, 1.9, 5), '#8d7a5c', 0, .95, 0, 0, 0, .06], ...[0, 1, 2, 3, 4, 5, 6].map(i => [cone(.13, 1.15, 3), i%2 ? '#4f8b3e' : '#3f7a38', Math.cos(i*.9)*.46, 1.84, Math.sin(i*.9)*.46, 0, -i*.9, -1.92, [1, 1, .45]])]),
    leaf:merge([[cyl(.06, .09, .7, 5), '#6e553b', 0, .3, 0], [ico(.56), '#467c3c', 0, 1, 0, .3, .2, 0, [1, .85, 1]], [ico(.4), '#5a9148', .34, 1.26, .1], [ico(.36), '#3c6c37', -.3, .86, .22]]),
    pine:merge([[cyl(.05, .08, .5, 5), '#5f4a37', 0, .2, 0], [cone(.52, .9), '#2f6148', 0, .75, 0], [cone(.42, .8), '#38705a', 0, 1.2, 0, 0, .5], [cone(.28, .7), '#458067', 0, 1.65, 0]]),
    scrub:merge([[cyl(.04, .06, .5, 4), '#7b6144', 0, .22, 0], [ico(.42), '#7f8f45', 0, .66, 0, .4, 0, 0, [1.25, .6, 1.25]]]),
    tea:merge([[ico(.4), '#4f8f45', 0, .12, 0, 0, .4, 0, [1.35, .55, .8]]]),
    rock:merge([[ico(.7), '#b99a78', 0, .3, 0, .4, .2, 0, [1.2, .85, 1]], [ico(.45), '#c9ab87', .3, .95, .1, 0, .6, .3]]),
    house:merge([[box(1, 1, 1), '#ffffff', 0, .5, 0], [box(1.08, .07, 1.08), '#d9cfc0', 0, 1.02, 0], [box(.24, .2, .24), '#8f9aa0', .2, 1.14, -.2], [box(.16, .3, .03), '#5b6a70', -.2, .5, .5], [box(.16, .3, .03), '#5b6a70', .2, .5, .5], [box(.03, .3, .16), '#5b6a70', .5, .5, 0], [box(.03, .3, .16), '#5b6a70', -.5, .5, 0]]),
    tower:merge([[box(2.1, .7, 1.5), '#cdb08a', 0, .35, 0], ...[0, 1, 2, 3, 4].map(i => [box(1.8-i*.26, .42, 1.25-i*.17), ['#d98f5f', '#e0b96a', '#5e9c98', '#cf7f78', '#e3cc8c'][i], 0, .9+i*.42, 0]), [cyl(.2, .2, .9, 8), '#e6b93c', 0, 3.1, 0, 0, 0, Math.PI/2]]),
    stone:merge([[box(.42, .42, .16), '#fbfdfc', 0, .21, 0], [cyl(.215, .215, .19, 14), '#f7b500', 0, .42, 0, Math.PI/2]]),
    post:merge([[box(.34, .9, .26), '#f4f8f7', 0, .45, 0], [box(.22, .2, .28), '#14262b', 0, .68, 0], [box(.36, .08, .28), '#1d7fc4', 0, .92, 0]]),
    canopy:merge([[box(3.4, .14, 2.1), '#fbfdfc', 0, 1.75, 0], [box(3.46, .2, .06), '#f7b500', 0, 1.75, 1.05], [box(3.46, .2, .06), '#f7b500', 0, 1.75, -1.05], [cyl(.07, .07, 1.7, 8), '#47595d', -1.35, .85, 0], [cyl(.07, .07, 1.7, 8), '#47595d', 1.35, .85, 0], [box(3.6, .06, 2.4), '#8a9496', 0, .03, 0], [box(.36, 1, .28), '#eef4f3', -.6, .5, -.6], [box(.36, 1, .28), '#eef4f3', .6, .5, -.6], [box(.24, .24, .3), '#1d7fc4', -.6, .72, -.6], [box(.24, .24, .3), '#1d7fc4', .6, .72, -.6]])
  };
  const car = carModel(); drive.add(car);
  let trip = null, back = false, P = null, Y = null, N = 0, KM = 0, items = [], chunks = new Map(), queue = [], hash = null, extra = null, boards = [];

  // points every 0.1 km, softened, so the road has no kinks
  function trace(id, rev){
    const g = geo(id), n = g.n, x = [], z = [], y = [];
    for(let i = 0; i < n; i++){ const j = rev ? n-1-i : i; x.push(px(g.lon[j])); z.push(pz(g.lat[j])); y.push(Math.max(2, g.z[j])*V); }
    const soft = (a, t) => { for(let k = 0; k < t; k++){ const b = a.slice(); for(let i = 1; i < n-1; i++) a[i] = (b[i-1]+2*b[i]+b[i+1])/4; } }; soft(x, 7); soft(z, 7); soft(y, 7);
    N = (n-1)*5+1; P = new Float32Array(N*2); Y = new Float32Array(N); KM = (n-1)/2;
    const cr = (a, i, t) => { const p = a[Math.max(0, i-1)], q = a[i], r = a[Math.min(n-1, i+1)], s = a[Math.min(n-1, i+2)]; return .5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t*t*t); };
    for(let k = 0; k < N; k++){ const i = Math.min(n-2, k/5|0), t = k/5-i; P[k*2] = cr(x, i, t); P[k*2+1] = cr(z, i, t); Y[k] = cr(y, i, t)+.1; }
    hash = new Map(); for(let k = 0; k < N; k += 2){ const q = Math.floor(P[k*2]/12)+','+Math.floor(P[k*2+1]/12); if(!hash.has(q)) hash.set(q, []); hash.get(q).push(k); }
  }
  const v3 = () => new T.Vector3();
  function where(km, side = 0, out = v3()){
    const f = clamp(km*10, 0, N-1.001), i = f|0, t = f-i, a = Math.max(0, i-4), b = Math.min(N-1, i+5); let dx = P[b*2]-P[a*2], dz = P[b*2+1]-P[a*2+1]; const l = Math.hypot(dx, dz)||1; dx /= l; dz /= l;
    out.set(mix(P[i*2], P[i*2+2], t)-dz*side, mix(Y[i], Y[i+1], t), mix(P[i*2+1], P[i*2+3], t)+dx*side); out.dx = dx; out.dz = dz; return out; }  // side: + is right of travel
  function nearRoad(x, z){ const a = Math.floor(x/12), b = Math.floor(z/12); let best = 1e9, k = -1; for(let i = -1; i < 2; i++) for(let j = -1; j < 2; j++){ const l = hash.get((a+i)+','+(b+j)); if(l) for(const q of l){ const d = (P[q*2]-x)**2+(P[q*2+1]-z)**2; if(d < best){ best = d; k = q; } } } return [Math.sqrt(best), k]; }
  function ground(x, z){
    const m = metres(x, z), rough = smooth(300, 1500, m)*2.4+.7; let y = m < 1 ? -1.2 : m*V+(noise(x*.06, z*.06)-.5)*3*rough*smooth(1, 40, m)+(noise(x*.21, z*.21)-.5)*.9;
    const [d, k] = nearRoad(x, z); if(k >= 0 && d < 12) y = mix(Y[k]-.24, y, smooth(2.7, 12, d)); else if(m > 1) y = Math.max(y, .1); return [y, d, m, k]; }

  function ribbon(w, dy, mat, uv){
    const p = new Float32Array(N*6), t = new Float32Array(N*4), ix = new Uint32Array((N-1)*6);
    for(let i = 0; i < N; i++){ const a = Math.max(0, i-2), b = Math.min(N-1, i+2); let dx = P[b*2]-P[a*2], dz = P[b*2+1]-P[a*2+1]; const l = Math.hypot(dx, dz)||1; dx /= l; dz /= l;
      p.set([P[i*2]+dz*w, Y[i]+dy, P[i*2+1]-dx*w, P[i*2]-dz*w, Y[i]+dy, P[i*2+1]+dx*w], i*6); t.set([0, i*uv, 1, i*uv], i*4); if(i < N-1) ix.set([i*2, i*2+1, i*2+2, i*2+1, i*2+3, i*2+2], i*6); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('uv', new T.BufferAttribute(t, 2)); g.setIndex(new T.BufferAttribute(ix, 1)); g.computeVertexNormals();
    const o = new T.Mesh(g, mat); o.receiveShadow = true; o.frustumCulled = false; return o; }
  const roadTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#4a5053'; x.fillRect(0, 0, 128, 128); for(let i = 0; i < 500; i++){ x.fillStyle = `rgba(${i%2 ? '255,255,255' : '0,0,0'},.05)`; x.fillRect(rnd(i)*128, rnd(i+.5)*128, 2, 3); } x.fillStyle = '#f3f3ec'; x.fillRect(5, 0, 4, 128); x.fillRect(119, 0, 4, 128); x.fillRect(62, 10, 5, 62); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })();
  const roadMat = new T.MeshLambertMaterial({map:roadTex}), dirt = new T.MeshLambertMaterial({color:'#b59a72'});

  const CH = 40, CELLS = small ? 14 : 20, M4 = new T.Matrix4(), Q4 = new T.Quaternion(), UP = new T.Vector3(0, 1, 0), S3 = v3(), tmp = v3(), cc = C('#fff');
  const walls = ['#e9dcc3', '#cfe0da', '#e8c9a8', '#f1ece0', '#d9b8a0', '#bcd3dc', '#efe0a4', '#dba79a'].map(C);
  let towns = [];
  function inst(group, geom, list, colored, cast = true){ if(!list.length) return; const m = new T.InstancedMesh(geom, lamb, list.length); list.forEach((q, i) => { M4.compose(tmp.set(q[0], q[1], q[2]), Q4.setFromAxisAngle(UP, q[3]), S3.set(q[4], q[5]??q[4], q[6]??q[4])); m.setMatrixAt(i, M4); if(colored) m.setColorAt(i, q[7]); }); m.castShadow = cast; m.receiveShadow = false; m.computeBoundingSphere(); group.add(m); }
  function makeChunk(a, b){
    const g = new T.Group(), ox = a*CH, oz = b*CH, n = CELLS, st = CH/n, pos = new Float32Array((n+3)**2*3), col = new Float32Array((n+3)**2*3), ix = [];
    let i = 0; for(let r = -1; r <= n+1; r++) for(let c = -1; c <= n+1; c++, i++){ const skirt = r < 0 || c < 0 || r > n || c > n, x = ox+c*st, z = oz+r*st, [y, d, m] = ground(x, z); pos.set([x, skirt ? y-.5 : y, z], i*3); tint(Math.max(m, 4), x, z, cc); if(d < 5) cc.lerp(red, .35*(1-d/5)); if(m < 9 && m > -20) cc.lerp(C('#e3d3a4'), .7); col.set([cc.r, cc.g, cc.b], i*3);
      if(r <= n && c <= n){ const q = i, w = n+3; ix.push(q, q+w, q+1, q+1, q+w, q+w+1); } }
    const t = new T.BufferGeometry(); t.setAttribute('position', new T.BufferAttribute(pos, 3)); t.setAttribute('color', new T.BufferAttribute(col, 3)); t.setIndex(ix); t.computeVertexNormals();
    const mesh = new T.Mesh(t, lamb); mesh.receiveShadow = true; g.add(mesh);
    const L = {palm:[], leaf:[], pine:[], scrub:[], tea:[], rock:[], house:[]}, seed = a*91.7+b*37.3, count = small ? 70 : 150;
    for(let k = 0; k < count; k++){
      const x = ox+rnd(seed+k)*CH, z = oz+rnd(seed+k+.37)*CH, [y, d, m, q] = ground(x, z); if(m < 2 || d < 3.3) continue;
      const w = west(x, z), r = rnd(seed+k+.71), s = .8+r*.7, km = q < 0 ? -99 : q/10; if(d < 11 && towns.some(t => Math.abs(t-km) < 1.5)) continue;
      const lat = LAT0-z/KZ, lon = LON0+x/KX;
      if(lat > 14.6 && lon > 75.9 && r < .55) L.rock.push([x, y, z, r*20, .6+r*2.2]);
      else if(m > 1450) (r < .75 ? L.pine : L.leaf).push([x, y, z, r*20, s*1.05]);
      else if(m < 130 && (w > .25 || rnd(seed+k+.9) < .45)) L.palm.push([x, y, z, r*20, s*1.1]);
      else if(w > .35 || m > 950) L.leaf.push([x, y, z, r*20, s*1.15]);
      else if(noise(x*.05, z*.05) > .38) (r < .3 ? L.leaf : L.scrub).push([x, y, z, r*20, s*(r < .3 ? .85 : 1)]); }
    if(LAT0-(oz+CH/2)/KZ < 12.2) for(let r = 0; r < (small ? 12 : 20); r++) for(let c = 0; c < (small ? 12 : 22); c++){ const x = ox+(c+.5)*CH/(small ? 12 : 22), z = oz+r*CH/(small ? 12 : 20)+Math.sin(x*.22)*1.1, [y, d, m] = ground(x, z); if(m > 1050 && d > 2.4 && west(x, z) > .15 && noise(x*.045+9, z*.045) > .42) L.tea.push([x, y, z, 0, small ? 3 : 1.75, 1.7, 1.35]); }
    for(const tk of towns){ const c0 = where(tk, 0, v3()); if(Math.abs(c0.x-ox-CH/2) > CH/2+16 || Math.abs(c0.z-oz-CH/2) > CH/2+16) continue;
      for(let k = 0; k < 64; k++){ const s = k%2 ? 1 : -1, rr = rnd(tk+k*.61), p = where(tk+(rnd(tk*3+k)-.5)*3, s*(2.5+rr*rr*9), v3()); if(p.x < ox || p.x >= ox+CH || p.z < oz || p.z >= oz+CH) continue; const [y, d] = ground(p.x, p.z); if(d < 2.2) continue; const u = .7+rnd(k+tk)*.7; L.house.push([p.x, y-.05, p.z, Math.atan2(p.dx, p.dz), u, .6+rnd(k*1.7+tk)*1.5*(1-rr*.6), u*(.8+rr*.4), walls[(k*7+tk|0)%8]]); } }
    for(const k in L) inst(g, G[k], L[k], k === 'house', k !== 'tea'); drive.add(g); return g; }
  const drop = g => { drive.remove(g); g.children.forEach(o => { if(o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); }); };
  function stream(force){
    const p = car.position, r = small ? 2 : 3, a = Math.floor(p.x/CH), b = Math.floor(p.z/CH); let todo = [];
    for(let i = -r; i <= r; i++) for(let j = -r; j <= r; j++){ if(i*i+j*j > (r+.4)**2) continue; const k = (a+i)+','+(b+j); if(!chunks.has(k)) todo.push([i*i+j*j-(i*p.dx+j*p.dz)*.6, a+i, b+j, k]); }
    todo.sort((x, y) => x[0]-y[0]); for(const q of todo.slice(0, force ? 99 : 1)) chunks.set(q[3], makeChunk(q[1], q[2]));
    for(const [k, g] of chunks){ const [i, j] = k.split(','); if(Math.abs(i-a) > r+1 || Math.abs(j-b) > r+1){ drop(g); chunks.delete(k); } } }

  // things to see along the road
  function build(p){
    chunks.forEach(drop); chunks.clear(); if(extra){ drive.remove(extra); extra.traverse(o => { if(o.isInstancedMesh) o.dispose(); else if(o.userData.own) o.geometry.dispose(); }); }
    boards.forEach(b => b.tex?.dispose()); boards = [];
    trace(p.id, p.back); trip = p.id; back = p.back; extra = new T.Group(); drive.add(extra);
    const t = TRIPS[p.id], flip = km => p.back ? t.km-km : km; towns = t.towns.map(x => flip(x[0])).filter(k => k > 2);
    const s1 = ribbon(1.65, -.09, dirt, .1), s2 = ribbon(1.18, 0, roadMat, .5); s1.userData.own = s2.userData.own = true; extra.add(s1, s2);
    const face = (o, w) => { o.rotation.y = Math.atan2(w.dx, w.dz); return o; }, solid = (g, w, y) => { const o = new T.Mesh(g, lamb); o.castShadow = true; o.position.copy(w); o.position.y = y ?? ground(w.x, w.z)[0]; extra.add(face(o, w)); return o; };
    items = []; const stops = new Set(p.stops.map(s => s.i));
    const pts = []; for(const c of p.all){ if(stops.has(c.i)) continue; const s = c.side === 'L' ? -1 : 1, w = where(c.km, s*(2.7+Math.min(c.off, 3)*1.8)), y = ground(w.x, w.z)[0]; pts.push([w.x, y, w.z, Math.atan2(w.dx, w.dz), 1]); items.push({t:'c', km:c.km, side:c.side, at:w.setY(y+1.5), a:c.op||c.name, b:`${c.kw ? c.kw+' kW' : 'Fast'}`, ref:c}); }
    inst(extra, G.post, pts); const st = []; for(let k = 10; k < KM; k += 10){ const w = where(k, -1.95), y = ground(w.x, w.z)[0]; st.push([w.x, y, w.z, Math.atan2(w.dx, w.dz), 1.5]); items.push({t:'k', km:k, side:'L', at:w.setY(y+1.2), a:`${k} km`}); } inst(extra, G.stone, st);
    for(const s of p.stops){ const w = where(s.km, (s.side === 'L' ? -1 : 1)*3.3); solid(G.canopy, w, where(s.km).y-.12).rotation.y += s.side === 'L' ? Math.PI/2 : -Math.PI/2; items.push({t:'s', km:s.km, side:s.side, at:where(s.km, (s.side === 'L' ? -1 : 1)*3.3).setY(where(s.km).y+2.5), a:`Charge: ${s.op||s.name}`, b:`${s.kw} kW`, ref:s}); }
    t.towns.forEach(([k, n]) => { const km = flip(k); if(km > 2 && km < KM-1) items.push({t:'t', km, at:where(km).add(tmp.set(0, 5, 0)), a:n}); });
    towns.forEach((k, i) => { if(i%2 === 0){ const w = where(k+.9, 6.5); solid(G.tower, w); } });
    const near = {}; for(const q of t.places){ let km = clamp(flip(q.km), .8, KM-.4), s = (q.s === 'L') !== p.back ? -1 : 1; const step = km > KM/2 ? -1.7 : 1.7; while(near[Math.round(km)]){ km += step; s = -s; } near[Math.round(km)] = 1;
      const w = where(km, s*5.2), y = ground(w.x, w.z)[0], o = new T.Group(), fr = new T.Mesh(merge([[box(5, 3.4, .14), '#fbfdfc', 0, 3.1, 0], [cyl(.08, .08, 2, 6), '#47595d', -1.7, .6, 0], [cyl(.08, .08, 2, 6), '#47595d', 1.7, .6, 0]]), lamb), pic = new T.Mesh(new T.PlaneGeometry(4.7, 3.1), new T.MeshBasicMaterial({color:'#9fb0ae', toneMapped:false}));
      fr.castShadow = true; fr.userData.own = pic.userData.own = true; pic.position.set(0, 3.1, .09); o.add(fr, pic); o.position.set(w.x, y, w.z); extra.add(o); boards.push({km, o, pic, id:q.id, side:s, place:q});
      items.push({t:'p', km, side:s < 0 ? 'L' : 'R', at:v3().set(w.x, y+5.4, w.z), a:q.n, b:q.off > 1.5 ? `${Math.round(q.off)} km off the road` : '', ref:q}); }
    labels.forEach(l => l.el.remove()); labels.clear(); st8.km = 0; st8.lane = 0; first = true; stream8(); }
  const stream8 = () => { where(0, 0, car.position); };

  // labels are HTML so they stay sharp and can be clicked
  const labels = new Map(), used = [];
  function label(it, key, cls){ let l = labels.get(key); if(!l){ const el = document.createElement(it.t === 'k' || it.t === 't' ? 'span' : 'button'); el.className = 'lb lb-'+(cls||it.t); if(it.a){ const b = document.createElement('b'); b.textContent = it.a; el.append(b); } if(it.b||it.side && 'cps'.includes(it.t)){ const s = document.createElement('small'); s.textContent = [it.b, it.side && 'cps'.includes(it.t) ? (it.side === 'L' ? 'left' : 'right') : ''].filter(Boolean).join(', '); el.append(s); } if(el.tagName === 'BUTTON'){ el.type = 'button'; el.tabIndex = -1; el.onclick = () => onPick(it); } labelBox.append(el); l = {el, w:el.offsetWidth, h:el.offsetHeight, on:false}; labels.set(key, l); } return l; }
  function place(it, key, cls, at){
    tmp.copy(at||it.at).project(cam); const l = label(it, key, cls), x = (tmp.x+1)/2*W, y = (1-tmp.y)/2*HGT; let ok = tmp.z < 1 && x > -20 && x < W+20 && y > 20 && y < HGT-safe;
    const r = [clamp(x-l.w/2, 6, W-l.w-6), y-l.h-6]; if(ok) for(const u of used) if(r[0] < u[2]+4 && r[0]+l.w > u[0]-4 && r[1] < u[3]+3 && r[1]+l.h > u[1]-3){ ok = false; break; }
    if(ok){ used.push([r[0], r[1], r[0]+l.w, r[1]+l.h]); l.el.style.transform = `translate(${r[0].toFixed(1)}px,${r[1].toFixed(1)}px)`; } if(l.on !== ok){ l.on = ok; l.el.classList.toggle('on', ok); } l.seen = tick; }

  let keep = [], W = 1, HGT = 1, safe = 0, mode = 'map', dive = 0, first = true, tick = 0, sel = null, yaw = 0, pitch = 0, zoom = 1, view = 'chase', running = true, last = 0, slow = 0;
  const st8 = {km:0, playing:false, speed:1, lane:0, hold:0, stop:null, soc:80, v:0};
  let P0 = null;                               // the plan being driven
  const camP = v3(), camT = v3(), a1 = v3(), a2 = v3(), sunDir = v3();
  const DAY = [[5.5, 0], [7.5, .1], [12, .45], [16, .76], [18, .92], [19, 1]], dayPart = h => { h %= 24; if(h < 5.5) return 1; for(let i = 1; i < DAY.length; i++) if(h < DAY[i][0]) return mix(DAY[i-1][1], DAY[i][1], (h-DAY[i-1][0])/(DAY[i][0]-DAY[i-1][0])); return 1; };
  function setSky(p, map){ let i = 1; while(i < SKY.length-1 && SKY[i][0] < p) i++; const A = SKY[i-1], B = SKY[i], t = clamp((p-A[0])/(B[0]-A[0]), 0, 1); skyU.a.value.set(A[1]).lerp(C(B[1]), t); skyU.b.value.set(A[2]).lerp(C(B[2]), t); sun.color.set(A[3]).lerp(C(B[3]), t); skyU.s.value.copy(sun.color); sun.intensity = mix(A[4], B[4], t); hemi.intensity = mix(A[5], B[5], t)*(map ? 1.05 : 1.4); const h = mix(A[6], B[6], t), az = mix(1.1, -1.5, p); sunDir.set(Math.sin(az), h*1.25, map ? -.55 : -Math.cos(az)*.6-.2).normalize(); skyU.d.value.copy(sunDir); scene.fog.color.copy(skyU.b.value); car.children[0].children.at(-1).material.opacity = map ? 0 : smooth(.9, .99, p)*.7; }

  const near = v => { const o = mode === 'drive' ? safe*.42 : 0; if(cam.near !== v || cam.off !== o){ cam.near = v; cam.off = o; if(o) cam.setViewOffset(W, HGT, 0, o, W, HGT); else cam.clearViewOffset(); cam.updateProjectionMatrix(); } };
  function frame(now){
    requestAnimationFrame(frame); if(!running) { last = now; return; }
    const raw = (now-last)/1000, dt = Math.min(.05, raw); last = now; tick++; used.length = 0; if(tick%20 === 1){ const o = canvas.getBoundingClientRect(); keep = [...document.querySelectorAll('[data-keep]')].filter(e => e.checkVisibility?.({visibilityProperty:true}) ?? e.offsetParent).map(e => { const q = e.getBoundingClientRect(); return [q.left-o.left, q.top-o.top, q.right-o.left, q.bottom-o.top]; }); } used.push(...keep);
    if(tick > 40 && raw < .5){ slow = slow*.95+raw*.05; if(slow > .042 && dpr > .8){ dpr = Math.max(.8, dpr*.85); R.setPixelRatio(dpr); size(); slow = .02; } }
    const ease = 1-Math.exp(-dt*3.2);
    if(mode === 'map'){
      dive = Math.max(0, dive-dt*1.1); land.scale.y = 3.2; land.position.y = 0; for(const k in lines) lines[k].visible = true; near(6); hole.value.z = 0; drive.visible = false; setSky(.4, true); 
      const L = sel ? TRIPS[sel] : null, g = L && geo(sel); let cx = 0, cz = 180, d = 4300;
      if(g){ let a = 1e9, b = -1e9, c = 1e9, e = -1e9; for(let i = 0; i < g.n; i += 8){ const x = px(g.lon[i]), z = pz(g.lat[i]); a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); e = Math.max(e, z); } cx = (a+b)/2; cz = (c+e)/2; d = Math.max(950, Math.max((b-a)/Math.min(1.25, cam.aspect), (e-c)*1.12)*1.65); }
      const an = (calm ? .1 : Math.sin(now*.00007)*.3)+yaw, el = clamp((cam.aspect < .8 ? 1.24 : .92)+pitch, .3, 1.45); d *= zoom*(cam.aspect < .8 ? 1.12 : 1); a1.set(cx+Math.sin(an)*Math.cos(el)*d, Math.sin(el)*d, cz+Math.cos(an)*Math.cos(el)*d); a2.set(cx-(cam.aspect > 1.2 ? d*.13 : 0), 0, cz+(cam.aspect > 1.2 ? -d*.02 : -d*.13));
      const e2 = first ? 1 : ease*.6; camP.lerp(a1, e2); camT.lerp(a2, e2); first = false; scene.fog.near = d*1.35; scene.fog.far = d*(cam.aspect < .8 ? 2 : 3.4); sun.castShadow = false; sun.position.copy(camT).addScaledVector(sunDir, 3000); sun.target.position.copy(camT);
      for(const q of pins){ a2.copy(q.at); a2.y = q.at.y*3.2+10; if(!sel || q.id === sel || !q.id) place({t:'m', a:q.name, b:q.sub, ref:q}, 'm'+q.id, q.id === sel ? 'm on2' : 'm', a2); }
      if(sel) for(const q of pins) if(q.id && q.id !== sel){ a2.copy(q.at); a2.y = q.at.y*3.2+10; place({t:'m', a:q.name, b:q.sub, ref:q}, 'm'+q.id, 'm', a2); }
    } else {
      land.scale.y = 1; land.position.y = -1.5; for(const k in lines) lines[k].visible = false; near(.3); drive.visible = true;
      if(st8.stop){ st8.hold -= dt*Math.max(1, st8.speed*.7); const s = st8.stop, f = clamp(1-st8.hold/5.5, 0, 1); st8.soc = mix(s.arrive, s.leave, smooth(.15, .85, f)); st8.lane = mix(st8.lane, (s.side === 'L' ? -1 : 1)*2.6, ease); if(st8.hold <= 0){ st8.done = s.i; st8.stop = null; onStop(null); } }
      else if(st8.playing){
        const nx = P0.stops.find(s => s.km > st8.km-.05 && s.i !== st8.done), nb = boards.find(b => Math.abs(b.km-st8.km-1.2) < 3.4); let v = 1.9*st8.speed*(nb ? .42 : 1); if(nx && nx.km-st8.km < 5) v = Math.min(v, .25+(nx.km-st8.km)*.7*Math.sqrt(st8.speed)); if(KM-st8.km < 5) v = Math.min(v, .25+(KM-st8.km)*.6);
        st8.v = mix(st8.v, v, ease); let k = st8.km+st8.v*dt; if(nx && k >= nx.km-.02){ k = nx.km; st8.stop = nx; st8.hold = 5.5; st8.v = 0; onStop(nx); } if(k >= KM-.05){ k = KM; st8.playing = false; } st8.km = k; }
      if(!st8.stop){ st8.lane = mix(st8.lane, -.48, ease*.7); st8.soc = P0.soc(st8.km); }
      const km = st8.km; where(km, st8.lane, car.position); const d0 = {x:car.position.dx, z:car.position.dz}; where(km+.35, 0, a1); car.rotation.set(0, Math.atan2(d0.x, d0.z), 0); const up = Math.atan2(a1.y-where(km-.1, 0, a2).y, 2.7); car.rotation.order = 'YXZ'; car.rotation.x = -up; car.position.y += .03; if(st8.playing && !st8.stop) for(const w of car.wheels) w.rotation.z -= st8.v*dt*26;
      stream(first); hole.value.set(car.position.x, car.position.z, chunks.size > 8 ? (small ? 58 : 96) : 0); setSky(dayPart(P0.hour ? P0.hour(km) : km/KM*13+5.5), false); const far = small ? 150 : 210; scene.fog.near = far*.28; scene.fog.far = far*2.1;
      let hx = 0, hz = 0; for(let i = 0; i < 5; i++){ where(km-1+i*.9, 0, a2); hx += a2.dx; hz += a2.dz; } const hl = Math.hypot(hx, hz)||1; hx /= hl; hz /= hl;
      let turn = 0; const nb = boards.find(b => Math.abs(b.km-km-1) < 1.6); if(nb && view === 'chase') turn = nb.side*.24*(1-Math.abs(nb.km-km-1)/1.6);
      const S = {chase:[8.6, 3.3, 5.5, 1.1], drone:[26, 17, 9, 0], side:[1.5, 2.2, .4, .7]}[view], ang = yaw+(view === 'side' ? 1.45 : 0)+(st8.stop ? (st8.stop.side === 'L' ? -.75 : .75) : 0), ca = Math.cos(ang), sa = Math.sin(ang), bx = -(hx*ca-hz*sa), bz = -(hz*ca+hx*sa), z = zoom*(cam.aspect < .8 ? 1.3 : 1)*(view === 'side' ? 5.4 : 1);
      a1.set(car.position.x+bx*S[0]*z, car.position.y+(S[1]+pitch*9)*z, car.position.z+bz*S[0]*z); const gy = ground(a1.x, a1.z)[0]+1; if(a1.y < gy) a1.y = gy;
      const la = st8.stop ? 0 : S[2]; a2.set(car.position.x+hx*la+hz*-turn*14, mix(car.position.y, where(km+1.3, 0, tmp).y, la ? .75 : 0)+S[3]+.3, car.position.z+hz*la+hx*turn*14);
      const e2 = first ? 1 : 1-Math.exp(-dt*(dive > 0 ? 2.4 : 5)); dive = Math.max(0, dive-dt*.5); camP.lerp(a1, e2); camT.lerp(a2, e2); first = false;
      sun.castShadow = !small; sun.target.position.copy(car.position); sun.position.copy(car.position).addScaledVector(sunDir, 90);
      for(const b of boards){ const dk = b.km-km; if(dk < 30 && dk > -4){ b.o.rotation.y = Math.atan2(cam.position.x-b.o.position.x, cam.position.z-b.o.position.z); if(!b.tex){ const u = photo(b.id); b.tex = {dispose(){}}; if(!u){ b.tex = sign(b.place.n); b.pic.material.map = b.tex; b.pic.material.color.set('#fff'); b.pic.material.needsUpdate = true; } else new T.TextureLoader().load(u, t => { t.colorSpace = T.SRGBColorSpace; const r = t.image.width/t.image.height, w = 4.7/3.1; if(r > w){ t.repeat.x = w/r; t.offset.x = (1-w/r)/2; } else { t.repeat.y = r/w; t.offset.y = (1-r/w)/2; } b.tex = t; b.pic.material.map = t; b.pic.material.color.set('#fff'); b.pic.material.needsUpdate = true; }); } } }
      const show = items.filter(i => i.km > km-.4 && i.km < km+({c:7, k:4, t:16, p:15, s:22})[i.t]).sort((a, b) => 'spt k c'.indexOf(a.t)-'spt k c'.indexOf(b.t)||a.km-b.km); let nc = 0; for(const i of show){ if(i.t === 'c' && ++nc > (small ? 3 : 5)) continue; place(i, i.t+items.indexOf(i)); }
    }
    cam.position.copy(camP); cam.lookAt(camT); sky.position.copy(camP); sea.position.x = camP.x; sea.position.z = camP.z;
    for(const [k, l] of labels) if(l.on && l.seen !== tick){ l.on = false; l.el.classList.remove('on'); }
    R.render(scene, cam); onTick(st8, mode); }

  function size(){ const r = canvas.parentElement.getBoundingClientRect(); W = r.width; HGT = r.height; R.setSize(W, HGT, false); cam.aspect = W/HGT; cam.fov = cam.aspect < .8 ? 58 : 46; cam.off = -1; cam.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(canvas.parentElement); size();
  new IntersectionObserver(e => { running = e[0].isIntersecting; }).observe(canvas); document.addEventListener('visibilitychange', () => { last = performance.now(); });

  // drag to look around
  let drag = null; canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pitch]; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', e => { if(!drag) return; yaw = drag[2]-(e.clientX-drag[0])*.006; pitch = clamp(drag[3]+(e.clientY-drag[1])*.004, -.28, .9); });
  for(const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; });
  canvas.addEventListener('wheel', e => { if(!e.ctrlKey && !document.fullscreenElement && !document.body.classList.contains('show')) return; e.preventDefault(); zoom = clamp(zoom*Math.exp(e.deltaY*.001), .45, 2.4); }, {passive:false});

  requestAnimationFrame(t => { last = t; frame(t); });
  return {
    state:st8, get mode(){ return mode; }, get km(){ return KM; },
    select(id){ sel = id; for(const k in lines){ const on = k === id; lines[k].material.color.set(on ? '#f7b500' : '#fbfdfc'); lines[k].material.opacity = on ? 1 : id ? .28 : .8; lines[k].renderOrder = on ? 2 : 1; const g = lines[k].geometry; if(on || lines[k].big){ lines[k].geometry = new T.TubeGeometry(lines[k].curve, lines[k].n, on ? 9 : 5, 6); lines[k].big = on; g.dispose(); } } },
    setPlan(p){ const same = trip === p.id && back === p.back, km = st8.km, was = mode; P0 = p; build(p); if(same){ st8.km = Math.min(km, KM); first = was === 'drive'; } else first = was === 'drive'; st8.stop = null; st8.done = null; st8.soc = p.soc(st8.km); },
    go(m){ if(m === mode) return; mode = m; yaw = pitch = 0; zoom = 1; dive = m === 'drive' ? 2 : 1; if(m === 'drive'){ where(st8.km, 0, car.position); stream(true); if(calm) first = true; } else first = calm; },
    seek(km){ st8.km = clamp(km, 0, KM); if(st8.stop){ st8.stop = null; onStop(null); } st8.v = 0; st8.done = P0.stops.find(s => Math.abs(s.km-st8.km) < .1)?.i ?? null; if(mode === 'drive'){ const p0 = car.position.clone(); where(st8.km, 0, car.position); if(p0.distanceTo(car.position) > 60){ stream(true); first = true; } } },
    play(v){ st8.playing = v; if(v && st8.km >= KM-.1){ this.seek(0); } }, speed(v){ st8.speed = v; }, view(v){ view = v; yaw = pitch = 0; zoom = 1; }, safe(v){ safe = v; }, turn(y, p){ yaw += y; pitch = clamp(pitch+p, -.28, .9); },
    zoom(f){ zoom = clamp(zoom*f, .45, 2.4); }, boards:() => boards, shot(){ R.render(scene, cam); return canvas.toDataURL('image/png'); }
  };
}
