// Original illustrated characters (front view). Feet at (0,0), height ≈ 500 units.
// kinds: nasrin (hijab + long dress), advisor (salwar kameez + dupatta + ID card), tech (lab coat),
//        shop (shopkeeper: shirt + sarong), man, woman (saree), boy (school uniform)
const SKIN = { a: ['#c99470', '#9e6948'], b: ['#b07b57', '#83512f'], c: ['#a36d4b', '#744326'], d: ['#d1a07c', '#a8775a'] };
let PID = 0;
function person(parent, o) {
  const id = 'p' + (PID++), sk = SKIN[o.skin || 'a'];
  const root = G(parent, ''), q = s => root.querySelector(s);
  const top = o.top || '#2f6f73', hij = o.hijab || '#b5536b';
  G(root, `<defs><radialGradient id="${id}f" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></radialGradient></defs>
  <ellipse cx="0" cy="0" rx="80" ry="13" fill="#000" opacity=".2" filter="url(#blur4)"/>`);
  const body = G(root, '');
  // ---- legs / lower garment
  const long = ['nasrin', 'shop', 'man', 'woman'].includes(o.kind);
  let lower = '';
  if (o.kind === 'boy') lower = `<g class="lgL"><rect x="-26" y="-190" width="20" height="180" rx="9" fill="url(#${id}f)"/><ellipse cx="-18" cy="-8" rx="18" ry="9" fill="#222"/></g><g class="lgR"><rect x="6" y="-190" width="20" height="180" rx="9" fill="url(#${id}f)"/><ellipse cx="18" cy="-8" rx="18" ry="9" fill="#222"/></g>
    <path d="M-44 -300 L44 -300 L46 -170 L4 -170 L0 -200 L-4 -170 L-46 -170Z" fill="#23395d"/>`;
  else if (o.kind === 'advisor' || o.kind === 'tech') lower = `<g class="lgL"><path d="M-40 -230 L-6 -230 L-10 -14 L-34 -14Z" fill="${o.kind === 'tech' ? '#3b4252' : '#efe3cc'}"/><ellipse cx="-24" cy="-8" rx="20" ry="9" fill="#5a3a2a"/></g><g class="lgR"><path d="M6 -230 L40 -230 L34 -14 L10 -14Z" fill="${o.kind === 'tech' ? '#3b4252' : '#efe3cc'}"/><ellipse cx="24" cy="-8" rx="20" ry="9" fill="#5a3a2a"/></g>`;
  else lower = `<g class="lgL"><ellipse cx="-22" cy="-7" rx="20" ry="9" fill="${o.shoe || '#4a3226'}"/></g><g class="lgR"><ellipse cx="22" cy="-7" rx="20" ry="9" fill="${o.shoe || '#4a3226'}"/></g>`;
  G(body, lower);
  // ---- torso
  let torso = '';
  const dress = `M-52 -382 C-60 -360 -58 -322 -46 -292 C-60 -200 -80 -92 -90 -14 Q0 -2 90 -14 C80 -92 60 -200 46 -292 C58 -322 60 -360 52 -382 Q0 -394 -52 -382Z`;
  if (o.kind === 'nasrin') {
    torso = `<path d="${dress}" fill="${top}"/><path d="${dress}" fill="url(#shadeH)"/>
    <path d="M-20 -280 C-30 -200 -40 -100 -46 -18 M22 -280 C30 -190 42 -100 50 -18 M0 -260 C2 -180 0 -90 2 -10" stroke="#000" stroke-opacity=".13" stroke-width="5" fill="none"/>
    <path d="M-60 -14 Q0 -4 60 -14 L64 -26 Q0 -16 -64 -26Z" fill="#e2c17a" opacity=".85"/>`;
    if (o.apron) torso += `<path d="M-40 -330 Q0 -340 40 -330 L44 -292 C54 -230 60 -150 62 -70 Q0 -60 -62 -70 C-60 -150 -54 -230 -44 -292Z" fill="#f6efe2"/><path d="M-40 -330 Q0 -340 40 -330 L44 -292 C54 -230 60 -150 62 -70 Q0 -60 -62 -70 C-60 -150 -54 -230 -44 -292Z" fill="url(#shadeH)"/><rect x="-30" y="-240" width="60" height="44" rx="8" fill="#e9dcc6"/><path d="M-46 -292 Q0 -284 46 -292" stroke="#e2b8c4" stroke-width="7" fill="none"/>`;
  } else if (o.kind === 'advisor') {
    torso = `<path d="M-52 -382 C-58 -350 -56 -320 -46 -290 C-56 -250 -64 -200 -70 -150 Q0 -140 70 -150 C64 -200 56 -250 46 -290 C56 -320 58 -350 52 -382 Q0 -394 -52 -382Z" fill="${top}"/>
    <path d="M-52 -382 C-58 -350 -56 -320 -46 -290 C-56 -250 -64 -200 -70 -150 Q0 -140 70 -150 C64 -200 56 -250 46 -290 C56 -320 58 -350 52 -382 Q0 -394 -52 -382Z" fill="url(#shadeH)"/>
    <path d="M-14 -386 L0 -350 L14 -386" stroke="#e7b54a" stroke-width="5" fill="none"/>${[-.8, -.5, -.2].map(k => `<circle cx="0" cy="${-340 + k * -60 - 60}" r="0"/>`).join('')}
    <path d="M-62 -152 Q0 -142 62 -152" stroke="#e7b54a" stroke-width="6" fill="none"/>
    <path d="M30 -388 C70 -340 60 -260 64 -170 L40 -170 C40 -250 46 -330 18 -380Z" fill="#e7b54a"/><path d="M30 -388 C70 -340 60 -260 64 -170 L40 -170 C40 -250 46 -330 18 -380Z" fill="url(#shadeH)"/>
    <path d="M-18 -386 L-6 -300 L6 -300 L18 -386" stroke="#c62828" stroke-width="4" fill="none"/><g transform="translate(0 -292)"><rect x="-17" y="0" width="34" height="44" rx="4" fill="#fff"/><rect x="-13" y="6" width="26" height="14" rx="2" fill="#6c8fbf"/><rect x="-13" y="25" width="26" height="4" fill="#999"/><rect x="-13" y="32" width="18" height="4" fill="#bbb"/></g>`;
  } else if (o.kind === 'tech') {
    torso = `<path d="M-54 -382 C-60 -350 -58 -310 -52 -280 C-60 -220 -66 -170 -68 -120 L68 -120 C66 -170 60 -220 52 -280 C58 -310 60 -350 54 -382 Q0 -394 -54 -382Z" fill="#f4f6f8"/><path d="M-54 -382 C-60 -350 -58 -310 -52 -280 C-60 -220 -66 -170 -68 -120 L68 -120 C66 -170 60 -220 52 -280 C58 -310 60 -350 54 -382 Q0 -394 -54 -382Z" fill="url(#shadeH)"/>
    <path d="M-22 -388 L0 -320 L22 -388Z" fill="#6aa6c8"/><path d="M-22 -388 L-4 -330 L-30 -350Z M22 -388 L4 -330 L30 -350Z" fill="#dfe4ea"/><path d="M0 -320 V-120" stroke="#cfd6dd" stroke-width="3"/>
    <rect x="22" y="-300" width="26" height="30" rx="3" fill="none" stroke="#cfd6dd" stroke-width="3"/><rect x="28" y="-312" width="4" height="20" fill="#2e86c1"/>`;
  } else if (o.kind === 'shop' || o.kind === 'man') {
    const sh = o.top || '#8fb8d8';
    torso = `<path d="M-58 -382 C-62 -350 -60 -320 -54 -282 L-52 -250 L52 -250 L54 -282 C60 -320 62 -350 58 -382 Q0 -394 -58 -382Z" fill="${sh}"/><path d="M-58 -382 C-62 -350 -60 -320 -54 -282 L-52 -250 L52 -250 L54 -282 C60 -320 62 -350 58 -382 Q0 -394 -58 -382Z" fill="url(#shadeH)"/>
    <path d="M-16 -388 L0 -362 L16 -388" fill="#fff" opacity=".6"/><path d="M0 -362 V-252" stroke="#000" stroke-opacity=".15" stroke-width="3"/>${[-340, -310, -280].map(y => `<circle cx="0" cy="${y}" r="3" fill="#fff"/>`).join('')}
    <rect x="-24" y="-345" width="20" height="18" rx="2" fill="#000" opacity=".1"/>
    <path d="M-54 -256 L54 -256 C58 -180 64 -90 70 -12 Q0 -2 -70 -12 C-64 -90 -58 -180 -54 -256Z" fill="${o.kind === 'shop' ? 'url(#check)' : '#f1efe8'}"/><path d="M-54 -256 L54 -256 C58 -180 64 -90 70 -12 Q0 -2 -70 -12 C-64 -90 -58 -180 -54 -256Z" fill="url(#shadeH)"/>
    <path d="M-54 -256 L54 -256 L54 -244 L-54 -244Z" fill="#000" opacity=".2"/><path d="M8 -250 C14 -180 18 -100 22 -12" stroke="#000" stroke-opacity=".15" stroke-width="4" fill="none"/>`;
  } else if (o.kind === 'woman') {
    const sr = o.top || '#c2410c';
    torso = `<path d="M-50 -382 C-56 -350 -54 -320 -46 -300 L46 -300 C54 -320 56 -350 50 -382 Q0 -392 -50 -382Z" fill="${o.blouse || '#7b1f3a'}"/>
    <path d="M-46 -300 L46 -300 C60 -200 76 -90 84 -14 Q0 -2 -84 -14 C-76 -90 -60 -200 -46 -300Z" fill="${sr}"/><path d="M-46 -300 L46 -300 C60 -200 76 -90 84 -14 Q0 -2 -84 -14 C-76 -90 -60 -200 -46 -300Z" fill="url(#shadeH)"/>
    ${[-40, -20, 0, 20].map(x => `<path d="M${x} -280 C${x - 4} -180 ${x - 8} -90 ${x - 10} -14" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none"/>`).join('')}
    <path d="M-84 -26 Q0 -14 84 -26 L84 -14 Q0 -2 -84 -14Z" fill="#f2c94c"/>
    <path d="M40 -390 C-10 -350 -50 -320 -56 -270 L-30 -262 C-20 -300 20 -340 56 -372Z" fill="${sr}"/><path d="M40 -390 C-10 -350 -50 -320 -56 -270 L-30 -262 C-20 -300 20 -340 56 -372Z" fill="url(#shadeH)"/><path d="M-56 -270 L-30 -262" stroke="#f2c94c" stroke-width="6"/>`;
  } else if (o.kind === 'boy') {
    torso = `<path d="M-48 -382 C-52 -350 -50 -320 -44 -300 L-44 -292 L44 -292 L44 -300 C50 -320 52 -350 48 -382 Q0 -392 -48 -382Z" fill="#fbfbf7"/><path d="M-48 -382 C-52 -350 -50 -320 -44 -300 L-44 -292 L44 -292 L44 -300 C50 -320 52 -350 48 -382 Q0 -392 -48 -382Z" fill="url(#shadeH)"/><path d="M-12 -388 L0 -366 L12 -388" fill="#d6dde3"/><rect x="-8" y="-370" width="16" height="70" fill="#8a1c2b"/>`;
  }
  G(body, torso);
  // ---- arms (upper arm -> elbow -> forearm -> hand)
  const sleeve = o.kind === 'tech' ? '#f4f6f8' : o.kind === 'advisor' ? top : (o.kind === 'shop' || o.kind === 'man') ? (o.top || '#8fb8d8') : o.kind === 'woman' ? (o.blouse || '#7b1f3a') : o.kind === 'boy' ? '#fbfbf7' : top;
  const longSleeve = ['nasrin', 'tech', 'advisor'].includes(o.kind);
  const arm = (sx) => {
    const s = G(body, ''), sw = o.kind === 'boy' ? 20 : 26;
    s.innerHTML = `<path d="M0 0 L0 92" stroke="${sleeve}" stroke-width="${sw}" stroke-linecap="round"/><path d="M0 0 L0 92" stroke="#000" stroke-opacity=".1" stroke-width="${sw * .35}" stroke-linecap="round" transform="translate(${sx > 0 ? 6 : -6} 0)"/>`;
    const e = G(s, ''); T(e, 0, 92);
    e.innerHTML = `<path d="M0 0 L0 80" stroke="${longSleeve ? sleeve : `url(#${id}f)`}" stroke-width="${sw - 3}" stroke-linecap="round"/>${longSleeve ? `<path d="M0 70 L0 80" stroke="${sk[0]}" stroke-width="${sw - 6}" stroke-linecap="round"/>` : `<path d="M0 0 L0 80" stroke="${sk[1]}" stroke-width="${sw - 3}" stroke-linecap="round" stroke-opacity=".0"/>`}`;
    const h = G(e, `<ellipse cx="0" cy="0" rx="12" ry="14" fill="${sk[0]}"/><ellipse cx="0" cy="0" rx="12" ry="14" fill="url(#shadeH)"/>`); T(h, 0, 92);
    const prop = G(h, '');
    return { s, e, h, prop, sx };
  };
  const aL = arm(-1), aR = arm(1);
  // ---- head
  const head = G(body, '');
  let back = '', front = '', hair = '';
  if (o.kind === 'nasrin' || o.hijabOn) {
    back = `<path d="M-46 -58 C-48 -116 48 -116 46 -58 C48 -30 64 -8 70 8 C44 42 22 54 0 62 C-22 54 -44 42 -70 8 C-64 -8 -48 -30 -46 -58Z" fill="${hij}"/><path d="M-46 -58 C-48 -116 48 -116 46 -58 C48 -30 64 -8 70 8 C44 42 22 54 0 62 C-22 54 -44 42 -70 8 C-64 -8 -48 -30 -46 -58Z" fill="url(#shadeH)"/><path d="M-40 10 Q0 40 40 10" stroke="#000" stroke-opacity=".12" stroke-width="4" fill="none"/>`;
    front = `<ellipse cx="0" cy="-58" rx="33.5" ry="41" fill="none" stroke="${hij}" stroke-width="8"/><ellipse cx="0" cy="-58" rx="33.5" ry="41" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/>`;
  } else {
    back = `<rect x="-9" y="-18" width="18" height="22" fill="${sk[1]}"/><ellipse cx="-29" cy="-56" rx="6" ry="9" fill="${sk[1]}"/><ellipse cx="29" cy="-56" rx="6" ry="9" fill="${sk[1]}"/>`;
    if (o.kind === 'advisor' || o.kind === 'woman' || o.kind === 'tech') { back = `<circle cx="0" cy="-104" r="18" fill="#1e1410"/><ellipse cx="0" cy="-62" rx="36" ry="44" fill="#241812"/>` + back; hair = `<path d="M-32 -60 C-38 -108 38 -108 32 -60 C28 -84 6 -92 2 -90 C-6 -92 -28 -84 -32 -60Z" fill="#241812"/>`; if (o.kind === 'tech') hair += `<path d="M-36 -80 C-30 -118 30 -118 36 -80 Q0 -92 -36 -80Z" fill="#dfe9f2" opacity=".9"/>`; }
    else if (o.kind === 'boy') hair = `<path d="M-31 -62 C-34 -104 34 -104 31 -62 C26 -82 -20 -86 -31 -62Z" fill="#1b1310"/>`;
    else hair = `<path d="M-31 -64 C-32 -102 32 -102 31 -64 C26 -80 -20 -86 -31 -64Z" fill="#1d1612"/><path d="M-31 -64 L-30 -50 M31 -64 L30 -50" stroke="#1d1612" stroke-width="5"/>`;
  }
  const face = `<ellipse cx="0" cy="-58" rx="29.5" ry="37" fill="url(#${id}f)"/>
   <ellipse cx="-17" cy="-46" rx="7" ry="4" fill="#e07a6a" opacity=".28"/><ellipse cx="17" cy="-46" rx="7" ry="4" fill="#e07a6a" opacity=".28"/>
   <path d="M-1 -60 Q-3 -50 -5 -47 Q0 -44 5 -47" stroke="${sk[1]}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  head.innerHTML = back + face + hair + `<g class="eL"></g><g class="eR"></g><path class="bL" stroke="#2a1a12" stroke-width="3.6" stroke-linecap="round" fill="none"/><path class="bR" stroke="#2a1a12" stroke-width="3.6" stroke-linecap="round" fill="none"/>` +
    ((o.kind === 'shop' || o.kind === 'man') ? `<path d="M-14 -41 Q-7 -46 0 -43 Q7 -46 14 -41 Q8 -38 0 -40 Q-8 -38 -14 -41Z" fill="#1d1612"/>` : '') +
    `<path class="mo" fill="#7a2e2a"/>` + (o.glasses ? `<g fill="none" stroke="#2b2b2b" stroke-width="2.4"><rect x="-22" y="-67" width="18" height="14" rx="5"/><rect x="4" y="-67" width="18" height="14" rx="5"/><path d="M-4 -61 h8"/></g>` : '') + front;
  const eye = (g) => { g.innerHTML = `<g class="lid"><ellipse rx="6.6" ry="4.6" fill="#fff"/><circle class="ir" r="3.9" fill="#3a2418"/><circle class="pu" r="1.9" fill="#0d0805"/><circle class="hl" cx="1.3" cy="-1.3" r="1.2" fill="#fff"/></g><path d="M-7.5 -1.5 Q0 -7.5 7.5 -1.5" stroke="#1a100b" stroke-width="2" fill="none"/>`; return g; };
  const eL = eye(head.querySelector('.eL')), eR = eye(head.querySelector('.eR'));
  T(eL, -11, -61); T(eR, 11, -61);
  const bL = head.querySelector('.bL'), bR = head.querySelector('.bR'), mo = head.querySelector('.mo');
  const st = { x: 0, y: 0, s: 1, flip: 1, bob: 0, lean: 0, tilt: 0, look: 0, lookY: 0, blink: 0, smile: .2, open: 0, brow: 0, walk: null,
    aL: [10, 10], aR: [-10, -10], squint: 0 };
  function set(p) {
    Object.assign(st, p);
    T(root, st.x, st.y, 0, st.s * st.flip, st.s);
    // walking feet
    let bob = st.bob;
    if (st.walk !== null) {
      const w = st.walk, a = Math.sin(w), b = Math.sin(w + Math.PI);
      const lg = q('.lgL'), rg = q('.lgR');
      if (long) { T(lg, a * 10, -Math.max(0, a) * 10); T(rg, b * 10, -Math.max(0, b) * 10); }
      else { lg.setAttribute('transform', `rotate(${(a * 12).toFixed(1)} -16 -200)`); rg.setAttribute('transform', `rotate(${(b * 12).toFixed(1)} 16 -200)`); }
      bob += Math.abs(Math.cos(w)) * 5;
    }
    T(body, 0, -bob, st.lean);
    T(aL.s, -50, -376, st.aL[0]); T(aL.e, 0, 92, st.aL[1]);
    T(aR.s, 50, -376, st.aR[0]); T(aR.e, 0, 92, st.aR[1]);
    // hands rotate back so props stay upright-ish
    T(aL.h, 0, 92, st.aLh === undefined ? 0 : st.aLh); T(aR.h, 0, 92, st.aRh === undefined ? 0 : st.aRh);
    T(head, 0, -392, st.tilt);
    const op = Math.max(.08, 1 - st.blink) * (1 - st.squint * .35);
    [eL, eR].forEach(e => { e.querySelector('.lid').setAttribute('transform', `scale(1 ${op.toFixed(3)})`); const lx = st.look * 2.6, ly = st.lookY * 1.6; ['.ir', '.pu'].forEach(c => { const n = e.querySelector(c); n.setAttribute('cx', lx.toFixed(2)); n.setAttribute('cy', ly.toFixed(2)); }); const hl = e.querySelector('.hl'); hl.setAttribute('cx', (lx + 1.3).toFixed(2)); hl.setAttribute('cy', (ly - 1.3).toFixed(2)); });
    // brows: brow>0 raised/happy, brow<0 sad (inner ends up)
    const b = st.brow, inY = -72 - (b < 0 ? -b * 6 : b * 3), outY = -70 - (b > 0 ? b * 4 : 0) + (b < 0 ? -b * 1.5 : 0);
    bL.setAttribute('d', `M-19 ${outY.toFixed(1)} Q-12 ${(Math.min(inY, outY) - 3).toFixed(1)} -5 ${inY.toFixed(1)}`);
    bR.setAttribute('d', `M19 ${outY.toFixed(1)} Q12 ${(Math.min(inY, outY) - 3).toFixed(1)} 5 ${inY.toFixed(1)}`);
    const s = st.smile, w = 9 + 2.5 * Math.max(0, s), cy = -38, cu = 5 * s, op2 = st.open;
    mo.setAttribute('d', `M${-w} ${(cy - cu * .4).toFixed(1)} Q0 ${(cy + cu).toFixed(1)} ${w} ${(cy - cu * .4).toFixed(1)} Q0 ${(cy + cu + 2.2 + op2 * 11).toFixed(1)} ${-w} ${(cy - cu * .4).toFixed(1)}Z`);
  }
  set({});
  return { root, set, st, aL, aR, head };
}
// helper: idle life for a character (breathing, blinks)
function alive(t, seed) { return { bob: Math.sin(t * 2.1 + seed) * 1.6, blink: blink(t, seed) }; }
