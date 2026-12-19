import json, subprocess, os
import numpy as np
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
N = 7
# seg2 is the advisor's dialogue (female voice); the rest is the Murugan narrator.
SPEAKER = {1: 'nar', 2: 'adv', 3: 'nar', 4: 'nar', 5: 'nar', 6: 'nar', 7: 'nar'}
durs = [float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{S}/vo/seg{i}.wav']).decode()) for i in range(1, N + 1)]
# (start, end) in segment seconds, from the word timestamps; None = end of segment
subs_raw = {
1: [(0, 1.75, "அக்கரைப்பற்றில் வசிக்கின்ற நஸ்ரின்,"), (1.9, 4.5, "வீட்டிலிருந்து Cake தயாரித்து விற்பனை செய்து வந்தார்."),
    (4.8, 7.6, "ஆனால், விசேட நிகழ்வுகளின்போது மாத்திரமே"), (7.6, None, "அவருக்கு Orders கிடைத்தன.")],
2: [(0, 3.6, "“பிறந்தநாள் Cake Orders ஐ மாத்திரம் ஏன் நம்பியிருக்க வேண்டும்?"), (3.7, 6.2, "Cake வகைகளை முறையாகப் பொதியிட்டு"),
    (6.2, None, "கடைகளுக்கும் வழங்கலாமே!”")],
3: [(0, 2.95, "நஸ்ரின், Industrial Technology Institute மற்றும்"), (3.0, 6.1, "Industrial Development Board ஆகிய நிறுவனங்களைத் தொடர்புகொண்டு,"),
    (6.2, 8.85, "உற்பத்தித் தொழில்நுட்பம், Shelf Life Testing"), (8.9, None, "மற்றும் Packaging தொடர்பான ஆலோசனைகளைப் பெற்றுக்கொண்டார்.")],
4: [(0, 3.2, "தேவையான அனுமதிகளுடனும், தரப் பரிசோதனைகளுடனும்"), (3.3, 5.15, "சொந்த Brand ஒன்றை உருவாக்கி,"),
    (5.2, 7.15, "அக்கரைப்பற்றிலுள்ள கடைகளுக்குத்"), (7.15, None, "தனது தயாரிப்புகளை வழங்க ஆரம்பித்தார்.")],
5: [(0, 2.25, "இப்போது தனிப்பட்ட Orders மாத்திரமல்லாமல்,"), (2.3, 4.15, "கடைகளிலிருந்தும் அவருக்குத் தொடர்ச்சியாக"),
    (4.15, None, "Orders கிடைக்க ஆரம்பித்தன.")],
6: [(0, 2.75, "ஒரு தயாரிப்புக்குப் புதிய சந்தையை உருவாக்குவதன் மூலம்,"), (2.85, None, "வணிகத்தையும் வளர்க்கலாம்!")],
7: [(0, 1.45, "இது போன்ற வணிக வாய்ப்புகள்,"), (1.5, 3.15, "Marketing Strategies மற்றும்"),
    (3.2, 7.0, "புதிய Business Ideas பற்றிய பயனுள்ள தகவல்களைத் தொடர்ந்து அறிந்துகொள்ள,"), (7.1, None, "எனது முகநூல் பக்கத்தை Follow செய்யுங்கள்.")],
}
LEAD, GAP, GAP_CTA, TAIL = 0.6, 0.8, 1.2, 3.0
t = LEAD; vo = []; subs = []
for i, d in enumerate(durs, 1):
    vo.append((t, d))
    for a, b, txt in subs_raw[i]:
        subs.append({'a': round(t + a, 3), 'b': round(t + (b if b is not None else d) + 0.15, 3), 'text': txt, 'who': SPEAKER[i]})
    if i < N:
        t += d + (GAP_CTA if i == N - 1 else GAP)
total = round(vo[-1][0] + vo[-1][1] + TAIL, 2)
for k in range(len(subs) - 1):
    subs[k]['b'] = min(subs[k]['b'], subs[k + 1]['a'])
# per-frame loudness of each speaker (drives the advisor's mouth)
fps = 30
lev = {'nar': np.zeros(int(total * fps) + 2), 'adv': np.zeros(int(total * fps) + 2)}
for i, (st, d) in enumerate(vo, 1):
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'{S}/vo/seg{i}.wav', '-ar', '24000', '-ac', '1', '-f', 'f32le', '-']), np.float32)
    hop = 24000 // fps; L = lev[SPEAKER[i]]
    for k in range(len(x) // hop):
        j = int(round(st * fps)) + k
        if j < len(L): L[j] = np.sqrt((x[k * hop:(k + 1) * hop] ** 2).mean())
for k in lev:
    v = lev[k]
    if (v > 0).any(): lev[k] = np.clip(v / (np.percentile(v[v > 0], 90) + 1e-9), 0, 1)
tl = {'total': total, 'vo': [{'start': round(a, 3), 'dur': round(d, 3), 'who': SPEAKER[i + 1]} for i, (a, d) in enumerate(vo)],
      'subs': subs, 'level': {k: [round(float(v), 3) for v in lev[k]] for k in lev}}
json.dump(tl, open(f'{S}/build/timeline.json', 'w'), ensure_ascii=False)
def ts(x):
    h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; ms = int(round((s - int(s)) * 1000))
    return f"{h:02d}:{m:02d}:{int(s):02d},{min(ms, 999):03d}"
with open(f'{S}/build/subs.ta.srt', 'w') as f:
    for k, c in enumerate(subs, 1):
        f.write(f"{k}\n{ts(c['a'])} --> {ts(c['b'])}\n{c['text']}\n\n")
print('total', total)
for i, (a, d) in enumerate(vo, 1): print(f'seg{i} {a:.2f} -> {a + d:.2f}')
