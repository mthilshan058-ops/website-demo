// Core helpers: SVG building, easing, timeline, subtitles, overlays.
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
function mk(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function G(parent, html, attrs) { const g = mk('g', attrs || {}, parent); if (html) g.innerHTML = html; return g; }
function T(e, x, y, r, sx, sy) {
  let s = `translate(${(+x).toFixed(2)} ${(+y).toFixed(2)})`;
  if (r) s += ` rotate(${(+r).toFixed(2)})`;
  if (sx !== undefined && (sx !== 1 || (sy !== undefined && sy !== 1))) s += ` scale(${(+sx).toFixed(4)} ${(+(sy === undefined ? sx : sy)).toFixed(4)})`;
  e.setAttribute('transform', s);
}
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sm = t => { t = cl(t); return t * t * (3 - 2 * t); };
const io = t => { t = cl(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const oc = t => { t = cl(t); return 1 - Math.pow(1 - t, 3); };
const oB = t => { t = cl(t); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const P = (t, a, b) => cl((t - a) / (b - a));
// pop-in 0..1 with overshoot, starting at a, lasting d
const pop = (t, a, d = .45) => oB(P(t, a, a + d));
// fade in at a, out at b
const fio = (t, a, b, f = .35) => Math.min(sm(P(t, a, a + f)), 1 - sm(P(t, b - f, b)));
function rnd(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
// natural blinking: returns 0..1 eyelid closure
function blink(t, seed = 0) { const per = 3.1 + (seed % 3) * .7; const ph = (t + seed * 1.37) % per; return ph < .16 ? Math.sin(ph / .16 * Math.PI) : 0; }

// ---------- timeline / SFX ----------
let TL = null;
window.SFX = [];
const sfx = (t, n) => window.SFX.push({ t: +t.toFixed(3), n });
function level(who, t) { if (!TL) return 0; const L = TL.level[who]; const i = Math.floor(t * 30); return (i >= 0 && i < L.length) ? L[i] : 0; }

// ---------- overlays ----------
function ov(id, op, x, y, s, r) {
  const e = $(id); e.style.opacity = cl(op).toFixed(3);
  e.style.transform = `translate(${(x || 0).toFixed(1)}px,${(y || 0).toFixed(1)}px) scale(${(s === undefined ? 1 : s).toFixed(4)}) rotate(${(r || 0).toFixed(2)}deg)`;
}
function markEn(txt) { return txt.replace(/([A-Za-z][A-Za-z'’]*(?:\s+[A-Za-z][A-Za-z'’]*)*)/g, '<span class="en">$1</span>'); }
let lastSub = null;
function subtitles(t) {
  const el = $('sub');
  const c = TL.subs.find(c => t >= c.a && t < c.b);
  if (!c) { el.style.opacity = 0; lastSub = null; return; }
  if (lastSub !== c) {
    el.innerHTML = (c.who === 'adv' ? '<span class="who">ஆலோசகர்</span>' : '') + `<span class="t ${c.who}">${markEn(c.text)}</span>`;
    lastSub = c;
  }
  const k = sm(P(t, c.a, c.a + .12));
  el.style.opacity = k; el.style.transform = `translateY(${(1 - k) * 14}px)`;
}

// ---------- grain (static painted-paper texture) ----------
function makeGrain() {
  const c = $('grain'), x = c.getContext('2d'), im = x.createImageData(540, 960), r = rnd(11);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (r() - .5) * 90; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0);
  // faint brush strokes
  x.globalAlpha = .06; x.strokeStyle = '#fff';
  for (let k = 0; k < 260; k++) { x.lineWidth = 1 + r() * 3; x.beginPath(); const a = r() * 540, b = r() * 960; x.moveTo(a, b); x.quadraticCurveTo(a + r() * 60 - 30, b + r() * 20, a + r() * 120 - 60, b + r() * 30 - 15); x.stroke(); }
}

// ---------- camera with parallax layers ----------
// layer: <g> with .f parallax factor. cam {x,y,z} = world point at screen centre and zoom.
function layer(svg, f) { const g = G(svg, ''); g.f = f; return g; }
function cam(layers, x, y, z) {
  for (const g of layers) {
    const f = g.f, zz = 1 + (z - 1) * f, cx = 540 + (x - 540) * f, cy = 960 + (y - 960) * f;
    g.setAttribute('transform', `translate(540 960) scale(${zz.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`);
  }
}
