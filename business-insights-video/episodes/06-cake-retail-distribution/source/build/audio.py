"""Mix: narration + advisor dialogue, soft original cinematic score, ambience and synced effects."""
import numpy as np, json, subprocess, wave, os
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 44100
TL = json.load(open(f'{S}/build/timeline.json')); SFX = json.load(open(f'{S}/build/sfx.json'))
T = TL['total']; N = int(T * SR) + SR
rs = np.random.RandomState(7)
def tt(n): return np.arange(n) / SR
def sine(f, n, ph=0): return np.sin(2 * np.pi * f * tt(n) + ph)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def bandnoise(n, lo, hi, seed=None):
    r = np.random.RandomState(seed) if seed is not None else rs
    x = r.randn(n); F = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); F[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(F, n); return y / (np.abs(y).max() + 1e-9)
def add(buf, x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= len(buf) or len(x) == 0: return
    if i < 0: x = x[-i:]; i = 0
    j = min(len(buf), i + len(x)); x = x[:j - i]
    buf[i:j, 0] += x * g * (1 - max(0, pan))
    buf[i:j, 1] += x * g * (1 + min(0, pan))
def fade(x, a=.01, r=.05):
    n = len(x); e = np.ones(n); ia = max(1, int(a * SR)); ir = max(1, int(r * SR))
    e[:ia] = np.linspace(0, 1, min(ia, n)); e[-ir:] *= np.linspace(1, 0, min(ir, n)); return x * e

# ---------------------------------------------------------------- score
mus = np.zeros((N, 2))
bpm = 76; beat = 60 / bpm; bar = 4 * beat
def piano(m, dur=1.6, vel=1.0):
    n = int((dur + .6) * SR); t = tt(n); f = mtof(m); x = np.zeros(n)
    for k, a in enumerate([1, .45, .22, .12, .06, .03], 1):
        x += a * np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t) * np.exp(-t * (1.2 + k * .9))
    x += bandnoise(n, 800, 4000, 3)[:n] * np.exp(-t / .006) * .05
    x *= np.minimum(1, t / .004); rel = np.clip((dur + .6 - t) / .6, 0, 1); return x * rel * vel * .5
def pad(ms, dur, att=.8, bright=3, vib=0):
    n = int(dur * SR); t = tt(n); x = np.zeros(n)
    for m in ms:
        f = mtof(m)
        for d in (-.004, .0, .005):
            ff = f * (1 + d) * (1 + vib * .003 * np.sin(2 * np.pi * 5.2 * t))
            ph = 2 * np.pi * np.cumsum(ff) / SR
            for k in range(1, bright + 1): x += np.sin(k * ph) / (k ** 1.6)
    e = np.minimum(1, t / att) * np.minimum(1, (dur - t) / att)
    return x * e / (len(ms) * 3)
# sections (start, chords as MIDI root-position triads)
Am, F, C, G, Dm, Em = [57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [50, 53, 57], [52, 55, 59]
def chord_at(t):
    if t < 10.5: prog = [Am, F, C, G]
    elif t < 49.35: prog = [C, G, Am, F]
    elif t < 55.2: prog = [F, G, C, C]
    else: prog = [C, G, Am, F]
    return prog[int(t / bar) % 4]
t = 0.0
while t < T - .5:
    ch = chord_at(t + .01)
    sec = 0 if t < 10.5 else 1 if t < 19.15 else 2 if t < 32 else 3 if t < 49.35 else 4 if t < 55.2 else 5
    # pad (strings) per bar
    pg = [.05, .07, .08, .10, .14, .08][sec]
    add(mus, pad([m + 12 for m in ch], bar + .4, .9, 3, vib=1), t, pg)
    if sec >= 3: add(mus, pad([m + 24 for m in ch[1:]], bar + .4, .6, 2, vib=1), t, .035)
    # bass
    if sec >= 2 and sec != 4:
        add(mus, piano(ch[0] - 12, bar * .9, .8), t, .55)
    if sec == 4: add(mus, pad([ch[0] - 12, ch[0]], bar + .4, .3, 4), t, .12)
    # piano arpeggio
    pat = [0, 1, 2, 1, 0, 2, 1, 2] if sec != 0 else [0, 2, 1, 2]
    step = beat / 2 if sec != 0 else beat
    for k, idx in enumerate(pat):
        tk = t + k * step
        if tk > T - .3: break
        m = ch[idx] + (12 if sec in (3, 4) and k % 4 == 3 else 0) + 12
        vel = [.55, .75, .8, 1.0, .9, .7][sec] * (1 if k % 4 == 0 else .7)
        add(mus, piano(m, 1.4, vel), tk, .32, -.25 if k % 2 else .25)
    # melody (sections 3–4): simple rising motif
    if sec in (3, 4):
        for k, (off, iv) in enumerate([(0, 2), (1.5, 1), (2, 2), (3, 0)]):
            m = ch[iv] + 24
            add(mus, piano(m, .9, .9), t + off * beat, .22)
    # gentle percussion (section 3)
    if sec == 3:
        for k in range(4):
            tb = t + k * beat
            if k in (0, 2):
                n = int(.3 * SR); x = np.sin(2 * np.pi * np.cumsum(50 + 70 * np.exp(-tt(n) / .04)) / SR) * np.exp(-tt(n) / .12); add(mus, x, tb, .28)
            for h in range(2):
                n = int(.09 * SR); x = bandnoise(n, 5000, 12000) * np.exp(-tt(n) / .025); add(mus, x, tb + h * beat / 2, .05 if h else .035, .3 if h else -.3)
    t += bar
fo = int(2.2 * SR); end = int(T * SR); mus[end - fo:end] *= np.linspace(1, 0, fo)[:, None]; mus[end:] = 0

# ---------------------------------------------------------------- voice
vo = np.zeros((N, 2)); voenv = np.zeros(N)
TARGET = 0.085
for i, seg in enumerate(TL['vo'], 1):
    eq = 'highpass=f=80,equalizer=f=200:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2'
    if seg['who'] == 'adv': eq = 'highpass=f=110,equalizer=f=3000:t=q:w=1.2:g=1.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2'
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{S}/vo/seg{i}.wav', '-af', eq, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'])
    x = np.frombuffer(raw, np.float32).astype(np.float64)
    act = x[np.abs(x) > .01]; r = np.sqrt((act ** 2).mean()) if len(act) else 1
    x *= TARGET / r
    add(vo, x, seg['start'], 1.0)
    a = int(seg['start'] * SR); voenv[a:a + len(x)] = 1
k = int(.3 * SR); duck = np.convolve(voenv, np.ones(k) / k, 'same')
mus *= 1.4 * (0.62 - 0.40 * duck)[:, None]

# ---------------------------------------------------------------- ambience + effects
fx = np.zeros((N, 2)); amb = np.zeros((N, 2))
def chirp_birds(dur, dens, seed):
    n = int(dur * SR); out = np.zeros(n); r = np.random.RandomState(seed)
    for _ in range(int(dur * dens)):
        st = int(r.rand() * (n - SR * .4)); m = int((.06 + r.rand() * .12) * SR); t_ = tt(m)
        f0 = 2600 + r.rand() * 2600; f = f0 + (r.rand() - .3) * 1800 * t_ / t_[-1] + 300 * np.sin(2 * np.pi * (20 + r.rand() * 30) * t_)
        c = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t_ / t_[-1]) ** 2
        for rep in range(1 + int(r.rand() * 3)):
            s2 = st + rep * int(m * 1.3)
            if s2 + m < n: out[s2:s2 + m] += c * (.5 + r.rand() * .5)
    wind = bandnoise(n, 150, 900, seed) * .18
    return fade(out * .5 + wind, .4, .6)
def engine(dur, f0=38, seed=1):
    n = int(dur * SR); t_ = tt(n); ph = 2 * np.pi * np.cumsum(f0 * (1 + .06 * np.sin(2 * np.pi * 3 * t_))) / SR
    x = np.tanh(3 * (np.sin(ph) + .6 * np.sin(2 * ph) + .3 * np.sin(3 * ph))) * .35 + bandnoise(n, 200, 1800, seed) * .25 * (1 + np.sin(ph))
    return x
def room(dur, seed):
    n = int(dur * SR); x = bandnoise(n, 80, 500, seed) * .08; r = np.random.RandomState(seed)
    for _ in range(int(dur / 1.6)):
        st = int(r.rand() * (n - SR // 2)); m = int(.25 * SR); f = 2200 + r.rand() * 1500
        x[st:st + m] += (sine(f, m) + .5 * sine(f * 2.7, m)) * np.exp(-tt(m) / .05) * .12
    return fade(x, .4, .5)
def S_whoosh(d=.6):
    n = int(d * SR); x = rs.randn(n); F = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); F *= np.exp(-((np.log(f + 1) - np.log(1500)) ** 2) / 1.0)
    y = np.fft.irfft(F, n); y /= np.abs(y).max(); return y * np.sin(np.linspace(0, np.pi, n)) ** 2
def S_pop(f0=600):
    n = int(.15 * SR); t_ = tt(n); f = f0 + 900 * np.exp(-t_ / .02); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t_ / .04)
def S_ding(f0=1568, d=1.2):
    n = int(d * SR); t_ = tt(n); return (sine(f0, n) + .4 * sine(f0 * 2.76, n) * np.exp(-t_ / .2) + .2 * sine(f0 * 5.4, n) * np.exp(-t_ / .08)) * np.exp(-t_ / .45)
def S_shimmer():
    n = int(2.0 * SR); out = np.zeros(n); r = np.random.RandomState(3)
    for k in range(22):
        f = mtof(r.choice([84, 88, 91, 96, 100])); st = int(r.rand() * 1.4 * SR); m = int(.5 * SR); x = sine(f, m) * np.exp(-tt(m) / .15); out[st:st + m] += x * .3
    return out * np.sin(np.linspace(0, np.pi, n))
def S_tap(): n = int(.05 * SR); return bandnoise(n, 1500, 6000) * np.exp(-tt(n) / .008)
def S_sigh():
    out = np.zeros(int(1.6 * SR))
    for k, (m, dt) in enumerate([(76, 0), (72, .35), (69, .7)]):
        x = piano(m, .8, .8); i = int(dt * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out
def S_bubble(): n = int(.25 * SR); t_ = tt(n); return np.sin(2 * np.pi * np.cumsum(400 + 1400 * t_ / t_[-1]) / SR) * np.exp(-t_ / .07)
def S_bubbles():
    n = int(1.6 * SR); out = np.zeros(n); r = np.random.RandomState(5)
    for _ in range(14):
        st = int(r.rand() * (n - .1 * SR)); m = int(.06 * SR); t_ = tt(m); out[st:st + m] += np.sin(2 * np.pi * np.cumsum(600 + r.rand() * 900 + 2000 * t_) / SR) * np.exp(-t_ / .02) * .5
    return out
def S_beep(): n = int(.12 * SR); return fade(sine(1760, n) * .6 + sine(2640, n) * .2, .003, .03)
def S_stamp():
    n = int(.35 * SR); t_ = tt(n); return np.tanh(2 * (np.sin(2 * np.pi * np.cumsum(70 + 160 * np.exp(-t_ / .03)) / SR) * np.exp(-t_ / .09) + bandnoise(n, 300, 3000) * np.exp(-t_ / .02) * .6))
def S_steam(): n = int(1.0 * SR); return bandnoise(n, 2500, 9000) * np.sin(np.linspace(0, np.pi, n)) ** 1.5 * .6
def S_tick(): n = int(.25 * SR); return S_ding(2349)[:n] * np.linspace(1, 0, n) * .7
def S_thud(): n = int(.3 * SR); t_ = tt(n); return np.sin(2 * np.pi * np.cumsum(60 + 80 * np.exp(-t_ / .03)) / SR) * np.exp(-t_ / .08) + bandnoise(n, 200, 1500) * np.exp(-t_ / .03) * .4
def S_cash():
    out = np.zeros(int(1.0 * SR))
    for f, dt in [(2093, 0), (2637, .08)]:
        x = S_ding(f)[:len(out) - int(dt * SR)]; out[int(dt * SR):int(dt * SR) + len(x)] += x * .6
    n = int(.12 * SR); out[:n] += bandnoise(n, 2000, 9000) * np.exp(-tt(n) / .03) * .5; return out
def S_dial():
    out = np.zeros(int(.6 * SR))
    for k, (a, b) in enumerate([(770, 1336), (852, 1209), (697, 1477)]):
        m = int(.1 * SR); i = int(k * .17 * SR); out[i:i + m] += fade(sine(a, m) + sine(b, m), .004, .01) * .35
    return out
def S_ring():
    out = np.zeros(int(1.0 * SR)); m = int(.4 * SR); t_ = tt(m)
    x = (sine(1300, m) + sine(1600, m)) * (np.sin(2 * np.pi * 20 * t_) > 0) * .3
    out[:m] += fade(x, .005, .02); return out
def S_notif():
    out = np.zeros(int(.5 * SR))
    for f, dt in [(1318, 0), (1976, .09)]:
        m = int(.3 * SR); i = int(dt * SR); out[i:i + m] += sine(f, m) * np.exp(-tt(m) / .08)
    return out
def S_horn():
    out = np.zeros(int(.6 * SR))
    for dt in (0, .22):
        m = int(.14 * SR); i = int(dt * SR); x = np.tanh(3 * (sine(480, m) + .5 * sine(600, m))); out[i:i + m] += fade(x, .005, .02) * .4
    return out
def S_riser():
    n = int(1.4 * SR); t_ = tt(n); x = bandnoise(n, 300, 8000) * (t_ / t_[-1]) ** 2; x += np.sin(2 * np.pi * np.cumsum(200 + 700 * (t_ / t_[-1]) ** 2) / SR) * (t_ / t_[-1]) ** 2 * .3; return x
def S_impact():
    n = int(2.5 * SR); t_ = tt(n); x = np.sin(2 * np.pi * np.cumsum(40 + 80 * np.exp(-t_ / .08)) / SR) * np.exp(-t_ / .7) + bandnoise(n, 100, 5000) * np.exp(-t_ / .25) * .4
    for m in [53, 60, 65, 69, 72]: x += sine(mtof(m), n) * np.exp(-t_ / 1.0) * .12
    return np.tanh(1.2 * x)
def S_click(): n = int(.05 * SR); return bandnoise(n, 1500, 8000) * np.exp(-tt(n) / .006)
gen = {
 'amb_birds': (lambda: chirp_birds(3.6, 4, 1), .10, 'amb'), 'amb_birds2': (lambda: chirp_birds(8.6, 1.6, 2) * .8, .07, 'amb'),
 'amb_room': (lambda: room(7.3, 3), .5, 'amb'), 'amb_lab': (lambda: fade(sine(120, int(12.7 * SR)) * .05 + bandnoise(int(12.7 * SR), 100, 400, 4) * .06, .5, .6), .5, 'amb'),
 'amb_shop': (lambda: fade(bandnoise(int(3.7 * SR), 250, 1400, 6) * (1 + .5 * np.sin(2 * np.pi * 3.1 * tt(int(3.7 * SR)))) * .15, .3, .4), .5, 'amb'),
 'tukpass': (lambda: fade(engine(3.0), .3, .5) * np.concatenate([np.linspace(.3, 1, int(1.5 * SR)), np.linspace(1, .3, int(3.0 * SR) - int(1.5 * SR))]), .16, 'amb'),
 'tukdrive': (lambda: fade(engine(2.6, 42, 2), .15, .3), .16, 'amb'),
 'whoosh': (S_whoosh, .22, 'fx'), 'swoosh2': (lambda: S_whoosh(.4), .18, 'fx'), 'pop': (S_pop, .22, 'fx'), 'pop2': (lambda: S_pop(800), .14, 'fx'),
 'ding': (S_ding, .14, 'fx'), 'ding2': (lambda: S_ding(2093), .14, 'fx'), 'shimmer': (S_shimmer, .28, 'fx'), 'tap': (S_tap, .3, 'fx'), 'sigh': (S_sigh, .30, 'fx'),
 'bubble': (S_bubble, .16, 'fx'), 'bubbles': (S_bubbles, .10, 'fx'), 'beep': (S_beep, .10, 'fx'), 'stamp': (S_stamp, .28, 'fx'), 'steam': (S_steam, .10, 'fx'),
 'tick': (S_tick, .20, 'fx'), 'thud': (S_thud, .30, 'fx'), 'cash': (S_cash, .22, 'fx'), 'dial': (S_dial, .18, 'fx'), 'ring': (S_ring, .16, 'fx'),
 'notif': (S_notif, .18, 'fx'), 'horn': (S_horn, .12, 'fx'), 'riser': (S_riser, .16, 'fx'), 'impact': (S_impact, .38, 'fx'), 'click': (S_click, .35, 'fx'),
 'laugh': (lambda: np.zeros(10), 0, 'fx'),
}
for e in SFX:
    fn, g, kind = gen[e['n']]
    add(amb if kind == 'amb' else fx, fn(), e['t'], g)
amb *= (1 - .45 * duck)[:, None]
mix = mus + vo + fx * .9 + amb
mix = mix[:int(T * SR)]
mix = np.tanh(mix * 1.05) / np.tanh(1.05)
pk = np.abs(mix).max(); mix *= .95 / pk
with wave.open(f'{S}/build/mix.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
a, b = int(1 * SR), int(9 * SR)
print('ok', T, 'peak', round(pk, 3), 'rms mus', round(float(np.sqrt((mus[a:b] ** 2).mean())), 4), 'vo', round(float(np.sqrt((vo[a:b] ** 2).mean())), 4))
