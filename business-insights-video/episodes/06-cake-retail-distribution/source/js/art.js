// Illustrated scenery and props (original designs). All drawn in SVG; world units = px at zoom 1.
const OUT = 'stroke="#3b2414" stroke-opacity=".28" stroke-width="2"';

function sky(g, top, bot, glow) {
  const id = 'sky' + Math.random().toString(36).slice(2, 7);
  G(g, `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>
  <rect x="-900" y="-700" width="2880" height="2500" fill="url(#${id})"/>
  ${glow ? `<circle cx="${glow[0]}" cy="${glow[1]}" r="${glow[2]}" fill="url(#glowW)"/>` : ''}`);
}
function clouds(g, seed, y0 = 260, n = 5) {
  const r = rnd(seed), cs = [];
  for (let i = 0; i < n; i++) {
    const c = G(g, '', { opacity: (.55 + r() * .35).toFixed(2) });
    const w = 160 + r() * 200;
    c.innerHTML = `<g filter="url(#blur4)"><ellipse cx="0" cy="0" rx="${w}" ry="${w * .22}" fill="#fff"/><ellipse cx="${-w * .35}" cy="${-w * .12}" rx="${w * .45}" ry="${w * .25}" fill="#fff"/><ellipse cx="${w * .25}" cy="${-w * .18}" rx="${w * .5}" ry="${w * .3}" fill="#fffaf0"/></g>`;
    cs.push({ c, x: -500 + r() * 2000, y: y0 + r() * 320, v: 6 + r() * 10 });
  }
  return t => cs.forEach(o => T(o.c, ((o.x + o.v * t + 700) % 2400) - 700, o.y));
}
function farTrees(g, y, col, seed, haze) {
  const r = rnd(seed); let d = `M-900 ${y + 200} L-900 ${y}`;
  for (let x = -900; x <= 2000; x += 40 + r() * 50) d += ` Q${x + 20} ${y - 40 - r() * 70} ${x + 45} ${y - r() * 20}`;
  d += ` L2000 ${y + 200} Z`;
  let palms = '';
  for (let i = 0; i < 14; i++) {
    const x = -800 + r() * 2700, h = 120 + r() * 110, tx = x + (r() - .5) * 30;
    palms += `<path d="M${x} ${y} Q${x + 4} ${y - h / 2} ${tx} ${y - h}" stroke="${col}" stroke-width="7" fill="none"/>`;
    for (let k = 0; k < 7; k++) { const a = -170 + k * 30 + r() * 10, L = 55 + r() * 25, ax = Math.cos(a * Math.PI / 180), ay = Math.sin(a * Math.PI / 180); palms += `<path d="M${tx} ${y - h} q${ax * L * .5} ${ay * L * .5 - 10} ${ax * L} ${ay * L + 18}" stroke="${col}" stroke-width="9" stroke-dasharray="2 3" fill="none"/>`; }
  }
  G(g, `<path d="${d}" fill="${col}"/>${palms}${haze ? `<rect x="-900" y="${y - 260}" width="2900" height="460" fill="${haze}" opacity=".35"/>` : ''}`);
}
function minaret(g, x, y, s, col) {
  G(g, `<g transform="translate(${x} ${y}) scale(${s})" fill="${col}"><rect x="-14" y="-260" width="28" height="260"/><rect x="-22" y="-190" width="44" height="12"/><rect x="-20" y="-270" width="40" height="14"/><path d="M-16 -270 Q0 -330 16 -270Z"/><path d="M-2 -322 h4 v-22 h-4z"/>
  <path d="M60 0 v-90 h140 v90z"/><path d="M80 -90 Q130 -170 180 -90z"/></g>`);
}
function palm(g, x, y, h, lean, seed, dark) {
  const r = rnd(seed), p = G(g, '');
  const tx = lean * h * .32, top = -h;
  const cr = dark ? ['#2f5a2a', '#4f8a3a', '#1f3d1c'] : ['#3f7a34', '#6aa84a', '#2b5326'];
  const trunk = `M-14 0 Q${tx * .15 - 12} ${top * .5} ${tx - 8} ${top} L${tx + 8} ${top} Q${tx * .15 + 12} ${top * .5} 14 0Z`;
  G(p, `<path d="${trunk}" fill="${dark ? '#5a4a3a' : '#8b7458'}"/><path d="${trunk}" fill="url(#shadeH)"/>
  <path d="M0 0 Q${tx * .15} ${top * .5} ${tx} ${top}" stroke="#3b2c1e" stroke-width="22" stroke-dasharray="2 16" opacity=".35" fill="none"/>`);
  const crown = G(p, ''); T(crown, tx, top);
  const fr = [];
  const angs = [-200, -172, -146, -120, -96, -72, -48, -22, 4, 26, -186, 198];
  angs.forEach((a, i) => {
    const L = h * (.26 + r() * .08), f = G(crown, '');
    const flip = Math.cos(a * Math.PI / 180) < 0;
    const d = `M0 0 Q${L * .5} ${-L * .2} ${L} ${L * .38}`;
    f.innerHTML = `<g transform="${flip ? 'scale(1 -1)' : ''}"><path d="${d}" stroke="${cr[2]}" stroke-width="${L * .2}" stroke-dasharray="3 5" fill="none"/><path d="${d}" stroke="${i % 2 ? cr[0] : cr[1]}" stroke-width="${L * .15}" stroke-dasharray="3 5" stroke-dashoffset="2" fill="none"/><path d="${d}" stroke="${cr[2]}" stroke-width="3.5" fill="none"/></g>`;
    fr.push({ f, a, ph: r() * 6 });
  });
  G(crown, `<circle cx="-10" cy="8" r="11" fill="#5f7d2c"/><circle cx="8" cy="10" r="11" fill="#6c8a31"/><circle cx="0" cy="20" r="10" fill="#7a5a2a"/><circle cx="-2" cy="-2" r="12" fill="#55702a"/>`);
  T(p, x, y);
  return t => { T(crown, tx, top, Math.sin(t * .8 + seed) * 1.6); fr.forEach(o => { const sw = Math.sin(t * 1.4 + o.ph) * 3.2; o.f.setAttribute('transform', `rotate(${(o.a + sw).toFixed(2)})`); }); };
}
function house(g, x, y, w, h, wall, roof, door, opt = {}) {
  const L = x - w / 2, R = x + w / 2, Y = y - h, lit = opt.lit ? '#ffd890' : '#bfe1ee';
  const win = (cx) => `<g transform="translate(${cx} ${y - h * .58})"><rect x="-58" y="-58" width="116" height="116" rx="4" fill="#efe6d4"/><rect x="-48" y="-48" width="96" height="96" fill="${lit}"/><rect x="-48" y="-48" width="96" height="96" fill="url(#gloss)" opacity=".6"/><rect x="-48" y="-48" width="96" height="96" fill="url(#grill)" opacity=".9"/><rect x="-62" y="56" width="124" height="10" fill="#d8ccb6"/></g>`;
  G(g, `
  ${opt.tank ? `<g transform="translate(${R - 120} ${Y - 70})"><rect x="-40" y="-90" width="80" height="96" rx="12" fill="#2b4f86"/><rect x="-40" y="-90" width="80" height="96" rx="12" fill="url(#shadeH)"/><ellipse cx="0" cy="-90" rx="40" ry="9" fill="#3d67a8"/></g>` : ''}
  <path d="M${L - 50} ${Y + 14} L${R + 50} ${Y + 14} L${R - 70} ${Y - 120} L${L + 70} ${Y - 120}Z" fill="${roof}"/>
  <path d="M${L - 50} ${Y + 14} L${R + 50} ${Y + 14} L${R - 70} ${Y - 120} L${L + 70} ${Y - 120}Z" fill="url(#shadeV)"/>
  ${[0, 1, 2, 3, 4].map(k => `<path d="M${L - 40 + k * 26} ${Y + 14 - k * 27} L${R + 40 - k * 26} ${Y + 14 - k * 27}" stroke="#000" stroke-opacity=".14" stroke-width="3"/>`).join('')}
  <rect x="${L}" y="${Y + 14}" width="${w}" height="${h - 14}" fill="${wall}"/>
  <rect x="${L}" y="${Y + 14}" width="${w}" height="${h - 14}" fill="url(#shadeH)" opacity=".7"/>
  <rect x="${L}" y="${Y + 14}" width="${w}" height="34" fill="#000" opacity=".16"/>
  <rect x="${L}" y="${y - 26}" width="${w}" height="26" fill="#000" opacity=".12"/>
  ${win(L + w * .2)}${win(R - w * .2)}
  <g transform="translate(${x} ${y})"><rect x="-58" y="-200" width="116" height="200" rx="4" fill="#e9dcc2"/><rect x="-48" y="-190" width="96" height="190" fill="${door}"/><rect x="-48" y="-190" width="96" height="190" fill="url(#shadeH)"/><rect x="-38" y="-178" width="34" height="74" rx="3" fill="#000" opacity=".12"/><rect x="4" y="-178" width="34" height="74" rx="3" fill="#000" opacity=".12"/><rect x="-38" y="-92" width="34" height="74" rx="3" fill="#000" opacity=".12"/><rect x="4" y="-92" width="34" height="74" rx="3" fill="#000" opacity=".12"/><circle cx="30" cy="-95" r="5" fill="#e8c35a"/></g>
  `);
}
function bwall(g, x, y, w, h, col, gate) {
  G(g, `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${col}"/><rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="url(#shadeV)"/>
  <rect x="${x - w / 2 - 6}" y="${y - h - 14}" width="${w + 12}" height="16" fill="#efe7d6"/>
  ${gate ? `<rect x="${gate - 110}" y="${y - h - 30}" width="220" height="${h + 30}" fill="#d9cdb6"/><rect x="${gate - 100}" y="${y - h - 20}" width="200" height="${h + 20}" fill="url(#grill)"/><rect x="${gate - 124}" y="${y - h - 46}" width="24" height="${h + 46}" fill="#efe7d6"/><rect x="${gate + 100}" y="${y - h - 46}" width="24" height="${h + 46}" fill="#efe7d6"/>` : ''}`);
}
function bush(g, x, y, s, col = '#4b8a3c') {
  G(g, `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="80" ry="50" fill="${col}"/><ellipse cx="-50" cy="-25" rx="50" ry="35" fill="#3f7a33"/><ellipse cx="45" cy="-28" rx="55" ry="38" fill="#5c9a46"/><circle cx="-20" cy="-60" r="9" fill="#e85d75"/><circle cx="30" cy="-50" r="8" fill="#f2c94c"/><circle cx="-55" cy="-38" r="7" fill="#e85d75"/></g>`);
}
function birds(g, n, seed) {
  const r = rnd(seed), bs = [];
  for (let i = 0; i < n; i++) { const b = G(g, `<path d="M-14 0 Q-7 -7 0 0 Q7 -7 14 0" stroke="#2b2b33" stroke-width="3" fill="none"/>`); bs.push({ b, x: r() * 1000 - 200, y: 300 + r() * 300, v: 60 + r() * 50, ph: r() * 6 }); }
  return t => bs.forEach(o => T(o.b, o.x + o.v * t, o.y + Math.sin(t * 1.2 + o.ph) * 12, 0, 1, .5 + .5 * Math.abs(Math.sin(t * 9 + o.ph))));
}
// three-wheeler, side view, facing right. Returns update(t, spin)
function tuk(g, col = '#1f8a4c', withRiders = true) {
  const k = G(g, '');
  G(k, `<ellipse cx="0" cy="4" rx="230" ry="16" fill="#000" opacity=".22" filter="url(#blur4)"/>
  <path d="M-215 -300 Q-200 -330 -120 -330 L120 -330 Q170 -328 175 -290 L182 -180 L-210 -180Z" fill="#1d1d22"/>
  <path d="M-215 -300 Q-200 -330 -120 -330 L120 -330 Q170 -328 175 -290 L182 -180 L-210 -180Z" fill="url(#shadeV)"/>
  <rect x="-210" y="-300" width="18" height="140" fill="#1d1d22"/>
  ${withRiders ? `<g><path d="M-110 -250 C-112 -290 -52 -290 -54 -250 C-52 -230 -44 -214 -40 -205 L-124 -205 C-120 -214 -112 -230 -110 -250Z" fill="#b5536b"/><ellipse cx="-80" cy="-247" rx="17" ry="21" fill="#a8714f"/><path d="M-80 -247 m-20 0 a20 23 0 1 0 40 0 a20 23 0 1 0 -40 0" fill="none" stroke="#9c4259" stroke-width="5"/><circle cx="-72" cy="-250" r="2.2" fill="#2a1a12"/></g>
  <g><circle cx="78" cy="-255" r="20" fill="#9a6444"/><path d="M58 -262 Q78 -290 98 -262 Q86 -272 58 -262Z" fill="#1f1712"/><path d="M84 -244 q8 -3 14 1" stroke="#1f1712" stroke-width="4"/><path d="M52 -235 L106 -235 L112 -180 L46 -180Z" fill="#e9eef5"/></g>
  <g transform="translate(-165 -215)"><rect x="0" y="0" width="70" height="52" fill="#b98a55"/><rect x="0" y="0" width="70" height="52" fill="url(#shadeH)"/><rect x="31" y="0" width="8" height="52" fill="#e5cf9a"/><rect x="8" y="18" width="26" height="18" rx="3" fill="#0B192C"/><text x="21" y="31" font-size="9" font-weight="800" fill="#FFC94A" text-anchor="middle">N</text></g>` : ''}
  <path d="M-225 -190 L120 -190 Q160 -190 182 -170 L210 -120 Q222 -96 214 -70 L200 -42 L-230 -42 Q-240 -42 -240 -56 L-240 -176 Q-240 -190 -225 -190Z" fill="${col}"/>
  <path d="M-225 -190 L120 -190 Q160 -190 182 -170 L210 -120 Q222 -96 214 -70 L200 -42 L-230 -42 Q-240 -42 -240 -56 L-240 -176 Q-240 -190 -225 -190Z" fill="url(#shadeV)"/>
  <path d="M-150 -190 L-150 -130 Q-150 -110 -130 -110 L-20 -110 L-20 -190Z" fill="#000" opacity=".22"/>
  <path d="M40 -190 L40 -60" stroke="#000" stroke-opacity=".18" stroke-width="4"/>
  <path d="M150 -300 L176 -296 L186 -190 L130 -190Z" fill="#bfe3f0" opacity=".75"/>
  <rect x="-245" y="-112" width="22" height="30" rx="4" fill="#e04b3a"/>
  <ellipse cx="214" cy="-100" rx="9" ry="13" fill="#ffe8a0"/>
  <rect x="-238" y="-58" width="456" height="10" rx="5" fill="#2b2b2b" opacity=".6"/>`);
  const wheel = (cx, r) => { const w = G(k, `<circle r="${r}" fill="#1b1b1e"/><circle r="${r * .55}" fill="#9aa1a8"/><g class="sp">${[0, 60, 120].map(a => `<rect x="-2" y="${-r * .55}" width="4" height="${r * 1.1}" fill="#5a6168" transform="rotate(${a})"/>`).join('')}</g><circle r="${r * .18}" fill="#d6dbe0"/>`); T(w, cx, -32); return w.querySelector('.sp'); };
  const s1 = wheel(-140, 36), s2 = wheel(158, 32);
  return { g: k, update: (spin) => { s1.setAttribute('transform', `rotate(${spin})`); s2.setAttribute('transform', `rotate(${spin * 1.1})`); } };
}
// shop front ("Noor Stores" — a fictional shop)
function shopFront(g, x, y, w, front) {
  front = front || g;
  const L = x - w / 2, R = x + w / 2;
  let goods = '';
  const cols = ['#e2463a', '#f2b632', '#2f8fd8', '#34a853', '#ee7b30', '#8e44ad', '#f4f1e8', '#d6336c'];
  const r = rnd(5);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 18; i++) {
    const gx = L + 40 + i * ((w - 80) / 18), gy = y - 520 + row * 120, c = cols[Math.floor(r() * cols.length)], hh = 50 + r() * 40;
    goods += `<rect x="${gx}" y="${gy + 95 - hh}" width="${(w - 80) / 18 - 6}" height="${hh}" rx="3" fill="${c}"/><rect x="${gx}" y="${gy + 95 - hh}" width="${(w - 80) / 18 - 6}" height="${hh}" rx="3" fill="url(#shadeH)"/>`;
  }
  let hang = '';
  for (let i = 0; i < 9; i++) { const hx = L + 60 + i * (w - 120) / 8; hang += `<path d="M${hx} ${y - 640} v20" stroke="#555" stroke-width="2"/>`; for (let j = 0; j < 4; j++) hang += `<rect x="${hx - 16}" y="${y - 620 + j * 36}" width="32" height="32" rx="4" fill="${cols[(i + j) % cols.length]}" opacity=".95"/><rect x="${hx - 16}" y="${y - 620 + j * 36}" width="32" height="32" rx="4" fill="url(#gloss)"/>`; }
  G(g, `<rect x="${L}" y="${y - 820}" width="${w}" height="820" fill="#f1e6cf"/><rect x="${L}" y="${y - 820}" width="${w}" height="820" fill="url(#shadeH)" opacity=".6"/>
  <rect x="${L + 20}" y="${y - 660}" width="${w - 40}" height="560" fill="#6a4a30"/><rect x="${L + 20}" y="${y - 660}" width="${w - 40}" height="560" fill="#000" opacity=".25"/>
  ${[0, 1, 2].map(k => `<rect x="${L + 24}" y="${y - 425 + k * 120 - 120}" width="${w - 48}" height="10" fill="#caa577"/>`).join('')}
  ${goods}${hang}
  <rect x="${L - 30}" y="${y - 760}" width="${w + 60}" height="70" fill="#3d7fc1"/>${Array.from({ length: Math.ceil((w + 60) / 30) }, (_, i) => `<rect x="${L - 30 + i * 30}" y="${y - 760}" width="14" height="70" fill="#fff" opacity=".18"/>`).join('')}<rect x="${L - 30}" y="${y - 700}" width="${w + 60}" height="12" fill="#000" opacity=".2"/>
  <g transform="translate(${x} ${y - 900})"><rect x="-330" y="-80" width="660" height="150" rx="14" fill="#1f6b46"/><rect x="-318" y="-68" width="636" height="126" rx="10" fill="none" stroke="#f6d36b" stroke-width="4"/>
   <text x="0" y="2" font-family="Tamil" font-weight="800" font-size="62" fill="#fff" text-anchor="middle">நூர் ஸ்டோர்ஸ்</text><text x="0" y="46" font-family="Pop" font-weight="700" font-size="28" fill="#f6d36b" text-anchor="middle" letter-spacing="6">NOOR STORES</text></g>
`);
  G(front, `<rect x="${L - 10}" y="${y - 120}" width="${w + 20}" height="420" fill="url(#wood)"/><rect x="${L - 16}" y="${y - 130}" width="${w + 32}" height="16" fill="#d9a774"/>
  ${[0, 1, 2].map(k => `<g transform="translate(${L + 90 + k * 80} ${y - 130})"><rect x="-28" y="-80" width="56" height="80" rx="10" fill="#cfe8f2" opacity=".55"/><rect x="-24" y="-46" width="48" height="44" rx="6" fill="${['#e2463a', '#f2b632', '#34a853'][k]}" opacity=".9"/><rect x="-30" y="-92" width="60" height="14" rx="5" fill="#e04b3a"/><rect x="-28" y="-80" width="56" height="80" rx="10" fill="url(#gloss)"/></g>`).join('')}`);
}
// birthday cake
function bdayCake(g) {
  const c = G(g, `<ellipse cx="0" cy="6" rx="170" ry="22" fill="#000" opacity=".2" filter="url(#blur4)"/>
  <ellipse cx="0" cy="0" rx="160" ry="20" fill="#d9dde2"/><rect x="-12" y="0" width="24" height="10" fill="#b8bec5"/>
  <rect x="-130" y="-110" width="260" height="110" rx="12" fill="#fbe3ec"/><rect x="-130" y="-110" width="260" height="110" rx="12" fill="url(#shadeH)"/>
  <path d="M-130 -100 q0 -12 14 -12 h232 q14 0 14 12 v12 q-8 18 -16 0 q-10 26 -20 0 q-12 30 -24 0 q-10 20 -20 0 q-12 28 -24 0 q-10 18 -22 0 q-12 30 -24 0 q-10 20 -22 0 q-12 26 -24 0 q-10 22 -22 0 q-10 16 -20 0z" fill="#fff"/>
  <rect x="-90" y="-205" width="180" height="96" rx="12" fill="#f7c8d8"/><rect x="-90" y="-205" width="180" height="96" rx="12" fill="url(#shadeH)"/>
  <path d="M-90 -195 q0 -12 14 -12 h152 q14 0 14 12 v10 q-8 16 -16 0 q-10 22 -22 0 q-10 18 -22 0 q-10 24 -22 0 q-10 16 -22 0 q-10 22 -22 0 q-10 18 -22 0 q-10 14 -20 0z" fill="#fff"/>
  ${[-110, -80, -50, -20, 10, 40, 70, 100].map(x => `<circle cx="${x + 5}" cy="-4" r="10" fill="#f48fb1"/><circle cx="${x + 5}" cy="-6" r="4" fill="#fff" opacity=".6"/>`).join('')}
  ${[-60, 0, 60].map(x => `<g transform="translate(${x} -212)"><path d="M-10 -2 q10 -22 20 0 q-10 14 -20 0z" fill="#d7263d"/><path d="M-6 -14 l6 -6 6 6" stroke="#2e7d32" stroke-width="4" fill="none"/></g>`).join('')}
  ${[-40, 0, 40].map(x => `<g transform="translate(${x + 18} -228)"><rect x="-4" y="-44" width="8" height="44" rx="2" fill="${x ? '#64b5f6' : '#ffd54f'}"/><path class="fl" d="M0 -66 q8 10 0 18 q-8 -8 0 -18z" fill="#ffb300"/></g>`).join('')}`);
  return c;
}
// packaged products with the fictional "NASRIN'S" label
function label(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-38" y="-17" width="76" height="34" rx="8" fill="#0B192C"/><rect x="-38" y="-17" width="76" height="34" rx="8" fill="none" stroke="#FFC94A" stroke-width="2"/><text x="0" y="-1" font-family="Pop" font-weight="800" font-size="13" fill="#FFC94A" text-anchor="middle" letter-spacing="1">NASRIN'S</text><text x="0" y="11" font-family="Pop" font-weight="600" font-size="7.5" fill="#fff" text-anchor="middle" letter-spacing="1">HOME BAKES</text></g>`;
}
function product(g, type) {
  let h = '';
  if (type === 'loaf') h = `<ellipse cx="0" cy="4" rx="84" ry="10" fill="#000" opacity=".18" filter="url(#blur4)"/>
    <path d="M-72 0 L-72 -46 Q-72 -78 0 -80 Q72 -78 72 -46 L72 0Z" fill="#e0a24b"/><path d="M-72 -46 Q-72 -78 0 -80 Q72 -78 72 -46 Q36 -60 0 -58 Q-36 -60 -72 -46Z" fill="#b8742c"/><path d="M-72 0 L-72 -46 Q-72 -78 0 -80 Q72 -78 72 -46 L72 0Z" fill="url(#shadeH)"/>
    <rect x="-80" y="-88" width="160" height="92" rx="16" fill="#fff" opacity=".14" stroke="#fff" stroke-opacity=".75" stroke-width="2.5"/><rect x="-74" y="-84" width="60" height="80" rx="12" fill="url(#gloss)" opacity=".8"/>${label(0, -32)}`;
  if (type === 'choco') h = `<ellipse cx="0" cy="4" rx="64" ry="9" fill="#000" opacity=".18" filter="url(#blur4)"/>
    <path d="M-52 0 L52 0 L52 -40 L-52 -64Z" fill="#4a2617"/><path d="M-52 -22 L52 -10 M-52 -44 L52 -26" stroke="#f3e1c7" stroke-width="5"/><path d="M-52 -64 L52 -40" stroke="#2e140b" stroke-width="7"/>
    <rect x="-62" y="-80" width="124" height="84" rx="14" fill="#fff" opacity=".14" stroke="#fff" stroke-opacity=".75" stroke-width="2.5"/><rect x="-56" y="-76" width="44" height="72" rx="10" fill="url(#gloss)" opacity=".8"/>${label(14, -60, .8)}`;
  if (type === 'cups') h = `<ellipse cx="0" cy="4" rx="84" ry="10" fill="#000" opacity=".18" filter="url(#blur4)"/>
    <rect x="-80" y="-86" width="160" height="88" rx="12" fill="#fff6e8"/><rect x="-80" y="-86" width="160" height="88" rx="12" fill="url(#shadeH)"/><rect x="-80" y="-86" width="160" height="22" rx="10" fill="#0B192C"/>
    <rect x="-66" y="-58" width="132" height="52" rx="8" fill="#f6e3d0"/>
    ${[-42, 0, 42].map((x, i) => `<g transform="translate(${x} -8)"><path d="M-17 0 L-20 -22 L20 -22 L17 0Z" fill="${['#f48fb1', '#81c7e8', '#ffd54f'][i]}"/><path d="M-22 -22 q0 -22 22 -24 q22 2 22 24z" fill="${['#fff', '#6d3b23', '#fce4ec'][i]}"/><circle cx="0" cy="-44" r="5" fill="#d7263d"/></g>`).join('')}
    <rect x="-66" y="-58" width="132" height="52" rx="8" fill="url(#gloss)" opacity=".7"/><text x="0" y="-70" font-family="Pop" font-weight="800" font-size="12" fill="#FFC94A" text-anchor="middle" letter-spacing="2">NASRIN'S</text>`;
  return G(g, h);
}
function carton(g, s = 1) {
  return G(g, `<g transform="scale(${s})"><ellipse cx="0" cy="4" rx="96" ry="12" fill="#000" opacity=".2" filter="url(#blur4)"/>
  <rect x="-90" y="-120" width="180" height="120" rx="4" fill="#c4935c"/><rect x="-90" y="-120" width="180" height="120" rx="4" fill="url(#shadeH)"/>
  <rect x="-90" y="-120" width="180" height="16" fill="#000" opacity=".1"/><rect x="-12" y="-120" width="24" height="120" fill="#e8d3a2" opacity=".8"/>${label(-48, -58, 1)}</g>`);
}
function phoneProp(g, s = 1) {
  return G(g, `<g transform="scale(${s})"><rect x="-22" y="-44" width="44" height="88" rx="8" fill="#1c2026"/><rect x="-19" y="-39" width="38" height="76" rx="5" fill="#4b7bd8"/><rect x="-19" y="-39" width="38" height="76" rx="5" fill="url(#gloss)"/></g>`);
}
// kitchen interior background. Returns {cal} for the calendar group.
function kitchenBG(g) {
  G(g, `<rect x="-600" y="-400" width="2300" height="2800" fill="#efe4cf"/>
  <rect x="-600" y="-400" width="2300" height="2800" fill="url(#shadeH)" opacity=".5"/>
  <rect x="-600" y="880" width="2300" height="380" fill="url(#tiles)"/>
  <rect x="-600" y="870" width="2300" height="14" fill="#cdbfa6"/>
  <g transform="translate(250 560)"><rect x="-190" y="-230" width="380" height="440" rx="10" fill="#e6dcc8"/><rect x="-170" y="-210" width="340" height="400" fill="#bfe3ef"/>
   <path d="M-170 70 Q0 30 170 80 L170 190 L-170 190Z" fill="#7fb36a"/><path d="M-60 190 Q-70 40 -20 -60" stroke="#8b7458" stroke-width="14" fill="none"/>
   ${[-150, -120, -90, -60, -30, 0, 30].map(a => `<path d="M-20 -60 q${Math.cos(a * Math.PI / 180) * 70} ${Math.sin(a * Math.PI / 180) * 70 - 10} ${Math.cos(a * Math.PI / 180) * 130} ${Math.sin(a * Math.PI / 180) * 130 + 40}" stroke="#4f8a3a" stroke-width="22" stroke-dasharray="3 4" fill="none"/>`).join('')}
   <rect x="-170" y="-210" width="340" height="400" fill="url(#gloss)" opacity=".5"/><rect x="-170" y="-210" width="340" height="400" fill="url(#grill)" opacity=".75"/>
   <rect x="-200" y="200" width="400" height="22" rx="4" fill="#d3c6ad"/>
   <path d="M-190 -240 Q-120 -150 -170 210 L-200 210 L-200 -240Z" fill="#e07b6a" opacity=".9"/><path d="M190 -240 Q120 -150 170 210 L200 210 L200 -240Z" fill="#e07b6a" opacity=".9"/></g>
  <g transform="translate(800 420)">${[0, 1].map(k => `<rect x="-200" y="${k * 150}" width="400" height="14" rx="3" fill="#a86b3c"/>`).join('')}
   ${[-170, -110, -50, 10, 70, 130].map((x, i) => `<g transform="translate(${x + 20} -2)"><rect x="-22" y="-74" width="44" height="74" rx="10" fill="#f6f1e6" opacity=".85"/><rect x="-18" y="-46" width="36" height="42" rx="6" fill="${['#e9b44c', '#c0392b', '#f4e2b8', '#6d3b23', '#e67e22', '#f8f3e9'][i]}"/><rect x="-24" y="-86" width="48" height="14" rx="4" fill="${['#d35400', '#2e86c1', '#16a085', '#8e44ad', '#c0392b', '#2e86c1'][i]}"/><rect x="-22" y="-74" width="44" height="74" rx="10" fill="url(#gloss)"/></g>`).join('')}
   ${[-160, -60, 60, 150].map((x, i) => `<g transform="translate(${x} 148)"><circle cx="0" cy="-34" r="34" fill="${['#c7ccd2', '#b9a38a', '#d7dce1', '#c26b4a'][i]}"/><circle cx="0" cy="-34" r="34" fill="url(#shadeH)"/></g>`).join('')}</g>
  <g transform="translate(920 790)" id="kclock"><circle r="44" fill="#fff" stroke="#8a5229" stroke-width="8"/><path d="M0 0 V-28 M0 0 H20" stroke="#333" stroke-width="5" stroke-linecap="round"/></g>`);
  const cal = G(g, `<rect x="-95" y="-120" width="190" height="230" rx="8" fill="#fff"/><rect x="-95" y="-120" width="190" height="46" rx="8" fill="#d64545"/><text x="0" y="-88" font-family="Tamil" font-weight="700" font-size="24" fill="#fff" text-anchor="middle">நாட்காட்டி</text>
   ${Array.from({ length: 30 }, (_, i) => `<rect x="${-82 + (i % 6) * 28}" y="${-64 + Math.floor(i / 6) * 34}" width="22" height="26" rx="3" fill="#eef0f3"/>`).join('')}
   <g class="mk"><circle cx="${-82 + 2 * 28 + 11}" cy="${-64 + 1 * 34 + 13}" r="16" fill="none" stroke="#e91e63" stroke-width="4"/><circle cx="${-82 + 4 * 28 + 11}" cy="${-64 + 3 * 34 + 13}" r="16" fill="none" stroke="#e91e63" stroke-width="4"/></g>`);
  T(cal, 590, 330);
  return { cal };
}
function counter(g, y, from = -600, to = 1700) {
  G(g, `<rect x="${from}" y="${y}" width="${to - from}" height="900" fill="url(#wood)"/>
  <rect x="${from}" y="${y - 22}" width="${to - from}" height="34" rx="6" fill="url(#woodTop)"/>
  <rect x="${from}" y="${y + 12}" width="${to - from}" height="10" fill="#000" opacity=".2"/>
  ${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${from + 60 + k * 380}" y="${y + 70}" width="300" height="420" rx="10" fill="#000" opacity=".1"/><circle cx="${from + 330 + k * 380}" cy="${y + 120}" r="9" fill="#e8c35a"/>`).join('')}`);
}
function shafts(g, x, y, ang, n = 3) {
  const s = G(g, '', { style: 'mix-blend-mode:screen' });
  for (let i = 0; i < n; i++) mk('path', { d: `M${x + i * 70} ${y} l${80 + i * 20} 0 l${520 + i * 60} 1300 l-${260 + i * 40} 0z`, fill: 'url(#shaft)', opacity: (.32 - i * .07).toFixed(2), transform: `rotate(${ang} ${x} ${y})` }, s);
  return s;
}
function dust(g, n, box, seed) {
  const r = rnd(seed), ps = [];
  for (let i = 0; i < n; i++) ps.push({ e: mk('circle', { r: (1.5 + r() * 3).toFixed(1), fill: '#fff6dd', opacity: (.25 + r() * .5).toFixed(2) }, g), x: box[0] + r() * box[2], y: box[1] + r() * box[3], v: 5 + r() * 12, ph: r() * 6 });
  return t => ps.forEach(p => { p.e.setAttribute('cx', (p.x + Math.sin(t * .5 + p.ph) * 30).toFixed(1)); p.e.setAttribute('cy', (p.y - ((t * p.v) % box[3]) + (p.y - box[1] < (t * p.v) % box[3] ? box[3] : 0)).toFixed(1)); });
}
function bokeh(g, n, seed, cols) {
  const r = rnd(seed), bs = [];
  for (let i = 0; i < n; i++) bs.push({ e: mk('circle', { r: (20 + r() * 60).toFixed(0), fill: cols[i % cols.length], opacity: (.12 + r() * .25).toFixed(2), filter: 'url(#blur8)' }, g), x: r() * 1080, y: r() * 1920, v: 8 + r() * 14, ph: r() * 6 });
  return t => bs.forEach(b => { b.e.setAttribute('cx', (b.x + Math.sin(t * .3 + b.ph) * 40).toFixed(1)); b.e.setAttribute('cy', (b.y - t * b.v).toFixed(1)); });
}
