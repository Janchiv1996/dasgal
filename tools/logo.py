# The ScienceEXP logo. Needs: pip install fonttools brotli playwright, and the font: npm i @fontsource/nunito
#   python3 tools/logo.py <folder with node_modules>      writes everything in assets/logo/
# The X: two arms of a chromosome (biology) that meet in one atom (chemistry). Colours: blue, green, red of css/base.css
import os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); out = here + '/../assets/logo/'; fonts = (sys.argv[1] if len(sys.argv) > 1 else '.') + '/node_modules/@fontsource/nunito/files/nunito-latin-900-normal.woff2'
INK, B, G, R = '#101828', '#1E7BFF', '#2ED158', '#FF2D3F'
def text(t, size, x, y, tight=-.6):
    f = TTFont(fonts); gs, cm, k = f.getGlyphSet(), f.getBestCmap(), size / f['head'].unitsPerEm; d = ''
    for c in t: p = SVGPathPen(gs, lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')); gs[cm[ord(c)]].draw(TransformPen(p, (k, 0, 0, -k, x, y))); d += p.getCommands(); x += gs[cm[ord(c)]].width * k + tight
    return d, x
def mark(s=1, x=0, y=0, ring='#fff'):             # the X in a square of 64
    return (f'<g transform="translate({x} {y}) scale({s})" fill="none" stroke-linecap="round" stroke-width="15.5"><path d="M11.500 11.500C23 15 26 25 26 32C26 39 23 49 11.500 52.500" stroke="{B}"/>'
            f'<path d="M52.500 11.500C41 15 38 25 38 32C38 39 41 49 52.500 52.500" stroke="{G}"/><circle cx="32" cy="32" r="9" fill="{R}" stroke="{ring}" stroke-width="3.500"/></g>')
def svg(w, h, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{body}</svg>'
def word(ink=INK, ring='#fff'):
    d, x = text('ScienceE', 60, 1, 52); p, end = text('P', 60, x + 46.5, 52); return svg(round(end + 1), 64, f'<path d="{d}{p}" fill="{ink}"/>' + mark(.755, x, 6.8, ring))
save = lambda name, s: open(out + name, 'w').write(s)
save('logo.svg', word()); save('logo-white.svg', word('#fff', INK)); save('mark.svg', svg(64, 64, mark()))
save('icon.svg', svg(96, 96, '<rect width="96" height="96" fill="#fff"/>' + mark(1.06, 14, 14)))
save('app.webmanifest', '{"name":"ScienceEXP","short_name":"ScienceEXP","lang":"mn","start_url":"../../","scope":"../../","display":"standalone","background_color":"#ffffff","theme_color":"#1E7BFF","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any maskable"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}\n')
share = f'''<body style="margin:0;width:1200px;height:630px;background:#fff;display:grid;place-content:center;justify-items:center;gap:44px;font:800 44px Nunito"><style>@font-face{{font-family:Nunito;src:url(file://{os.path.abspath(fonts)})}}</style>
<img src="file://{os.path.abspath(out)}/logo.svg" width="880"><div style="display:flex;gap:26px">{''.join(f'<i style="width:26px;height:26px;border-radius:50%;background:{c}"></i>' for c in (B, R, G))}</div></body>'''
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('file://' + os.path.abspath(out) + '/mark.svg')
    for n in (180, 192, 512): g.set_viewport_size(dict(width=n, height=n)); g.goto('about:blank'); g.set_content(f'<body style="margin:0">{open(out + "icon.svg").read()}'); g.screenshot(path=f'{out}icon-{n}.png')
    open('/tmp/share.html', 'w').write(share); g.set_viewport_size(dict(width=1200, height=630)); g.goto('file:///tmp/share.html'); g.wait_for_timeout(300); g.screenshot(path=out + 'share.png')
    g.set_viewport_size(dict(width=1600, height=400)); g.set_content(f'<body style="margin:40px;background:#fff">{word()}'); g.screenshot(path=out + 'logo.png', clip=dict(x=0, y=0, width=1600, height=330))
