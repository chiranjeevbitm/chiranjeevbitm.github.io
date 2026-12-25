// Builds the co-passenger (people/her.glb) and the recorded movements for both
// (people/moves.glb) from the Microsoft Rocketbox avatar library, MIT licence.
//   npm i three @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer
//   python3 her_textures.py <Rocketbox>/Assets/Avatars/Adults/Female_Adult_08/Textures tex
//   node make_people.mjs <Rocketbox>/Assets tex ../../people
// people/him.glb is the site owner's own avatar, copied as it is from their portfolio.
import fs from 'fs';
import * as T from 'three';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { reorder, quantize, resample, prune } from '@gltf-transform/functions';
import { hull, hair, gold } from './her_style.mjs';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
const [, , LIB, TEX, OUT] = process.argv;
globalThis.window = globalThis;
globalThis.document = { createElementNS: () => ({ addEventListener() {}, removeEventListener() {}, set src(v) {} }) };
const { FBXLoader } = await import('three/examples/jsm/loaders/FBXLoader.js');
const load = f => { const b = fs.readFileSync(`${LIB}/${f}`); return new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), ''); };
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions([EXTMeshoptCompression, EXTTextureWebP, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const pack = async (doc, name) => {
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
  await io.write(`${OUT}/${name}`, doc); console.log(name, Math.round(fs.statSync(`${OUT}/${name}`).size / 1024) + ' KB');
};
const parts = process.argv[5] === 'parts';      // first run: only write where every point of the clothes is, for the painter
const sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const clean = n => n.replace(/[ .]/g, '_');

// ---------- her ----------
{
  const root = load('Avatars/Adults/Female_Adult_08/Export/Female_Adult_08_facial.fbx');
  root.updateMatrixWorld(true);
  let src; root.traverse(o => { if (o.isSkinnedMesh) src = o; });
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene('her');
  const node = new Map();
  const copy = (o, parent) => {
    const n = doc.createNode(clean(o.name)).setTranslation(o.position.toArray()).setRotation(o.quaternion.toArray()).setScale(o.scale.toArray());
    node.set(o, n); parent.addChild(n); o.children.filter(c => c.isBone).forEach(c => copy(c, n));
  };
  root.children.filter(c => c.isBone).forEach(c => copy(c, scene));
  const acc = (type, a) => doc.createAccessor().setType(type).setArray(a).setBuffer(buf);
  const skin = doc.createSkin();
  // everything goes to the figure's own space first
  const W = src.matrixWorld, N = new T.Matrix3().getNormalMatrix(W);
  const inv = src.skeleton.bones.map((b, i) => src.skeleton.boneInverses[i].clone().multiply(src.bindMatrix).multiply(W.clone().invert()));
  skin.setInverseBindMatrices(acc('MAT4', new Float32Array(inv.flatMap(m => m.elements))));
  src.skeleton.bones.forEach(b => skin.addJoint(node.get(b)));

  const g = src.geometry, A = g.attributes, D = src.morphTargetDictionary, key = Object.keys(D);
  const find = s => D[key.find(k => k.endsWith(s))];
  // one mix per face shape; the first six are in the order of his
  const FACE = [
    ['blink', { EyeBlinkLeft: 1, EyeBlinkRight: 1 }], ['smile', { MouthSmileLeft: .75, MouthSmileRight: .75, CheekSquintLeft: .4, CheekSquintRight: .4 }],
    ['squint', { EyeSquintLeft: 1, EyeSquintRight: 1 }], ['jaw', { JawOpen: 1 }], ['browUp', { BrowInnerUp: .7, BrowOuterUpLeft: 1, BrowOuterUpRight: 1 }],
    ['browDown', { BrowDownLeft: 1, BrowDownRight: 1 }], ['round', { VI_13_O: 1 }], ['wide', { VI_11_E: 1 }]];
  const rel = g.morphAttributes.position, v = new T.Vector3(), n = new T.Vector3();
  const groups = [[], [], []];
  for (const { start, count, materialIndex } of g.groups) for (let i = start; i < start + count; i++) groups[materialIndex].push(i);

  // Corner data, then one round of Phong tessellation so cheeks, hair and shoulders are round, not faceted.
  const corner = i => {
    const c = { p: new T.Vector3().fromBufferAttribute(A.position, i).applyMatrix4(W), n: new T.Vector3().fromBufferAttribute(A.normal, i).applyMatrix3(N).normalize(), u: [A.uv.getX(i), 1 - A.uv.getY(i)], w: new Map(), m: [] };
    for (let k = 0; k < 4; k++) { const w = A.skinWeight.getComponent(i, k); if (w > 0) c.w.set(A.skinIndex.getComponent(i, k), w); }
    c.m = FACE.map(([, mix]) => { const d = new T.Vector3(); for (const [s, w] of Object.entries(mix)) { const t = find(s); if (t === undefined) throw Error('no shape ' + s); d.addScaledVector(v.fromBufferAttribute(rel[t], i), w); } return d.applyMatrix3(new T.Matrix3().setFromMatrix4(W)); });
    return c;
  };
  const smooth = new Map(), at = p => `${p.x.toFixed(3)},${p.y.toFixed(3)},${p.z.toFixed(3)}`;
  const mid = (a, b) => {
    const p = a.p.clone().add(b.p).multiplyScalar(.5), na = smooth.get(at(a.p)), nb = smooth.get(at(b.p));
    const pa = p.clone().addScaledVector(na, a.p.clone().sub(p).dot(na)), pb = p.clone().addScaledVector(nb, b.p.clone().sub(p).dot(nb));
    p.lerp(pa.add(pb).multiplyScalar(.5), .7);
    const w = new Map(); for (const [c, k] of [[a, .5], [b, .5]]) for (const [j, x] of c.w) w.set(j, (w.get(j) || 0) + x * k);
    return { p, n: a.n.clone().add(b.n).normalize(), u: [(a.u[0] + b.u[0]) / 2, (a.u[1] + b.u[1]) / 2], w, m: a.m.map((d, i) => d.clone().add(b.m[i]).multiplyScalar(.5)) };
  };
  if (parts) { fs.writeFileSync(`${TEX}/wear.f32`, Buffer.from(new Float32Array(groups[0].map(corner).flatMap(c => [...c.p.toArray(), ...c.u])).buffer)); process.exit(); }
  doc.createExtension(EXTTextureWebP).setRequired(true); doc.createExtension(KHRMeshQuantization).setRequired(true);
  const tex = f => doc.createTexture(f).setImage(fs.readFileSync(`${TEX}/${f}.webp`)).setMimeType('image/webp');
  const mat = (name, map, nrm, r) => { const m = doc.createMaterial(name).setBaseColorTexture(tex(map)).setMetallicFactor(0).setRoughnessFactor(r); if (nrm) m.setNormalTexture(tex(nrm)); return m; };
  const mats = [mat('wear', 'her-body', 'her-body-n', .85), mat('head', 'her-head', 'her-head-n', 1).setMetallicRoughnessTexture(tex('her-head-mr')), mat('lashes', 'her-lashes', null, .8).setAlphaMode('MASK').setAlphaCutoff(.4).setDoubleSided(true)];
  const strands = mat('hair', 'her-hair', null, .66).setAlphaMode('MASK').setAlphaCutoff(.4).setDoubleSided(true), metal = doc.createMaterial('gold').setBaseColorFactor([.83, .56, .20, 1]).setMetallicFactor(1).setRoughnessFactor(.28);
  const isLash = c => c.u[0] > .66 && c.u[0] < .86 && c.u[1] > .62 && c.u[1] < .95;
  const oldHair = c => { const [u, w] = c.u; return !(u > .215 && u < .69 && w > .125 && w < .50) && !(w > .47 && w < .82 && u > .2 && u < .75 && w < .60 + .22 * Math.sin(u * 3.14)) && !(w > .6 && u < .33) && w < .99; };
  const finish = (name, material, out, idx, face) => {
    const f3 = q => new Float32Array(out.flatMap(q));
    const J = new Uint8Array(out.length * 4), Wt = new Float32Array(out.length * 4);
    out.forEach((c, i) => { const s = [...c.w].sort((a, b) => b[1] - a[1]).slice(0, 4), t = s.reduce((x, y) => x + y[1], 0); s.forEach(([j, w], k) => { J[i * 4 + k] = j; Wt[i * 4 + k] = w / t; }); });
    const prim = doc.createPrimitive().setMaterial(material).setIndices(acc('SCALAR', out.length > 65535 ? new Uint32Array(idx) : new Uint16Array(idx)))
      .setAttribute('POSITION', acc('VEC3', f3(c => c.p.toArray()))).setAttribute('NORMAL', acc('VEC3', f3(c => c.n.toArray()))).setAttribute('TEXCOORD_0', acc('VEC2', f3(c => c.u)))
      .setAttribute('JOINTS_0', acc('VEC4', J)).setAttribute('WEIGHTS_0', acc('VEC4', Wt));
    const mesh = doc.createMesh(name).addPrimitive(prim);
    if (face) { FACE.forEach(([fn], k) => prim.addTarget(doc.createPrimitiveTarget(fn).setAttribute('POSITION', acc('VEC3', f3(c => c.m[k].toArray()))))); mesh.setExtras({ targetNames: FACE.map(f => f[0]) }).setWeights(FACE.map(() => 0)); }
    scene.addChild(doc.createNode(name).setMesh(mesh).setSkin(skin));
    console.log(name, out.length, 'points', idx.length / 3, 'triangles');
  };
  const three = l => { const t = []; for (let i = 0; i < l.length; i += 3) t.push([l[i].p, l[i + 1].p, l[i + 2].p]); return t; };
  const solid = [...three(groups[0].map(corner)), ...three(groups[1].map(corner))], chest = three(groups[1].map(corner)).filter(t => t[0].y < 150);
  ['wear', 'head', 'lashes'].forEach((name, gi) => {
    let list = groups[gi].map(corner); const face = gi > 0;
    if (gi === 2) { const keep = []; for (let i = 0; i < list.length; i += 3) if (isLash(list[i])) keep.push(...list.slice(i, i + 3)); list = keep; }
    // the old solid hair sinks a little so the new strands cover it; the arms get room for sleeves
    for (const c of list) { if (gi === 1 && c.p.y < 156 && oldHair(c)) c.p.addScaledVector(c.n, -1.1 * sm(156, 148, c.p.y)); const x = Math.abs(c.p.x); if (gi === 0 && (c.u[0] < .335 || c.u[0] > .665) && c.p.y > 100 && x < 42.5) c.p.addScaledVector(c.n, .4 + .7 * sm(24, 41, x)); }
    for (const c of list) { const k = at(c.p); if (!smooth.has(k)) smooth.set(k, new T.Vector3()); smooth.get(k).add(c.n); }
    smooth.forEach(x => x.normalize());
    let tri = list;
    if (gi < 2) { tri = []; for (let i = 0; i < list.length; i += 3) { const [a, b, c] = list.slice(i, i + 3), d = mid(a, b), e = mid(b, c), f = mid(c, a); tri.push(a, d, f, d, b, e, f, e, c, d, e, f); } }
    const seen = new Map(), out = [], idx = [];
    for (const c of tri) { const k = [at(c.p), c.u.map(x => x.toFixed(4)), c.n.toArray().map(x => x.toFixed(2)), c.m.map(m => at(m))].join(); let i = seen.get(k); if (i === undefined) { seen.set(k, i = out.length); out.push(c); } idx.push(i); }
    finish(name, mats[gi], out, idx, face);
  });
  const H = hull(solid), bone = new Map(src.skeleton.bones.map((b, i) => [clean(b.name), i]));
  for (const [name, m, made] of [['hair', strands, hair(H)], ['gold', metal, gold(chest)]]) {
    for (const c of made.P) { c.w = new Map(c.w.map(([b, w]) => { if (!bone.has(b)) throw Error('no bone ' + b); return [bone.get(b), w]; })); c.m = []; }
    finish(name, m, made.P, made.I, false);
  }
  await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeTexcoord: 12, quantizeNormal: 10, quantizationVolume: 'scene' }));
  await pack(doc, 'her.glb');
}

// ---------- movements ----------
{
  const S = 'Animations/all_animations_max_motextr_static/', X = 'Animations/all_animations_max_motextr_xy/', Z = 'Animations/all_animations_max_motextr_xyz/';
  // name, file, from and to in seconds, keep the hips' own movement
  const LIST = [
    ['f:sit', S + 'f_sit_chair_idle_neutral_01', 0, 9], ['f:relax', S + 'f_sit_chair_idle_relaxed_01', 0, 9], ['f:look', S + 'f_sit_chair_idle_look_around'], ['f:hair', S + 'f_sit_chair_idle_touch_hair'],
    ['f:yawn', S + 'f_sit_chair_idle_yawn'], ['f:stretch', S + 'f_sit_table_idle_stretch arms'], ['f:chin', S + 'f_sit_chair_idle_touch_face'], ['f:neck', S + 'f_sit_chair_idle_roll_head'],
    ['f:shrug', S + 'f_sit_chair_gestic_shrug_01'], ['f:think', S + 'f_sit_chair_gestic_thoughtful'], ['f:nails', S + 'f_sit_chair_idle_finger nail'], ['f:wait', S + 'f_sit_chair_idle_waiting_01', 0, 9],
    ['f:laugh', S + 'f_gestic_laugh_low'], ['f:laugh2', S + 'f_gestic_laugh_loud'], ['f:talk', S + 'f_gestic_talk_neutral_01', 0, 9], ['f:talk2', S + 'f_gestic_talk_excited_01', 0, 9], ['f:talk3', S + 'f_gestic_talk_relaxed_01', 0, 9],
    ['m:sit', S + 'm_sit_chair_idle_neutral_01', 0, 6], ['m:laugh', S + 'm_gestic_laugh_low'], ['m:talk', S + 'm_gestic_talk_neutral_01', 0, 9], ['m:talk2', S + 'm_gestic_talk_relaxed_01', 0, 8],
    ['m:walk', X + 'm_walk_neutral', 0, 99, 1], ['m:stand', S + 'm_idle_neutral_01', 0, 7, 1], ['m:rise', Z + 'm_sit_stand_up_chair_01', 0, 99, 1], ['m:down', Z + 'm_sit_down_chair_01', 0, 99, 1]];
  const FACEBONE = /Eye|Mouth|Lip|lip|Cheek|Jaw|Masseter|Caninus|Nose|Tongue|Footsteps|Toe0Nub|Nub/;
  const doc = new Document(), buf = doc.createBuffer(), scene = doc.createScene(), node = new Map(), FPS = 15;
  const of = n => { if (!node.has(n)) { const x = doc.createNode(n); node.set(n, x); scene.addChild(x); } return node.get(n); };
  const acc = (type, a) => doc.createAccessor().setType(type).setArray(a).setBuffer(buf);
  for (const [name, file, from = 0, to = 99, hips] of LIST) {
    const src = load(file + '.max.fbx'), clip = src.animations[0], end = Math.min(to, clip.duration), n = Math.max(2, Math.round((end - from) * FPS));
    const times = Float32Array.from({ length: n + 1 }, (_, i) => i * (end - from) / n), T0 = acc('SCALAR', times), an = doc.createAnimation(name);
    const upper = /laugh|talk/.test(name);     // recorded standing: only the part above the belt is used
    for (const t of clip.tracks) {
      const [bone, prop] = t.name.split('.'), b = clean(bone); if (FACEBONE.test(b)) continue;
      const root = b === 'Bip01';
      if (upper && (root || /Pelvis|Thigh|Calf|Foot|Toe|Bip01_Spine$/.test(b))) continue;
      if (prop !== 'quaternion' && !(root && prop === 'position' && (hips || /sit/.test(name)))) continue;
      const f = t.createInterpolant ? t.createInterpolant() : null, k = prop === 'quaternion' ? 4 : 3, out = new Float32Array((n + 1) * k);
      for (let i = 0; i <= n; i++) out.set(Array.from(f.evaluate(from + times[i])).slice(0, k), i * k);
      if (k === 4) for (let i = 1; i <= n; i++) { let d = 0; for (let j = 0; j < 4; j++) d += out[i * 4 + j] * out[i * 4 - 4 + j]; if (d < 0) for (let j = 0; j < 4; j++) out[i * 4 + j] *= -1; }
      const s = doc.createAnimationSampler().setInput(T0).setOutput(acc(k === 4 ? 'VEC4' : 'VEC3', out)).setInterpolation('LINEAR');
      an.addSampler(s).addChannel(doc.createAnimationChannel().setTargetNode(of(b)).setTargetPath(k === 4 ? 'rotation' : 'translation').setSampler(s));
    }
    console.log(name, end.toFixed(1) + ' s', an.listChannels().length);
  }
  doc.createExtension(KHRMeshQuantization).setRequired(true);
  await doc.transform(resample({ tolerance: 8e-4 }), quantize());
  await pack(doc, 'moves.glb');
}
