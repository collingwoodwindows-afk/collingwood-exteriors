"""The harvest table story, in Mike's own words and his own layout. harvest.html was converted straight from the old page: don't edit the wording."""
import os, re, html
S = os.path.dirname(os.path.abspath(__file__))
def mincss(c): c = re.sub(r'/\*[\s\S]*?\*/', '', c); c = re.sub(r'\s+', ' ', c); c = re.sub(r'\s*([{};,>])\s*', r'\1', c); return re.sub(r':\s+', ':', c).replace(';}', '}').strip()
def page(img, ask):
    b = open(S + '/harvest.html').read(); b = re.sub(r'\{\{IMG\|([^|]+)\|([^|]*)\|([^|]*)\|(\w+)\}\}', lambda m: img('hj-' + m[1], html.unescape(m[2]), m[3], m[4] == 'lazy'), b)
    return '<style>' + mincss(open(S + '/harvest.css').read()) + '</style>' + b.replace('{{ASK}}', ask)
