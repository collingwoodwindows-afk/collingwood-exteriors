"""Fitted stone: turns a handful of seed points into flagstones with even joints and chiselled edges, as CSS polygons.
A stone is a power-diagram cell (what you get when every stone is cut to meet its neighbours), pulled in by half a joint, corners eased, edges nibbled."""
import math, random
from shapely.geometry import Polygon, box, LineString
from shapely.ops import clip_by_rect
def halfplane(poly, a, b, c):  # keep a*x + b*y <= c
    pts = list(poly.exterior.coords)[:-1]; out = []
    for i, (x, y) in enumerate(pts):
        u, v = pts[i - 1]; d, e = a * x + b * y - c, a * u + b * v - c
        if (d < 0) != (e < 0): t = e / (e - d); out.append((u + (x - u) * t, v + (y - v) * t))
        if d <= 0: out.append((x, y))
    return Polygon(out) if len(out) > 2 else None
def cells(seeds, W, H, bleed=60, top=None):
    """seeds: {id: (x, y, r)} in px; bigger r takes more ground"""
    t0 = -bleed if top is None else top - 1; B = Polygon([(-bleed, t0), (W + bleed, t0), (W + bleed, H + bleed), (-bleed, H + bleed)]); out = {}
    for k, (x, y, r) in seeds.items():
        p = B
        for j, (u, v, s) in seeds.items():
            if j == k: continue
            p = halfplane(p, 2 * (u - x), 2 * (v - y), (u * u + v * v - s * s) - (x * x + y * y - r * r))
            if p is None: raise SystemExit(f'{k} is squeezed out by {j}')
        out[k] = p
    return out
def fit(p, joint=14, ease=9): q = p.buffer(-(joint / 2 + ease), join_style=2).buffer(ease, quad_segs=3); return q
def chisel(p, rnd, amp=1.5, step=26):
    """a hammer and chisel never leaves a ruled line: small flats, each a hair off"""
    r = p.exterior; n = max(12, int(r.length / step)); pts = []; corners = list(r.coords)[:-1]
    ds = sorted(set([round(r.project(__import__('shapely').geometry.Point(c)), 2) for c in corners] + [round((i + rnd.uniform(-.32, .32)) * r.length / n % r.length, 2) for i in range(n)]))
    for d in ds:
        a = r.interpolate(d); b = r.interpolate((d + 1) % r.length); L = math.hypot(b.x - a.x, b.y - a.y) or 1; k = rnd.uniform(-amp, amp * .7); pts.append((a.x + (b.y - a.y) / L * k, a.y - (b.x - a.x) / L * k))
    return pts
def css(pts, bx):  # polygon in % of its own box
    x0, y0, x1, y1 = bx; return 'polygon(' + ','.join(f'{(x - x0) / (x1 - x0) * 100:.2f}% {(y - y0) / (y1 - y0) * 100:.2f}%' for x, y in pts) + ')'
def field(seeds, W, H, joint=14, seed=3, bleed=60, amp=1.5, ease=9, top=None, step=36):
    """-> {id: {box: (left, top, width, height) in % of the field, clip: polygon}}"""
    rnd = random.Random(seed); out = {}
    for k, c in cells(seeds, W, H, bleed, top).items():
        q = fit(c, joint, ease); pts = chisel(q, rnd, amp, step); xs, ys = [p[0] for p in pts], [p[1] for p in pts]; b = (max(min(xs), -bleed), max(min(ys), -bleed), min(max(xs), W + bleed), min(max(ys), H + bleed))
        # stones that run off the field stop at its edge
        b = (max(b[0], -2), max(b[1], -2), min(b[2], W + 2), min(b[3], H + 2)); out[k] = {'box': (b[0] / W * 100, b[1] / H * 100, (b[2] - b[0]) / W * 100, (b[3] - b[1]) / H * 100), 'clip': css(pts, b), 'at': ((q.intersection(box(b[0], b[1], b[2], b[3])).centroid.x - b[0]) / (b[2] - b[0]) * 100, (q.intersection(box(b[0], b[1], b[2], b[3])).centroid.y - b[1]) / (b[3] - b[1]) * 100), 'c': (c.centroid.x, c.centroid.y), 'area': c.area}
    return out
