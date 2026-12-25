// Moving things of the 3D world: the route on the map, clouds under the camera, birds, the charging cable.
import * as T from '../assets/vendor/three.min.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// a road on the map: always the same width on the screen, with light running along it towards the destination
export function routeLine(curve, n){
  const P = curve.getSpacedPoints(n), p = [], a = [], b = [], s = [], ix = [], len = curve.getLength(); P.forEach((v, i) => { const q = P[Math.max(0, i-2)], r = P[Math.min(n, i+2)]; for(const e of [-1, 1]){ p.push(v.x, v.y, v.z); a.push(q.x, q.y, q.z); b.push(r.x, r.y, r.z); s.push(e, i/n); } if(i < n) ix.push(i*2, i*2+1, i*2+2, i*2+1, i*2+3, i*2+2); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('pre', new T.Float32BufferAttribute(a, 3)); g.setAttribute('nex', new T.Float32BufferAttribute(b, 3)); g.setAttribute('s', new T.Float32BufferAttribute(s, 2)); g.setIndex(ix);
  const U = {res:{value:new T.Vector2(1, 1)}, w:{value:2.6}, col:{value:new T.Color(1.7, 1.75, 1.7)}, al:{value:.85}, on:{value:0}, pr:{value:1}, t:{value:0}, me:{value:-1}, len:{value:len}};
  const m = new T.ShaderMaterial({uniforms:U, transparent:true, depthWrite:false, side:T.DoubleSide, toneMapped:false, vertexShader:`attribute vec3 pre,nex;attribute vec2 s;uniform vec2 res;uniform float w;varying vec2 v;
    vec4 pj(vec3 p){p.y=p.y*3.2+3.;vec4 q=viewMatrix*vec4(p,1.);q.xyz*=.955;return projectionMatrix*q;}
    void main(){v=s;vec4 c=pj(position),a=pj(pre),b=pj(nex);vec2 d=(b.xy/max(b.w,1.)-a.xy/max(a.w,1.))*res;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);c.xy+=vec2(-d.y,d.x)*s.x*(w+1.5)/res*2.*c.w;gl_Position=c;}`,
    fragmentShader:`uniform vec3 col;uniform float al,on,pr,t,me,len,w;varying vec2 v;void main(){if(v.y>pr)discard;float x=abs(v.x)*(w+1.5),core=1.-smoothstep(w-1.6,w-.6,x),edge=1.-smoothstep(w+.2,w+1.4,x);
      float run=pow(fract(v.y*len/420.-t*.45),5.)*on, head=(1.-smoothstep(0.,.05,pr-v.y))*step(pr,.999)*on;vec3 c=mix(vec3(.012,.03,.035),col*(1.+run*1.5+head*3.),core);if(me>=0.&&v.y<me)c=mix(c,vec3(1.35,.50,.02),core*.55*on);gl_FragColor=vec4(c,edge*al);}`});
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 1; let goal = {w:2.6, al:.85, on:0};
  o.pick = (on, any, calm) => { goal = {w:on ? 6 : 2.4, al:on ? 1 : any ? .42 : .85, on:on ? 1 : 0}; o.renderOrder = on ? 3 : 1; U.col.value.setRGB(...(on ? [2.6, 1.45, .04] : [1.7, 1.75, 1.7])); U.pr.value = on && !calm ? 0 : 1; U.me.value = -1; if(calm) for(const k in goal) U[k].value = goal[k]; };
  o.at = t => { U.me.value = t; };
  o.tick = (t, dt, W, H) => { U.res.value.set(W, H); U.t.value = t; const e = 1-Math.exp(-dt*4); for(const k in goal) U[k].value += (goal[k]-U[k].value)*e; if(U.pr.value < 1) U.pr.value = Math.min(1, U.pr.value+dt*(.25+U.pr.value*.9)); }; return o; }

// clouds seen from above: a few thin layers of the same noise that throws the shade on the land
export function mapClouds(look){
  const n = 5, g = new T.Group(), sh = [], gm = new T.PlaneGeometry(9000, 9000).rotateX(-Math.PI/2), U = {uCS:look.U.uCS, sd:{value:look.S.sunDir}, sc:look.U.uSunC, am:look.U.uFogA, c:{value:new T.Vector3()}, r:{value:1000}, al:{value:1}};
  for(let i = 0; i < n; i++){ const m = new T.ShaderMaterial({uniforms:{...U, k:{value:i/(n-1)}}, transparent:true, depthWrite:false, side:T.DoubleSide, toneMapped:false, vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
      fragmentShader:`uniform vec4 uCS;uniform vec3 sd,sc,am,c;uniform float r,al,k;varying vec3 w;${look.SHADE}void main(){vec2 p=w.xz;float f=cloudF(p),e=nC(p*.031+uCS.zw*3.)*.6+nC(p*.075)*.4,h=.605+k*.09,d=f+(e-.5)*.11,a=smoothstep(h,h+.045,d);if(a<.01)discard;
      float s=cloudF(p+sd.xz*26.)+(e-.5)*.05,l=clamp(.95-(s-h)*3.2,.25,1.)*mix(.62,1.,k);vec3 q=sc*l*.95+am*.42;float mid=smoothstep(.22,.58,distance(p,c.xz)/r);gl_FragColor=vec4(q,a*al*mix(.05,.60,mid)*mix(.5,.8,k));}`}); const o = new T.Mesh(gm, m); o.position.y = 250+i*13; o.frustumCulled = false; o.renderOrder = 5+i; g.add(o); sh.push(m); }
  g.tick = (t, d, fly) => { U.c.value.copy(t); U.r.value = d; U.al.value = 1; g.position.x = t.x; g.position.z = t.z; }; return g; }

// egrets crossing the road in a loose V. Each wing bends in the middle and beats at its own time
export function birds(look, n){
  const P = [], W = [], I = [], q = (...v) => { const k = P.length/3; for(const [x, y, z, w] of v){ P.push(x, y, z); W.push(w); } for(let i = 1; i < v.length-1; i++) I.push(k, k+i, k+i+1); };
  for(const s of [-1, 1]){ q([0, 0, .10, 0], [s*.26, 0, .13, s*.5], [s*.26, 0, -.06, s*.5], [0, 0, -.09, 0]); q([s*.26, 0, .13, s*.5], [s*.56, 0, .02, s], [s*.50, 0, -.05, s*.95], [s*.26, 0, -.06, s*.5]); }
  q([0, .02, .40, 0], [.028, .01, .16, 0], [0, .045, .02, 0], [-.028, .01, .16, 0]); q([0, .045, .02, 0], [.045, 0, .04, 0], [0, 0, -.36, 0], [-.045, 0, .04, 0]);
  const g = new T.InstancedBufferGeometry(), o1 = [], f = []; g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('wing', new T.Float32BufferAttribute(W, 1)); g.setIndex(I); for(let i = 0; i < n; i++){ const s = i%2 ? 1 : -1, r = Math.ceil(i/2); o1.push(s*r*.95+Math.sin(i*7.1)*.35, Math.sin(i*3.7)*.4, -r*.85+Math.cos(i*5.3)*.4); f.push(i*1.7%6.28); } g.setAttribute('off', new T.InstancedBufferAttribute(new Float32Array(o1), 3)); g.setAttribute('ph', new T.InstancedBufferAttribute(new Float32Array(f), 1)); g.instanceCount = n;
  const U = {t:{value:0}, sc:look.U.uSunC, am:look.U.uFogA, nt:look.U.uNight}, m = new T.ShaderMaterial({uniforms:U, side:T.DoubleSide, toneMapped:false, vertexShader:`attribute float wing,ph;attribute vec3 off;uniform float t;varying float l;void main(){float g=.55+.45*sin(t*.5+ph),b=sin(t*8.5+ph)*g,a=abs(wing),x=sign(wing);vec3 p=position;float a1=b*.62+.12,a2=(b*.62+.12)+sin(t*8.5+ph-.9)*g*.55-.1;
      if(a>.01){float r1=min(abs(p.x),.26),r2=max(abs(p.x)-.26,0.);p.x=x*(r1*cos(a1)+r2*cos(a2));p.y=r1*sin(a1)+r2*sin(a2);}p.y-=b*.05;l=.75+.25*sin(a1);vec3 o=off+vec3(sin(t*.7+ph)*.15,sin(t*.9+ph*2.)*.2,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p+o,1.);}`, fragmentShader:'uniform vec3 sc,am;varying float l;void main(){gl_FragColor=vec4((sc*.42*(gl_FrontFacing?1.:.55)+am*.40)*l,1.);}'});
  const o = new T.Mesh(g, m), v = new T.Vector3(); o.frustumCulled = false; o.scale.setScalar(.85); let live = false, wait = 2, side = 1, up = 7;
  o.tick = (t, car, d, calm) => { const dt = Math.min(.1, t-(U.t.value||t)); U.t.value = t; const on = look.S.night < .2 && !calm; if(!live){ wait -= dt; if(wait < 0){ live = true; side = -side; up = 6.5+(t*13.7%3); o.position.set(car.x+d.x*34-d.z*side*20, car.y+up, car.z+d.z*34+d.x*side*20); v.set(d.x*4.2+d.z*side*3.6, 0, d.z*4.2-d.x*side*3.6); o.rotation.y = Math.atan2(v.x, v.z); } } else { o.position.addScaledVector(v, dt); const x = o.position.x-car.x, z = o.position.z-car.z; o.position.y += (Math.max(o.position.y, car.y+up)-o.position.y)*Math.min(1, dt); if(x*d.x+z*d.z < -14 || Math.hypot(x, z) > 74){ live = false; wait = 5+(t*7.3%7); } } o.visible = live && on; };
  return o; }

// the cable from the charger to the port in the car's nose, with the current running through it
export function cable(){
  const group = new T.Group(), rub = new T.MeshStandardMaterial({color:'#15181a', roughness:.6}), U = {t:{value:0}, k:{value:0}}, flow = new T.ShaderMaterial({uniforms:U, transparent:true, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false, vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader:'uniform float t,k;varying vec2 u;void main(){float a=pow(fract(u.x*2.2-t*.9),4.);gl_FragColor=vec4(vec3(.25,2.6,1.5)*(a*1.6+.10)*k,1.);}'});
  const dot = new T.Mesh(new T.SphereGeometry(.026, 14, 10), new T.MeshBasicMaterial({color:new T.Color(.4, 3.4, 1.9), toneMapped:false})); let list = [], age = 0; group.add(dot);
  const o = {group, on:false,
    plug(a, b, fwd){ o.off(); const low = Math.min(a.y, b.y)-.20, far = b.clone().addScaledVector(fwd, .16), c = new T.CatmullRomCurve3([a.clone(), a.clone().lerp(b, .18).setY(low+.12), a.clone().lerp(far, .55).setY(low), far.clone().setY(b.y-.07), b.clone()], false, 'centripetal'); const A = new T.Mesh(new T.TubeGeometry(c, 60, .0125, 8), rub), B = new T.Mesh(new T.TubeGeometry(c, 60, .0165, 8), flow); A.castShadow = true; list = [A, B]; group.add(A, B); dot.position.copy(b); o.on = true; age = 0; },
    tick(dt, hold){ age += dt; U.t.value += dt; const n = list[0].geometry.index.count, k = clamp(age/.8, 0, 1); for(const m of list) m.geometry.setDrawRange(0, Math.floor(n*k/6)*6); U.k.value = clamp((age-.8)*2, 0, 1)*clamp(hold*2, 0, 1); dot.visible = age > .8; dot.scale.setScalar(.7+.3*Math.sin(age*5)); },
    off(){ for(const m of list){ group.remove(m); m.geometry.dispose(); } list = []; o.on = false; dot.visible = false; }}; dot.visible = false; return o; }
