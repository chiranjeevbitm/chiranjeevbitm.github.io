// Her hair, dress and jewellery, made here in code. Everything is in centimetres in the figure's own space:
// x to her left, y up, z forward. Each part returns points with normal, picture position and bone weights.
import * as T from 'three';
const V = (x, y, z) => new T.Vector3(x, y, z), PI = Math.PI, mix = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const seeded = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// How far the body reaches in a direction: over the crown measured from the middle of the head, lower down from the neck's axis.
export function hull(tris){
  const C = 158, CZ = -5, NA = 72, NT = 18, NY = 40, Y0 = 106, a = V(), b = V(), c = V(), o = V(), d = V(), hit = V(), ray = new T.Ray(), top = [], low = [];
  const reach = (o, d, lim) => { let r = 0; ray.set(o, d); for (const t of tris) { if (ray.intersectTriangle(t[0], t[1], t[2], false, hit)) { const q = hit.distanceTo(o); if (q > r && q < lim) r = q; } } return r; };
  for (let i = 0; i <= NT; i++) { top.push([]); for (let j = 0; j < NA; j++) { const th = i / NT * PI / 2, f = j / NA * 2 * PI; top[i].push(reach(o.set(0, C, CZ), d.set(Math.sin(th) * Math.sin(f), Math.cos(th), Math.sin(th) * Math.cos(f)), 40) || 11); } }
  for (let i = 0; i <= NY; i++) { low.push([]); const y = mix(Y0, C, i / NY); for (let j = 0; j < NA; j++) { const f = j / NA * 2 * PI; low[i].push(reach(o.set(0, y, CZ), d.set(Math.sin(f), 0, Math.cos(f)), 24) || 8); } }
  const blur = g => { for (let k = 0; k < 2; k++) { const s = g.map(r => [...r]); g.forEach((r, i) => r.forEach((_, j) => { let t = 0, w = 0; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const q = s[i + u]; if (!q) continue; const e = u || v ? 1 : 2; t += q[(j + v + NA) % NA] * e; w += e; } r[j] = Math.max(s[i][j] * .97, t / w); })); } };
  blur(top); blur(low);
  const look = (g, i, f) => { const n = g.length - 1; i = cl(i, 0, n); f = ((f / (2 * PI) % 1) + 1) % 1 * NA; const i0 = Math.min(n - 1, i | 0), j0 = f | 0, u = i - i0, v = f - j0, j1 = (j0 + 1) % NA; return mix(mix(g[i0][j0 % NA], g[i0][j1], v), mix(g[i0 + 1][j0 % NA], g[i0 + 1][j1], v), u); };
  return { C, CZ, top:(th, f) => look(top, th / (PI / 2) * NT, f), low:(y, f) => look(low, (y - Y0) / (C - Y0) * NY, f) };
}

const HEAD = 'Bip01_Head', NECK = 'Bip01_Neck', CHEST = 'Bip01_Spine2';
// Hair turns with the head at the top and rests on the shoulders lower down.
const hairWeights = y => { const h = sm(133, 152, y), k = [[HEAD, h], [CHEST, (1 - h) * .8], [NECK, (1 - h) * .2]]; return k.filter(q => q[1] > .004); };

export function hair(H){
  const rnd = seeded(7), P = [], I = [], up = V(0, 1, 0);
  const at = (s, st, out) => {                       // s: centimetres along the strand
    const { d0, d1, ang, f1, f2, yEnd, R } = st, arc = ang * R; let p, n, y;
    if (s < arc) { const k = s / arc, w = Math.sin(ang) || 1, d = d0.clone().multiplyScalar(Math.sin((1 - k) * ang) / w).addScaledVector(d1, Math.sin(k * ang) / w).normalize(), th = Math.acos(cl(d.y, -1, 1)), f = Math.atan2(d.x, d.z);
      const lift = st.o * mix(.45, 1, sm(.35, .9, k)) * sm(0, .5, k) + .12 + st.root * Math.sin(Math.min(1, k * 1.5) * PI) * .45; p = V(0, H.C, H.CZ).addScaledVector(d, H.top(th, f) + lift); n = d; y = p.y; }
    else { const down = s - arc; y = H.C - down; const k = cl(down / (H.C - yEnd)), f = mix(f1, f2, st.back ? sm(-.05, .33, k) : sm(.02, .6, k)), r0 = H.low(Math.max(y, 107), f), near = H.low(150, f) + 1.2, r = Math.max(r0, mix(near, r0, sm(.15, .7, k))) + st.o * (1 + .55 * sm(.25, .8, k)) + .12, soft = mix(H.top(PI / 2, f1) + st.o + .12, r, sm(0, .3, k));
      n = V(Math.sin(f), 0, Math.cos(f)); p = V(0, y, H.CZ).addScaledVector(n, soft); }
    // the wave: nothing at the roots, loose curls at the ends
    const w = sm(168, 148, y) * mix(.5, st.amp, sm(158, 134, y)), a = st.ph + s * st.k, side = V().crossVectors(up, n).normalize();
    p.addScaledVector(side, Math.cos(a) * w * st.hand).addScaledVector(n, (Math.sin(a) * .5 + .5) * w * .8); if (y < H.C) p.y += Math.sin(a) * w * .25;
    out.n = n; out.side = side; return p; };
  const card = (st, off, len, w, col, roll) => {
    const seg = 26, base = P.length, q = {}, pts = []; for (let i = 0; i <= seg; i++) pts.push([at(len * i / seg, { ...st, ph:st.ph + off.ph }, q), q.n.clone(), q.side.clone()]);
    for (let i = 0; i <= seg; i++) { const t = i / seg, [p, n, side] = pts[i], tan = pts[Math.min(seg, i + 1)][0].clone().sub(pts[Math.max(0, i - 1)][0]).normalize(), gather = mix(1, .32, sm(.45, 1, t));
      const c = p.clone().addScaledVector(side, off.x * gather * sm(0, .12, t + .05)).addScaledVector(n, off.r * gather); const across = V().crossVectors(tan, n).normalize().applyAxisAngle(tan, roll * sm(0, .3, t)), W = w * mix(1, .6, sm(.3, 1, t)) / 2;
      const nn = n.clone().addScaledVector(tan, -n.dot(tan) * .8).normalize(); for (const s of [-1, 1]) P.push({ p:c.clone().addScaledVector(across, s * W), n:nn.clone().addScaledVector(across, s * .28).normalize(), u:[(col + (s > 0 ? .985 : .015)) / 4, t], w:hairWeights(c.y) }); }
    for (let i = 0; i < seg; i++) { const a = base + i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } };
  const PX = 2.6, C0 = V(0, H.C, H.CZ), LOCKS = 104;
  for (let i = 0; i < LOCKS; i++) {
    const left = i % 20 < 9, q = (Math.floor(i / 2) + rnd() * .8) / (LOCKS / 2) % 1;   // the parting is on her left, so more hair goes to her right
    // where it starts on the parting, from the forehead (0) back to the crown (1), and where it falls
    const s0 = Math.pow(q, .8), zf = mix(4.6, -9.5, s0), lo = left ? 72 : 57, f = (left ? 1 : -1) * mix(lo, 178, Math.pow(q, .92)) * PI / 180, a = Math.abs(f) * 180 / PI;
    const d0 = V(PX * (1 - s0 * .6) + (left ? .35 : -.35), 171.5 - H.C - s0 * .6, zf - H.CZ).normalize(), d1 = V(Math.sin(f), .02, Math.cos(f)).normalize(), ang = Math.acos(cl(d0.dot(d1), -1, 1));
    const ahead = a < (left ? 80 : 108), to = (left ? 1 : -1) * (ahead ? mix(27, 50, sm(55, 108, a)) : mix(124, 178, sm(80, 176, a))) * PI / 180;
    const face = !left && a < 70 ? 1 : 0, yEnd = face ? mix(147, 134, rnd()) : ahead ? mix(125, 114, rnd()) : mix(121, 110, rnd());
    const st = { d0, d1, ang, f1:f, f2:face ? f * .93 : to, yEnd, R:13.6, o:mix(.1, 1.45, Math.pow(rnd(), .9)), root:left ? .35 : .95, back:!ahead, amp:mix(1.5, 2.3, rnd()), k:2 * PI / mix(12.5, 15.5, rnd()), ph:(left ? 0 : 1.4) + a * .018 + rnd() * 1.1, hand:left ? 1 : -1 };
    const len = ang * 13.6 + (H.C - yEnd), n = 7;
    for (let j = 0; j < n; j++) { const x = (rnd() + rnd() - 1) * 2.3; card(st, { x, r:(rnd() - .4) * .9, ph:(rnd() - .5) * .35 }, len * mix(.86, 1.02, rnd()), mix(1.5, 2.3, rnd()), j % 4, (rnd() - .5) * .9); }
    if (i % 3 === 0) card({ ...st, o:st.o + .5, amp:st.amp * 1.25 }, { x:(rnd() - .5) * 4, r:.5, ph:rnd() }, len * .97, .5, 3, 0);   // a few loose strands
  }
  return { P, I };
}

// A knee length A-line skirt that carries on from the top. It bends with the thighs, so it lies over the lap when she sits.
const normals = (P, I) => { const a = V(), b = V(); for (let i = 0; i < I.length; i += 3) { const [x, y, z] = [P[I[i]], P[I[i + 1]], P[I[i + 2]]]; a.subVectors(y.p, x.p).cross(b.subVectors(z.p, x.p)); for (const q of [x, y, z]) q.n.add(a); } for (const p of P) p.n.normalize(); };

// Gold: a fine chain with a pendant, and small bell earrings.
export function gold(skin){
  const P = [], I = [], put = (geo, m, w) => { const g = geo.index ? geo : geo, b = P.length, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const v = V().fromBufferAttribute(p, i).applyMatrix4(m), k = V().fromBufferAttribute(n, i).transformDirection(m); P.push({ p:v, n:k, u:[.5, .5], w }); } for (let i = 0; i < g.index.count; i++) I.push(b + g.index.getX(i)); };
  const hit = V(), ray = new T.Ray(), at = f => { const y = mix(147, 139.6, Math.pow((Math.cos(f) + 1) / 2, 1.25)), o = V(0, y, -7), d = V(Math.sin(f), 0, Math.cos(f)); let r = 0; ray.set(o, d); for (const t of skin) if (ray.intersectTriangle(t[0], t[1], t[2], false, hit)) r = Math.max(r, Math.min(6.6 + 3.2 * Math.pow(Math.abs(Math.cos(f)), 3), hit.distanceTo(o))); return o.addScaledVector(d, (r || 6) + .1); };
  const pts = Array.from({ length:40 }, (_, i) => at(i / 40 * 2 * PI)), chest = [[CHEST, 1]]; put(new T.TubeGeometry(new T.CatmullRomCurve3(pts, true), 160, .1, 6, true), new T.Matrix4(), chest);
  const f = pts[0]; put(new T.SphereGeometry(.34, 12, 10), new T.Matrix4().makeTranslation(f.x, f.y - .3, f.z + .35), chest); put(new T.LatheGeometry([[.0, .0], [.42, .1], [.5, .45], [.16, .95], [.0, 1]].map(p => new T.Vector2(...p)), 14), new T.Matrix4().makeTranslation(f.x, f.y - 1.6, f.z + .35), chest);
  const head = [[HEAD, 1]];
  for (const s of [-1, 1]) { const e = V(s * 7.9, 151.4, .4); put(new T.SphereGeometry(.42, 12, 10), new T.Matrix4().makeTranslation(e.x, e.y, e.z), head); put(new T.TorusGeometry(1.15, .13, 8, 36), new T.Matrix4().makeRotationY(PI / 2 + s * .25).setPosition(e.x, e.y - 1.35, e.z), head); }
  return { P, I };
}
