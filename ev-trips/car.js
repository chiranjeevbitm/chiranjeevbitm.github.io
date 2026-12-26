// Tata Curvv EV, Accomplished X 55 in Virtual Sunrise with the black roof, modelled in metres (4.31 long, 1.81 wide, 1.637 high, 2.56 wheelbase). z is forward.
// Roofline, window shape, arches, lamps, handles and gaps were measured off side, front and rear photographs of the car.
// The body is one smooth skin lofted through closed rings; glass, lamps, cladding and gaps are painted on by the shader, so edges stay sharp.
import * as T from '../assets/vendor/three.min.js';
import {fuse, bake} from './props.js';

const FR = 1.285, RR = -1.275, WR = .35;   // axles and tyre radius
//          height at front, side, rear | front z, rear z | half width | squareness
const RINGS = [
  [.26, .22, .30, 1.85, -1.88, .74, 6], [.265, .225, .305, 1.95, -1.98, .82, 6], [.31, .26, .36, 2.045, -2.075, .868, 6], [.43, .42, .47, 2.12, -2.14, .888, 5.8], [.62, .62, .66, 2.15, -2.152, .898, 5.4], [.78, .80, .80, 2.142, -2.135, .905, 5], [.90, .92, .93, 2.105, -2.10, .902, 4.8],
  [.945, .985, 1.06, 2.07, -2.085, .892, 4.6], [.985, 1.03, 1.15, 1.985, -2.10, .876, 4.4], [1.06, 1.065, 1.203, 1.80, -2.152, .858, 4.2], [1.122, 1.092, 1.232, 1.50, -2.12, .84, 4.2], [1.158, 1.112, 1.247, 1.20, -2.03, .82, 4.2],
  [1.265, 1.24, 1.325, .965, -1.80, .756, 4.2], [1.395, 1.375, 1.412, .70, -1.53, .69, 4], [1.50, 1.487, 1.50, .45, -1.33, .625, 3.8], [1.575, 1.565, 1.568, .25, -1.12, .55, 3.5], [1.615, 1.607, 1.608, .08, -.92, .44, 3], [1.635, 1.631, 1.631, -.1, -.7, .26, 2.4], [1.638, 1.637, 1.637, -.33, -.36, .015, 2]];
// shapes and pictures are worked out once and shared by every car
const kept = new Map(), once = (k, f) => { if(!kept.has(k)) kept.set(k, f()); return kept.get(k); };
const cr = (a, b, c, d, t) => .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const gauss = (x, w) => Math.exp(-x*x/(w*w)), sm = (a, b, v) => { v = Math.min(1, Math.max(0, (v-a)/(b-a))); return v*v*(3-2*v); };

function skin(q){
  const nu = q ? 224 : 112, sub = q ? 6 : 3, rows = (RINGS.length-1)*sub+1, P = [], V = [], ix = [];
  for(let r = 0; r < rows; r++){
    const f = r/sub, i = Math.min(RINGS.length-2, f|0), t = f-i, g = k => cr(RINGS[Math.max(0, i-1)][k], RINGS[i][k], RINGS[i+1][k], RINGS[Math.min(RINGS.length-1, i+2)][k], t);
    const [yf, ys, yr, zf, zr, w, n] = [0, 1, 2, 3, 4, 5, 6].map(g), zc = (zf+zr)/2, hl = (zf-zr)/2, pts = [];
    for(let k = 0; k <= 720; k++){ const a = k/720*Math.PI*2, c = Math.cos(a), s = Math.sin(a); pts.push([Math.sign(s)*Math.abs(s)**(2/n)*w, zc+Math.sign(c)*Math.abs(c)**(2/n)*hl]); }
    const L = [0]; for(let k = 1; k <= 720; k++) L.push(L[k-1]+Math.hypot(pts[k][0]-pts[k-1][0], pts[k][1]-pts[k-1][1]));
    for(let u = 0, k = 0; u < nu; u++){
      const d = u/nu*L[720]; while(L[k+1] < d) k++; const m = (d-L[k])/((L[k+1]-L[k])||1); let x = pts[k][0]+(pts[k+1][0]-pts[k][0])*m, z = pts[k][1]+(pts[k+1][1]-pts[k][1])*m;
      const e = (z-zc)/hl; let y = e > 0 ? ys+(yf-ys)*sm(.15, 1, e) : ys+(yr-ys)*sm(.05, 1, -e);
      // plan taper towards nose and tail, haunches over the wheels, a scooped door, a crisp shoulder
      const flank = Math.min(1, Math.abs(x)/(w*.9)); x *= 1-.10*sm(1.45, 2.15, z)-.085*sm(1.45, 2.15, -z);
      const arch = Math.max(gauss(z-FR, .48), gauss(z-RR, .52)); x += Math.sign(x)*flank*(arch*.026*gauss(y-.66, .26)-.02*gauss(y-.56, .15)*(1-arch)*gauss(z, 1.1)+.011*gauss(y-1.0-.05*sm(.2, -1.6, z), .035)*gauss(z+.2, 1.7));
      const ax = Math.abs(x); if(z > 1.15 && y > .97 && y < 1.2) y += .016*gauss(ax-.52, .11)-.006*gauss(ax, .3);   // bonnet creases
      if(z > 1.9 && y > .4 && y < .72) z -= .035*gauss(y-.52, .11)*sm(.72, .5, ax);   // recessed lower grille
      if(z < -1.95 && y > .46 && y < .76) z += .03*gauss(y-.6, .1)*sm(.66, .45, ax);  // recessed number plate panel
      if(z < -1.9 && y > .86 && y < 1.02) z += .012*gauss(y-.95, .05);
      P.push(x, y, z); V.push(f); } }
  for(let r = 0; r < rows-1; r++) for(let u = 0; u < nu; u++){ const a = r*nu+u, b = r*nu+(u+1)%nu; ix.push(a, b, a+nu, b, b+nu, a+nu); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('ring', new T.Float32BufferAttribute(V, 1)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

const HEAD = `
  varying vec3 vP,vNO;varying float vR;uniform float uLamp,uBrake,uMetal;vec3 flakeN=vec3(0.);
  float sdP(vec2 p,vec2 v[8]){float d=dot(p-v[0],p-v[0]),s=1.;for(int i=0,j=7;i<8;j=i,i++){vec2 e=v[j]-v[i],w=p-v[i];vec2 b=w-e*clamp(dot(w,e)/max(dot(e,e),1e-9),0.,1.);d=min(d,dot(b,b));bvec3 c=bvec3(p.y>=v[i].y,p.y<v[j].y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s*=-1.;}return s*sqrt(d);}
  float sdB(vec2 p,vec2 c,vec2 h,float r){return length(max(abs(p-c)-h+r,0.))-r;}
  float sdS(vec2 p,vec2 a,vec2 b){vec2 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
`;
const PAINT = `
  vec3 q=vP; float ax=abs(q.x), px=max(length(fwidth(q))*.7,.0006); vec3 nO=normalize(vNO); vec2 zy=q.zy, xy=vec2(ax,q.y);
  #define F(d) (1.-smoothstep(-px,px,d))
  #define LN(d,w) (1.-smoothstep((w),(w)+px*1.4,abs(d)))
  float flank=step(.5,ax)*smoothstep(.30,.5,abs(nO.x));
  vec2 wf=abs(vec2(q.z-${FR},q.y-${WR+.01})), wr=abs(vec2(q.z-(${RR}),q.y-${WR+.01})); float fw=min(pow(pow(wf.x,2.35)+pow(wf.y,2.35),1./2.35),pow(pow(wr.x,2.35)+pow(wr.y,2.35),1./2.35));
  if(fw<.405&&ax>.5&&q.y<.9) discard;
  // side windows, one shape with the kink of the coupe tail
  float dlo=sdP(zy,vec2[8](vec2(-1.44,1.232),vec2(-1.06,1.212),vec2(.90,1.088),vec2(.63,1.262),vec2(.28,1.428),vec2(-.33,1.528),vec2(-.72,1.50),vec2(-1.02,1.425)));
  float trim=F(dlo-.012)*step(.35,ax)*smoothstep(.2,.35,abs(nO.x)), sideG=F(dlo+.016)*trim;
  float post=max(LN(q.z+.36+.10*(q.y-1.2),.042),max(LN(q.z+1.08-.35*(q.y-1.2),.028),LN(q.z-.70-.0*(q.y),.012))); sideG*=1.-post;
  float ws=step(.1,q.z)*F(sdP(xy,vec2[8](vec2(-.2,1.150),vec2(.60,1.145),vec2(.715,1.165),vec2(.60,1.38),vec2(.535,1.50),vec2(.50,1.545),vec2(.2,1.555),vec2(-.2,1.555))));
  float rg=step(q.z,-.9)*F(sdP(xy,vec2[8](vec2(-.2,1.262),vec2(.55,1.262),vec2(.63,1.285),vec2(.58,1.38),vec2(.52,1.475),vec2(.4,1.49),vec2(.2,1.492),vec2(-.2,1.492))));
  float spoil=step(q.z,-1.02)*F(sdP(xy,vec2[8](vec2(-.2,1.485),vec2(.4,1.485),vec2(.55,1.462),vec2(.57,1.50),vec2(.50,1.565),vec2(.4,1.585),vec2(.2,1.59),vec2(-.2,1.59))));
  float sunr=step(1.5,q.y)*F(sdB(q.xz,vec2(0.,-.28),vec2(.43,.56),.07)); float gl=max(max(sideG,ws),max(rg,sunr*.999));
  // the driver's door with its window frame, right side
  float doorM=step(q.x,-.3)*step(-.355,q.z)*max(step(.5,ax)*step(q.y,1.088+(.90-q.z)*.0633)*step(q.z,.875+.035*sin((q.y-.45)*4.6))*step(.492,fw),F(dlo-.012)*step(.35,ax)*smoothstep(.2,.35,abs(nO.x)));
  // gloss black: arches, sills with the raised step, bumpers
  float sill=.405+.07*smoothstep(-.92,-.62,q.z)*(1.-smoothstep(.30,.86,q.z)*.75); sill=mix(sill,.475,smoothstep(-.90,-1.0,q.z)); sill=mix(sill,.385,smoothstep(.84,.92,q.z));
  float clad=max(F(q.y-sill),F(fw-.492)*step(.5,ax));
  // nose
  float front=step(1.55,q.z);
  float intake=front*F(sdP(xy,vec2[8](vec2(-.2,.672),vec2(.33,.672),vec2(.44,.70),vec2(.56,.715),vec2(.42,.772),vec2(.3,.782),vec2(0.,.782),vec2(-.2,.782)))); float ribs=intake*step(ax,.36)*step(.695,q.y)*step(q.y,.758)*smoothstep(.30,.40,abs(fract(q.x*34.)-.5));
  float grille=front*F(sdP(xy,vec2[8](vec2(-.2,.345),vec2(.56,.345),vec2(.735,.40),vec2(.755,.435),vec2(.42,.605),vec2(.3,.625),vec2(0.,.63),vec2(-.2,.63))));
  float fan=mix(q.x*24.,(ax*.80-q.y*.85+.35)*26.,step(.40,ax)); float slat=grille*smoothstep(.27,.21,abs(fract(fan)-.5))*smoothstep(.62,.57,q.y+.0)*smoothstep(.355,.38,q.y);
  float pod=step(1.62,q.z)*F(sdP(xy,vec2[8](vec2(.715,.60),vec2(.672,.72),vec2(.70,.800),vec2(.79,.835),vec2(.93,.815),vec2(.93,.42),vec2(.80,.40),vec2(.745,.44))));
  float podS=pod*step(q.y,.60)*smoothstep(.3,.42,abs(fract(q.y*24.)-.5));
  vec2 l1=xy-vec2(.768,.757), l2=xy-vec2(.772,.668); l1.y-=l1.x*.18; float box1=step(1.75,q.z)*F(sdB(l1,vec2(0.),vec2(.056,.036),.014)), box2=step(1.75,q.z)*F(sdB(l2,vec2(0.),vec2(.050,.021),.010)); float lamps=max(box1,box2);
  float lens=box1*max(max(F(length((l1+vec2(.026,0.))*vec2(1.,1.1))-.017),F(length((l1-vec2(.020,0.))*vec2(1.,1.1))-.017)),LN(l1.y+.027,.0035)*step(abs(l1.x),.046))+box2*smoothstep(.40,.33,abs(fract(l2.x*30.)-.5))*step(abs(l2.y),.010);
  // the thin black bar over the nose; at each corner it opens into four short slats, with one long light running inwards
  float wedge=smoothstep(1.98,1.84,q.z)*smoothstep(.55,.70,ax); float barT=step(1.60+(vR-7.)*.055,q.z)*F(6.88-vR)*F(vR-7.40-wedge*1.25)*step(1.6,q.z);
  float led=barT*F(7.02-vR)*F(vR-7.17)*smoothstep(.36,.40,ax)*step(1.80,q.z); float drl=barT*step(.55,ax)*smoothstep(1.90,1.885,q.z+(vR-7.)*.035)*smoothstep(1.64,1.655,q.z-(vR-7.)*.055)*smoothstep(.33,.25,abs(fract((vR-6.98)*2.6)-.5))*F(vR-8.5); drl=max(drl,0.);
  float skidF=front*F(sdB(xy,vec2(0.,.305),vec2(.50,.022),.02))*step(1.9,q.z);
  // tail: the arrow shaped lamp, the light line, the badge panel, reflectors
  float rear=step(q.z,-1.55);
  float tailT=rear*F(sdP(zy,vec2[8](vec2(-2.4,1.175),vec2(-2.06,1.172),vec2(-1.97,1.165),vec2(-1.80,1.035),vec2(-1.86,1.028),vec2(-2.02,1.07),vec2(-2.06,1.055),vec2(-2.4,1.055))));
  float tail=tailT*max(step(q.z,-2.0)*step(.36,ax)*LN(q.y-1.128,.0095),step(-2.03,q.z)*F(sdS(zy,vec2(-2.02,1.128),vec2(-1.86,1.048))-.008));
  float plateP=rear*F(sdP(xy,vec2[8](vec2(-.2,.47),vec2(.50,.47),vec2(.66,.50),vec2(.70,.575),vec2(.57,.735),vec2(.4,.745),vec2(.2,.745),vec2(-.2,.745))));
  float refT=rear*F(sdP(xy,vec2[8](vec2(.745,.52),vec2(.86,.50),vec2(.90,.55),vec2(.90,.80),vec2(.80,.83),vec2(.785,.80),vec2(.765,.66),vec2(.75,.55))))*step(q.z,-1.86); float refl=refT*F(sdS(xy,vec2(.785,.57),vec2(.80,.76))-.016);
  float skidR=step(q.z,-1.9)*F(sdB(xy,vec2(0.,.365),vec2(.44,.035),.03));
  // shut lines and flush handles
  float inD=flank*step(sill+.0,q.y)*step(fw*-1.,-.492)*step(q.y,1.2); float s1=abs(q.z-.875-.035*sin((q.y-.45)*4.6)), s2=abs(q.z+.355), s3=abs(q.z+1.235-.12*smoothstep(1.05,1.3,q.y)-.09*smoothstep(1.02,.80,q.y));
  float seam=inD*(1.-smoothstep(.0022,.0022+px*1.4,min(s1,min(s2,s3)))); seam=max(seam,step(1.12,q.z)*step(1.02,q.y)*LN(ax-.755+.12*(q.z-1.2),.0022)*.9);
  seam=max(seam,rear*step(.75,q.y)*step(q.y,1.05)*step(q.z,-1.9)*LN(ax-.655-.10*(q.y-.75),.0022)); seam=max(seam,rear*step(q.z,-1.9)*step(ax,.655)*LN(q.y-.752,.0025)); seam=max(seam,step(1.2,q.z)*step(1.99,q.z)*step(.79,q.y)*step(q.y,.925)*LN(ax-.150-.10*(q.y-.79),.0020)); seam=max(seam,LN(vR-9.02,.012)*step(q.z,-2.0)*step(ax,.7)*.6);
  float h1=sdB(zy,vec2(.055,.985),vec2(.10,.020),.016), h2=sdB(zy,vec2(-.955,1.052),vec2(.10,.020),.016); seam=max(seam,flank*LN(min(h1,h2),.0022));
  float blk=max(max(max(clad,trim),max(pod,intake)),max(max(grille,barT),max(max(tailT,plateP),max(refT,spoil))));
  // the black roof between the painted rails, and the silver line under the windows
  float roof=uTwo*step(1.47,q.y)*F(ax-.475-.02*(1.-smoothstep(1.50,1.60,q.y)))*F(-.10-ax)*(1.-ws)*step(-1.35,q.z); blk=max(blk,roof); float silv=uTwo*step(.35,ax)*smoothstep(.2,.35,abs(nO.x))*LN(dlo-.006,.0065)*step(q.y,1.262+.0)*step(q.y-1.10,(.98-q.z)*.09)*step(-1.40,q.z);
  vec3 V=normalize(vViewPosition); float nv=clamp(dot(normalize(vNormal),V),0.,1.); vec3 base=mix(diffuse*mix(vec3(1.),vec3(.60,.93,1.12),uTwo),mix(diffuse,diffuse*vec3(1.06,.99,1.01),uTwo),smoothstep(.30,.98,nv));   // the pearl: lilac grey seen square on, clear blue at an angle
  base=mix(base,vec3(.0055),blk); base=mix(base,vec3(.0035,.005,.006),gl); base=mix(base,vec3(.001),seam); base=mix(base,vec3(.30),slat*.85); base=mix(base,vec3(.0015),max(podS,ribs)); base=mix(base,vec3(.045,.048,.052),lamps); base=mix(base,vec3(.55),max(silv,max(skidF,skidR))); base=mix(base,vec3(.65),max(lens,max(led,drl)*.8)); base=mix(base,vec3(.30,.006,.006),max(refl,tail));
  diffuseColor.rgb=base; float rough=mix(.33,.13,blk); rough=mix(rough,.035,gl); rough=mix(rough,.8,seam); rough=mix(rough,.30,max(skidF,skidR)); float coat=1.-seam, metal=uMetal*(1.-max(blk,max(gl,seam))); metal=mix(metal,.6,max(max(skidF,skidR),slat*.6));
  if(PART>0){
    if(PART==2||PART==4?doorM<.5:doorM>.5&&(PART>2||q.y>=sill)) discard; if(PART==2&&q.y<sill) discard; if(PART>2?gl<.5:gl>.5) discard;
    if(PART<3&&!gl_FrontFacing){ float hl=smoothstep(1.10,1.13,q.y)*step(q.z,1.0); diffuseColor.rgb=mix(vec3(.012),vec3(.40,.40,.39),hl); if(PART==2&&q.y<1.0) diffuseColor.rgb=mix(vec3(.012),vec3(.30,.295,.28),smoothstep(.70,.704,q.y)*(1.-smoothstep(.93,.934,q.y))); rough=.92; metal=0.; coat=0.; } }
  float fd1=length(vViewPosition), near1=1.-smoothstep(.7,2.6,fd1);vec3 fc1=floor(q*420.);vec3 fr1=fract(sin(vec3(dot(fc1,vec3(12.9,78.2,37.7)),dot(fc1,vec3(39.3,11.1,83.1)),dot(fc1,vec3(73.1,52.2,9.7))))*43758.5)-.5;flakeN=fr1*metal*.13*near1;
  vec3 glowC=vec3(1.,.97,.92)*(led*(1.6+uLamp*3.)+drl*(.8+uLamp*1.6)+lens*(.25+uLamp*5.))+vec3(1.,.03,.018)*(tail*(1.1+uLamp*1.6+uBrake*3.2)+refl*.12);
`;

function canvasTex(w, h, f){ const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
// the wheel of the Accomplished X: a five-pointed star with machined edges and a comb of machined lines beside every point
const wheelFace = rough => canvasTex(512, 512, x => { const sil = rough ? '#4a4a4a' : '#cfd3d6', A = rough ? '#6a6a6a' : '#34373a', B = rough ? '#6a6a6a' : '#232527', pan = rough ? '#8a8a8a' : '#131416', gap = rough ? '#e0e0e0' : '#040505', R = 240, at = (a, r) => [Math.sin(a)*r, -Math.cos(a)*r], P = Math.PI; x.fillStyle = gap; x.fillRect(0, 0, 512, 512); x.translate(256, 256); x.beginPath(); x.arc(0, 0, 254, 0, 7); x.fillStyle = A; x.fill(); x.beginPath(); x.arc(0, 0, R, 0, 7); x.fillStyle = pan; x.fill(); x.lineWidth = 5; x.strokeStyle = sil; x.stroke();
  for(let k = 0; k < 5; k++){ x.save(); x.rotate(k*P*2/5); const tip = at(0, R-3), l = at(-P/5, 78), r = at(P/5, 78);
    x.fillStyle = gap; x.beginPath(); x.moveTo(...at(P/5-.10, 112)); x.lineTo(...at(P/5+.16, 112)); x.lineTo(...at(P/5+.10, 176)); x.lineTo(...at(P/5-.05, 176)); x.fill();   // the opening between two arms
    x.save(); x.beginPath(); x.arc(0, 0, R-7, 0, 7); x.arc(0, 0, 146, 0, 7, true); x.clip('evenodd'); x.strokeStyle = sil; x.lineWidth = 5.5; const dx = tip[0]-r[0], dy = tip[1]-r[1], dl = Math.hypot(dx, dy), nx = -dy/dl, ny = dx/dl, s = nx > 0 ? 1 : -1; for(let j = 1; j < 6; j++){ x.beginPath(); x.moveTo(r[0]+nx*s*13*j+dx*.35, r[1]+ny*s*13*j+dy*.35); x.lineTo(tip[0]+nx*s*13*j+dx*.2, tip[1]+ny*s*13*j+dy*.2); x.stroke(); } x.restore();
    x.fillStyle = A; x.beginPath(); x.moveTo(0, 0); x.lineTo(...l); x.lineTo(...tip); x.fill(); x.fillStyle = B; x.beginPath(); x.moveTo(0, 0); x.lineTo(...r); x.lineTo(...tip); x.fill(); x.lineWidth = 7; x.lineJoin = 'round'; x.strokeStyle = sil; x.beginPath(); x.moveTo(...l); x.lineTo(...tip); x.lineTo(...r); x.stroke(); x.fillStyle = gap; x.beginPath(); x.arc(...at(P/5, 58), 8, 0, 7); x.fill(); x.restore(); }
  x.beginPath(); x.arc(0, 0, 40, 0, 7); x.fillStyle = B; x.fill(); x.lineWidth = 3; x.strokeStyle = rough ? '#777' : '#4a4e51'; x.stroke(); x.strokeStyle = sil; x.lineWidth = 4; x.beginPath(); x.ellipse(0, 0, 21, 17, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(-14, -6); x.quadraticCurveTo(0, -11, 14, -6); x.moveTo(0, -9); x.lineTo(0, 15); x.stroke(); });
// the Tata badge as a solid piece of chrome, one unit wide
const badge = () => { const e = (w, h) => { const p = new T.Path(); p.absellipse(0, 0, w, h, 0, Math.PI*2, false); return p; }, ring = new T.Shape(e(.5, .385).getPoints(48)); ring.holes.push(e(.435, .32));
  const t = new T.Shape(); t.moveTo(-.415, .075); t.quadraticCurveTo(0, .335, .415, .075); t.lineTo(.36, .02); t.quadraticCurveTo(.20, .13, .085, .105); t.quadraticCurveTo(.055, -.05, .058, -.335); t.lineTo(-.058, -.335); t.quadraticCurveTo(-.055, -.05, -.085, .105); t.quadraticCurveTo(-.20, .13, -.36, .02); t.closePath();
  return new T.ExtrudeGeometry([ring, t], {depth:.05, bevelEnabled:true, bevelSize:.012, bevelThickness:.03, bevelSegments:2, curveSegments:24}); };

// one car, five uses of the same skin: 0 all of it, 1 the shell with holes for glass and door, 2 the door, 3 the glass, 4 the glass in the door
const GLASS = `if(gl_FrontFacing){float fr=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),5.);diffuseColor.a=clamp(mix(ws>.5?uSee.x:sunr>.5?.82:rg>.5?.8:uSee.y,1.,fr),0.,1.);outgoingLight*=ws>.5?uSee.z:1.;}else{diffuseColor.a=sunr>.5?.55:rg>.5?.35:ws>.5?.015:.05;outgoingLight*=.06;}`;
export const SUNRISE = '#a4bad6';
export function curvv(q = 1, color = SUNRISE, open = false){
  const g = new T.Group(), shell = new T.Group(), U = {uLamp:{value:0}, uBrake:{value:0}, uMetal:{value:color === SUNRISE ? .30 : .42}, uSee:{value:new T.Vector3(.36, .62, .8)}, uTwo:{value:color === SUNRISE ? 1 : 0}}; g.add(shell); g.body = shell;   // the shell leans and dips on its springs, the wheels stay on the road
  const coat = (part, o) => { const paint = new T.MeshPhysicalMaterial({color, metalness:.5, roughness:.36, clearcoat:1, clearcoatRoughness:.03, envMapIntensity:1.5, side:T.DoubleSide, ...o});
  paint.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ring;varying vec3 vP,vNO;varying float vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vNO=normal;vR=ring;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#define PART ${part}\n#include <common>\nuniform vec3 uSee;uniform float uTwo;\n`+HEAD).replace('#include <color_fragment>', PAINT).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metal;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=glowC;if(!gl_FrontFacing){if(PART==0)diffuseColor.rgb=vec3(.003);totalEmissiveRadiance=vec3(0.);}').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal+flakeN);').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=coat;').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${part ? 'if(!gl_FrontFacing){reflectedLight.indirectDiffuse*=.55;reflectedLight.indirectSpecular*=.15;}' : ''}`); if(part > 2) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `${GLASS}\n#include <opaque_fragment>`).replace('#include <premultiplied_alpha_fragment>', ''); }; paint.customProgramCacheKey = () => 'coat'+part; return paint; }, paint = coat(open ? 1 : 0);
  const whole = once('skin'+q, () => skin(q)), body = new T.Mesh(whole, paint); body.castShadow = true; body.receiveShadow = true; shell.add(body);
  // only the triangles a part can need
  const some = f => { const o = new T.BufferGeometry(), p = whole.attributes.position, a = whole.index.array, ix = []; for(const n in whole.attributes) o.setAttribute(n, whole.attributes[n]); for(let i = 0; i < a.length; i += 3) if([0, 1, 2].some(k => f(p.getX(a[i+k]), p.getY(a[i+k]), p.getZ(a[i+k])))) ix.push(a[i], a[i+1], a[i+2]); o.setIndex(ix); return o; };
  const panes = [];
  if(open){ const door = g.door = new T.Group(), swing = new T.Group(); door.position.set(-.80, 0, .87); swing.position.set(.80, 0, -.87); door.add(swing); shell.add(door); g.doorIn = swing; const side = (x, y, z) => x < -.3 && z > -.45 && z < 1.02 && y < 1.62, see = {transparent:true, premultipliedAlpha:true, depthWrite:false, metalness:0};
    const d = new T.Mesh(some(side), coat(2)), w3 = new T.Mesh(some((x, y) => y > 1.05), coat(3, see)), w4 = new T.Mesh(some((x, y, z) => y > 1.05 && side(x, y, z)), coat(4, see)); d.receiveShadow = true; w3.renderOrder = w4.renderOrder = 5; swing.add(d, w4); shell.add(w3); panes.push(d.material, w3.material, w4.material); g.glass = [w3, w4]; g.see = U.uSee.value; }
  const M = o => new T.MeshStandardMaterial(o), black = M({color:'#070808', roughness:.85}), gloss = new T.MeshPhysicalMaterial({color:'#040505', roughness:.14, clearcoat:1, clearcoatRoughness:.03}), steel = M({color:'#7c8287', metalness:1, roughness:.35}), rubber = M({color:'#0e0f10', roughness:.86}), mats = [paint, black, gloss, steel, rubber, ...panes];
  const add = (geo, m, x = 0, y = 0, z = 0, p = shell) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); p.add(o); return o; };
  add(new T.BoxGeometry(1.5, .14, 3.5), black, 0, .29, 0); if(open){ add(new T.BoxGeometry(1.04, .6, .95), black, 0, .56, 1.42); add(new T.BoxGeometry(1.04, .6, .75), black, 0, .56, -1.47); } else add(new T.BoxGeometry(1.04, .6, 3.7), black, 0, .56, 0);   // floor and wheel wells
  { const well = new T.CylinderGeometry(.46, .46, .32, 28, 1, true, -.12, Math.PI+.24).rotateZ(Math.PI/2), dark = M({color:'#050505', roughness:1, side:T.DoubleSide}); mats.push(dark); for(const z of [FR, RR]) for(const s of [-1, 1]) add(well, dark, s*.68, WR, z); }   // the liners inside the arches
  const mir = new T.SphereGeometry(1, 28, 18), mp = mir.attributes.position; for(let i = 0; i < mp.count; i++){ const x = mp.getX(i), y = mp.getY(i), z = mp.getZ(i), k = Math.pow(Math.abs(x)**3.2+Math.abs(y)**3.2+Math.abs(z)**2.4, -1/3); mp.setXYZ(i, x*k*.122, y*k*.078*(1-.12*Math.sign(y)*x), z*k*(z > 0 ? .10 : .055)); } mir.computeVertexNormals();
  for(const s of [-1, 1]){ const on = open && s < 0 ? g.doorIn : shell, c = add(mir, gloss, s*.965, 1.165, .69, on); c.rotation.set(0, s*.2, 0); c.castShadow = true; const arm = add(new T.BoxGeometry(.17, .035, .075), gloss, s*.85, 1.105, .71, on); arm.rotation.z = s*.28; const gls = add(new T.CircleGeometry(1, 24).scale(.098, .06, 1), steel, s*.965, 1.166, .632, on); gls.rotation.y = Math.PI; }
  { const f = new T.Shape(); f.moveTo(-.10, 0); f.lineTo(-.085, .075); f.quadraticCurveTo(-.03, .07, .11, 0); const o = add(new T.ExtrudeGeometry(f, {depth:.012, bevelEnabled:true, bevelSize:.008, bevelThickness:.014, bevelSegments:3}), gloss, .006, 1.575, -1.10); o.rotation.y = -Math.PI/2; o.rotation.order = 'YXZ'; }
  const spoiler = new T.ExtrudeGeometry((() => { const s = new T.Shape(); s.moveTo(-.55, 0); s.quadraticCurveTo(0, -.07, .55, 0); s.lineTo(.50, .10); s.quadraticCurveTo(0, .06, -.50, .10); return s; })(), {depth:.016, bevelEnabled:true, bevelSize:.012, bevelThickness:.01, bevelSegments:3, curveSegments:24}).rotateX(-Math.PI/2); { const o = add(spoiler, gloss, 0, 1.488, -1.285); o.rotation.x = -.34; o.castShadow = true; }
  // plates, badges, lettering
  const decal = new Map(), flat = (t, w, h, x, y, z, ry = 0, rx = 0, o = {}) => { let m = decal.get(t); if(!m){ m = M({map:t, transparent:true, roughness:.35, polygonOffset:true, polygonOffsetFactor:-2, ...o}); decal.set(t, m); mats.push(m); } const k = add(new T.PlaneGeometry(w, h), m, x, y, z); k.rotation.set(rx, ry, 0, 'YXZ'); return k; };
  const plate = once('plate', () => canvasTex(512, 122, x => { x.fillStyle = '#0c7a3c'; x.beginPath(); x.roundRect(2, 2, 508, 118, 12); x.fill(); x.strokeStyle = x.fillStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.roundRect(9, 9, 494, 104, 8); x.stroke(); x.font = '800 74px Mukta, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('CURVV · EV', 256, 67); })), bt = once('badge', badge);
  add(new T.BoxGeometry(.56, .15, .03), gloss, 0, .615, 2.128); flat(plate, .48, .112, 0, .615, 2.146); flat(plate, .48, .112, 0, .60, -2.142, Math.PI); { const chrome = M({color:'#dfe3e6', metalness:1, roughness:.16}), ov = new T.CylinderGeometry(.5, .5, .05, 40).rotateX(Math.PI/2).scale(1, .77, 1); mats.push(chrome);
    for(const [w, y, z, rx, ry] of [[.205, .853, 2.128, -.16, 0], [.15, 1.045, -2.098, 0, Math.PI]]){ const b = new T.Group(); b.position.set(0, y, z); b.rotation.set(rx, ry, 0, 'YXZ'); b.scale.set(w, w, w*.8); shell.add(b); add(ov, gloss, 0, 0, .02, b); add(bt, chrome, 0, 0, .04, b); } }
  for(const s of [-1, 1]) flat(once('ev', () => canvasTex(128, 48, x => { x.fillStyle = '#c9ced2'; x.font = 'italic 800 40px Mukta, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('.ev', 64, 24); })), .085, .032, s*.871, .555, .80, s*Math.PI/2, 0, {metalness:.8, roughness:.3});
  flat(once('name', () => canvasTex(512, 64, x => { x.fillStyle = '#0a0b0c'; x.font = '800 50px Mukta, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.letterSpacing = '16px'; x.fillText('CURVV.EV', 264, 35); })), .46, .057, 0, .915, -2.122, Math.PI, .16);
  // everything on the shell that never moves by itself and has the same material becomes one mesh: about 40 draws a car come down to 18
  bake(shell, g.door ? [g.door, body, ...g.glass] : [body], (k, f) => once('shell'+q+open+k, f)); g.fine = shell.children.filter(o => o.isMesh && ![paint, gloss, black].includes(o.material));   // plates, badges and liners, too small to see from far off
  if(open) bake(g.doorIn, [...g.doorIn.children].filter(o => o.geometry?.attributes.ring), (k, f) => once('door'+k, f));
  // wheels
  const prof = [[.236, -.098], [.268, -.114], [.312, -.115], [.340, -.099], [WR, -.07], [WR, -.036], [WR-.006, -.032], [WR-.006, -.024], [WR, -.02], [WR, .02], [WR-.006, .024], [WR-.006, .032], [WR, .036], [WR, .07], [.340, .099], [.312, .115], [.268, .114], [.236, .098]].map(p => new T.Vector2(...p));
  const [tyre, face] = once('wheel'+q, () => { const tyre = fuse([new T.LatheGeometry(prof, q ? 60 : 28).rotateZ(-Math.PI/2), new T.CylinderGeometry(.24, .24, .16, 32).rotateZ(Math.PI/2).translate(-.01, 0, 0)].map(s => [s, new T.Matrix4()])), face = new T.LatheGeometry([[.0001, .078], [.05, .080], [.10, .076], [.18, .086], [.225, .098], [.236, .100], [.238, .09]].map(p => new T.Vector2(...p)), q ? 60 : 28); { const p = face.attributes.position, u = face.attributes.uv; for(let i = 0; i < p.count; i++) u.setXY(i, .5+p.getX(i)/.476, .5+p.getZ(i)/.476); face.rotateZ(-Math.PI/2); } return [tyre, face]; });
  const alloy = M({map:once('rim', () => wheelFace(false)), roughnessMap:once('rimR', () => wheelFace(true)), metalness:.7, roughness:1, side:T.DoubleSide}); alloy.roughnessMap.colorSpace = T.NoColorSpace; mats.push(alloy); const spun = rough => canvasTex(512, 512, x => { const src = wheelFace(rough).image; x.translate(256, 256); for(let i = 0; i < 48; i++){ x.globalAlpha = 1/(i+1); x.rotate(Math.PI*2/48*7); x.drawImage(src, -256, -256); } });
  const alloyB = q ? M({map:once('spun', () => spun(false)), roughnessMap:once('spunR', () => spun(true)), metalness:.7, roughness:1, side:T.DoubleSide}) : null; if(alloyB){ alloyB.roughnessMap.colorSpace = T.NoColorSpace; mats.push(alloyB); } g.faces = [];
  g.spin = turn => { const m = alloyB && turn > .32 ? alloyB : turn < .24 ? alloy : null; if(m && g.faces[0].material !== m) for(const f of g.faces) f.material = m; };
  g.wheels = []; g.steer = [];
  for(const z of [FR, RR]) for(const s of [-1, 1]){ const hold = new T.Group(), w = new T.Group(); hold.position.set(s*.775, WR, z); if(s < 0) hold.rotation.y = Math.PI; hold.add(w); g.add(hold); add(tyre, rubber, 0, 0, 0, w).castShadow = true; g.faces.push(add(face, alloy, 0, 0, 0, w)); w.dir = s; hold.base = hold.rotation.y; g.wheels.push(w); if(z > 0) g.steer.push(hold); }
  // soft shade under the car: what makes it sit on the road
  const st = once('shade', () => canvasTex(128, 128, x => { x.filter = 'blur(9px)'; x.fillStyle = '#000'; x.fillRect(27, 18, 74, 92); })), sh = add(new T.PlaneGeometry(2.6, 5.5).rotateX(-Math.PI/2), new T.MeshBasicMaterial({map:st, transparent:true, opacity:.8, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4}), 0, .015, 0, g); sh.renderOrder = 2; g.port = new T.Vector3(0, .853, 2.17);   // the charging port is behind the badge on the nose
  g.lamp = U.uLamp; g.brake = U.uBrake; g.mats = mats; return g;
}
