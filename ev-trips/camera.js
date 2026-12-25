// The camera. It is held in the car's own frame (angle round it, distance, height), so it never jitters against the car,
// and every change glides. Views from outside, from inside the car, and a film that cuts between ten kinds of shot.
import * as T from '../assets/vendor/three.min.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a+(b-a)*t, PI = Math.PI;
const wob = (t, s) => Math.sin(t*1.7+s)*.5+Math.sin(t*2.9+s*2.3)*.3+Math.sin(t*4.7+s*3.1)*.2;

// a: angle from behind, + is towards the left; r: distance; h: height; la: how far ahead it looks; lu: height it looks at
const VIEW = {chase:{a:0, r:5.5, h:1.62, la:5, lu:.92, fov:46}, drone:{a:0, r:26, h:17, la:9, lu:.3, fov:46}, side:{a:1.45, r:5.2, h:1.35, la:.5, lu:.5, fov:40, blur:.55}};
// places fixed to the car itself, in metres: p where the camera is, q what it looks at, about: what a drag turns round
const CAB = {front:{p:[-.55, 1.46, 3.9], q:[0, 1.02, .2], fov:25, tall:[-.15, 1.62, 4.3], blur:.35, see:[.07, .5, .32], lift:1.25}, inside:{p:[0, 1.35, -.60], q:[0, 1.13, 1.5], fov:62, tall:[.02, 1.36, -.72], inner:1, turn:1, lift:1.75}, us:{p:[0, 1.41, 1.38], q:[0, 1.125, -.1], fov:40, tall:[0, 1.47, 2.05], inner:1, see:[.015, .2, .05], lift:1.75}};
// the charging stop, shot by shot; side is +1 when the charger is on the left
const STOP = (v, s) => { const f = v.f, out = {p:[-3.25, 1.5, -1.55+.12*Math.min(3, v.t)], q:[-.85, .95, .1], fov:40}; switch(v.phase){ case 'walk': case 'take': return s < 0 ? {n:1, p:[-.1, 1.75, 6.8], q:[-1.9, .95, 1.9], fov:40} : {n:1, p:[-2.7, 1.65, 6.6], q:[.8, .9, 2.4], fov:42}; case 'carry': case 'plug': case 'unplug': return {n:2, p:[-s*1.9, 1.35, 5.2], q:[s*.35, .92, 2.5], fov:38, blur:.4};
  case 'charge': return f > .52 && f < .86 ? {n:3, p:[.10, 1.30, -.34], q:[.05, 1.03, .6], fov:50, inner:1, lift:1.4} : {n:2, p:[-s*(1.9+f*.5), 1.35+f*.5, 5.2+f*.6], q:[s*.45, .95, 2.4], fov:38, blur:.3}; } return {n:0, ...out}; };
const FILM = [
  {t:8, cab:'front'}, {t:9, cab:'us'}, {t:7, cab:'inside'},
  {t:7, at:f => ({a:mix(.62, -.18, f), r:mix(4.6, 3.7, f), h:mix(.62, .95, f), la:1.6, lu:.32, fov:40, blur:.5})},              // low, sliding across behind the car
  {t:9, tripod:1, h:.42},                                                                                                        // standing by the road as the car goes past
  {t:6, at:f => ({a:mix(1.18, .98, f), r:mix(1.75, 1.95, f), h:mix(.22, .30, f), la:.55, lu:.16, fov:44, blur:.5})},              // beside the front wheel
  {t:9, at:f => ({a:mix(-.25, 1.15, f), r:mix(19, 11, f), h:mix(10, 4.2, f), la:mix(5, 1, f), lu:.3, fov:42})},                   // from the air, coming down
  {t:7, at:f => ({a:PI-mix(.75, .15, f), r:mix(3.6, 4.6, f), h:mix(.42, .72, f), la:0, lu:.20, fov:34, blur:.6})},                // ahead of the car, looking back at its face
  {t:9, tripod:-1, h:1.5},                                                                                                       // the other side of the road, higher
  {t:7, at:() => ({a:0, r:.30, h:.74, la:9, lu:.62, fov:58})}];                                                                  // over the roof: the road itself

export function createCamera(){
  const s = {a:0, r:5.5, h:1.6, la:5, lu:.9, turn:0, fov:46}, c0 = new T.Vector3(), t0 = new T.Vector3(), d0 = new T.Vector3(), d1 = new T.Vector3(), A = new T.Vector3(), B = new T.Vector3(); const C0 = new T.Vector3(), C1 = new T.Vector3(); let view = 'chase', cutN = -1, snap = true, fl = null, shot = 0, age = 0, pod = null, spin = 0, tries = 0, shut = 0, born = true;
  const next = () => { shot = (shot+1)%FILM.length; age = 0; pod = null; snap = born = true; };
  return {
    fov:46, roll:0, focus:0, blur:0, get flying(){ return !!fl; }, get shot(){ return view === 'film' ? shot : -1; },
    view(v){ if(v === 'film' || view === 'film'){ snap = born = true; tries = 0; shut = 0; shot = 0; age = 0; pod = null; } view = v; }, jump(n){ shot = n; age = 0; pod = null; snap = true; }, cut(land){ snap = true; pod = null; if(land) fl = null; },
    fly(p, t, sec){ fl = {t:0, sec, p:p.clone(), q:t.clone(), c:null}; },
    tick(dt){ if(!fl) return 1; fl.t += dt/fl.sec; if(fl.t >= 1){ fl = null; return 1; } return fl.t; },
    // from the start pose to the end pose: the distance shrinks by equal steps in scale, like a lens closing in
    path(c, p, t, outP, outT){ if(!fl){ outP.copy(p); outT.copy(t); return; } if(!fl.c) fl.c = c.clone(); const x = fl.t, k = x*x*x*(x*(x*6-15)+10);
      d0.copy(fl.p).sub(fl.c); d1.copy(p).sub(c); const l0 = Math.max(.5, d0.length()), l1 = Math.max(.5, d1.length()), l = Math.exp(mix(Math.log(l0), Math.log(l1), k)); A.copy(d0).divideScalar(l0).multiplyScalar(1-k).addScaledVector(d1, k/l1).normalize();
      B.copy(fl.q).sub(fl.c).multiplyScalar((1-k)/l0); t0.copy(t).sub(c).multiplyScalar(k/l1); B.add(t0); outP.copy(c).addScaledVector(A, l); outT.copy(c).addScaledVector(B, l); },
    frame(o){
      const {dt, car, hx, hz} = o, film = view === 'film' && !o.calm; this.inner = false; this.see = null; this.lift = 1;
      // held to the car: from the back seat, over the bonnet, ahead of the car, and the scenes at a charger
      const held = c => { const q = C1.set(...c.q), p = C0.set(...(o.tallScreen && c.tall||c.p)), y = o.yaw, pt = o.pitch; if(c.turn){ q.sub(p); q.applyAxisAngle(T.Object3D.DEFAULT_UP, y); q.y -= pt*2; q.add(p); } else { const lim = c.inner ? .42 : 9; p.sub(q).applyAxisAngle(T.Object3D.DEFAULT_UP, clamp(y, -lim, lim)); p.y += pt*(c.inner ? .5 : 3); if(!c.inner) p.multiplyScalar(clamp(o.zoom/(o.tallScreen ? 1.3 : 1), .6, 1.8)); p.add(q); } const P = o.out[0].copy(p).applyMatrix4(o.body.matrixWorld), Q = o.out[1].copy(q).applyMatrix4(o.body.matrixWorld); if(!c.inner){ const gy = o.ground(P.x, P.z)+.12; if(P.y < gy) P.y = gy; } this.inner = !!c.inner; this.see = c.see||null; this.lift = c.lift||1; this.fov = Math.min(100, c.fov*(o.tallScreen ? (c.turn ? 1.32 : 1.5) : 1)*(1+Math.max(0, (o.shade||0)-.16)*1.3)*(c.inner ? clamp(o.zoom/(o.tallScreen ? 1.3 : 1), .6, 1.4) : 1)); this.focus = P.distanceTo(Q); this.blur = c.blur||0; this.roll = 0; snap = true; pod = null; };
      if(o.visit && view !== 'drone'){ held(STOP(o.visit, o.visit.side)); if(film) age = 99; return; } if(!film && CAB[view] && !o.stop) return held(CAB[view]);
      let g, low = .4, hand = 0; age += dt; spin = o.km >= o.KM-.06 && !o.calm && view !== 'drone' ? spin+dt*.14 : 0;
      if(o.stop && view !== 'drone'){ const f = clamp(1-o.hold/8, 0, 1), e = f*f*(3-2*f); g = {a:o.stop*(PI-.42-e*.95), r:mix(4.1, 3.3, e), h:mix(1.15, .82, e), la:0, lu:.26, fov:40, blur:.45}; low = .3; pod = null; if(film) age = 99; }
      else {
        if(film){ const F = FILM[shot]; if(age > F.t){ next(); }
          const Q = FILM[shot]; low = .14; hand = 1; if(Q.cab){ if(!o.duo){ next(); return this.frame({...o, dt:0}); } tries = 0; return held(CAB[Q.cab]); }
          if(Q.tripod){ if(!pod){ const ahead = clamp(o.go*3.1, 1.6, 7), k = Math.min(o.KM-.1, o.km+ahead), sd = o.free(k, Q.tripod), w = o.where(k, sd*1.62); pod = {k, p:w}; pod.p.y = Math.max(o.ground(w.x, w.z), w.y-.1)+Q.h; }
            const dist = Math.hypot(pod.p.x-car.x, pod.p.z-car.z); if(o.km > pod.k+.75 || o.km < pod.k-9) { next(); return this.frame({...o, dt:0}); }
            this.fov = clamp(2*Math.atan(1.35/Math.max(dist, .6))*180/PI, 13, 52)*(o.tallScreen ? 1.35 : 1); if(o.blocked(pod.p, car, dist > 3 ? .75 : .5) && (tries < 7 || age < .1)){ if(tries++ < 7){ next(); return this.frame({...o, dt:0}); } }
            tries = 0; o.out[0].copy(pod.p); o.out[1].set(car.x+wob(o.now*.0006, 1)*.03, car.y+.24+wob(o.now*.0006, 4)*.02, car.z); this.focus = dist; this.blur = .7; this.roll = 0; snap = true; return; }
          g = Q.at(clamp(age/Q.t, 0, 1)); }
        else g = VIEW[view]||VIEW.chase; }
      const fast = clamp(o.go/2, 0, 1.6), z = o.zoom, tg = {a:g.a+o.yaw+spin, r:g.r*z, h:(g.h+(view === 'side' ? .3 : 1)*o.pitch*(view === 'drone' ? 20 : 7))*(film ? 1 : z), la:g.la, lu:g.lu, turn:o.turn, fov:g.fov+(view === 'chase' && !o.stop && !o.calm ? fast*3.2 : 0)};
      while(tg.a-s.a > PI) s.a += 2*PI; while(tg.a-s.a < -PI) s.a -= 2*PI;
      const lam = {a:o.yaw ? 9 : 2.6, r:2.6, h:3.2, la:2.6, lu:3, turn:2.4, fov:1.8}; for(const k in tg) s[k] = snap ? tg[k] : s[k]+(tg[k]-s[k])*(1-Math.exp(-dt*lam[k])); snap = false;
      const ca = Math.cos(s.a), sa = Math.sin(s.a), bx = -(hx*ca-hz*sa), bz = -(hz*ca+hx*sa), P = o.out[0], Q = o.out[1]; P.set(car.x+bx*s.r, car.y+s.h, car.z+bz*s.r); const gy = o.ground(P.x, P.z)+low; if(P.y < gy) P.y = gy;
      if(film && !o.stop){ const hid = o.blocked(P, car, .85); shut = hid ? shut+dt : 0; if(hid && tries < 7 && (born || shut > .7)){ tries++; shut = 0; next(); return this.frame({...o, dt:0}); } born = false; if(!hid) tries = 0; }
      const t = o.now*.0007, m = hand*.012*s.r*.25; Q.set(car.x+hx*s.la+hz*-s.turn*14+wob(t, 0)*m, car.y+o.rise*(s.la > 3 ? 1 : 0)+s.lu+(s.la > 3 && !film ? .0 : 0)+wob(t, 3)*m, car.z+hz*s.la+hx*s.turn*14+wob(t, 6)*m);
      this.focus = P.distanceTo(car); this.blur = g.blur||0; this.fov = (s.fov)*(o.tallScreen ? 1.26 : 1); this.roll = 0; } }; }
