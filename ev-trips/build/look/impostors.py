"""Packs the tree photographs into two sheets (4 sides across, one kind per row). usage: impostors.py <temp dir> <out dir>"""
import sys, json, shutil, numpy as np
from PIL import Image
sys.argv.append(''); from leaves import bleed
t, out = sys.argv[1]+'/', sys.argv[2]+'/'; K = list(json.load(open(t+'trees.json'))); S = 256
for n, name in ((0, 'far'), (1, 'far_n')):
    o = Image.new('RGBA', (4*S, S*len(K)))
    for r, k in enumerate(K):
        for v in range(4):
            a = np.asarray(Image.open(f'{t}imp-{k}-{v}-{n}.png').convert('RGBA')).astype(float); f = 1024//S; al = a[..., 3:]/255; c = (a[..., :3]*al).reshape(S, f, S, f, 3).sum((1, 3)); w = al.reshape(S, f, S, f, 1).sum((1, 3)); o.paste(Image.fromarray(np.concatenate([(c/np.maximum(w, 1e-3)).clip(0, 255), w/f/f*255], -1).astype('uint8'), 'RGBA'), (v*S, r*S))
    o = bleed(o); (o if n == 0 else o.convert('RGB')).save(out+name+'.webp', quality=84, alpha_quality=92, method=6, exact=True)
shutil.copy(t+'trees.bin', out); shutil.copy(t+'trees.json', out)
