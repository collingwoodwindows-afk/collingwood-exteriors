#!/usr/bin/env python3
"""Real materials as seamless tiles: the stone chip from under the walk, and the face of one of its granite stones, darkened for text to sit on.
python3 src/prep/tex.py     reads /home/claude/ext-redesign/raw, writes src/originals/tex-*.png"""
import cv2, numpy as np, os
RAW = '/home/claude/ext-redesign/raw/'; OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/originals/'; rng = np.random.default_rng(4)
def quilt(src, size, bs=72, ov=22, tries=260):
    """image quilting on a torus, so the tile repeats without a seam"""
    H, W = src.shape[:2]; st = bs - ov; n = size // st; size = n * st; out = np.zeros((size, size, 3), np.float32); done = np.zeros((size, size), bool); s = src.astype(np.float32)
    def idx(a): return np.arange(a, a + bs) % size
    for r in range(n):
        for c in range(n):
            yy, xx = idx(r * st), idx(c * st); cur = out[np.ix_(yy, xx)]; m = done[np.ix_(yy, xx)]; best = None; be = 1e18
            for _ in range(tries):
                y, x = rng.integers(0, H - bs), rng.integers(0, W - bs); p = s[y:y + bs, x:x + bs]; e = ((p - cur) ** 2).sum(2)[m].sum() if m.any() else 0
                if e < be: be, best = e, p
                if not m.any(): break
            E = ((best - cur) ** 2).sum(2); mask = np.ones((bs, bs), np.float32)
            def cut(E, axis):  # cheapest path through the overlap
                D = E if axis == 0 else E.T; L = D.shape[0]; C = D.copy()
                for i in range(1, L):
                    a = C[i - 1]; C[i] += np.minimum(a, np.minimum(np.r_[1e18, a[:-1]], np.r_[a[1:], 1e18]))
                j = int(C[-1].argmin()); path = [j]
                for i in range(L - 2, -1, -1):
                    lo, hi = max(0, j - 1), min(D.shape[1], j + 2); j = lo + int(C[i, lo:hi].argmin()); path.append(j)
                return path[::-1]
            if m[bs // 2, :ov].all():
                for i, j in enumerate(cut(E[:, :ov], 0)): mask[i, :j] = 0
            if m[:ov, bs // 2].all():
                for i, j in enumerate(cut(E[:ov, :], 1)): mask[:j, i] = 0
            if m[bs // 2, -ov:].all():
                for i, j in enumerate(cut(E[:, -ov:], 0)): mask[i, bs - ov + j:] = 0
            if m[-ov:, bs // 2].all():
                for i, j in enumerate(cut(E[-ov:, :], 1)): mask[bs - ov + j:, i] = 0
            mask[~m] = 1; mk = cv2.GaussianBlur(mask, (0, 0), 1.0); mk[~m] = 1; mk = mk[..., None]
            out[np.ix_(yy, xx)] = cur * (1 - mk) + best * mk; done[np.ix_(yy, xx)] = True
    return np.clip(out, 0, 255).astype(np.uint8)
def flat(i, k=60): f = i.astype(np.float32); b = cv2.GaussianBlur(f, (0, 0), k); return np.clip(f - b + b.mean((0, 1)), 0, 255).astype(np.uint8)
if __name__ == '__main__':
    g = cv2.imread(RAW + 'I6506.jpg'); a = flat(g[1200:1390, 1150:1480]); t = quilt(a, 500); cv2.imwrite(OUT + 'tex-chip.png', t); print('chip', t.shape, t.mean((0, 1)))
    s = cv2.imread(RAW + 'I6502.jpg'); a = flat(s[1500:2350, 1180:1950], 90); a = cv2.resize(a, None, fx=.62, fy=.62, interpolation=cv2.INTER_AREA); t = quilt(a, 700, 110, 36); cv2.imwrite(OUT + 'tex-granite.png', t); print('granite', t.shape, t.mean((0, 1)))
    W = '/home/claude/collingwood-exteriors/public/work/'
    def tone(t, lo, hi, target, k):  # pull a tile toward one colour and flatten its contrast
        f = t.astype(np.float32); m = f.mean((0, 1)); return np.clip((f - m) * k + np.float32(target), 0, 255).astype(np.uint8)
    p = cv2.imread(RAW + 'I6231.jpg'); a = flat(p[700:1500, 700:1900], 80); a = cv2.resize(a, None, fx=.7, fy=.7, interpolation=cv2.INTER_AREA); t = quilt(a, 700, 120, 40); cv2.imwrite(OUT + 'tex-pale.png', tone(t, 0, 0, (229, 233, 234), .15)); print('pale', t.mean((0, 1)))
    g = cv2.imread(RAW + 'P0731_144753.jpg'); a = flat(g[2000:2900, 1300:2150], 90); a = cv2.resize(a, None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA); cv2.imwrite(OUT + 'tex-gravel.png', quilt(a, 600, 120, 40))
    g = cv2.imread(W + 'patio-complete.webp'); a = flat(g[1500:1900, 1900:2540], 60); cv2.imwrite(OUT + 'tex-soil.png', quilt(a, 500, 100, 34)); print('soil', a.mean((0, 1)))
    g = cv2.imread(RAW + 'P0722_203926.jpg'); a = flat(g[1780:2200, 40:560], 60); cv2.imwrite(OUT + 'tex-sand.png', quilt(a, 500, 100, 34)); print('sand', a.mean((0, 1)))
    g = cv2.imread(RAW + 'I6225.jpg'); a = flat(g[1750:2200, 900:2300], 80); a = cv2.resize(a, None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA); cv2.imwrite(OUT + 'tex-grass.png', quilt(a, 420, 90, 30))
