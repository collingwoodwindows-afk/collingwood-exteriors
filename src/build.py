#!/usr/bin/env python3
"""Collingwood Exteriors: builds every page from content.py, harvest.py, stones.py, site.css, site.js and photos.json.
python3 src/build.py            review link (noindex)
python3 src/build.py --live     drops the noindex, for launch. Set URL first: the domain isn't bought yet"""
import os, sys, re, json, html, hashlib, random
S = os.path.dirname(os.path.abspath(__file__)); PUB = os.path.join(os.path.dirname(S), 'public'); A = PUB + '/a/'; os.makedirs(A, exist_ok=True); sys.path.insert(0, S)
from content import *; import stones, harvest
LIVE = '--live' in sys.argv; URL = 'https://collingwood-exteriors-review.web.app'; e = html.escape; PH = json.load(open(S + '/photos.json')); used = set()
SMS = 'sms:+17052206574?&amp;body=Hi%2C%20I%27d%20like%20to%20ask%20about%20'
def asset(name, data):
    if isinstance(data, str): data = data.encode()
    b, x = name.rsplit('.', 1); n = f'{b}.{hashlib.md5(data).hexdigest()[:8]}.{x}'; open(A + n, 'wb').write(data); used.add(n); return '/a/' + n
av = lambda u: u.replace('.webp', '.avif')
def use(pid): L = PH[pid]; used.update(os.path.basename(x[1]) for x in L[:2]); used.update(os.path.basename(av(x[1])) for x in L if not pid.startswith('tex-')); return L
mid = lambda pid: (lambda L: L[min(1, len(L) - 1)][1])(use(pid))  # the bigger of the two webp sizes
def img(pid, alt='', sizes='100vw', lazy=True, cls='', pos=''):
    L = use(pid); b = L[-1]; m = L[min(1, len(L) - 1)]; sa = ', '.join(f'{av(x[1])} {x[0]}w' for x in L); ss = ', '.join(f'{x[1]} {x[0]}w' for x in L[:2]); st = f' style="object-position:{pos}"' if pos else ''
    return f'<picture><source type="image/avif" srcset="{sa}" sizes="{sizes}"><img src="{m[1]}" srcset="{ss}" sizes="{sizes}" width="{b[0]}" height="{b[2]}" alt="{e(alt)}"{" loading=lazy" if lazy else " fetchpriority=high"} decoding="async"{f" class={cls}" if cls else ""}{st}></picture>'
tex = lambda k: use('tex-' + k)[0][1]
# ---------- fitted stone ----------
def field(name, desk, phone, faces, inner='', cls='', DW=1440, DH=740, PW=390, PH_=700, top=0):
    """faces: {id: (html, href or None, label)}; desk and phone: {id: (x, y, r)}. Every stone is cut to meet the ones beside it"""
    D = stones.field(desk, DW, DH, 15, seed=sum(map(ord, name)), top=top); M = stones.field(phone, PW, PH_, 9, seed=sum(map(ord, name)) + 1, top=top, amp=.9, ease=6, step=30); o = ''; cx, cy = D[next(iter(desk))]['c']
    for n, (k, (face, href, label)) in enumerate(faces.items()):
        def bx(F, p):
            if k not in F: return '--d:none;' if p == 's' else '--md:none;'
            l, t, w, h = F[k]['box']; return f'--{p}l:{l:.2f}%;--{p}t:{t:.2f}%;--{p}w:{w:.2f}%;--{p}h:{h:.2f}%;--{"c" if p == "s" else "mc"}:{F[k]["clip"]};--{p}x:{F[k]["at"][0]:.0f}%;--{p}y:{F[k]["at"][1]:.0f}%;'
        dx, dy = (D[k]['c'][0] - cx, D[k]['c'][1] - cy) if k in D else (0, 0); q = (dx * dx + dy * dy) ** .5 or 1; r = random.Random(name + k); st = bx(D, 's') + bx(M, 'm') + (f'--x:{dx / q * 44:.0f}px;--y:{dy / q * 30:.0f}px;--r:{r.uniform(-3, 3):.1f}deg;--o:{min(.34, q / 2600):.2f}s' if n else '--x:0;--y:0;--r:0deg;--o:0s')
        tag = 'a' if href else 'div'; lab = f'<span class="lb">{label}</span>' if label else ''
        o += f'<{tag} class="st{" slab" if not n and not href and "slab" in cls else ""}"{f""" href="{href}\"""" if href else ""} style="{st}"><span class="fc">{face}{lab}</span></{tag}>'
    return f'<div class="field {cls}">{o}{inner}</div>'
class Laid:
    """Courses of stone down a page. Each joint is one slanted line that the stone above and the stones below share."""
    A = [.42, -.5, .3, -.34, .55, -.42, .36, -.3, .48, -.52]
    def __init__(s, seed): s.r = random.Random(seed); s.d = 0; s.m = 0
    def edge(s, n, y0, y1, half, up, amp):  # points left to right; y0/y1 in vw at each end
        pts = []
        for i in range(n + 1):
            u = min(1, max(0, (i + (s.r.uniform(-.3, .3) if 0 < i < n else 0)) / n)); v = y0 + (y1 - y0) * u; j = s.r.uniform(-amp, amp * .6); px = 30 + half + j if up else 30 + half - j
            pts.append((u, f'calc({px:.1f}px {"+" if v >= 0 else "-"} {abs(v):.3f}vw)' if up else f'calc(100% - {px:.1f}px {"+" if v >= 0 else "-"} {abs(v):.3f}vw)'))
        return pts
    def clip(s, a, b, k, half, phone=False, last=False, first=False):
        """stone covering fractions a..b of the row whose top joint is number k"""
        f = 3.2 if phone else 1; t, d = s.A[k % 10] * f, s.A[(k + 1) % 10] * f; at = lambda c, x: c * (2 * x - 1); w = b - a; n = max(5, round(w * (7 if phone else 15))); amp = 1 if phone else 1.5
        T = [(u, '0px') for u in (0, 1)] if first else s.edge(n, at(t, a), at(t, b), half, True, amp); B = [(u, '100%') for u in (0, 1)] if last else s.edge(n, at(d, a), at(d, b), half, False, amp); v = 9
        def side(left):  # the upright joint at an inside edge, leaning by v px
            o = []
            for u in (.0, .22, .47, .74, 1.):
                lean = v * (2 * u - 1); j = s.r.uniform(-1.3, .8); x = 30 + half + lean + j if left else 30 + half - lean + j; o.append((u, f'{x:.1f}px' if left else f'calc(100% - {x:.1f}px)'))
            return o
        L = side(True) if a > 0 else [(0, '0px'), (1, '0px')]; R = side(False) if b < 1 else [(0, '100%'), (1, '100%')]; p = []
        for i, (u, y) in enumerate(T): p.append((L[0][1] if i == 0 else R[0][1] if i == len(T) - 1 else f'{u * 100:.1f}%', y))
        p += [(x, f'{u * 100:.0f}%') for u, x in R[1:-1]]
        for i, (u, y) in enumerate(reversed(B)): p.append((R[-1][1] if i == 0 else L[-1][1] if i == len(B) - 1 else f'{u * 100:.1f}%', y))
        p += [(x, f'{u * 100:.0f}%') for u, x in reversed(L[1:-1])]; return 'polygon(' + ','.join(f'{x} {y}' for x, y in p) + ')'
    def row(s, *kids, cols=None, cls='', id='', first=False, last=False, attrs=''):
        """kids: (kind, html). kind: slab, pale, pic or bare"""
        cols = cols or [1] * len(kids); tot = sum(cols); x = 0; o = ''
        for i, (kind, h) in enumerate(kids):
            a, x = x / tot, x + cols[i]; b = x / tot; st = f'--c:{s.clip(a, b, s.d, 7, last=last, first=first)};--mc:{s.clip(0, 1, s.m, 4.5, True, last=last and i == len(kids) - 1, first=first and not i)}'; s.m += 1
            o += f'<div class="s {kind}{" lx" if a > 0 else ""}{" rx" if b < 1 else ""}" style="{st}"><div class="fc">{h}</div></div>'
        s.d += 1; return f'<section class="row {cls}"{f""" id="{id}\"""" if id else ""}{attrs} style="--cols:{" ".join(f"minmax(0,{c}fr)" for c in cols)}">{o}</section>'
# ---------- shell ----------
FONT = asset('geologica.woff2', open(S + '/fonts/geologica.woff2', 'rb').read())
def mincss(c): c = re.sub(r'/\*[\s\S]*?\*/', '', c); c = re.sub(r'\s+', ' ', c); c = re.sub(r'\s*([{};,>])\s*', r'\1', c); c = re.sub(r':\s+', ':', c); return c.replace(';}', '}').strip()
CSS = open(S + '/site.css').read().replace('__FONT__', FONT)
for k in ('chip', 'granite', 'face', 'pale', 'gravel', 'soil', 'sand', 'grass'): CSS = CSS.replace(f'__{k.upper()}__', tex(k))
CSS = mincss(CSS); JS = asset('site.js', open(S + '/site.js').read()); LOGO = open(S + '/brand/logo.svg').read()
ORG = {"@type": "HomeAndConstructionBusiness", "@id": URL + "/#business", "name": NAME, "url": URL + "/", "logo": URL + "/brand/icon-512.png", "image": URL + "/brand/share.jpg", "telephone": "+1-705-220-6574", "email": MAIL, "address": {"@type": "PostalAddress", "addressLocality": "Collingwood", "addressRegion": "ON", "addressCountry": "CA"}, "areaServed": [{"@type": "City", "name": t} for t in TOWNS]}
def head(title, desc, path, og='share', ld=(), pre='', bc=None, robots=False):
    ld = list(ld); t, d = e(title), e(desc)
    if bc: ld.append({"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": URL + p} for i, (n, p) in enumerate(bc)]})
    j = ''.join(f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", **x}, ensure_ascii=False)}</script>' for x in ld)
    return f'''<!DOCTYPE html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t}</title><meta name="description" content="{d}"><link rel="canonical" href="{URL}{path}">{'' if LIVE and not robots else '<meta name="robots" content="noindex">'}<meta name="theme-color" content="#1F201D"><meta name="format-detection" content="telephone=no">
<link rel="icon" type="image/svg+xml" href="/brand/icon.svg"><link rel="icon" sizes="32x32" href="/brand/icon-32.png"><link rel="apple-touch-icon" href="/brand/icon-180.png">
<link rel="preload" as="font" type="font/woff2" href="{FONT}" crossorigin>{pre}
<script>document.documentElement.classList.add('js')</script><style>{CSS}</style>
<meta property="og:type" content="website"><meta property="og:locale" content="en_CA"><meta property="og:site_name" content="{NAME}"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{URL}{path}"><meta property="og:image" content="{URL}/brand/{og}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
{j}<script type="speculationrules">{{"prerender":[{{"where":{{"and":[{{"href_matches":"/*"}},{{"not":{{"href_matches":"/*.*"}}}}]}},"eagerness":"moderate"}}]}}</script></head>'''
PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
def nav(cur=''):
    c = lambda k: ' aria-current="page"' if k == cur else ''; L = [('projects', '/projects/', 'Jobs')] + [(k, f'/services/{k}/', SERVICES[k]['nav']) for k in SVC_ORDER] + [('about', '/about/', 'About')]
    return f'''<a class="skip" href="#main">Skip to the page</a><header class="nav" id="nav"><div class="nav-in"><a class="brand" href="/" aria-label="Collingwood Exteriors, home">{LOGO}</a><nav class="links" aria-label="Main">{''.join(f'<a href="{u}"{c(k)}>{n}</a>' for k, u, n in L)}</nav><a class="nav-tel" href="{TELH}">{TEL}</a><a class="nav-call" href="{TELH}" aria-label="Call {TEL}">{PHONE}</a><a class="btn sm" href="#ask">Have us out</a><button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="sheet"><i></i><i></i></button></div></header>
<div class="sheet" id="sheet">{''.join(f'<a href="{u}"{c(k)}>{n if k in ("projects", "about") else SERVICES[k]["name"]}</a>' for k, u, n in L)}<div class="sheet-c"><a class="btn" href="{TELH}">Call {TEL}</a><a class="btn line" href="{SMS}">Text us</a></div></div>'''
_n = [0]
def fld(lab, nm, attrs, err=''): _n[0] += 1; i = f'f{_n[0]}'; er = f'<div class="err" id="{i}e">{err}</div>' if err else ''; return f'<div><label for="{i}">{lab}</label><input id="{i}" name="{nm}" {attrs}>{er}</div>'
def ask(P, pick=None, h2='Show us the spot.', say="Tell us what you've got and what you'd like instead. We come out, measure, and put a price in writing."):
    picks = ''.join(f'<label><input type="checkbox" name="job" value="{SERVICES[k]["pick"]}"{" checked" if SERVICES[k]["pick"] == pick else ""}><span>{SERVICES[k]["pick"]}</span></label>' for k in SVC_ORDER) + '<label><input type="checkbox" name="job" value="Not sure yet"><span>Not sure yet</span></label>'; _n[0] += 1
    return P.row(('slab ask', f'''<div class="ask-in"><div class="ask-t"><h2>{h2}</h2><p>{say}</p><p class="reach"><a href="{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a></p><p class="sm-p">A photo helps more than anything. <a href="{SMS}">Text us one</a> from where you're standing.</p></div>
<form data-ask novalidate><div class="two">{fld('First name', 'name', 'autocomplete="given-name" required', "We'll need a name")}{fld('Phone', 'phone', 'type="tel" inputmode="tel" autocomplete="tel-national" required', 'Ten digits, area code first')}</div>{fld('Town', 'town', 'autocomplete="address-level2" required', 'So we know how far the truck is going')}<div role="group" aria-label="What is it?"><span class="lab">What is it?</span><div class="picks">{picks}</div></div><div><label for="f{_n[0]}n">What's there now, and what would you like? <i>Optional</i></label><textarea id="f{_n[0]}n" name="notes" rows="3"></textarea></div><button class="btn" type="submit">Write my message</button><p class="fine">This writes the message for you. You check it and press send, so nothing goes anywhere until you do.</p><div class="sent" tabindex="-1" hidden><h3>Ready to send.</h3><p>Your message should be open now. If it isn't, use one of these.</p><div class="acts"><a class="btn" data-sms href="#">Send it as a text</a><a class="btn line" data-mail href="#">Send it as an email</a><button class="btn line" type="button" data-copy>Copy it</button></div></div></form></div>'''), id='ask', last=True)
def foot(P): return f'''<footer class="foot"><div class="foot-in"><div class="foot-a"><a class="brand" href="/" aria-label="Collingwood Exteriors, home">{LOGO}</a><p>Mike and Sam Cullen, father and son. Stone, steps, decks, railings and light, around Collingwood and Barrie.</p></div><nav aria-label="Services">{''.join(f'<a href="/services/{k}/">{SERVICES[k]["name"]}</a>' for k in SVC_ORDER)}</nav><nav aria-label="Jobs">{''.join(f'<a href="/projects/{k}/">{JOBS[k]["name"]}</a>' for k in JOB_ORDER)}<a href="/projects/harvest-table/">Harvest table</a></nav><div><a href="{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a><a href="/about/">About</a><a href="/privacy/">Privacy</a></div></div><p class="foot-b">© 2026 Collingwood Exteriors. {', '.join(TOWNS[:-1])} and {TOWNS[-1]}.</p></footer><div class="mbar" id="mbar"><a href="{TELH}">Call</a><a href="{SMS}">Text</a><a class="btn" href="#ask">Have us out</a></div><script src="{JS}" defer></script></body></html>'''
def write(path, s): p = PUB + path + ('index.html' if path.endswith('/') else ''); os.makedirs(os.path.dirname(p), exist_ok=True); s = re.sub(r'>\s*\n\s*<', '><', s); open(p, 'w').write(s)
def preload(pid, sizes, media=''): L = use(pid); return f'<link rel="preload" as="image" type="image/avif" imagesrcset="{", ".join(f"{av(x[1])} {x[0]}w" for x in L)}" imagesizes="{sizes}"{f" media={chr(34)}{media}{chr(34)}" if media else ""} fetchpriority="high">'
faqs = lambda qa: ''.join(f'<details class="qa"><summary>{e(q, quote=False)}<i></i></summary><p>{e(a, quote=False)}</p></details>' for q, a in qa)
faqld = lambda qa: {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in qa]}
HS = '(max-width:900px) 70vw, 44vw'
def pic(pid, alt, pos='', lazy=True, sizes=HS): return img(pid, alt, sizes, lazy, pos=pos)
def pair(j, big=False):
    """before and after, taken from the same spot. The joint between them is the handle"""
    p = j['pair']; k = p[0]; sz = '(max-width:900px) 100vw, ' + ('100vw' if big else '62vw')
    return f'''<figure class="pair" data-pair role="slider" tabindex="0" aria-label="{e(p[3])}. Move left for after, right for before" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">{img(k + '-before', 'Before: ' + p[3], sz)}<div class="aft">{img(k + '-after', 'After: ' + p[3], sz)}</div><i class="jn"></i><i class="gr"></i><figcaption><span>Before, {p[1]}</span><span>After, {p[2]}</span></figcaption></figure>'''
# ---------- what is under it ----------
def cores(): return '''<div class="cores" role="img" aria-label="Two slices through the ground, drawn to scale. Before: lawn over twelve to fourteen inches of topsoil, over sand. After: two inches of granite, two to three inches of stone chip, packed gravel, then the same sand.">
<div class="core"><b>What we found</b><div class="cut"><i class="l grass" style="--n:.8"></i><i class="l soil" style="--n:13"><em>Topsoil, 12 to 14 inches of it</em></i><i class="l sand" style="--n:4"></i></div></div>
<div class="core"><b>What's there now</b><div class="cut"><i class="l gran" style="--n:2"></i><i class="l chip" style="--n:2.5"></i><i class="l grav" style="--n:9.3"></i><i class="l sand" style="--n:4"></i></div></div>
<ol class="tags"><li style="--n:1"><b>Granite</b><span>2 inches</span></li><li style="--n:3.25"><b>Stone chip</b><span>2 to 3 inches</span></li><li style="--n:9.1"><b>Gravel</b><span>packed in layers, all the way down to solid ground</span></li><li style="--n:15.8"><b>Sand</b><span>never been moved</span></li></ol></div>'''
# ---------- home ----------
HOME_D = {'A': (285, 262, 400), 'B': (935, 150, 262), 'C': (1335, 120, 140), 'D': (800, 575, 190), 'E': (1245, 545, 262), 'F': (70, 812, 130), 'G': (400, 812, 176), 'H': (985, 775, 104)}
HOME_M = {'A': (165, 150, 300), 'B': (270, 520, 118), 'D': (60, 480, 62), 'E': (90, 640, 100), 'G': (330, 690, 70)}
def home():
    P = Laid('home'); J = JOBS; w = J['granite-walk']
    faces = {'A': ('', None, None), 'B': (pic('walk-porch', w['photo'][1], '50% 40%', False), '/projects/granite-walk/', 'Granite walk'), 'C': (pic('steps-after', 'New concrete front steps with black railings', '46% 60%', False, '(max-width:900px) 1px, 26vw'), '/projects/front-steps/', 'Front steps'), 'D': (pic('granite-close', 'Fitted granite, close up', '50% 40%', False, '(max-width:900px) 40vw, 32vw'), '/services/natural-stone/', 'Stone'), 'E': (pic('deck-wide', J['back-deck']['photo'][1], '60% 60%', False), '/projects/back-deck/', 'Back deck'), 'F': (pic('table', TABLE['photo'][1], '60% 60%', False, '(max-width:900px) 1px, 24vw'), '/projects/harvest-table/', 'Harvest table'), 'G': (pic('porch-front', J['stone-porch']['photo'][1], '50% 60%', False, '(max-width:900px) 50vw, 32vw'), '/projects/stone-porch/', 'Stone porch'), 'H': (pic('river', 'River stone along the granite walk', '40% 50%', False, '(max-width:900px) 1px, 24vw'), '/projects/granite-walk/', '')}
    t = f'''<div class="ft"><h1><span class="what">Stonework, steps, decks and railings around Collingwood</span> <span class="big">Cut<br> to fit.</span></h1><p>Granite walks, front steps, porches, decks and railings. See how they went, from the first shovel to the last stone.</p><div class="acts"><a class="btn" href="#ask">Have us out<span class="dk">&nbsp;to look</span></a><a class="btn line" href="{TELH}">{TEL}</a></div></div>'''
    s = head('Collingwood Exteriors | Stonework, Steps, Decks & Railings', 'Granite walks, front steps, stone porches, decks and railings around Collingwood, The Blue Mountains and Barrie. See real jobs from the first shovel to the last stone.', '/', ld=[{**ORG, "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Services", "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": SERVICES[k]['name'], "url": f'{URL}/services/{k}/'}} for k in SVC_ORDER]}}], pre=preload('walk-porch', HS))
    s += f'<body class="home">{nav()}<main id="main">{field("home", HOME_D, HOME_M, faces, t, "hf slab")}'
    st = [('14 May', 'Lawn to the door.', 'A few flat stones in the grass, and a laser on a tripod.', 'walk-before'), ('June', 'Dig until it stops being topsoil.', 'That took twelve to fourteen inches. Gravel went back in and got packed down in layers, then stone chip, screeded flat.', 'base-level'), ('22 June to 22 July', 'Cut every side of every stone.', "Granite won't chip to a line, so each one went through a wet saw. Three special blades, and part of a fourth.", 'stones-loose'), ('24 July', 'River stone down the sides.', 'A week later a concrete edge went in under it, where nobody will ever see it.', 'river')]
    s += f'''<section class="laid" id="walk" data-laid>{P.row(('pale lt', f"""<h2>Lawn in May. Granite by July.</h2><ol class="when">{''.join(f'<li data-k="{i}"{" class=on" if not i else ""}><b>{a}</b><div><h3>{b}</h3><p>{c}</p></div></li>' for i, (a, b, c, _) in enumerate(st))}</ol><a class="go" href="/projects/granite-walk/">See the whole job</a>"""), ('pic scene', f"""{img('walk-before', 'The front of the house before: lawn right up to the porch', '(max-width:900px) 100vw, 64vw')}{img('walk-after', 'The same spot after: a granite walk with river stone along it', '(max-width:900px) 100vw, 64vw', cls='af')}<canvas aria-hidden="true"></canvas><span class="date" aria-hidden="true">14 May</span>"""), cols=[37, 63], cls='laid-in')}</section>'''
    s += P.row(('slab core-row', f'''<div class="cx"><div><h2>The part you don't see.</h2><p>This house had been filled in with topsoil after it was built. Stone laid over topsoil sinks wherever the topsoil does. So before a single piece of granite went down, all of it came out.</p><p>What's under your place might be nothing like it. That's why we look first.</p><a class="go" href="/services/natural-stone/">Stone walks and patios</a></div>{cores()}</div>'''))
    for i, k in enumerate(['front-steps', 'back-deck', 'stone-porch']):
        j = J[k]; tx = ('pale jt', f'<h2>{j["h1"]}</h2><p>{ {"front-steps": "One rise on the old steps was over ten inches. The flagstone came off, the concrete under it was cut for grip, and new steps went on top. Seven and a half inches up, every one.", "back-deck": "The boards were rotten because nothing kept the rain out where the deck met the house. The columns were sound, so they stayed. Everything above them is new, starting with the flashing.", "stone-porch": "The posts stayed. Stone went up around them, then along the front, then three black stone treads up to the door. June to November."}[k]}</p><p class="wh">{j["place"]}, {j["when"]}</p><a class="go" href="/projects/{k}/">See how it went</a>'); pc = ('pic', pair(j)); s += P.row(*((pc, tx) if i % 2 == 0 else (tx, pc)), cols=[62, 38] if i % 2 == 0 else [38, 62], cls='job')
    F2 = {'a': (300, 200, 210), 'b': (800, 170, 190), 'c': (1240, 210, 200), 'd': (210, 610, 200), 'e': (700, 600, 220), 'f': (1190, 640, 215)}; M2 = {'a': (110, 90, 100), 'b': (300, 130, 90), 'c': (100, 330, 105), 'd': (300, 380, 95), 'e': (110, 580, 100), 'f': (305, 620, 95)}
    ph = {'natural-stone': ('granite-warm', '50% 60%'), 'steps-porches': ('porch-steps', '50% 60%'), 'custom-decks': ('deck-bench', '50% 40%'), 'railings': ('steps-rail', '45% 50%'), 'landscape-lighting': ('porch-night', '50% 50%'), 'outdoor-tables': ('table-nail', '50% 50%')}
    s += P.row(('bare', f'<h2 class="sr">What we build</h2>{field("svc", F2, M2, {x: (pic(ph[k][0], "", ph[k][1], True, "(max-width:900px) 60vw, 38vw"), f"/services/{k}/", SERVICES[k]["name"]) for x, k in zip("abcdef", SVC_ORDER)}, cls="svcs", DH=820, PH_=760, top=None)}'), cls='svc-row')
    s += ask(P) + '</main>' + foot(P); write('/', s)
# ---------- jobs ----------
def crumb(*L): return '' if len(L) < 2 else '<nav class="crumb" aria-label="Breadcrumb">' + '<span>/</span>'.join(f'<a href="{u}">{n}</a>' for n, u in L) + '</nav>'
SUB_D = {'A': (330, 210, 400), 'B': (1050, 190, 270), 'C': (890, 560, 120), 'D': (1290, 580, 170), 'E': (420, 730, 40)}; SUB_M = {'A': (165, 120, 290), 'B': (240, 470, 150), 'C': (60, 560, 60), 'D': (320, 640, 60)}
def subhero(name, v, crumbs, extra=''):
    ph = [v['photo'][0]] + v['field']; al = [v['photo'][1]] + [''] * 5; D = {k: x for k, x in SUB_D.items() if k != 'E'}; M = dict(SUB_M)
    # each page gets its own cut: the same quarry, a different wall
    r = random.Random(name); D = {k: (x + (r.uniform(-46, 46) if k != 'A' else r.uniform(-10, 30)), y + (r.uniform(-34, 34) if k != 'A' else 0), q + (r.uniform(-16, 16) if k != 'A' else 0)) for k, (x, y, q) in D.items()}
    f = {'A': ('', None, None)}
    for k, p, a in zip('BCD', ph, al): f[k] = (pic(p, a, v['photo'][2] if k == 'B' else '', False, HS if k == 'B' else '(max-width:900px) 40vw, 30vw'), None, None)
    D = {k: D[k] for k in f}; M = {k: M[k] for k in f}
    return field('sub-' + name, D, M, f, f'''<div class="ft">{crumb(*crumbs)}<h1><span class="what">{v['what']}</span> <span class="big">{v['h1']}</span></h1><p>{v['lede']}</p>{extra}</div>''', 'hf sub slab', DH=620, PH_=640)
def figs(ps, shape): sz = {'wide': '(max-width:900px) 100vw, 100vw', 'two': '(max-width:900px) 100vw, 50vw', 'three': '(max-width:900px) 100vw, 34vw'}[shape]; return [('pic ph ' + shape, f'<figure>{img(p, a, sz)}<figcaption>{c}</figcaption></figure>') for p, a, c in ps]
def job(k):
    j = JOBS[k]; P = Laid(k); path = f'/projects/{k}/'; i = JOB_ORDER.index(k); nx = [JOB_ORDER[(i + 1) % 6], JOB_ORDER[(i + 2) % 6]]
    ld = [{"@type": "Article", "headline": j['name'] + ', ' + j['place'], "description": j['desc'], "image": URL + mid(j['photo'][0]), "url": URL + path, "author": {"@type": "Organization", "name": NAME}, "publisher": {"@id": URL + "/#business"}, "mainEntityOfPage": URL + path}]
    s = head(j['title'], j['desc'], path, og=f'share-{k}', ld=ld, bc=[(NAME, '/'), ('Jobs', '/projects/'), (j['name'], path)], pre=preload(j['photo'][0], HS)) + f'<body class="jobp">{nav("projects")}<main id="main">{subhero(k, j, [("Home", "/"), ("Jobs", "/projects/")])}'
    late = j['steps'][0][4] == 'pair'  # no other photo of the start: the before and after stands in for it
    if j['pair'] and not late: s += P.row(('pic', pair(j, True)), cls='bigpair')
    fx = ('slab facts', '<h2 class="sr">The facts</h2><dl>' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in j['facts']) + '</dl>')
    for n, (when, h, ps, pics, shape) in enumerate(j['steps']):
        t = ('pale jt', f'<p class="wh">{when}</p><h2>{h}</h2>' + ''.join(f'<p>{p}</p>' for p in ps)); F = figs(pics, shape) if pics else []
        if n == 0: s += P.row(t, fx, cols=[60, 40], cls='tx')
        if shape == 'pair': s += P.row(('pic', pair(j, True)), cls='bigpair')
        elif shape == 'wide': s += (P.row(F[0], cls='wide') if n == 0 else P.row(*((F[0], t) if n % 2 else (t, F[0])), cols=[60, 40] if n % 2 else [40, 60], cls='job'))
        else:
            if n: s += P.row(t, cls='tx1')
            s += P.row(*F, cols=[1] * len(F) if shape != 'three' else [10, 13, 15], cls='phs')
    s += P.row(*[('pic nxt', f'<a href="/projects/{x}/">{img(JOBS[x]["photo"][0], "", "(max-width:900px) 100vw, 50vw", pos=JOBS[x]["photo"][2])}<span class="lb"><b>{JOBS[x]["name"]}</b>{JOBS[x]["place"]}, {JOBS[x]["when"]}</span></a>') for x in nx], cls='nx') + ask(P, SERVICES[j['svc']]['pick']) + '</main>' + foot(P); write(path, s)
def jobs():
    P = Laid('jobs'); path = '/projects/'; v = dict(photo=('walk-long', 'Granite walk running out from a timber porch', '50% 60%'), field=['porch-mid', 'dock-boards'], what='Stone, steps, porches, decks and docks', h1='The messy middle too.', lede='Six jobs and a table, with the dates on. What was there, what went wrong, what went under it, and how it came out.')
    s = head('Jobs, Start to Finish | Collingwood Exteriors', 'Granite walks, front steps, a back deck, a stone porch and marina docks around Collingwood and Barrie, each one photographed from the start to the finish.', path, og='share-jobs', ld=[{"@type": "CollectionPage", "name": "Jobs", "url": URL + path, "hasPart": [{"@type": "Article", "headline": JOBS[k]['name'], "url": f'{URL}/projects/{k}/'} for k in JOB_ORDER]}], bc=[(NAME, '/'), ('Jobs', path)], pre=preload('walk-long', HS)) + f'<body class="jobsp">{nav("projects")}<main id="main">{subhero("jobs", v, [("Home", "/")])}'
    L = [(k, JOBS[k]) for k in JOB_ORDER] + [('harvest-table', TABLE)]; card = lambda k, j, z: ('pic nxt', f'<a href="/projects/{k}/">{img(j["photo"][0], "", z, pos=j["photo"][2])}<span class="lb"><b>{j["name"]}</b>{j["place"]}, {j["when"]}<em>{j["card"]}</em></span></a>')
    for a, b in ((0, 2), (2, 4), (4, 6), (6, 7)): c = L[a:b]; s += P.row(*[card(k, j, '(max-width:900px) 100vw, 60vw') for k, j in c], cols=[[58, 42], [42, 58], [55, 45], [1]][a // 2], cls='nx big' if len(c) > 1 else 'nx one')
    s += ask(P) + '</main>' + foot(P); write(path, s)
# ---------- services ----------
def service(k):
    v = SERVICES[k]; P = Laid(k); path = f'/services/{k}/'
    ld = [{"@type": "Service", "@id": URL + path + "#service", "name": v['name'], "serviceType": v['name'], "description": v['desc'], "url": URL + path, "image": URL + mid(v['photo'][0]), "provider": ORG, "areaServed": [{"@type": "City", "name": t} for t in TOWNS]}, faqld(v['qas'])]
    s = head(v['title'], v['desc'], path, og=f'share-{k}', ld=ld, bc=[(NAME, '/'), (v['name'], path)], pre=preload(v['photo'][0], HS)) + f'<body class="svp">{nav(k)}<main id="main">{subhero(k, v, [("Home", "/")], f"""<div class="acts"><a class="btn" href="#ask">Have us out to look</a></div>""")}'
    s += P.row(('pale does', f'<h2>{v["h2"]}</h2><dl>' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in v['does']) + '</dl>'))
    if k == 'natural-stone': s += P.row(('slab core-row', f'''<div class="cx"><div><h2>What's under a real one.</h2><p>The granite walk near Collingwood, drawn to scale. The ground around the house was topsoil, so it all came out and gravel went in.</p><p>The stone is the top two inches. The other foot is what keeps it flat.</p><a class="go" href="/projects/granite-walk/">See the whole job</a></div>{cores()}</div>'''))
    if v.get('note'): s += P.row(('pic', f'<figure>{img("porch-dark", "The porch at dusk, before the stonework, with one light over the door", "(max-width:900px) 100vw, 60vw")}</figure>'), ('slab jt', f'<h2>Stone likes a low light.</h2><p>{v["note"]}</p><a class="go" href="/projects/stone-porch/">See the porch</a>'), cols=[60, 40], cls='job')
    if k == 'outdoor-tables': s += P.row(('pic nxt', f'<a href="/projects/harvest-table/">{img("table", TABLE["photo"][1], "(max-width:900px) 100vw, 60vw", pos="60% 55%")}</a>'), ('slab jt', f'<h2>Saved from the firewood pile.</h2><p>{TABLE["card"]} It goes through every joint, every crack and seven coats of clear, with photos.</p><a class="go" href="/projects/harvest-table/">Read Mike\'s story</a>'), cols=[60, 40], cls='job')
    js = v['jobs'] if k not in ('landscape-lighting', 'outdoor-tables') else []
    for i, x in enumerate(js):
        j = JOBS[x]; tx = ('slab jt', f'<h2>{j["h1"]}</h2><p>{j["lede"]}</p><p class="wh">{j["place"]}, {j["when"]}</p><a class="go" href="/projects/{x}/">See how it went</a>'); pc = ('pic', pair(j) if j['pair'] else f'<figure>{img(j["photo"][0], j["photo"][1], "(max-width:900px) 100vw, 60vw", pos=j["photo"][2])}</figure>')
        s += P.row(*((pc, tx) if i % 2 == 0 else (tx, pc)), cols=[62, 38] if i % 2 == 0 else [38, 62], cls='job')
    g = v['gallery']
    while g:
        n = 3 if len(g) in (3, 5, 6, 7) else 2 if len(g) > 1 else 1; c, g = g[:n], g[n:]; s += P.row(*[('pic ph', f'<figure>{img(p, a, "(max-width:900px) 100vw, 50vw")}<figcaption>{t}</figcaption></figure>') for p, a, t in c], cols={1: [1], 2: [54, 46], 3: [32, 38, 30]}[n], cls='phs')
    s += P.row(('pale qas', f'<h2>Fair questions.</h2><div>{faqs(v["qas"])}</div>')) + ask(P, v['pick']) + '</main>' + foot(P); write(path, s)
# ---------- about, privacy, 404 ----------
def about():
    P = Laid('about'); path = '/about/'; v = dict(photo=('stones-loose', 'Granite set out loose around the posts of a porch', '55% 60%'), field=['edge-forms', 'dock-stripped'], what='Who you are hiring', h1='Mike and Sam Cullen.', lede='Father and son. Collingwood Exteriors is our company for the outside of the house: stone, steps, decks, railings and light.')
    s = head('About Mike and Sam Cullen | Collingwood Exteriors', 'Collingwood Exteriors is Mike and Sam Cullen, father and son, building stone walks, steps, decks and railings around Collingwood, The Blue Mountains and Barrie.', path, og='share-about', ld=[{"@type": "AboutPage", "name": "About", "url": URL + path, "about": ORG}], bc=[(NAME, '/'), ('About', path)], pre=preload('stones-loose', HS)) + f'<body class="abp">{nav("about")}<main id="main">{subhero("about", v, [("Home", "/")])}'
    s += P.row(('pale jt', f'''<h2>Same people, new name.</h2><p>You might know us as Cullen Contracting. The email address still does. Collingwood Exteriors is the same hands with a narrower job: the parts of a house you walk on, lean on and sit at.</p><p>Sam also runs <a href="https://www.collingwoodwindowcleaning.ca/">Collingwood Window Cleaning</a>.</p>'''), ('pic', f'<figure>{img("table-before", "An old harvest table parked among spruce trees", "(max-width:900px) 100vw, 55vw", pos="50% 60%")}<figcaption>The table Mike wouldn\'t let go for firewood. <a href="/projects/harvest-table/">He wrote it up.</a></figcaption></figure>'), cols=[48, 52], cls='job')
    s += P.row(('slab does', '<h2>How it goes.</h2><dl><div><dt>We come and look</dt><dd>At the ground, the slope, where the water goes, and what you want at the end of it.</dd></div><div><dt>You get it in writing</dt><dd>What we\'ll do, what it\'s made of, and what it costs.</dd></div><div><dt>We start underneath</dt><dd>If the ground or the frame isn\'t right, that gets fixed before anything pretty goes on top.</dd></div><div><dt>We take pictures the whole way</dt><dd>Every job on this site has its middle in it. Yours will too, so you can see what\'s under the finished part.</dd></div></dl>'))
    s += P.row(('pic', f'<figure>{img("edge-ragged", "The granite walk before its edge was cut", "(max-width:900px) 100vw, 55vw")}</figure>'), ('pale jt', f'''<h2>Where we go.</h2><p>{', '.join(TOWNS[:-1])} and {TOWNS[-1]}. If you're just outside that, ask.</p><p>When a job needs something we don't do ourselves, we bring in somebody who does it every day. The railing on the steps in Barrie was one. You still only deal with us.</p><a class="go" href="/projects/">See the jobs</a>'''), cols=[55, 45], cls='job')
    s += ask(P) + '</main>' + foot(P); write(path, s)
def privacy():
    P = Laid('privacy'); path = '/privacy/'
    L = [('What the form does', "The form on this site doesn't send us anything by itself. It writes a text or an email for you, on your own phone or computer. We only get it if you press send."), ('What we do with it', "We use it to call you back, look at the job, price it and do it. We don't sell it or share it for advertising."), ('Tracking', 'There are no ads here, no tracking cookies, and nothing that follows you to other sites.'), ('Seeing it, fixing it, deleting it', f'Call <a href="{TELH}">{TEL}</a> or email <a href="mailto:{MAIL}">{MAIL}</a> and ask.')]
    s = head('Privacy | Collingwood Exteriors', 'What happens to the details you give Collingwood Exteriors. The form writes a message for you to send, and nothing reaches us until you do.', path, bc=[(NAME, '/'), ('Privacy', path)]) + f'<body class="prp">{nav()}<main id="main">' + P.row(('pale jt prose', f'<h1>Your details.</h1>' + ''.join(f'<h2>{a}</h2><p>{b}</p>' for a, b in L) + '<p>Last updated December 2026.</p>'), first=True, cls='solo') + ask(P) + '</main>' + foot(P); write(path, s)
def lost():
    P = Laid('404'); v = dict(photo=('granite-raw', 'A pile of rough granite', '50% 50%'), field=['stones-loose', 'granite-close'], what='That page has moved, or never was', h1='Nothing laid here yet.', lede='Try one of these.')
    s = head('Page Not Found | Collingwood Exteriors', "That page has moved or never existed. Here's the way back.", '/404.html', robots=True) + f'''<body>{nav()}<main id="main">{subhero("404", v, [("Home", "/")], '<div class="acts"><a class="btn" href="/">Start again</a><a class="btn line" href="/projects/">See the jobs</a></div>')}''' + ask(P) + '</main>' + foot(P); write('/404.html', s)
def table():  # Mike's own story. His words, exactly as he wrote them. /harvest-table/ is the copy with no menu, for the customer
    for path, menu in (('/projects/harvest-table/', True), ('/harvest-table/', False)):
        P = Laid('table'); s = head('Saving a Harvest Table from the Firewood Pile | Collingwood Exteriors', 'How we rebuilt an old fir farmhouse table to live in full sun and rain in the Blue Mountains, without sanding away a single year of its history.', '/projects/harvest-table/', og='share-harvest-table', ld=[{"@type": "Article", "headline": "Saving a Harvest Table from the Firewood Pile", "author": {"@type": "Person", "name": "Mike Cullen"}, "datePublished": "2026-11-30", "image": URL + mid('hj-26'), "url": URL + '/projects/harvest-table/', "publisher": {"@id": URL + "/#business"}}], bc=[(NAME, '/'), ('Jobs', '/projects/'), ('Harvest table', '/projects/harvest-table/')] if menu else None, pre=preload('hj-26', '100vw'), robots=not menu)
        s += f'<body class="tbp">{nav("projects") if menu else ""}{harvest.page(img, "/#ask" if not menu else "#ask")}' + (ask(P, 'Table').replace('<section class="row', '<section class="row after', 1) + foot(P) if menu else f'<script src="{JS}" defer></script></body></html>'); write(path, s)
if __name__ == '__main__':
    home(); jobs(); [job(k) for k in JOB_ORDER]; [service(k) for k in SVC_ORDER]; about(); privacy(); lost(); table()
    sm = ['/', '/projects/'] + [f'/projects/{k}/' for k in JOB_ORDER] + ['/projects/harvest-table/'] + [f'/services/{k}/' for k in SVC_ORDER] + ['/about/', '/privacy/']
    open(PUB + '/sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{URL}{p}</loc><lastmod>2026-12-22</lastmod></url>' for p in sm) + '</urlset>'); open(PUB + '/robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {URL}/sitemap.xml\n' if LIVE else 'User-agent: *\nDisallow: /\n')
    R = {'/projects/granite-entry-court': '/projects/granite-walk/', '/projects/lakeside-deck': '/projects/back-deck/', '/projects/patio-restoration': '/projects/herringbone-patio/', '/projects/oak-trestle-table': '/projects/harvest-table/', '/services/timber-structures': '/services/custom-decks/', '/services/fire-features': '/services/natural-stone/', '/services': '/', '/contact': '/#ask', '/quote': '/#ask', '/work': '/projects/', '/jobs': '/projects/'}
    H = [{"source": "**", "headers": [{"key": "X-Content-Type-Options", "value": "nosniff"}, {"key": "X-Frame-Options", "value": "SAMEORIGIN"}, {"key": "Referrer-Policy", "value": "strict-origin-when-cross-origin"}, {"key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()"}] + ([] if LIVE else [{"key": "X-Robots-Tag", "value": "noindex, nofollow"}]) + [{"key": "Cache-Control", "value": "no-cache"}]}, {"source": "/a/**", "headers": [{"key": "Cache-Control", "value": "public, max-age=31536000, immutable"}]}, {"source": "/brand/**", "headers": [{"key": "Cache-Control", "value": "public, max-age=86400"}]}]
    json.dump({"hosting": {"site": "collingwood-exteriors-review", "public": "public", "ignore": ["firebase.json", "**/.*"], "trailingSlash": True, "headers": H, "redirects": [{"source": a if a == '/services' else a + '{,/**}', "destination": b, "type": 301} for a, b in R.items()]}}, open(os.path.dirname(S) + '/firebase.json', 'w'), indent=1)
    for f in os.listdir(A):
        if f not in used: os.remove(A + f)
    print(len(sm) + 2, 'pages', 'css', len(CSS) // 1024, 'KB', 'home', os.path.getsize(PUB + '/index.html') // 1024, 'KB', 'job', os.path.getsize(PUB + '/projects/granite-walk/index.html') // 1024, 'KB', 'assets', sum(os.path.getsize(A + f) for f in used if os.path.exists(A + f)) // 1024, 'KB')
