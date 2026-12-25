// Real cloud volumes. They are marched through a small block of 3D noise and painted onto a picture of the whole sky,
// one strip each frame, so a full sky costs almost nothing. The new sky fades in over the old one while the next is painted.
import * as T from '../assets/vendor/three.min.js';

const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
// 64 x 64 x 64 block that repeats: r = billows (Perlin cut by Worley cells), g = fine cells for frayed edges
const NOISE = `precision highp float;varying vec2 u;uniform float z;
  vec3 h3(vec3 p,float n){p=mod(p,n);p=fract(p*vec3(.1031,.1030,.0973)+n*.017);p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
  float wo(vec3 p,float n){p*=n;vec3 i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int k=-1;k<2;k++){vec3 g=vec3(x,y,k),r=g+h3(i+g,n)-f;d=min(d,dot(r,r));}return 1.-sqrt(d);}
  float gr(vec3 i,vec3 f,float n){return dot(h3(i,n)*2.-1.,f);}
  float pe(vec3 p,float n){p*=n;vec3 i=floor(p),f=fract(p),w=f*f*f*(f*(f*6.-15.)+10.);vec2 e=vec2(0.,1.);return mix(mix(mix(gr(i,f,n),gr(i+e.yxx,f-e.yxx,n),w.x),mix(gr(i+e.xyx,f-e.xyx,n),gr(i+e.yyx,f-e.yyx,n),w.x),w.y),mix(mix(gr(i+e.xxy,f-e.xxy,n),gr(i+e.yxy,f-e.yxy,n),w.x),mix(gr(i+e.xyy,f-e.xyy,n),gr(i+1.,f-1.,n),w.x),w.y),w.z);}
  void main(){vec3 p=vec3(u,z);float a=0.,s=1.,t=0.;for(int i=0;i<4;i++){float n=4.*exp2(float(i));a+=pe(p+float(i)*.31,n)*s;t+=s;s*=.55;}a=clamp(a/t*1.5+.5,0.,1.);
    float w=wo(p,4.)*.625+wo(p,8.)*.25+wo(p,16.)*.125,d=wo(p,8.)*.6+wo(p,16.)*.3+wo(p,30.)*.1;gl_FragColor=vec4(clamp((a-(1.-w)*.55)/.62,0.,1.),d,w,1.);}`;
const SKY = steps => `precision highp float;precision highp sampler3D;varying vec2 u;uniform sampler3D n3;uniform vec3 sd,sc,am,hz;uniform vec2 wind;uniform float cov,seed;
  const float R=1400.,A=1.35,B=3.1;
  float shell(float y,float h){return -R*y+sqrt(R*R*y*y+2.*R*h+h*h);}
  float dens(vec3 p,bool fine){float h=(length(p)-R-A)/(B-A);if(h<0.||h>1.)return 0.;vec3 q=vec3(p.x+wind.x,p.y-R,p.z+wind.y);
    float w=texture(n3,vec3(q.xz*.021,.37)).r*.6+texture(n3,vec3(q.zx*.05+.4,.11)).b*.4, c=clamp(cov+(w-.56)*1.25,0.,1.), g=smoothstep(0.,.09,h)*smoothstep(1.,.25+c*.4,h);
    float b=texture(n3,q*vec3(.115,.15,.115)).r*g, d=(b-(1.-c))/max(c,.05);if(d<=0.)return 0.;if(fine){float e=texture(n3,q*.62+vec3(0.,wind.x*.2,0.)).g;d-=(1.-e)*.52*(1.-d)*mix(1.,.55,h);}return clamp(d*1.7,0.,1.);}
  float hg(float c,float g){float k=1.+g*g-2.*g*c;return (1.-g*g)/(12.566*k*sqrt(k));}
  void main(){float y=u.y*u.y,f=6.2831853*u.x,r=sqrt(max(0.,1.-y*y));vec3 d=vec3(r*cos(f),y,r*sin(f)),o=vec3(0.,R,0.);
    float t0=shell(y,A),t1=min(shell(y,B),t0+14.),dt=(t1-t0)/float(${steps}),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed),T=1.,c=dot(d,sd),L=0.,E=0.;
    float ph0=mix(hg(c,.72),hg(c,-.18),.42),ph1=mix(hg(c,.36),hg(c,-.09),.42),ph2=.0796;
    for(int i=0;i<${steps};i++){vec3 p=o+d*(t0+(float(i)+j)*dt);float q=dens(p,true);if(q<.004)continue;
      float s=.11,od=0.;vec3 lp=p;for(int k=0;k<5;k++){lp+=sd*s;od+=dens(lp,k<2)*s;s*=1.75;}od*=7.;
      float e=q*7.*dt,a=1.-exp(-e),lit=ph0*exp(-od)+ph1*.55*exp(-od*.42)+ph2*.62*exp(-od*.13);lit*=1.-.45*exp(-q*9.);
      float h=(length(p)-R-A)/(B-A);L+=T*a*lit;E+=T*a*mix(.42,1.,h);T*=1.-a;if(T<.02){T=0.;break;}}
    vec2 ci=d.xz/(y+.09)*.055+wind*.01;float cr=texture(n3,vec3(ci.x*.55,ci.y*2.1,.7)).r*texture(n3,vec3(ci*1.9+.3,.2)).b,ca=smoothstep(.16,.62,cr)*.42*smoothstep(.06,.3,y);
    float far=exp(-t0/34.)*smoothstep(.012,.10,y);vec3 col=(sc*L*11.5+am*E*.60);col+=(sc*(ph1*1.6+.12)+am*.35)*ca*T;T*=1.-ca;
    col=mix(hz*(1.-T),col,far);T=mix(1.,T,smoothstep(.004,.06,y));col*=smoothstep(.004,.06,y);gl_FragColor=vec4(col,T);}`;

export function createClouds(R, small){
  const w = small ? 768 : 1536, h = small ? 256 : 512, N = small ? 32 : 26, quad = new T.Mesh(new T.PlaneGeometry(2, 2)), sc = new T.Scene().add(quad), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false;
  const S = 64, n3 = new T.WebGL3DRenderTarget(S, S, S, {depthBuffer:false}); Object.assign(n3.texture, {wrapS:T.RepeatWrapping, wrapT:T.RepeatWrapping, wrapR:T.RepeatWrapping, minFilter:T.LinearFilter, magFilter:T.LinearFilter, generateMipmaps:false});
  const o = {depthTest:false, depthWrite:false, toneMapped:false, blending:T.NoBlending, vertexShader:VS}, nm = new T.ShaderMaterial({...o, fragmentShader:NOISE, uniforms:{z:{value:0}}});
  const old = R.getRenderTarget(); quad.material = nm; for(let i = 0; i < S; i++){ nm.uniforms.z.value = (i+.5)/S; R.setRenderTarget(n3, i); R.render(sc, cam); } R.setRenderTarget(old); nm.dispose();
  const rt = () => { const t = new T.WebGLRenderTarget(w, h, {type:T.HalfFloatType, depthBuffer:false}); t.texture.wrapS = T.RepeatWrapping; return t; }; let was = rt(), now = rt(), next = rt();
  const U = {n3:{value:n3.texture}, sd:{value:new T.Vector3()}, sc:{value:new T.Color()}, am:{value:new T.Color()}, hz:{value:new T.Color()}, wind:{value:new T.Vector2()}, cov:{value:.45}, seed:{value:0}}, m = new T.ShaderMaterial({...o, fragmentShader:SKY(small ? 22 : 40), uniforms:U});
  const out = {tA:{value:was.texture}, tB:{value:now.texture}, mx:{value:1}}; let i = 0, want = null, rounds = 0;
  const strip = (t, a, b) => { quad.material = m; const x = Math.floor(w*a), y = Math.ceil(w*b); t.scissorTest = true; t.scissor.set(x, 0, y-x, h); const r = R.getRenderTarget(); R.setRenderTarget(t); const c = R.autoClear; R.autoClear = false; R.render(sc, cam); R.autoClear = c; R.setRenderTarget(r); };
  const take = time => { if(!want) return; U.sd.value.copy(want.sd); U.sc.value.copy(want.sc); U.am.value.copy(want.am); U.hz.value.copy(want.hz); U.cov.value = want.cov; U.wind.value.set(time*.010, time*.004); U.seed.value = (rounds++*.618)%1; };
  return {out, set(v){ want = v; },
    // the whole sky at once, for the first picture and after a jump
    full(time){ take(time); strip(now, 0, 1); out.tA.value = out.tB.value = now.texture; out.mx.value = 1; i = 0; },
    step(time){ if(i === 0) take(time); strip(next, i/N, (i+1)/N); i++; out.mx.value = Math.min(1, i/N); if(i === N){ i = 0; [was, now, next] = [now, next, was]; out.tA.value = was.texture; out.tB.value = now.texture; out.mx.value = 0; } }}; }
export const SAMPLE = 'uniform sampler2D tA,tB;uniform float mx;vec4 cloudAt(vec3 d){vec2 q=vec2(atan(d.z,d.x)*.15915494,sqrt(max(d.y,0.)));vec2 e=vec2(1./1536.,1./512.);vec4 a=vec4(0.),b=a;for(int i=0;i<4;i++){vec2 o=q+(vec2(i==0||i==3?.35:-.35,i<2?1.05:-1.05)+vec2(i<2?.75:-.75,0.))*e;a+=texture2D(tA,o);b+=texture2D(tB,o);}return mix(a,b,mx)*.25;}';
