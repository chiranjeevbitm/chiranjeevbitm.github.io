# Re-tones the textures of Microsoft Rocketbox's Female_Adult_08 (MIT licence): warm wheat
# skin, near-black hair, brown eyes and a coloured top.
#   python3 her_textures.py <Female_Adult_08/Textures> <out folder>
import sys
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1:3]
load = lambda n, m='RGB': Image.open(f'{src}/f008_{n}.tga').convert(m)
arr = lambda m: np.asarray(m).astype(np.float32) / 255
blur = lambda a, r: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('u1')).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255
def save(a, name, size, q=86):
    Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype('u1')).resize((size, size), Image.LANCZOS).save(f'{out}/{name}.webp', quality=q, method=6)
lum = lambda a: (a * [.3, .59, .11]).sum(2)
SKIN = np.array([1.02, .985, .96])          # a little deeper, and golden rather than pink

def skin(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return blur(np.clip((r - .42) * 6, 0, 1) * np.clip((r - b - .08) * 9, 0, 1) * np.clip((g - .28) * 8, 0, 1), 3)[..., None]

def tone(a, w):
    l = lum(a)[..., None]
    even = l + (a - l) * .97                # evens out the red patches
    return a * (1 - w) + np.clip(even, 0, 1) ** 1.06 * SKIN * [1.0, .985, .92] * w

def dark(a, gain=.62):                      # brown hair to near black, strands kept
    l = lum(a)[..., None]
    return l * gain * np.array([1.08, .95, .86])

h = arr(load('head_color')); n = h.shape[0]; w = skin(h)
yy, xx = np.mgrid[0:n, 0:n] / n
mouth = (yy > .60) & (xx < .105 + (yy - .64) * .45)
eye = np.hypot(xx - .262, yy - .932)        # the eyeball, bottom left
special = mouth | (eye < .075)
w = np.where(special[..., None], 0, w)
t = tone(h, w)
hair = np.clip((.40 - lum(h)) * 6, 0, 1); hair = np.where(special, 0, hair)
face = (xx > .385) & (xx < .605) & (yy > .215) & (yy < .44)
hair = np.where(face, 0, hair)
t = t * (1 - hair[..., None]) + dark(h) * hair[..., None]
# brows and lash line a shade darker, lips a warmer rose
brow = np.clip((.31 - yy) * 60, 0, 1) * np.clip((yy - .235) * 60, 0, 1) * np.clip((.105 - abs(xx - .497)) * 60, 0, 1); k = np.clip((.52 - lum(h)) * 4, 0, 1) * brow
t *= 1 - .45 * blur(k, 1.5)[..., None]
lips = np.exp(-(((xx - .499) / .052) ** 2 + ((yy - .407) / .021) ** 2) ** 2) * np.clip((h[..., 0] - h[..., 1] - .17) * 9, 0, 1)
t = t * (1 - .5 * lips[..., None]) + t * np.array([.98, .72, .74]) * .5 * lips[..., None]
iris = np.clip((.021 - eye) * 500, 0, 1)[..., None]
l = lum(h)[..., None]
t = t * (1 - iris) + np.clip(l * 1.15, 0, 1) * np.array([.62, .36, .19]) * iris
save(t, 'her-head', 1024, 90)

b = arr(load('body_color')); w = skin(b)
boots = (((xx > .17) & (xx < .30)) | ((xx > .69) & (xx < .83))) & (yy < .30) & (b[..., 0] < .66) | ((yy > .55) & (b[..., 0] - b[..., 2] > .1))
w = np.where(boots[..., None], 0, w); t = tone(b * [1, .985, .96], w)
# where each point of the picture lies on the body, so the embroidery follows the figure
where = np.full((n // 2, n // 2, 3), np.nan, np.float32); tri = np.fromfile(f'{out}/wear.f32', '<f4').reshape(-1, 3, 5)
for q in tri:
    u, v = q[:, 3] * n / 2, q[:, 4] * n / 2; x0, x1, y0, y1 = int(u.min()) - 1, int(u.max()) + 2, int(v.min()) - 1, int(v.max()) + 2
    X, Y = np.meshgrid(np.arange(max(x0, 0), min(x1, n // 2)), np.arange(max(y0, 0), min(y1, n // 2))); d = (v[1] - v[2]) * (u[0] - u[2]) + (u[2] - u[1]) * (v[0] - v[2])
    if abs(d) < 1e-9 or not X.size: continue
    A = ((v[1] - v[2]) * (X - u[2]) + (u[2] - u[1]) * (Y - v[2])) / d; B = ((v[2] - v[0]) * (X - u[2]) + (u[0] - u[2]) * (Y - v[2])) / d; C = 1 - A - B
    ok = (A > -.12) & (B > -.12) & (C > -.12); where[Y[ok], X[ok]] = A[ok][:, None] * q[0, :3] + B[ok][:, None] * q[1, :3] + C[ok][:, None] * q[2, :3]
where = where.repeat(2, 0).repeat(2, 1); px, py, pz = np.nan_to_num(where).transpose(2, 0, 1)
CLOTH, TRIM = np.array([.045, .30, .27]), np.array([.030, .215, .195])          # a deep teal knit top

l = lum(b); k = int(.135 * n); hide = np.exp(-(((xx - .4985) / .062) ** 2 + ((yy - .545) / .068) ** 2) ** 3); l = l * (1 - hide) + np.roll(l, -k, 0) * hide
top = (xx > .335) & (xx < .662) & (yy < .752); sleeve = ((xx <= .335) | (xx >= .662)) & (py > 100) & (np.abs(px) < 40.5) & (np.abs(px) > 14) & (yy > .2) & (yy < .54)
mean = float(np.median(l[top])); arm = float(np.median(l[sleeve]))
lt = np.clip((l / mean) ** 1.1, .1, 1.5); la = np.clip((blur(l, 2) / arm) ** 1.6 * (1 - .10 * np.sin(np.abs(px) * 1.7 + pz * .5) * np.clip((np.abs(px) - 24) / 10, 0, 1)), .3, 1.4)
light = np.where(sleeve, la * 1.22, lt)
rib = np.where(sleeve, pz, px) / .62; rib = .5 + .5 * np.cos(rib * 2 * np.pi); knit = light[..., None] * CLOTH * (.90 + .16 * rib)[..., None] * (1 + .03 * np.sin(yy * n * .9))[..., None]
neck = np.hypot(px / 8.8, (py - 143.6) / np.where(py < 143.6, 9.6, 6.0)); dn = (neck - 1) * 9.2                                  # the scooped neckline with its binding, and the cuffs
band = np.where(top & (py > 122), np.clip((1.15 - np.abs(dn + .2)) * 6, 0, 1), 0); cuff = np.where(sleeve, np.clip((np.abs(px) - 38.9) * 6, 0, 1), 0); seam = np.where(top & (py > 122), np.clip(1 - np.abs(dn - 1.15) * 7, 0, 1), 0) + np.where(sleeve, np.clip(1 - np.abs(np.abs(px) - 38.7) * 7, 0, 1), 0)
g = np.clip(blur(np.maximum(band, cuff).astype(np.float32), .8), 0, 1)[..., None]; knit = knit * (1 - g) + light[..., None] * TRIM * 1.25 * g; knit *= (1 - .5 * np.clip(seam, 0, 1))[..., None]
m = blur((top | sleeve).astype(np.float32), 1)[..., None]; t = t * (1 - m) + knit * m
legs = (yy > .555) & ((xx < .335) | (xx > .662)); j = lum(b); j = np.clip(.5 + (j - float(np.median(j[legs]))) * 1.7, .12, 1)[..., None]; fade = np.exp(-((py - 62) / 20) ** 2) * np.clip(pz / 6, 0, 1)      # indigo jeans, paler on the thighs
t = np.where(legs[..., None], j * np.array([.24, .37, .60]) * (1.05 + .55 * fade)[..., None] * (1 + .05 * np.sin((xx + yy) * n * 1.4))[..., None], t)
save(t, 'her-body', 1024)

o = arr(load('opacity_color', 'RGBA')); lash = np.concatenate([o[..., :3] * .25, np.clip(o[..., 3:] * 1.3, 0, 1)], 2); lash[:, :int(.6 * n), 3] = 0; save(lash, 'her-lashes', 512, 80)

# hair: four locks side by side, each many single hairs, dark at the root and chestnut at the tips
W, Hh = 512, 1024; rng = np.random.default_rng(5); col = np.zeros((Hh, W, 3), np.float32); alpha = np.zeros((Hh, W), np.float32); vv = np.arange(Hh) / Hh; gx = np.arange(W)[None]
for lock in range(4):
    x0 = lock * W / 4; many = 90 if lock < 3 else 50
    for i in range(many):
        x = x0 + W / 4 * (.5 + (rng.beta(1.6, 1.6) - .5) * .92); end = 1 - abs(rng.normal(0, .075)) - .01; bow = rng.normal(0, 5) * np.sin(vv * 3 + rng.random() * 6) + rng.normal(0, 7) * vv ** 2
        c = np.clip(x + bow, x0 + 2, x0 + W / 4 - 3)[:, None]; w = (rng.uniform(1.6, 3.6) * np.clip((end - vv) * 9, 0, 1) ** .6)[:, None]; m = np.clip(w - np.abs(gx - c) + .5, 0, 1); tone_ = rng.uniform(.55, 1.5)
        col = col * (1 - m[..., None]) + tone_ * m[..., None]; alpha = np.maximum(alpha, m)
core = np.clip((np.clip(1.02 - ((gx % (W // 4)) / (W / 8) - 1) ** 2 * 1.25, 0, 1) - np.clip((vv[:, None] - .62) / .30, 0, 1)) * 3, 0, 1)      # solid in the middle, stringy at the edges and tips
alpha = np.maximum(alpha, core); tip = np.clip((vv - .30) / .65, 0, 1)[:, None, None] ** 1.2; base = np.array([.052, .035, .029]) * (1 - tip) + np.array([.26, .135, .072]) * tip
far = blur(np.repeat(alpha[..., None], 3, 2), 6)[..., :1]; col = np.where(col.sum(2, keepdims=True) > .1, col, .8); tone3 = .35 + .65 * col
save(np.concatenate([np.clip((tone3 * base) ** (1 / 1.35), 0, 1), np.clip(alpha + .0, 0, 1)[..., None]], 2)[:, :, :], 'her-hair', 1024, 84)

save(arr(load('head_normal')), 'her-head-n', 1024, 88)
save(arr(load('body_normal')), 'her-body-n', 1024, 84)
sp = lum(arr(load('head_specular'))); g = np.ones((n, n, 3), np.float32)
rough = np.clip(.78 - sp * 1.5, .42, 1); rough = np.where(hair > .5, .62, rough)
g[..., 1] = np.where(eye < .05, .12, rough); g[..., 2] = 0
save(g, 'her-head-mr', 512, 84)
