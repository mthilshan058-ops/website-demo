"""Assemble guide.html from the shared CSS, body.html, cookie photo tiles,
the fictional packaging mockups and the photo credits.
Usage: python3 build.py <base.css> <photo_meta.json>"""
import json, os, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
css = open(sys.argv[1], encoding='utf-8').read()
meta = json.load(open(sys.argv[2], encoding='utf-8')) if len(sys.argv) > 2 else {}
body = open(os.path.join(HERE, 'body.html'), encoding='utf-8').read()

TILES = [  # key, English, Tamil
    ('coconut', 'Coconut Cookies', 'தேங்காய்'),
    ('chocchip', 'Chocolate Chip', 'சொக்லேட் சிப்'),
    ('butter', 'Butter Cookies', 'பட்டர்'),
    ('cashew', 'Cashew Cookies', 'கஜு'),
    ('peanut', 'Peanut Cookies', 'கச்சான்'),
    ('almond', 'Almond Cookies', 'பாதாம்'),
    ('oatmeal', 'Oatmeal Cookies', 'ஓட்ஸ்'),
    ('doublechoc', 'Double Chocolate', 'டபிள் சொக்லேட்'),
]
ILLUS = {  # simple drawn cookies for tiles without a licensed photo: base, edge, topping
    'chocchip': ('#d9a35a', '#b07a35', 'chips:#3a1d0b'),
    'cashew': ('#e2b56f', '#b8843f', 'cashew'),
    'almond': ('#e8c27f', '#b88a45', 'almond'),
    'doublechoc': ('#5a3217', '#3a1d0b', 'chips:#f3e3c3'),
}
def illus(key):
    base, edge, top = ILLUS.get(key, ('#e2b56f', '#b8843f', ''))
    g = f'<g fill="{base}" stroke="{edge}" stroke-width=".8"><circle cx="18" cy="21" r="11"/><circle cx="42" cy="21" r="11"/></g>'
    if top.startswith('chips:'):
        c = top.split(':')[1]
        g += ''.join(f'<circle cx="{x}" cy="{y}" r="1.4" fill="{c}"/>' for x, y in [(14,17),(20,24),(23,16),(12,25),(38,16),(45,23),(41,27),(47,15)])
    elif top == 'cashew':
        g += '<g fill="#f3dfb3" stroke="#c99a52" stroke-width=".6"><path d="M13 17c2-4 8-4 9 0-2-1-5-1-6 2z"/><path d="M38 24c1-4 7-5 9-1-2-1-5 0-6 2z"/><path d="M40 15c2-3 6-2 6 1-1-1-3-1-4 1z"/></g>'
    elif top == 'almond':
        g += '<g fill="#a8673a"><ellipse cx="18" cy="21" rx="2.6" ry="5" transform="rotate(30 18 21)"/><ellipse cx="42" cy="21" rx="2.6" ry="5" transform="rotate(-25 42 21)"/></g>'
    return f'<svg viewBox="0 0 60 40" style="width:24mm">{g}</svg>'

tiles = []
for key, en, ta in TILES:
    img = f'img/cookie_{key}.jpg'
    if os.path.exists(os.path.join(HERE, img)):
        im = f'<div class="im" style="background-image:url({img})"></div>'
    else:
        im = f'<div class="im ph">{illus(key)}</div>'
    tiles.append(f'<div class="t">{im}<div class="lb"><b>{en}</b><span>{ta}</span></div></div>')
body = body.replace('<!--TILES-->', '\n    '.join(tiles))


def pack(gid, c1, c2, c3, flav, ta, txtcol, cookie, chip, extra=''):
    """Front of a fictional cookie box with a window showing cookies."""
    chips = ''.join(f'<circle cx="{x}" cy="{y}" r="1.3" fill="{chip}"/>' for x, y in
                    [(42, 104), (50, 98), (57, 107), (68, 100), (76, 106), (63, 112), (47, 113)]) if chip else ''
    return f'''<svg viewBox="0 0 120 170">
      <defs><linearGradient id="{gid}" x1="0" x2="1"><stop offset="0" stop-color="{c1}"/><stop offset=".5" stop-color="{c2}"/><stop offset="1" stop-color="{c1}"/></linearGradient></defs>
      <path d="M12 14h96v146H12z" fill="url(#{gid})"/><path d="M12 14l8-8h96l-8 8z" fill="{c3}"/><path d="M108 14l8-8v146l-8 8z" fill="{c3}" opacity=".85"/>
      <rect x="20" y="22" width="80" height="24" rx="4" fill="#0B192C"/>
      <text x="60" y="33" text-anchor="middle" font-family="Pop" font-weight="800" font-size="9.4" fill="#fff" letter-spacing=".5">THENRAL</text>
      <text x="60" y="41.5" text-anchor="middle" font-family="Pop" font-weight="600" font-size="5.2" fill="#E3A72F" letter-spacing="1.6">BAKEHOUSE</text>
      <text x="60" y="60" text-anchor="middle" font-family="Pop" font-weight="800" font-size="10" fill="{txtcol}">{flav}</text>
      <text x="60" y="70" text-anchor="middle" font-family="Pop, Tam" font-weight="700" font-size="6.6" fill="{txtcol}" opacity=".85">{ta}</text>
      <rect x="24" y="80" width="72" height="44" rx="8" fill="#fffaf0" stroke="#fff" stroke-width="1.5"/>
      <g fill="{cookie}" stroke="#00000022" stroke-width=".6"><circle cx="46" cy="104" r="12"/><circle cx="74" cy="104" r="12"/><circle cx="60" cy="96" r="12"/></g>{chips}{extra}
      <text x="20" y="140" font-family="Pop" font-weight="700" font-size="6.6" fill="{txtcol}">NET WT ___ g</text>
      <text x="20" y="149" font-family="Pop" font-size="5.2" fill="{txtcol}">Contains: Wheat, Milk, Egg</text>
      <text x="20" y="156" font-family="Pop" font-size="4.6" fill="{txtcol}" opacity=".8">CONCEPT DESIGN ONLY</text>
    </svg>'''


coconut_flakes = ''.join(f'<path d="M{x} {y}l3 -1.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>'
                         for x, y in [(41, 101), (52, 106), (56, 94), (66, 99), (72, 108), (78, 101), (46, 110)])
butter_ring = ''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="none" stroke="#c99a52" stroke-width=".8"/>' for x, y in [(46, 104), (74, 104), (60, 96)])
mock = '\n     '.join([
    pack('k1', '#1f8a8a', '#2fb0a8', '#14666a', 'COCONUT', 'தேங்காய் Cookies', '#ffffff', '#f2d59b', None, coconut_flakes),
    pack('k2', '#5a3217', '#8a5328', '#3f220f', 'CHOCOLATE CHIP', 'சொக்லேட் சிப் Cookies', '#ffffff', '#d9a35a', '#3a1d0b'),
    pack('k3', '#d9a72e', '#f2c75c', '#b8891c', 'BUTTER', 'பட்டர் Cookies', '#0B192C', '#f6d98e', None, butter_ring),
])
body = body.replace('<!--MOCKUPS-->', mock)

cred = ['Cookie photos: Wikimedia Commons –']
for key, en, ta in TILES:
    m = meta.get(key)
    if m and os.path.exists(os.path.join(HERE, f'img/cookie_{key}.jpg')):
        who = html.escape(m.get('author') or 'see file page')
        cred.append(f'{en}: <a href="{m["url"]}">{who}, {html.escape(m.get("license", ""))}</a>;')
cred.append('Other cookie tiles are illustrations. Brand photos: Maliban &amp; Munchee via EDB srilankabusiness.com; Maryland via Morrisons; Dare via Voilà; Pepperidge Farm via pepperidgefarm.com – © respective owners, shown for educational reference; no endorsement implied. Contacts verified on idb.gov.lk and iti.lk (December 2026).')
body = body.replace('<!--CREDITS-->', ' '.join(cred))

head = '''<!DOCTYPE html>
<html lang="ta">
<head>
<meta charset="utf-8">
<title>Cookies Manufacturing – Business Startup Guide | Business Insights</title>
''' + css + '\n</head>\n<body>\n'
open(os.path.join(HERE, 'guide.html'), 'w', encoding='utf-8').write(head + body)
print('guide.html written')
