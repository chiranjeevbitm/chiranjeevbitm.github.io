"""Road, water, rock and building surfaces, drawn with periodic noise so they tile. usage: surfaces.py <ez-tree package dir> <out dir>"""
import sys, numpy as np
from PIL import Image, ImageDraw
src, out = sys.argv[1]+'/src/app/public/', sys.argv[2]+'/'; rng = np.random.default_rng(7)
def noise(h, w, lo, hi, p=1.):                   # band limited noise, repeats at the edges
    f = np.hypot(np.fft.fftfreq(h)[:, None]*h, np.fft.fftfreq(w)[None]*w*(h/w)); m = np.where((f >= lo) & (f <= hi), 1/np.maximum(f, 1)**p, 0); n = np.fft.ifft2(np.fft.fft2(rng.normal(size=(h, w)))*m).real; return n/n.std()
def row(w, lo, hi, p): return noise(w, w, lo, hi, p)[:1]
def normal(z, k): dx, dy = (np.roll(z, -1, 1)-np.roll(z, 1, 1))*k, (np.roll(z, -1, 0)-np.roll(z, 1, 0))*k; l = np.sqrt(dx*dx+dy*dy+1); return -dx/l, dy/l, 1/l
def save(a, n, q=84): Image.fromarray(a.clip(0, 255).astype('uint8')).save(out+n+'.webp', quality=q, method=6, exact=True)
u8 = lambda v: v*127.5+127.5
sm = lambda a, b, v: (lambda t: t*t*(3-2*t))(np.clip((v-a)/(b-a), 0, 1))

# road: 512 across (7.4 m with verges), 1024 along (14.8 m)
H, W = 1024, 512; x = (np.arange(W)+.5)/W*2-1; X = np.repeat(x[None], H, 0); y = np.arange(H)[:, None]/H
grain, mid, big, streak = noise(H, W, 90, 420, .2), noise(H, W, 14, 70, .6), noise(H, W, 1, 6, 1), np.repeat(row(W, 2, 60, .8), H, 0)
crack = np.abs(noise(H, W, 3, 40, 1.35)); crack = (1-sm(0, .02, crack))*sm(.7, 1.4, noise(H, W, 1, 5, .8)); track = np.exp(-((np.abs(X)-.24)/.09)**2)+np.exp(-((np.abs(X)-.66)/.09)**2)
v = 74+grain*7+mid*3+big*3.5+streak*1.6-track*7+(1-track)*3-crack*34; col = np.stack([v*1.015, v, v*.975], -1)
patch = sm(.45, .5, noise(H, W, 1, 4, 1)-1.5)*(np.abs(X) < .86); col -= patch[..., None]*13
wear = .84-.5*sm(.5, 1.6, noise(H, W, 10, 120, .5))-.35*crack; line = np.zeros((H, W)); line += (1-sm(.018, .022, np.abs(np.abs(X)-.872))); dash = ((y*2)%1 < .46); line += (1-sm(.020, .024, np.abs(X)))*dash
line = (line*np.clip(wear, 0, 1))[..., None]; col = col*(1-line)+np.array([222, 220, 208])*line*(1+grain[..., None]*.02)+0
dust = sm(.86, 1.0, np.abs(X)+mid*.02+big*.02)[..., None]; col = col*(1-dust*.8)+np.array([140, 116, 86])*dust*.8*(1+grain[..., None]*.05)
edge = 1-sm(.945, .985, np.abs(X)+mid*.014+noise(H, W, 20, 200, .4)*.012)
nx, ny, nz = normal(grain*.5+mid*.35-crack*6+line[..., 0]*.8, .22); rough = .86-track*.13-line[..., 0]*.2+grain*.03-patch*.06
save(np.concatenate([col, edge[..., None]*255], -1), 'road', 86); save(np.stack([u8(nx), u8(ny), rough*255], -1), 'road_n', 80)

# sea and lake ripples
w = noise(512, 512, 2, 14, 1.5)+noise(512, 512, 14, 90, 1.7)*.35; w = np.sign(w)*np.abs(w)**.9; nx, ny, nz = normal(w, 2.6); save(np.stack([u8(nx), u8(ny), u8(nz)], -1), 'water_n', 86)

# granite and laterite, used on steep ground and boulders
r = noise(512, 512, 2, 200, 1.35); rid = 1-np.abs(noise(512, 512, 2, 60, 1.3)); fr = 1-sm(0, .05, np.abs(noise(512, 512, 3, 30, 1.4))); g = 128+r*17+noise(512, 512, 60, 250, .2)*9-fr*38+rid*8
stain = sm(.2, 1.4, noise(512, 512, 1, 10, 1))[..., None]; col = np.stack([g*1.06, g*.985, g*.88], -1)*(1-stain*np.array([.32, .34, .36])); nx, ny, nz = normal(r*.7+rid*.8-fr*1.2, .8)
save(col, 'rock', 82); save(np.stack([u8(nx), u8(ny), u8(nz)], -1), 'rock_n', 82)
for n in ('grass', 'dirt_color', 'dirt_normal'): Image.open(src+n+'.jpg').resize((512, 512), Image.LANCZOS).save(out+n+'.webp', quality=82, method=6)

# town walls: 4 upper bays, 4 ground-floor bays. The second sheet holds relief, and in blue: glass 1, painted wall (takes the house colour) .5, anything else 0
S = 512; A = Image.new('RGB', (4*S, 2*S), (226, 222, 212)); M = Image.new('L', A.size, 255); Z = Image.new('L', A.size, 128); Gm = Image.new('L', A.size, 0)
da, dm, dz, dg = map(ImageDraw.Draw, (A, M, Z, Gm))
def R(x0, y0, x1, y1, c=None, paint=False, z=None, glass=False):
    b = [x0, y0, x1, y1]
    if c is not None: da.rectangle(b, fill=c); dm.rectangle(b, fill=255 if paint else 0)
    if z is not None: dz.rectangle(b, fill=z)
    if glass: dg.rectangle(b, fill=255)
def window(ox, oy, x, y, w, h, frame=(110, 78, 52), n=2, grille=True):
    X, Y = ox+x, oy+y; R(X-12, Y-12, X+w+12, Y+h+12, (236, 234, 226), True, 150); R(X, Y, X+w, Y+h, frame, z=96)
    for k in range(n): a = X+8+k*(w-8)/n; b = a+(w-8)/n-8; R(a, Y+8, b, Y+h*.27, (30, 40, 46), z=70, glass=True); R(a, Y+h*.27+8, b, Y+h-8, (22, 30, 36), z=70, glass=True)
    if grille:
        for k in range(1, 9): gx = X+w*k/9; da.line([gx, Y+6, gx, Y+h-6], fill=(196, 194, 186), width=3)
        for k in (1, 2): gy = Y+h*k/3; da.line([X+6, gy, X+w-6, gy], fill=(196, 194, 186), width=3)
    R(X-34, Y-40, X+w+34, Y-24, (198, 194, 184), z=235); da.rectangle([X-30, Y-24, X+w+30, Y-10], fill=(150, 146, 138)); R(X-18, Y+h+12, X+w+18, Y+h+22, (206, 202, 192), z=200)
def slab(ox, oy): R(ox, oy, ox+S, oy+20, (208, 204, 194), z=190); da.rectangle([ox, oy+20, ox+S, oy+30], fill=(170, 166, 156))
for i in range(4): slab(i*S, 0)
window(0, 0, 150, 150, 212, 220); window(S, 0, 60, 140, 150, 200, (72, 96, 92)); window(S, 0, 300, 140, 150, 200, (72, 96, 92))
R(2*S+40, 60, 2*S+472, 440, (96, 90, 84), z=60); window(2*S, 0, 90, 130, 130, 300, (120, 70, 40), 1, False); window(2*S, 0, 290, 110, 130, 150, (120, 70, 40), 2); R(2*S+24, 330, 2*S+488, 448, (212, 208, 198), True, 215)   # balcony
for k in range(15): x0 = 2*S+42+k*29.5; R(x0, 346, x0+14, 432, (70, 66, 62), z=120)
window(3*S, 0, 110, 160, 292, 160, (230, 230, 226), 4, False)
def shutter(ox, x0, x1, c): 
    for k in range(26): yy = S+150+k*13.4; s = 1 if k%2 else .84; R(ox+x0, yy, ox+x1, yy+13.4, tuple(int(q*s) for q in c), z=100+(k%2)*26)
for i in range(4): slab(i*S, S)
def sign(ox, c, d): R(ox+18, S+40, ox+S-18, S+132, c, z=220); [R(ox+70+k*46, S+66, ox+70+k*46+30, S+106, d) for k in range(int(8)) if k != 4]
sign(0, (34, 82, 140), (240, 238, 228)); shutter(0, 26, 244, (120, 142, 150)); R(270, S+150, 486, 2*S-10, (44, 38, 34), z=40); [R(282, S+190+k*70, 474, S+198+k*70, (120, 100, 80)) for k in range(4)]; [R(286+j*26, S+162+k*70, 304+j*26, S+190+k*70, c) for k in range(4) for j, c in enumerate([(190, 60, 50), (220, 170, 60), (70, 130, 90), (200, 200, 190), (60, 90, 150), (210, 120, 60), (160, 60, 90)])]
sign(S, (170, 42, 38), (250, 226, 120)); shutter(S, 26, 486, (62, 98, 86)); R(2*S+190, S+130, 2*S+330, 2*S, (104, 62, 36), z=90); R(2*S+206, S+150, 2*S+254, 2*S-20, (128, 78, 46), z=110); R(2*S+266, S+150, 2*S+314, 2*S-20, (128, 78, 46), z=110); window(2*S, S, 30, 170, 120, 170, (110, 78, 52), 1); window(2*S, S, 366, 170, 120, 170, (110, 78, 52), 1)
sign(3*S, (232, 176, 34), (40, 34, 30)); R(3*S+26, S+150, 3*S+486, 2*S-24, (40, 48, 52), z=60, glass=True); [R(3*S+26+k*153, S+150, 3*S+34+k*153, 2*S-24, (190, 192, 190), z=120) for k in range(4)]
a = np.asarray(A).astype(float); h, wd = a.shape[:2]; dirt = np.clip(noise(h, wd, 2, 60, 1.1)*.5+.2, 0, 1); drip = np.repeat(row(wd, 20, 300, .4), h, 0); yy = (np.arange(h)%S/S)[:, None]; st = np.clip(dirt*.16+np.clip(drip, 0, 2)*.09*np.exp(-yy*3)+.16*sm(.86, 1, yy)*(np.arange(h)[:, None] > S), 0, .5)[..., None]
a = a*(1-st)+np.array([92, 82, 68])*st+noise(h, wd, 60, 400, .3)[..., None]*2.2; z = np.asarray(Z).astype(float)/16+noise(h, wd, 40, 300, .4)*.05; nx, ny, _ = normal(z, .5); mask = np.maximum(np.asarray(M).astype(float)*.5, np.asarray(Gm))
f = lambda q: np.asarray(Image.fromarray(q.clip(0, 255).astype('uint8')).resize((1024, 512), Image.LANCZOS)); save(f(a), 'wall', 84); save(f(np.stack([u8(nx), u8(ny), mask], -1)), 'wall_n', 84)
