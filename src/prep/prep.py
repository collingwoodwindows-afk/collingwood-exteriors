#!/usr/bin/env python3
"""Turns the raw job photos into the graded, cropped masters in src/originals (one grade for the whole site).
python3 src/prep/prep.py [id ...]      raw/ is not in the repo: it is exported from the Mac, see EXT-SYSTEM.md"""
import cv2, sys, os, numpy as np
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); RAW, OUT, W, Z = '/home/claude/ext-redesign/raw/', R + '/src/originals/', '/home/claude/collingwood-exteriors/public/work/', '/tmp/stepszip/'
def rd(p): i = cv2.imread(p); assert i is not None, p; return i
def crop(i, x0, y0, x1, y1): h, w = i.shape[:2]; return i[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]
def rot(i, deg):  # straighten, then trim the corners
    h, w = i.shape[:2]; M = cv2.getRotationMatrix2D((w / 2, h / 2), deg, 1); r = cv2.warpAffine(i, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); a = abs(np.radians(deg)); k = 1 / (np.cos(a) + max(w / h, h / w) * np.sin(a)); nw, nh = int(w * k), int(h * k); return r[(h - nh) // 2:(h + nh) // 2, (w - nw) // 2:(w + nw) // 2]
def erase(i, x0, y0, x1, y1, grow=3):  # brass house numbers off the post: only the yellow-ish digits inside the box are painted over
    h, w = i.shape[:2]; a, b, c, d = int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h); s = i[b:d, a:c].copy(); L = cv2.cvtColor(s, cv2.COLOR_BGR2LAB).astype(np.float32); base = cv2.medianBlur(s, 0 or 41 if min(s.shape[:2]) > 41 else 2 * (min(s.shape[:2]) // 2) - 1); bl = cv2.cvtColor(base, cv2.COLOR_BGR2LAB).astype(np.float32); m = ((np.abs(L - bl).max(2) > 9)).astype(np.uint8) * 255; m = cv2.dilate(m, np.ones((grow * 2 + 1,) * 2, np.uint8)); i[b:d, a:c] = cv2.inpaint(s, m, 7, cv2.INPAINT_TELEA); return i
def blur(i, x0, y0, x1, y1, k=31): h, w = i.shape[:2]; a, b, c, d = int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h); i[b:d, a:c] = cv2.GaussianBlur(i[b:d, a:c], (k, k), 0); return i
def grade(i, ev=0., warm=0., sat=.97, green=1.):
    """one grade: open shadows a little, hold the highlights, pull the phone's blue cast and its loud greens back"""
    f = i.astype(np.float32) / 255; f = np.clip(f * 2 ** ev, 0, 1); L = f @ np.float32([.114, .587, .299]); T = L + .045 * np.sin(np.pi * np.clip(L, 0, 1)) * (1 - L) - .018 * np.sin(2 * np.pi * L); f = f * (T / np.maximum(L, 1e-3))[..., None]; f[..., 2] *= 1.008 + warm; f[..., 1] *= green; f[..., 0] *= .985 - warm
    hsv = cv2.cvtColor(np.clip(f, 0, 1), cv2.COLOR_BGR2HSV); h, s = hsv[..., 0], hsv[..., 1]; g = np.exp(-((h - 95) / 34) ** 2); hsv[..., 1] = np.clip(s * (sat - .2 * g), 0, 1); hsv[..., 0] = h - 7 * g; return np.clip(cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR) * 255, 0, 255).astype(np.uint8)
def match(b, a, box, k=.6):  # nudge the BEFORE's light toward the AFTER's, measured on a bit of wall both share
    x = cv2.cvtColor(crop(b, *box), cv2.COLOR_BGR2LAB).astype(np.float32).reshape(-1, 3); y = cv2.cvtColor(crop(a, *box), cv2.COLOR_BGR2LAB).astype(np.float32).reshape(-1, 3); L = cv2.cvtColor(b, cv2.COLOR_BGR2LAB).astype(np.float32); L += (np.median(y, 0) - np.median(x, 0)) * k * np.float32([1, .9, .9]); return cv2.cvtColor(np.clip(L, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)
def save(n, i, m=2400):
    s = m / max(i.shape[:2]); i = cv2.resize(i, None, fx=s, fy=s, interpolation=cv2.INTER_AREA) if s < 1 else i; b = cv2.GaussianBlur(i, (0, 0), 1.1); i = cv2.addWeighted(i, 1.28, b, -.28, 0); cv2.imwrite(OUT + n + '.jpg', i, [1, 90, 2, 1]); print(n, i.shape[1], i.shape[0])
def pair(n, bf, af, Hn, box, wall, fix=None):
    B, A = rd(RAW + bf), rd(RAW + af); sb, sa = 1500 / max(B.shape[:2]), 1500 / max(A.shape[:2]); M = np.diag([1 / sa, 1 / sa, 1]) @ np.load(R + f'/src/prep/H-{Hn}.npy') @ np.diag([sb, sb, 1]); w = cv2.warpPerspective(B, M, (A.shape[1], A.shape[0]), flags=cv2.INTER_CUBIC)
    if fix: w, A = fix(w, A)
    w = match(w, A, wall); save(n + '-after', grade(crop(A, *box)), 2200); save(n + '-before', grade(crop(w, *box)), 2200)
def f_walk(b, a): return erase(b, .312, .32, .338, .40), erase(a, .2952, .3194, .3055, .3889)
def f_steps(b, a): return b, erase(a, .390, .1505, .4027, .173, 2)
S = {  # id: (file, crop box, straighten, grade)
 'walk-porch': (RAW + 'P0724_203014.jpg', (0, 0, 1, 1), 0, {}), 'walk-long': (RAW + 'P0724_203035.jpg', (0, .12, 1, 1), 0, {}), 'granite-warm': (RAW + 'P0722_203954.jpg', (0, .24, .93, .86), 0, {}), 'granite-close': (RAW + 'I6502.jpg', (.02, .1, .98, .82), 0, {'ev': .1}), 'river': (RAW + 'P0731_144753.jpg', (0, .02, 1, .8), 0, {}),
 'deck-wide': (W + 'deck-finished-wide.webp', (0, 0, 1, 1), 0, {'ev': .1}), 'deck-bench': (RAW + 'P0718_230822.jpg', (0, .05, 1, .98), 0, {'ev': .1}), 'deck-corner': (RAW + 'P0718_230759.jpg', (0, .1, 1, .95), 0, {}), 'porch-front': (RAW + 'I5367.jpg', (.02, .06, .93, .9), 0, {'warm': .035, 'ev': .08}), 'porch-steps': (RAW + 'I5365.jpg', (0, .06, 1, 1), 0, {}), 'porch-night': (RAW + 'I5204.jpg', (0, 0, 1, 1), 0, {'ev': .12}), 'porch-dark': (RAW + 'I5060.jpg', (0, .02, 1, 1), 0, {'ev': .45}),
 'patio-field': (W + 'patio-edge.webp', (0, .3, .74, 1), 0, {}), 'patio-done': (W + 'patio-complete.webp', (0, 0, 1, 1), 0, {'warm': .07, 'green': 1.045, 'ev': .06, 'sat': .9}), 'table': (W + 'harvest-journal-26.webp', (0, 0, 1, 1), 0, {}), 'table-nail': (W + 'harvest-journal-27.webp', (0, .2, 1, 1), 0, {}), 'table-before': (W + 'harvest-journal-1.webp', (.12, .2, .88, .96), 0, {}),
 'rail-view': (W + 'railings/rail-glass-terrace-view.webp', (0, 0, 1, 1), 0, {}), 'rail-steps': (W + 'railings/rail-picket-front-steps.webp', (0, 0, 1, 1), 0, {}), 'rail-veranda': (W + 'railings/rail-glass-veranda.webp', (0, 0, 1, 1), 0, {}), 'rail-deck': (W + 'railings/rail-deck-stair.webp', (0, 0, 1, 1), 0, {}),
 'flag-gold': (RAW + 'I4855.jpg', (0, .06, 1, .8), 0, {}), 'dock': (RAW + 'P0721_231444.jpg', (0, 0, 1, .92), 0, {}), 'base-level': (RAW + 'I6506.jpg', (.1, .16, 1, 1), 0, {}), 'stones-loose': (RAW + 'P0703_195047.jpg', (0, .06, 1, 1), 0, {}), 'granite-raw': (RAW + 'I6229.jpg', (0, 0, 1, 1), 0, {}), 'arbour': (RAW + 'I8651.jpg', (0, 0, 1, 1), 0, {}),
 # the middle of each job
 'first-stones': (RAW + 'I6497.jpg', (0, .42, 1, 1), 0, {'ev': .1}), 'porch-floor': (RAW + 'P0708_171120.jpg', (0, .47, 1, 1), 0, {'ev': .12}), 'walk-out': (RAW + 'P0720_210110.jpg', (0, .06, 1, 1), 0, {}), 'edge-ragged': (RAW + 'P0722_203926.jpg', (.1, .28, .95, 1), 0, {}), 'edge-straight': (RAW + 'P0722_203929.jpg', (.2, .24, 1, .92), 0, {}), 'edge-forms': (RAW + 'P0728_192857.jpg', (0, .05, 1, .95), 0, {}),
 'patio-start': (W + 'patio-base.webp', (0, .1, .66, 1), 0, {}), 'patio-concrete': (W + 'patio-field.webp', (0, .1, 1, 1), 0, {'warm': .02, 'green': 1.015}),
 'porch-scratch': (RAW + 'I5122.jpg', (0, 0, 1, .86), 0, {'ev': .15}), 'porch-mid': (RAW + 'I5187.jpg', (0, .08, 1, 1), 0, {}), 'porch-form': (RAW + 'I5231.jpg', (0, .1, 1, .96), 0, {}), 'porch-old': (RAW + 'I5067.jpg', (0, .06, 1, .88), 0, {'ev': .22}),
 'steps-tape': (Z + 'IMG_5901.jpeg', (0, 0, 1, 1), 0, {}), 'steps-rubble': (Z + 'IMG_6005.jpeg', (0, .1, 1, 1), 0, {}), 'steps-forms': (Z + 'IMG_6176.jpeg', (0, .1, 1, 1), 0, {}), 'steps-cured': (Z + 'IMG_6266.jpeg', (0, .1, 1, 1), 0, {'warm': .02}), 'steps-rail': (W + 'railings/rail-picket-stone-steps.webp', (0, 0, 1, 1), 0, {}),
 'deck-tub': (RAW + 'P0718_230721.jpg', (.06, .06, 1, 1), 0, {'ev': .12}), 'deck-door': (RAW + 'P0718_230732.jpg', (0, .3, 1, 1), 0, {'ev': .1}), 'deck-flash': (RAW + 'P0718_230743.jpg', (0, .1, 1, 1), 0, {}), 'deck-screen': (RAW + 'P0718_230641.jpg', (0, .04, 1, .9), 0, {'ev': .1}),
 'dock-stripped': (RAW + 'P0710_144704.jpg', (0, .12, 1, 1), 0, {}), 'dock-water': (RAW + 'P0710_144652.jpg', (0, 0, 1, .92), 0, {}), 'dock-boards': (RAW + 'P0719_204202.jpg', (0, .08, 1, .96), 0, {}), 'dock-done': (RAW + 'P0721_231432.jpg', (0, 0, 1, 1), 0, {'ev': .12}), 'dock-big': (RAW + 'P0721_231507.jpg', (0, .06, 1, 1), 0, {'ev': .1}),
 'rail-dusk': (W + 'railings/rail-glass-deck-dusk.webp', (0, 0, 1, 1), 0, {}), 'rail-porch-glass': (W + 'railings/rail-glass-porch.webp', (0, 0, 1, 1), 0, {}), 'rail-porch': (W + 'railings/rail-picket-porch.webp', (0, 0, 1, 1), 0, {})}
P = {'walk': ('I6225.jpg', 'P0724_203021.jpg', 'front', (.006, 0, .994, .875), (.62, .06, .76, .2), f_walk), 'steps': ('I5894.jpg', 'P0718_230613.jpg', 'steps', (.18, .215, .885, .84), (.3, .27, .4, .36), f_steps), 'deck': ('I6169.jpg', 'P0718_230707.jpg', 'deck', (0, .34, .93, .807), (.1, .1, .5, .25), None), 'porch': ('I4734.jpg', 'I5282.jpg', 'porch', (.04, .01, .955, .823), (.2, .15, .26, .35), None)}
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); want = sys.argv[1:]
    for k, v in P.items():
        if not want or k in want: pair(k, *v)
    for k, (f, b, d, g) in S.items():
        if want and k not in want: continue
        i = rd(f)
        if k == 'walk-porch': i = erase(i, .2225, .245, .2365, .337)
        i = crop(i, *b); i = rot(i, d) if d else i; save(k, grade(i, **g))
