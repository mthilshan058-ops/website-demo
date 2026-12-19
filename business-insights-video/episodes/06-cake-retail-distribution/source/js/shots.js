// Shots, timed to the narration word timestamps (global seconds).
const SHOTS = [];
function shot(a, b, xf, build) {
  const svg = mk('svg', { class: 'shot', viewBox: '0 0 1080 1920', width: 1080, height: 1920 });
  $('stage').insertBefore(svg, $('grain'));
  const s = { a, b, xf, svg }; s.update = build(svg, s); SHOTS.push(s); return s;
}
const A = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const W = 'Tamil';
function svgChip(g, x, y, txt, w) {
  return G(g, `<g><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="#0B192C" fill-opacity=".92" stroke="#FFC94A" stroke-width="3"/><text x="0" y="12" font-family="Pop, Tamil" font-weight="700" font-size="31" fill="#fff" text-anchor="middle">${txt}</text></g>`);
}
function scaleIn(e, x, y, k, s = 1) { T(e, x, y, 0, Math.max(.001, k * s)); e.setAttribute('opacity', cl(k * 1.5).toFixed(3)); }

// ================= 1. Akkaraipattu street, establishing (0 – 3.0)
shot(0, 3.0, 0, svg => {
  const L0 = layer(svg, .12), L1 = layer(svg, .35), L2 = layer(svg, .75), L3 = layer(svg, 1), L4 = layer(svg, 1.3);
  sky(L0, '#7dbde6', '#fde6bd', [880, 470, 340]);
  const cu = clouds(L0, 3, 200, 6);
  minaret(L1, 150, 1010, .95, '#8fae9f');
  farTrees(L1, 1010, '#6f9a7a', 7, '#d6e8ea');
  const bu = birds(L1, 5, 4);
  const p1 = palm(L2, 260, 1180, 820, .12, 1), p2 = palm(L2, 840, 1170, 900, -.1, 2);
  house(L2, -160, 1250, 560, 300, '#f2d3b3', '#b5543c', '#7a4b2a');
  house(L2, 1240, 1250, 560, 300, '#f6e7a8', '#a94b35', '#3b6ea5');
  house(L2, 540, 1250, 640, 340, '#cfe6d6', '#b4553a', '#2f6f73', { lit: true, tank: true });
  G(L3, `<rect x="-900" y="1400" width="2900" height="1100" fill="url(#road)"/><rect x="-900" y="1400" width="2900" height="26" fill="#7da35c"/>`);
  bwall(L3, 540, 1412, 2600, 110, '#efe3c8', 540);
  bush(L3, 120, 1420, 1.1); bush(L3, 980, 1420, 1.2);
  G(L3, `<g transform="translate(300 1420)"><rect x="-6" y="-330" width="12" height="330" fill="#8a8f96"/><rect x="-150" y="-430" width="300" height="110" rx="10" fill="#1f6b46"/><rect x="-142" y="-422" width="284" height="94" rx="7" fill="none" stroke="#fff" stroke-width="3"/>
    <text x="0" y="-380" font-family="Tamil" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">அக்கரைப்பற்று</text><text x="0" y="-342" font-family="Pop" font-weight="700" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">AKKARAIPATTU</text></g>`);
  const ped = person(L3, { kind: 'woman', skin: 'c', top: '#c2410c' });
  const tk = tuk(L3, '#1f8a4c', false);
  const p3 = palm(L4, -60, 2050, 1500, .14, 5, true), p4 = palm(L4, 1150, 2050, 1400, -.12, 6, true);
  sfx(0.1, 'amb_birds'); sfx(0.25, 'tukpass');
  return t => {
    const k = io(P(t, 0, 3.5));
    cam([L0, L1, L2, L3, L4], 540, lerp(1060, 1010, k), lerp(1.0, 1.16, k));
    cu(t); bu(t); p1(t); p2(t); p3(t); p4(t);
    T(tk.g, lerp(-420, 1550, P(t, .2, 3.2)), 1720, 0, .95); tk.update(t * 520);
    ped.set({ x: lerp(930, 760, P(t, 0, 3.5)), y: 1560, s: .72, flip: -1, walk: t * 7, look: -.5, ...alive(t, 2) });
  };
});

// ================= 2. Kitchen: decorating the cake, no orders (3.0 – 10.5)
shot(3.0, 10.5, .5, svg => {
  const BG = layer(svg, .6), MID = layer(svg, 1), FR = layer(svg, 1.08), LT = layer(svg, .9);
  const kb = kitchenBG(BG);
  const n = person(MID, { kind: 'nasrin', apron: true, skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  counter(FR, 1262);
  const cake = bdayCake(FR); T(cake, 400, 1262, 0, 1.15);
  const ph0 = phoneProp(FR, 1.3); ph0.setAttribute('transform', 'translate(800 1244) rotate(90) scale(1.3)');
  const bag = G(n.aL.prop, `<path d="M-16 -40 L16 -40 L4 26 L-4 26Z" fill="#fff" opacity=".92"/><path d="M-16 -40 L16 -40 L4 26 L-4 26Z" fill="#f8bbd0" opacity=".5"/><rect x="-5" y="24" width="10" height="12" fill="#c0c6cc"/>`);
  const ph = G(n.aR.prop, ''); const php = phoneProp(ph, 1);
  shafts(LT, 60, 330, -28, 3);
  const du = dust(LT, 26, [80, 400, 700, 900], 9);
  // inset: phone calendar with only two orders this month
  const ins = G(svg, `<g filter="url(#blur8)" opacity=".45"><circle r="214" fill="#000" transform="translate(0 14)"/></g><circle r="210" fill="#fff"/><circle r="210" fill="none" stroke="#FFC94A" stroke-width="8"/>
    <rect x="-120" y="-150" width="240" height="300" rx="26" fill="#1c2026"/><rect x="-108" y="-136" width="216" height="272" rx="16" fill="#f5f7fb"/>
    <rect x="-108" y="-136" width="216" height="48" rx="16" fill="#0B192C"/><text x="0" y="-104" font-family="Pop" font-weight="800" font-size="24" fill="#FFC94A" text-anchor="middle">Orders</text>
    ${Array.from({ length: 30 }, (_, i) => `<rect x="${-96 + (i % 6) * 33}" y="${-78 + Math.floor(i / 6) * 38}" width="28" height="32" rx="5" fill="${[8, 22].includes(i) ? '#fde2ea' : '#e6e9ef'}"/>${[8, 22].includes(i) ? `<g transform="translate(${-82 + (i % 6) * 33} ${-58 + Math.floor(i / 6) * 38})"><rect x="-9" y="-6" width="18" height="12" rx="2" fill="#f48fb1"/><rect x="-6" y="-12" width="12" height="7" rx="2" fill="#fff"/><rect x="-1" y="-18" width="2" height="6" fill="#64b5f6"/></g>` : ''}`).join('')}
    <text x="0" y="128" font-family="Tamil" font-weight="700" font-size="21" fill="#d6336c" text-anchor="middle">விசேட நாட்கள் மட்டும்</text>`);
  const dots = G(svg, `<circle cx="0" cy="0" r="9" fill="#fff"/><circle cx="26" cy="-34" r="13" fill="#fff"/>`);
  const mk2 = kb.cal.querySelector('.mk');
  sfx(3.0, 'whoosh'); sfx(3.2, 'amb_room'); sfx(5.6, 'tap'); sfx(6.05, 'pop'); sfx(8.3, 'sigh');
  return t => {
    const k = io(P(t, 3.0, 10.6)), k2 = io(P(t, 5.8, 9.5));
    cam([BG, MID, FR, LT], lerp(560, 610, k), lerp(960, 900, k), lerp(1.0, 1.08, k) + .1 * k2);
    du(t);
    const pick = io(P(t, 5.3, 6.0)), sad = sm(P(t, 6.6, 7.6)), sad2 = sm(P(t, 8.2, 9.0));
    const pipe = Math.sin(t * 5) * 6 * (1 - pick);
    const aL = A([20, 175 + pipe], [24, 150], pick), aR = A([-12, 4], [-15, 150], pick);
    n.set({ x: 600, y: 1700, s: 2.0, ...alive(t, 1), aL, aR, aLh: -(aL[0] + aL[1]) + 10 * (1 - pick), aRh: -(aR[0] + aR[1]) + 10,
      look: lerp(-.5, .35, pick), lookY: lerp(.9, .8, pick), smile: lerp(.45, -.7, sad), brow: lerp(.15, -1, sad), tilt: lerp(-3, -7, sad2) + (1 - pick) * Math.sin(t * 1.3) * 1.5,
      bob: lerp(0, -10, sad2) + Math.sin(t * 2) * 1.5 });
    bag.setAttribute('opacity', (1 - pick).toFixed(2));
    ph.setAttribute('opacity', pick > .4 ? 1 : 0); ph0.setAttribute('opacity', pick > .4 ? 0 : 1);
    const ip = pop(t, 6.0, .5) * (1 - sm(P(t, 9.9, 10.3)));
    scaleIn(ins, 790, 470, ip); scaleIn(dots, 690, 700, ip);
    mk2.setAttribute('stroke-width', 1); mk2.querySelectorAll('circle').forEach(c => c.setAttribute('stroke-width', (4 + 5 * Math.max(0, Math.sin((t - 5.5) * 6)) * fio(t, 5.5, 7.5)).toFixed(1)));
    cake.querySelectorAll('.fl').forEach((f, i) => f.setAttribute('opacity', 0));
  };
});

// ================= 3. The advisor's visit (10.5 – 19.15)
shot(10.5, 19.15, .5, svg => {
  const BG = layer(svg, .6), MID = layer(svg, 1), FR = layer(svg, 1.06);
  G(BG, `<rect x="-600" y="-400" width="2300" height="2800" fill="#dfe7d3"/><rect x="-600" y="-400" width="2300" height="2800" fill="url(#shadeH)" opacity=".5"/>
   <rect x="-600" y="1180" width="2300" height="1200" fill="#c9b08a"/>`);
  const gard = G(BG, '');
  G(gard, `<clipPath id="arch"><path d="M330 1180 L330 600 Q540 380 750 600 L750 1180Z"/></clipPath>`);
  const gin = G(gard, '', { 'clip-path': 'url(#arch)' });
  sky(gin, '#8ccbea', '#fbe8c6'); farTrees(gin, 980, '#6f9a7a', 3, '#dbeaea');
  const gp = palm(gin, 620, 1180, 640, -.1, 8); bush(gin, 420, 1180, 1.2); bush(gin, 700, 1190, 1);
  const gb = birds(gin, 3, 9);
  G(BG, `<path d="M330 1180 L330 600 Q540 380 750 600 L750 1180" fill="none" stroke="#f3ecd9" stroke-width="30"/>
   <g transform="translate(150 640)"><rect x="-110" y="-90" width="220" height="170" rx="6" fill="#8a5a33"/><rect x="-98" y="-78" width="196" height="146" fill="#f6e7c8"/><path d="M-98 40 Q-40 -20 0 20 Q50 -40 98 30 L98 68 L-98 68Z" fill="#7fb36a"/><circle cx="50" cy="-30" r="18" fill="#f5b041"/></g>
   <g transform="translate(940 1180)"><path d="M-60 0 L-48 -110 L48 -110 L60 0Z" fill="#c0643f"/><path d="M-60 0 L-48 -110 L48 -110 L60 0Z" fill="url(#shadeH)"/>${[-160, -130, -100, -70, -40, -15, 15, 40].map((a, i) => `<path d="M0 -110 q${Math.cos(a * Math.PI / 180) * 60} ${Math.sin(a * Math.PI / 180) * 90} ${Math.cos(a * Math.PI / 180) * 110} ${Math.sin(a * Math.PI / 180) * 170 + 40}" stroke="${i % 2 ? '#3f7a34' : '#5c9a46'}" stroke-width="26" stroke-linecap="round" fill="none"/>`).join('')}</g>`);
  const fan = G(BG, ''); T(fan, 540, 250);
  G(fan, `<rect x="-4" y="-80" width="8" height="70" fill="#7a7f86"/><circle r="22" fill="#9aa1a8"/>`);
  const blades = G(fan, `${[0, 120, 240].map(a => `<path d="M0 -6 L190 -18 Q205 0 190 18 L0 6Z" fill="#b48a5a" transform="rotate(${a}) scale(1 .35)"/>`).join('')}`);
  const adv = person(MID, { kind: 'advisor', skin: 'b', top: '#24477a' });
  const n = person(MID, { kind: 'nasrin', skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  G(FR, `<rect x="-600" y="1270" width="2300" height="900" fill="#f7f1e6"/><rect x="-600" y="1270" width="2300" height="900" fill="url(#shadeV)"/>
   <rect x="-600" y="1258" width="2300" height="24" rx="6" fill="#fffaf2"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${-600 + i * 40}" cy="1300" r="12" fill="none" stroke="#e8dcc5" stroke-width="4"/>`).join('')}`);
  const bagp = G(FR, `<path d="M-70 0 L-60 -120 L60 -120 L70 0Z" fill="#8a3b52"/><path d="M-70 0 L-60 -120 L60 -120 L70 0Z" fill="url(#shadeH)"/><path d="M-36 -120 Q0 -190 36 -120" stroke="#5e2438" stroke-width="10" fill="none"/>`); T(bagp, 130, 1272);
  const pr = [['loaf', 360], ['choco', 560], ['cups', 770]].map(([ty, x]) => ({ g: product(FR, ty), x }));
  const sp = G(FR, ''); const sparks = Array.from({ length: 10 }, (_, i) => mk('path', { d: 'M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3Z', fill: '#FFE08A' }, sp));
  const th = G(svg, `<g filter="url(#blur8)" opacity=".4"><circle r="200" fill="#000" transform="translate(0 14)"/></g><circle r="196" fill="#fffdf7"/><circle r="196" fill="none" stroke="#FFC94A" stroke-width="7"/>
    <g transform="translate(0 40)"><rect x="-150" y="-170" width="300" height="230" rx="10" fill="#6a4a30"/><rect x="-140" y="-160" width="280" height="210" fill="#4a3220"/>
    <rect x="-140" y="-62" width="280" height="10" fill="#caa577"/><rect x="-140" y="40" width="280" height="10" fill="#caa577"/>
    <rect x="-160" y="-205" width="320" height="44" rx="8" fill="#1f6b46"/><text x="0" y="-174" font-family="Tamil" font-weight="800" font-size="26" fill="#fff" text-anchor="middle">கடை</text></g>`);
  const thp = G(th, ''); [['loaf', -88, 22], ['cups', 70, 22], ['choco', -70, 124], ['loaf', 82, 124]].forEach(([ty, x, y]) => { const g = product(thp, ty); T(g, x, y, 0, .62); });
  const thd = G(svg, `<circle cx="0" cy="0" r="10" fill="#fffdf7"/><circle cx="-24" cy="-40" r="15" fill="#fffdf7"/>`);
  sfx(10.5, 'whoosh'); sfx(10.6, 'amb_birds2'); [14.7, 15.25, 15.8].forEach(x => sfx(x, 'pop')); sfx(14.7, 'shimmer'); sfx(17.25, 'bubble'); sfx(17.4, 'shimmer');
  return t => {
    const k = io(P(t, 10.5, 19.2));
    cam([BG, MID, FR], lerp(540, 600, k), lerp(1010, 950, k), lerp(1.0, 1.14, k));
    gp(t); gb(t); blades.setAttribute('transform', `rotate(${(t * 220) % 360})`);
    const lv = level('adv', t), talk = cl(lv * 1.15);
    // advisor gestures
    const g1 = fio(t, 11.0, 13.6, .5), g2 = fio(t, 14.4, 16.6, .4), g3 = fio(t, 16.9, 18.7, .4);
    let aR = [-12, -12]; aR = A(aR, [-62, -48], g1); aR = A(aR, [-30, 30], g2); aR = A(aR, [-38, -100], g3);
    adv.set({ x: 320, y: 1720, s: 1.9, ...alive(t, 4), aL: [10, 8], aR, look: .85, lookY: g2 * .8, open: talk, smile: .35 + talk * .1, brow: .2 + talk * .25,
      tilt: 3 + Math.sin(t * 3.1) * 2 * cl(lv * 2), lean: 1.5 });
    const surp = fio(t, 14.8, 17.3, .3), joy = sm(P(t, 17.2, 17.8));
    const aLn = A([10, 8], [16, -118], joy), aRn = A([-10, -8], [-16, 118], joy);
    n.set({ x: 770, y: 1720, s: 1.9, ...alive(t, 7), aL: aLn, aR: aRn, look: lerp(-.85, -.2, surp) - joy * .4, lookY: surp * .8, smile: lerp(.1, .3, surp) + joy * .85, open: surp * .35 + joy * .25,
      brow: .2 + surp * .7 + joy * .3, squint: joy * .45, tilt: -2 - joy * 4 + Math.sin(t * 1.6) * 1, lean: -1.5 });
    pr.forEach((p, i) => { const a0 = 14.7 + i * .55, kk = pop(t, a0, .5); T(p.g, p.x, 1276 - (1 - sm(P(t, a0, a0 + .35))) * 60, 0, Math.max(.001, kk * 1.5)); p.g.setAttribute('opacity', cl(kk * 2)); });
    sparks.forEach((s, i) => { const a0 = 14.7 + (i % 3) * .55, q = P(t, a0, a0 + .8), ang = i * 1.9; s.setAttribute('transform', `translate(${pr[i % 3].x + Math.cos(ang) * 120 * q} ${1190 + Math.sin(ang) * 80 * q - 40 * q}) scale(${(Math.sin(q * Math.PI) * 1.3).toFixed(3)})`); s.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); });
    const tp = pop(t, 17.25, .5);
    scaleIn(th, 780, 455, tp); scaleIn(thd, 780, 690, tp);
  };
});

// ================= 4. Learning at the food technology lab (19.15 – 32.0)
shot(19.15, 32.0, .5, svg => {
  const BG = layer(svg, .55), CH = layer(svg, .85), MID = layer(svg, 1), FR = layer(svg, 1.05);
  G(BG, `<rect x="-600" y="-400" width="2300" height="2800" fill="#dfe8ef"/><rect x="-600" y="-400" width="2300" height="2800" fill="url(#shadeH)" opacity=".5"/>
   <rect x="-600" y="300" width="2300" height="230" fill="#f6f8fa"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-560 + i * 200}" y="310" width="190" height="210" rx="6" fill="#fff" stroke="#d5dde5" stroke-width="3"/><rect x="${-560 + i * 200 + 85}" y="490" width="20" height="8" rx="3" fill="#9aa5b1"/>`).join('')}
   <rect x="-600" y="530" width="2300" height="16" fill="#c5cfd8"/>
   <g transform="translate(130 760)"><rect x="-150" y="-170" width="300" height="340" rx="8" fill="#eef2f5"/><rect x="-136" y="-156" width="272" height="312" fill="#bfe1ef"/>${Array.from({ length: 13 }, (_, i) => `<rect x="-136" y="${-156 + i * 24}" width="272" height="14" fill="#f4f7f9" opacity=".9"/>`).join('')}</g>
   <g transform="translate(560 700)">${[0, 1].map(r => `<rect x="-170" y="${r * 150}" width="340" height="12" fill="#b9c4ce"/>`).join('')}
   ${[-130, -70, -10, 50, 110].map((x, i) => `<g transform="translate(${x} -2)"><path d="M-16 0 L-16 -50 L-8 -62 L8 -62 L16 -50 L16 0Z" fill="#e8f4fa" opacity=".9" stroke="#9fb6c4" stroke-width="2"/><rect x="-15" y="-26" width="30" height="25" fill="${['#f4a261', '#2a9d8f', '#e9c46a', '#e76f51', '#8ab17d'][i]}" opacity=".8"/></g>`).join('')}
   ${[-120, -40, 40, 120].map((x, i) => `<g transform="translate(${x} 148)"><path d="M-10 0 L-10 -40 L-26 -70 L26 -70 L10 -40 L10 0Z" transform="scale(1 -1) translate(0 70)" fill="#e8f4fa" opacity=".9" stroke="#9fb6c4" stroke-width="2"/><rect x="-24" y="-22" width="48" height="20" rx="4" fill="${['#9b5de5', '#f15bb5', '#00bbf9', '#fee440'][i]}" opacity=".75"/></g>`).join('')}</g>
   <text x="420" y="610" font-family="Pop" font-weight="700" font-size="30" fill="#7c8a97" text-anchor="middle" letter-spacing="6">FOOD TECHNOLOGY LAB</text>`);
  // shelf-life chamber
  const chb = G(CH, `<g transform="translate(930 1290)"><rect x="-150" y="-600" width="300" height="600" rx="14" fill="#c9d1d8"/><rect x="-150" y="-600" width="300" height="600" rx="14" fill="url(#shadeH)"/>
    <rect x="-128" y="-520" width="256" height="480" rx="8" fill="#a9c7d6" opacity=".7"/>${[-400, -270, -140].map(y => `<rect x="-128" y="${y}" width="256" height="8" fill="#e3e9ee"/>`).join('')}
    <rect x="-128" y="-520" width="256" height="480" rx="8" fill="url(#gloss)" opacity=".7"/>
    <rect x="-110" y="-584" width="220" height="52" rx="8" fill="#10202c"/><text class="disp" x="-96" y="-546" font-family="Pop" font-weight="700" font-size="30" fill="#4cff9a">25.0°C</text><text class="day" x="98" y="-546" font-family="Pop" font-weight="700" font-size="24" fill="#ffd166" text-anchor="end">D01</text></g>`);
  [[-60, -400, 'cups'], [60, -400, 'loaf'], [-60, -270, 'choco'], [60, -270, 'cups'], [0, -140, 'loaf']].forEach(([x, y, ty]) => { const g = product(chb.firstElementChild, ty); T(g, x, y - 4, 0, .62); });
  const tech = person(MID, { kind: 'tech', skin: 'c', glasses: true });
  const n = person(MID, { kind: 'nasrin', skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  const tab = G(tech.aR.prop, `<rect x="-46" y="-34" width="92" height="64" rx="8" fill="#20262e"/><rect x="-40" y="-28" width="80" height="52" rx="4" fill="#eaf6ff"/><path d="M-34 16 L-18 4 L-4 8 L12 -8 L32 -18" stroke="#2a9d8f" stroke-width="4" fill="none"/>`);
  const note = G(n.aL.prop, `<rect x="-34" y="-46" width="68" height="88" rx="6" fill="#f5c542"/><rect x="-28" y="-40" width="56" height="76" fill="#fffbea"/>${[0, 1, 2, 3, 4].map(i => `<rect x="-22" y="${-30 + i * 14}" width="${44 - (i % 2) * 14}" height="4" fill="#b0b8c0"/>`).join('')}`);
  const pen = G(n.aR.prop, `<rect x="-3" y="-30" width="6" height="40" rx="2" fill="#2e86c1"/>`);
  G(FR, `<rect x="-600" y="1290" width="2300" height="900" fill="#7d93a8"/><rect x="-600" y="1290" width="2300" height="900" fill="url(#shadeV)"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${-560 + i * 260}" y="1350" width="230" height="420" rx="8" fill="#000" opacity=".09"/><rect x="${-560 + i * 260 + 95}" y="1380" width="40" height="8" rx="4" fill="#dfe6ec"/>`).join('')}
   <rect x="-600" y="1270" width="2300" height="30" rx="4" fill="#f4f6f8"/><rect x="-600" y="1296" width="2300" height="6" fill="#b9c4ce"/>`);
  // heat sealer
  const sealer = G(FR, `<rect x="-90" y="-70" width="180" height="70" rx="10" fill="#3f4c5a"/><rect x="-90" y="-70" width="180" height="70" rx="10" fill="url(#shadeV)"/><rect x="-70" y="-84" width="140" height="16" rx="4" fill="#c9d1d8"/><circle cx="60" cy="-36" r="9" fill="#e63946"/><circle cx="30" cy="-36" r="9" fill="#2a9d8f"/>`); T(sealer, 170, 1272);
  const jaw = G(sealer, `<rect x="-6" y="-10" width="160" height="18" rx="6" fill="#9aa5b1"/><rect x="140" y="-24" width="30" height="40" rx="8" fill="#e63946"/>`);
  const sealedPack = product(FR, 'cups');
  // beakers with bubbles
  const bk = G(FR, `<g transform="translate(520 1272)"><path d="M-40 0 L-40 -110 L40 -110 L40 0Z" fill="#e8f6fb" opacity=".8" stroke="#9fb6c4" stroke-width="3"/><rect x="-38" y="-62" width="76" height="60" fill="#f4a261" opacity=".75"/>
    <g transform="translate(110 0)"><path d="M-14 -120 L-14 -70 L-50 0 L50 0 L14 -70 L14 -120Z" fill="#e8f6fb" opacity=".8" stroke="#9fb6c4" stroke-width="3"/><path d="M-36 -26 L36 -26 L50 0 L-50 0Z" fill="#8ecae6" opacity=".85"/></g>
    <g transform="translate(-140 0)"><rect x="-60" y="-26" width="120" height="26" rx="6" fill="#dfe6ec"/><rect x="-44" y="-36" width="88" height="10" rx="3" fill="#b9c4ce"/><rect x="-26" y="-20" width="52" height="14" rx="3" fill="#10202c"/><text x="0" y="-9" font-family="Pop" font-weight="700" font-size="12" fill="#4cff9a" text-anchor="middle">120g</text><path d="M-30 -36 Q0 -70 30 -36Z" fill="#e0a24b"/></g></g>`);
  const bub = Array.from({ length: 9 }, () => mk('circle', { r: 4, fill: '#fff', opacity: .8 }, bk));
  const chipA = svgChip(FR, 640, 1370, 'உற்பத்தித் தொழில்நுட்பம்', 430);
  const chipB = svgChip(CH, 860, 630, 'Shelf Life Testing', 330);
  const chipC = svgChip(FR, 300, 1370, 'Packaging', 220);
  const steam = G(FR, '', { filter: 'url(#blur4)' }); const puffs = Array.from({ length: 6 }, () => mk('circle', { r: 16, fill: '#fff' }, steam));
  sfx(19.15, 'whoosh'); sfx(19.3, 'amb_lab');
  sfx(20.34, 'swoosh2'); sfx(20.5, 'ding'); sfx(22.64, 'swoosh2'); sfx(22.8, 'ding');
  sfx(25.84, 'pop'); sfx(26.0, 'bubbles'); sfx(27.14, 'pop'); [27.4, 27.75, 28.1].forEach(x => sfx(x, 'beep')); sfx(28.94, 'pop'); sfx(29.2, 'stamp'); sfx(29.35, 'steam'); sfx(29.9, 'ding');
  return t => {
    const k = io(P(t, 19.15, 32.1));
    cam([BG, CH, MID, FR], lerp(470, 580, k), lerp(1010, 1030, k), lerp(1.06, 1.14, k));
    const seal = P(t, 28.9, 29.3), sealUp = P(t, 29.5, 29.9), jawA = -28 * (1 - sm(seal)) + -28 * sm(sealUp);
    T(jaw, -80, -84, jawA);
    const reach = fio(t, 28.4, 30.0, .4), show = fio(t, 21.0, 27.6, .5);
    let tR = A([-14, -14], [-30, 112], show);
    tech.set({ x: 360, y: 1770, s: 1.85, ...alive(t, 3), aL: A([12, 8], [38, -10], reach), aR: tR, aRh: -(tR[0] + tR[1]) * show, look: lerp(.6, -.3, reach), lookY: show * .5 + reach * .6,
      open: (Math.sin(t * 9) * .5 + .5) * .35 * fio(t, 20, 31, .5) * (t % 2.6 < 1.7 ? 1 : 0), smile: .4, brow: .25 });
    const write = fio(t, 23.0, 31.5, .5);
    const nL = A([14, 8], [26, -120], write), nR = A([-12, -8], [-26, 108 + Math.sin(t * 11) * 5 * write], write);
    n.set({ x: 720, y: 1770, s: 1.85, ...alive(t, 6), aL: nL, aR: nR, aLh: -(nL[0] + nL[1]) * write, aRh: (-(nR[0] + nR[1]) + 30) * write,
      look: lerp(-.7, -.2, write * .5), lookY: .3 + write * .5 * ((t % 3) < 2 ? 1 : 0), smile: .45, brow: .35, tilt: -2 + Math.sin(t * 1.2) * 1.5 });
    chb.querySelector('.day').textContent = 'D' + String(1 + Math.floor(cl((t - 27.1) / 2.6) * 13)).padStart(2, '0');
    chb.querySelector('.disp').setAttribute('opacity', (t > 27.1 && t < 29) ? (Math.sin(t * 18) > 0 ? 1 : .35) : 1);
    bub.forEach((b, i) => { const ph = (t * .9 + i / 9) % 1; b.setAttribute('cx', (110 + Math.sin(i * 3 + t * 3) * 18).toFixed(1)); b.setAttribute('cy', (-10 - ph * 60).toFixed(1)); b.setAttribute('opacity', (t > 25.8 ? (1 - ph) * .9 : 0).toFixed(2)); });
    const sp = P(t, 29.4, 30.0);
    T(sealedPack, 170 + 160 * oc(sp), 1272 - 90 * Math.sin(sp * Math.PI), 0, Math.max(.001, sp > 0 ? .95 : 0));
    puffs.forEach((p, i) => { const q = P(t, 29.25 + i * .06, 30.2 + i * .06); p.setAttribute('cx', (240 + i * 14 + q * 30).toFixed(1)); p.setAttribute('cy', (1180 - q * 160).toFixed(1)); p.setAttribute('r', (10 + q * 30).toFixed(1)); p.setAttribute('opacity', (Math.sin(q * Math.PI) * .7).toFixed(2)); });
    chipA.setAttribute('opacity', 0);
    chipB.setAttribute('opacity', 0);
    chipC.setAttribute('opacity', 0);
  };
});

// ================= 5. Production at home: permits, quality, own brand (32.0 – 37.35)
shot(32.0, 37.35, .5, svg => {
  const BG = layer(svg, .6), MID = layer(svg, 1), FR = layer(svg, 1.08), LT = layer(svg, .9);
  kitchenBG(BG);
  const n = person(MID, { kind: 'nasrin', apron: true, skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  const lab = G(n.aR.prop, label(0, 0, 1.2));
  counter(FR, 1262);
  const types = ['loaf', 'cups', 'choco', 'loaf', 'cups', 'choco'];
  const ps = types.map((ty, i) => ({ g: product(FR, ty), x: 130 + i * 165 }));
  const cart = carton(FR, 1.25);
  shafts(LT, 60, 330, -28, 3);
  sfx(32.0, 'whoosh'); sfx(32.05, 'shimmer'); ps.forEach((p, i) => sfx(32.3 + i * .32, 'pop2'));
  sfx(33.09, 'tick'); sfx(34.19, 'tick'); sfx(36.09, 'stamp'); sfx(36.2, 'ding');
  return t => {
    const k = io(P(t, 32.0, 37.4));
    cam([BG, MID, FR, LT], 560, lerp(900, 940, k), lerp(1.04, 1.14, k));
    const w1 = Math.sin(t * 6.5), w2 = Math.sin(t * 6.5 + 2);
    const aL = [22 + w1 * 4, 150 + w1 * 10], aR = [-22 - w2 * 4, -150 - w2 * 10];
    n.set({ x: 560, y: 1700, s: 2.0, ...alive(t, 1), aL, aR, aRh: -(aR[0] + aR[1]), look: Math.sin(t * .9) * .5, lookY: .8, smile: .7, brow: .3, squint: .15, tilt: Math.sin(t * 1.1) * 2 });
    lab.setAttribute('opacity', fio(t, 35.6, 36.4, .15));
    ps.forEach((p, i) => { const a0 = 32.3 + i * .32, q = oc(P(t, a0, a0 + .45)); T(p.g, p.x - 260 * (1 - q), 1272, 0, 1.12); p.g.setAttribute('opacity', q > 0 ? 1 : 0); });
    const cq = pop(t, 34.7, .5); T(cart, 900, 1150 - 0 * cq, 0, Math.max(.001, cq)); cart.setAttribute('opacity', cq > 0 ? 1 : 0);
  };
});

// ================= 6. Delivering through Akkaraipattu (37.35 – 39.9)
shot(37.35, 39.9, .3, svg => {
  const L0 = layer(svg, .1), L1 = layer(svg, .3), L2 = layer(svg, .7), L3 = layer(svg, 1), L4 = layer(svg, 1.35);
  sky(L0, '#84c2e8', '#fde9c4', [300, 500, 300]); const cu = clouds(L0, 8, 240, 6);
  farTrees(L1, 1040, '#6f9a7a', 12, '#d6e8ea'); minaret(L1, 1500, 1040, 1, '#8fae9f');
  const pl = [];
  const hs = [['#f2d3b3', '#b5543c', '#7a4b2a'], ['#d6e7f3', '#a94b35', '#2f6f73'], ['#f6e7a8', '#b4553a', '#3b6ea5'], ['#f5d1d8', '#9e4a36', '#6d4c41'], ['#dcefd2', '#b5543c', '#8a5a33']];
  for (let i = 0; i < 7; i++) { if (i % 2 === 0) pl.push(palm(L2, -200 + i * 520 + 230, 1240, 780 + (i % 3) * 60, (i % 2 ? -.1 : .1), 20 + i)); const h = hs[i % hs.length]; house(L2, -200 + i * 520, 1280, 440, 280, h[0], h[1], h[2], { tank: i % 3 === 1 }); }
  G(L3, `<rect x="-900" y="1380" width="5200" height="1100" fill="url(#road)"/><rect x="-900" y="1380" width="5200" height="24" fill="#7da35c"/>${Array.from({ length: 40 }, (_, i) => `<rect x="${-800 + i * 130}" y="1800" width="70" height="10" rx="5" fill="#fff" opacity=".45"/>`).join('')}`);
  bwall(L3, 1700, 1392, 5200, 90, '#efe3c8');
  G(L3, `<g transform="translate(1330 1392)"><rect x="-6" y="-330" width="12" height="330" fill="#8a8f96"/><rect x="-150" y="-430" width="300" height="110" rx="10" fill="#1f6b46"/><rect x="-142" y="-422" width="284" height="94" rx="7" fill="none" stroke="#fff" stroke-width="3"/>
    <text x="0" y="-380" font-family="Tamil" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">அக்கரைப்பற்று</text><text x="0" y="-342" font-family="Pop" font-weight="700" font-size="22" fill="#fff" text-anchor="middle" letter-spacing="3">AKKARAIPATTU</text></g>`);
  bush(L3, 400, 1392, 1); bush(L3, 2200, 1392, 1.1);
  const tk = tuk(L3, '#1f8a4c', true);
  const dustG = G(L3, '', { filter: 'url(#blur4)' }); const dp = Array.from({ length: 8 }, () => mk('circle', { r: 20, fill: '#e3cfa8' }, dustG));
  const f1 = palm(L4, 900, 2150, 1500, -.1, 31, true), f2 = palm(L4, 2200, 2150, 1500, .1, 32, true);
  sfx(37.35, 'tukdrive'); sfx(38.3, 'horn');
  return t => {
    const lt = t - 37.35, cx = 540 + lt * 300;
    cam([L0, L1, L2, L3, L4], cx, 1020, 1.0);
    cu(t); pl.forEach(p => p(t)); f1(t); f2(t);
    const tx = cx - 40;
    T(tk.g, tx, 1640 + Math.sin(t * 18) * 2, Math.sin(t * 9) * .4, 1.2); tk.update(t * 700);
    dp.forEach((d, i) => { const q = ((lt * 1.6 + i / 8) % 1); d.setAttribute('cx', (tx - 300 - q * 220).toFixed(1)); d.setAttribute('cy', (1620 - q * 70).toFixed(1)); d.setAttribute('r', (10 + q * 40).toFixed(1)); d.setAttribute('opacity', ((1 - q) * .55).toFixed(2)); });
  };
});

// ================= 7. Handing over to the shop (39.9 – 42.1)
shot(39.9, 42.1, .3, svg => {
  const BG = layer(svg, .5), SH = layer(svg, .9), KP = layer(svg, .9), CT = layer(svg, .9), MID = layer(svg, 1);
  sky(BG, '#8ccbea', '#fbe8c6'); farTrees(BG, 900, '#6f9a7a', 15, '#d6e8ea');
  G(SH, `<rect x="-600" y="1350" width="2300" height="1000" fill="url(#road)"/>`);
  shopFront(SH, 560, 1350, 1000, CT);
  const kp = person(KP, { kind: 'shop', skin: 'c', top: '#8fb8d8' });
  const tk = tuk(BG, '#1f8a4c', false); T(tk.g, -60, 1450, 0, .8);
  const n = person(MID, { kind: 'nasrin', skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  const box = carton(MID, 1.15);
  sfx(39.9, 'whoosh'); sfx(41.1, 'thud'); sfx(41.5, 'ding');
  return t => {
    const k = io(P(t, 39.9, 42.2));
    cam([BG, SH, KP, CT, MID], lerp(520, 560, k), lerp(1010, 990, k), lerp(1.0, 1.07, k));
    const hand = io(P(t, 40.3, 41.1));
    const nL = A([10, -82], [-10, -95], hand), nR = A([-10, 82], [-48, 40], hand);
    n.set({ x: 300, y: 1820, s: 1.75, ...alive(t, 2), aL: nL, aR: nR, look: .8, lookY: .1, smile: .75, brow: .35, tilt: 2, lean: hand * 3 });
    T(box, lerp(410, 690, hand), lerp(1300, 1222, hand) - Math.sin(hand * Math.PI) * 50, 0, 1.15);
    const rc = fio(t, 40.7, 42.4, .3);
    kp.set({ x: 760, y: 1640, s: 1.6, ...alive(t, 5), aL: A([12, 8], [55, -20], rc), aR: [-12, -8], look: -.8, lookY: .2 * rc, smile: .4 + rc * .5, brow: .3 + rc * .3, tilt: -2 + Math.sin(t * 4) * 2 * rc, squint: rc * .3 });
  };
});

// ================= 8. Customers buying at the shop (42.1 – 45.85)
shot(42.1, 45.85, .4, svg => {
  const BG = layer(svg, .6), SHF = layer(svg, .85), KP = layer(svg, 1), CT = layer(svg, 1), CU = layer(svg, 1.1);
  G(BG, `<rect x="-600" y="-400" width="2300" height="2800" fill="#efe2c8"/>`);
  const back = G(BG, ''); shopFront(back, 540, 1500, 1500, G(BG, '')); T(back, 540, 1350, 0, 1.15); back.setAttribute('transform', 'translate(-80 -150) scale(1.15)');
  // featured shelf with Nasrin's products
  G(SHF, `<rect x="40" y="880" width="1000" height="300" rx="10" fill="#5a3c24"/><circle cx="540" cy="1010" r="380" fill="url(#glowW)" opacity=".55"/><rect x="40" y="1160" width="1000" height="22" fill="#caa577"/><rect x="40" y="1182" width="1000" height="30" fill="#FFC94A"/><text x="540" y="1206" font-family="Pop, Tamil" font-weight="800" font-size="24" fill="#0B192C" text-anchor="middle">புதிது · NASRIN'S HOME BAKES</text>`);
  const fp = [['loaf', 150], ['cups', 330], ['choco', 500], ['loaf', 670], ['cups', 850], ['choco', 990]].map(([ty, x]) => { const g = product(SHF, ty); T(g, x, 1160, 0, 1.25); return { g, x }; });
  const kp = person(KP, { kind: 'shop', skin: 'c', top: '#8fb8d8' });
  const ph = G(kp.aR.prop, ''); phoneProp(ph, .9);
  G(CT, `<rect x="640" y="1340" width="900" height="700" fill="url(#wood)"/><rect x="630" y="1328" width="920" height="20" rx="5" fill="#d9a774"/>
    <g transform="translate(940 1330)"><rect x="-70" y="-70" width="140" height="70" rx="8" fill="#2b2f36"/><rect x="-56" y="-60" width="112" height="26" rx="4" fill="#4cff9a" opacity=".85"/><rect x="-60" y="-26" width="120" height="20" rx="3" fill="#444"/></g>`);
  const mom = person(CU, { kind: 'woman', skin: 'b', top: '#0f766e', blouse: '#7b1f3a' });
  const boy = person(CU, { kind: 'boy', skin: 'a' });
  const grab = G(boy.aR.prop, ''); const gp = product(grab, 'cups'); T(gp, 0, 30, 0, .9);
  sfx(42.1, 'whoosh'); sfx(42.2, 'amb_shop'); sfx(43.15, 'pop'); sfx(43.9, 'cash'); sfx(44.95, 'dial');
  return t => {
    const k = io(P(t, 42.1, 45.9));
    cam([BG, SHF, KP, CT, CU], lerp(520, 600, k), lerp(1000, 980, k), lerp(1.02, 1.1, k));
    const up = fio(t, 42.6, 44.3, .4), took = t > 43.15 ? 1 : 0;
    const bR = A([-10, -8], [-160, 8], up);
    boy.set({ x: 470, y: 1930, s: 1.5, ...alive(t, 8), aL: [10, 8], aR: bR, aRh: -(bR[0] + bR[1]) * up, look: .4, lookY: -1 * up, smile: .5 + took * .4, brow: .4 });
    grab.setAttribute('opacity', took * (t < 44.6 ? 1 : 1));
    fp[2].g.setAttribute('opacity', 1);
    mom.set({ x: 230, y: 1940, s: 1.85, ...alive(t, 9), aL: [10, 8], aR: A([-10, -8], [-30, 60], fio(t, 43.6, 45.0, .3)), look: .7, lookY: -.3, smile: .6, brow: .3 });
    const call = io(P(t, 44.9, 45.4));
    const kR = A([-12, -8], [-120, 229], call);
    kp.set({ x: 860, y: 1680, s: 1.7, ...alive(t, 3), aL: A([12, 8], [30, -60], fio(t, 43.5, 44.4, .3)), aR: kR, aRh: -(kR[0] + kR[1]) + 90 * call, look: -.6 + call * .5, lookY: .2, smile: .55 + call * .3, brow: .3,
      open: call * (Math.sin(t * 12) * .5 + .5) * .5, tilt: call * 6 });
    ph.setAttribute('opacity', call > .3 ? 1 : 0);
  };
});

// ================= 9. Nasrin gets the call; more orders (45.85 – 49.35)
shot(45.85, 49.35, .4, svg => {
  const BG = layer(svg, .6), MID = layer(svg, 1), FR = layer(svg, 1.08), LT = layer(svg, .9);
  kitchenBG(BG);
  const n = person(MID, { kind: 'nasrin', apron: true, skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  const ph = G(n.aR.prop, ''); phoneProp(ph, .9);
  counter(FR, 1262);
  G(FR, `<g transform="translate(300 1262)"><rect x="-200" y="-30" width="400" height="30" rx="6" fill="#b9c0c7"/>${[-150, -90, -30, 30, 90, 150].map((x, i) => `<g transform="translate(${x} -30)"><path d="M-22 0 L-26 -30 L26 -30 L22 0Z" fill="${['#f48fb1', '#81c7e8', '#ffd54f'][i % 3]}"/><path d="M-28 -30 q0 -26 28 -28 q28 2 28 28z" fill="${['#fff', '#6d3b23', '#fce4ec'][i % 3]}"/><circle cx="0" cy="-58" r="6" fill="#d7263d"/></g>`).join('')}</g>`);
  [[760, 'loaf'], [880, 'cups'], [820, 'choco']].forEach(([x, ty], i) => { const g = product(FR, ty); T(g, x, 1272 - (i === 2 ? 90 : 0), 0, 1.05); });
  const c2 = carton(FR, 1.1); T(c2, 1010, 1272, 0, 1.1);
  shafts(LT, 60, 330, -28, 3);
  sfx(45.85, 'whoosh'); sfx(45.95, 'ring'); sfx(46.12, 'notif'); sfx(46.82, 'notif'); sfx(47.52, 'notif'); sfx(47.0, 'laugh');
  return t => {
    const k = io(P(t, 45.85, 49.4));
    cam([BG, MID, FR, LT], lerp(560, 580, k), lerp(940, 900, k), lerp(1.05, 1.16, k));
    const up = io(P(t, 45.85, 46.25));
    const aR = A([-12, -8], [-120, 229], up);
    const g = fio(t, 46.4, 48.6, .4);
    n.set({ x: 560, y: 1700, s: 2.0, ...alive(t, 1), aR, aRh: -(aR[0] + aR[1]) + 90 * up, aL: A([12, 8], [40, -70 + Math.sin(t * 4) * 8], g), look: .3, lookY: -.1,
      smile: .75 + .2 * Math.sin(t * 2.5), open: (Math.sin(t * 10) * .5 + .5) * .45 * fio(t, 46.3, 49.2, .3), brow: .45, squint: .35, tilt: Math.sin(t * 3.2) * 3 + 4 });
    ph.setAttribute('opacity', 1);
  };
});

// ================= 10. The lesson: Retail Distribution (49.35 – 55.2)
shot(49.35, 55.2, .5, svg => {
  const BG = layer(svg, .4), MID = layer(svg, 1), FR = layer(svg, 1.06);
  G(BG, `<defs><radialGradient id="gold" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#ffe2a8"/><stop offset=".45" stop-color="#f0a95a"/><stop offset="1" stop-color="#5a2f3e"/></radialGradient></defs><rect x="-600" y="-400" width="2300" height="2800" fill="url(#gold)"/>
   <g opacity=".22">${Array.from({ length: 14 }, (_, i) => `<rect x="${-300 + i * 120}" y="-200" width="40" height="2400" fill="#fff" transform="rotate(18 540 960)"/>`).join('')}</g>`);
  const bk = bokeh(BG, 22, 4, ['#fff3c4', '#ffd27a', '#ffb3a7']);
  const n = person(MID, { kind: 'nasrin', skin: 'a', top: '#2f6f73', hijab: '#b5536b' });
  G(FR, `<rect x="-600" y="1330" width="2300" height="900" fill="#0B192C"/><rect x="-600" y="1318" width="2300" height="24" rx="6" fill="#FFC94A"/><rect x="-600" y="1342" width="2300" height="900" fill="url(#shadeV)" opacity=".6"/>`);
  [[-60, 'carton'], [150, 'loaf'], [330, 'cups'], [520, 'choco'], [720, 'loaf'], [900, 'cups'], [1120, 'carton']].forEach(([x, ty]) => { if (ty === 'carton') { const c = carton(FR, 1.2); T(c, x, 1330, 0, 1.2); } else { const g = product(FR, ty); T(g, x, 1330, 0, 1.3); } });
  const c3 = carton(FR, 1); T(c3, -40, 1186, 0, 1.05); const c4 = carton(FR, 1); T(c4, 1110, 1186, 0, 1.05);
  sfx(48.95, 'riser'); sfx(49.4, 'impact'); sfx(49.5, 'shimmer'); [50.55, 51.0, 51.45].forEach(x => sfx(x, 'pop'));
  return t => {
    const k = io(P(t, 49.35, 55.3));
    cam([BG, MID, FR], 540, lerp(1000, 960, k), lerp(1.0, 1.08, k));
    bk(t);
    n.set({ x: 540, y: 1930, s: 2.35, ...alive(t, 2), aL: [16, -118], aR: [-16, 118], look: 0, lookY: -.2, smile: .95, brow: .4, squint: .3, tilt: Math.sin(t * .9) * 2 });
  };
});

// ================= 11. End card (55.2 – end)
shot(55.2, 99, .5, svg => {
  G(svg, `<defs><radialGradient id="endg" cx=".5" cy=".36" r=".75"><stop offset="0" stop-color="#1d3a66"/><stop offset=".6" stop-color="#0B192C"/><stop offset="1" stop-color="#050c17"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#endg)"/>
   <g opacity=".12">${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 110}" y="-200" width="30" height="2400" fill="#FFC94A" transform="rotate(20 540 960)"/>`).join('')}</g>`);
  const bk = bokeh(svg, 18, 8, ['#FFC94A', '#ffffff', '#7fb2ff']);
  sfx(55.2, 'whoosh'); sfx(55.95, 'ding'); sfx(57.25, 'pop'); sfx(64.18, 'click'); sfx(64.3, 'ding2');
  return t => { bk(t); };
});

// ================= overlays
function overlays(t) {
  // opening title
  const tt = fio(t, .25, 5.4, .4);
  ov('topband', tt); ov('title', tt, 0, (1 - sm(P(t, .25, .75))) * -30, .94 + .06 * oB(P(t, .25, .8)));
  ov('tag', fio(t, .7, 5.4, .4), 0, (1 - sm(P(t, .7, 1.1))) * 20);
  ov('loc', fio(t, .9, 3.1, .35), (1 - oc(P(t, .9, 1.4))) * -60);
  // institution cards
  ov('cITI', fio(t, 20.3, 25.7, .4), (1 - oc(P(t, 20.3, 20.8))) * -120);
  ov('cIDB', fio(t, 22.6, 25.7, .4), (1 - oc(P(t, 22.6, 23.1))) * 120);
  [['l1', 25.84, 300], ['l2', 27.14, 400], ['l3', 28.94, 500]].forEach(([id, a, y]) => { const e = $(id); e.style.left = '90px'; e.style.top = y + 'px'; ov(id, fio(t, a, 31.7, .3), (1 - oc(P(t, a, a + .45))) * -120); });
  // permits / quality chips
  $('chA').style.left = '90px'; $('chA').style.top = '300px'; $('chB').style.left = '90px'; $('chB').style.top = '400px';
  ov('chA', fio(t, 33.09, 35.95, .3), (1 - oc(P(t, 33.09, 33.5))) * -80);
  ov('chB', fio(t, 34.19, 35.95, .3), (1 - oc(P(t, 34.19, 34.6))) * -80);
  ov('brand', fio(t, 36.05, 37.3, .25), 0, 0, .6 + .4 * oB(P(t, 36.05, 36.5)));
  // order chips
  [['o1', 46.12, 290], ['o2', 46.82, 390], ['o3', 47.52, 490]].forEach(([id, a, y]) => { const e = $(id); e.style.left = '90px'; e.style.top = y + 'px'; ov(id, fio(t, a, 49.2, .3), (1 - oc(P(t, a, a + .45))) * 200); });
  // lesson
  const ls = fio(t, 49.8, 55.15, .4);
  ov('lesson', ls, 0, (1 - oc(P(t, 49.8, 50.4))) * -30);
  document.querySelector('#lesson .ln').style.width = (oc(P(t, 50.0, 50.7)) * 360) + 'px';
  const fs = document.querySelectorAll('#flow > div');
  fs.forEach((e, i) => { const a = 50.55 + Math.floor(i / 2) * .45 + (i % 2) * .22; const q = oB(P(t, a, a + .4)); e.style.opacity = cl(q); e.style.transform = `scale(${(.6 + .4 * q).toFixed(3)})`; });
  // end card
  ov('end', 0);
  ov('endtxt', sm(P(t, 55.5, 56.0)), 0, (1 - oc(P(t, 55.5, 56.1))) * -30);
  ov('por', sm(P(t, 55.8, 56.1)), 0, 0, .5 + .5 * oB(P(t, 55.8, 56.4)));
  ov('endname', sm(P(t, 56.4, 56.9)), 0, (1 - oc(P(t, 56.4, 57.0))) * 30);
  const f = $('follow'); const done = t >= 64.18;
  f.textContent = done ? '✓ Following' : '+ Follow'; f.style.background = done ? '#3a4b63' : '#1877F2';
  ov('follow', sm(P(t, 57.2, 57.5)), 0, 0, (.5 + .5 * oB(P(t, 57.2, 57.7))) * (1 - .07 * Math.sin(P(t, 64.1, 64.35) * Math.PI)) * (done ? 1 : 1 + .03 * Math.sin(t * 5)));
  const hp = io(P(t, 63.2, 64.05));
  ov('hand', fio(t, 63.2, 65.6, .3), lerp(900, 505, hp), lerp(1560, 1190, hp), 1 - .12 * Math.sin(P(t, 64.1, 64.35) * Math.PI));
  // fade to black at the very end
  $('flash').style.opacity = 0;
}

// ================= render
function renderAt(t) {
  for (let i = 0; i < SHOTS.length; i++) {
    const s = SHOTS[i], nx = SHOTS[i + 1];
    const endVis = nx ? nx.a + nx.xf : s.b;
    const vis = t >= s.a && t < endVis;
    s.svg.style.display = vis ? 'block' : 'none';
    if (vis) { s.svg.style.opacity = s.xf > 0 ? sm(P(t, s.a, s.a + s.xf)) : 1; s.update(t); }
  }
  // warm light-leak on key transitions
  const fl = Math.max(fio(t, 31.8, 32.6, .4) * .55, fio(t, 49.2, 49.9, .35) * .6, fio(t, 10.35, 10.9, .3) * .3);
  overlays(t);
  $('flash').style.opacity = fl.toFixed(3);
  subtitles(t);
  const endF = sm(P(t, TL.total - .6, TL.total));
  $('stage').style.filter = endF > 0 ? `brightness(${(1 - endF).toFixed(3)})` : '';
}
window.renderAt = renderAt;
(async () => {
  TL = await (await fetch('build/timeline.json')).json();
  window.TOTAL = TL.total;
  makeGrain();
  await document.fonts.load('800 40px Tamil'); await document.fonts.load('700 40px Tamil'); await document.fonts.load('600 40px Tamil');
  await document.fonts.load('800 40px Pop'); await document.fonts.load('700 40px Pop'); await document.fonts.load('600 40px Pop');
  await new Promise(r => { const i = document.querySelector('#por img'); if (i.complete) r(); else i.onload = r; });
  renderAt(0);
  window.READY = true;
})();
