"""Leaf atlas (2x2: feathery ash, round peepal-like, pine, coconut leaflets), bark and grass textures.
Photos come from ez-tree (MIT, Daniel Greenheck). usage: leaves.py <ez-tree package dir> <out dir>"""
import sys, numpy as np
from PIL import Image, ImageDraw
src, out = (sys.argv[1]+"/src/", sys.argv[2]+"/") if __name__ == "__main__" else ("", "")
def blur(x, r):
    for ax in (0, 1):
        n = x.shape[ax]; c = np.concatenate([np.zeros_like(x.take([0], ax)), x.cumsum(ax)], ax); i = np.arange(n); hi, lo = np.minimum(n, i+r+1), np.maximum(0, i-r); x = (c.take(hi, ax)-c.take(lo, ax))/(2*r+1)
    return x
def bleed(im):                                   # colour under the transparent parts, so edges have no dark rim
    a = np.asarray(im.convert('RGBA')).astype(float); al = a[..., 3:]/255; c = a[..., :3]*al; w = al.copy(); acc = c.copy(); wa = w.copy()
    for r in (2, 5, 12, 30, 80):
        bc, bw = blur(c, r), blur(w, r); m = (wa < .02)[..., 0]; acc[m] = bc[m]; wa[m] = bw[m]
    rgb = acc/np.maximum(wa, 1e-4); solid = al[..., 0] > .5; rgb[solid] = a[..., :3][solid]
    return Image.fromarray(np.concatenate([rgb.clip(0, 255), a[..., 3:]], -1).astype('uint8'), 'RGBA')
if __name__ == '__main__':
    S = 512; atlas = Image.new('RGBA', (2*S, 2*S))
    leaf = lambda n: Image.open(src+f'lib/assets/leaves/{n}_color.png').convert('RGBA').resize((S-8, S-8), Image.LANCZOS)
    ash, asp, pine = leaf('ash'), leaf('aspen'), leaf('pine')
    a = np.asarray(asp).astype(float); l = a[..., :3]@[.35, .55, .1]; l = (l/l[a[..., 3] > 128].mean())**1.25; a[..., :3] = (l[..., None]*[74, 108, 34]).clip(0, 255); asp = Image.fromarray(a.astype('uint8'), 'RGBA')
    fr = Image.new('RGBA', (S*2, S*2)); d = ImageDraw.Draw(fr); rng = np.random.default_rng(3); C = S          # one coconut frond, stem at the bottom
    for k in range(150):
        t = k/149; y = 2*S-20-t*(2*S-70); ln = S*.92*np.sin(np.pi*min(1, .16+t*.86))**.6
        for s in (-1, 1):
            L = ln*rng.uniform(.86, 1.05); up = 120+190*t*t; g = rng.uniform(.75, 1.15); col = tuple(int(v*g) for v in (86, 118, 40)); x2, y2 = C+s*L, y-up+rng.uniform(-9, 9); mx, my = C+s*L*.5, y-up*.72
            d.polygon([(C, y-5), (mx, my-6), (x2, y2), (mx, my+6), (C, y+6)], fill=col+(255,)); d.line([(C, y), (mx, my), (x2, y2)], fill=tuple(int(v*1.25) for v in col)+(255,), width=2)
    d.polygon([(C-9, 2*S), (C-2, 40), (C+2, 40), (C+9, 2*S)], fill=(150, 138, 74, 255)); fr = fr.resize((S-8, S-8), Image.LANCZOS)
    for i, im in enumerate((ash, asp, pine, fr)): atlas.paste(im, (i%2*S+4, i//2*S+4))
    bleed(atlas).save(out+'leaf.webp', quality=82, alpha_quality=90, method=6, exact=True)
    Image.open(src+'lib/assets/bark/oak_color_1k.jpg').resize((512, 512), Image.LANCZOS).save(out+'bark.webp', quality=80)
    Image.open(src+'lib/assets/bark/oak_normal_1k.jpg').resize((512, 512), Image.LANCZOS).save(out+'bark_n.webp', quality=82)
    # a clump of long grass, dry tips
    W, Hh = 1024, 512; g = Image.new('RGBA', (W, Hh)); d = ImageDraw.Draw(g)
    for k in range(330):
        x = W/2+rng.normal()*W*.17; h = Hh*rng.uniform(.35, .97)*np.exp(-((x-W/2)/(W*.36))**2); ben = rng.normal()*70+(x-W/2)*.35; w = rng.uniform(4, 8); m = k/330; c0 = np.array([58, 74, 26])*rng.uniform(.7, 1.1)*(.6+.5*m); c1 = np.array([150, 146, 74])*rng.uniform(.8, 1.1); px = None
        for j in range(12):
            t = j/11; X, Y = x+ben*t*t, Hh-h*(t-.12*t*t); ww = w*(1-t)**.7
            if px: d.polygon([(px[0]-px[2], px[1]), (px[0]+px[2], px[1]), (X+ww, Y), (X-ww, Y)], fill=tuple(int(v) for v in c0*(1-t)+c1*t)+(255,))
            px = (X, Y, ww)
    bleed(g.resize((512, 256), Image.LANCZOS)).save(out+'grass_blades.webp', quality=82, alpha_quality=90, method=6, exact=True)
