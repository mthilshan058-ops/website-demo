import json, subprocess, os, re
import numpy as np
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEG={1:"அக்கரைப்பற்று Bus Stand க்குப் பக்கத்தில, காலையில இரண்டு சாப்பாட்டுக் கடைகள் இருக்கு.",
2:"ஒன்று ரபீக் நானாவின் கடை. அதுக்கு எதிர்ல இன்னொரு கடை. இரண்டு கடையிலும் அதே இடியப்பம், அதே முட்டைக் கறி.",
3:"ஒரு நாள் எதிர்க்கடையில விலையை இருபது ரூபா குறைச்சாங்க. அன்றைக்கே கூட்டம் முழுக்க அங்க போச்சு. ரபீக் நானா யோசிச்சார்: நானும் விலையைக் குறைக்கட்டுமா?",
4:"ஆனா அவர் ஒரு விஷயத்தைக் கவனிச்சார். காலையில வாற ஆக்கள் பெரும்பாலும் கல்முனை Bus, அம்பாறை Bus பிடிக்க அவசரத்தில இருக்காங்க. உட்கார்ந்து சாப்பிட நேரமில்லை.",
5:"அடுத்த நாள் காலையில, அவர் ஒரு Breakfast Pack தயார் பண்ணினார். இடியப்பம், முட்டைக் கறி, ஒரு Plain Tea. எல்லாம் Ready ஆக Pack பண்ணி, ஒரு நிமிஷத்தில கையில. விலையைக் குறைக்கல. அவசரத்தில இருக்கிறவங்களுடைய நேரத்தை மிச்சப்படுத்தினார்.",
6:"ஒரு கிழமைக்குள்ள, Students, Office போறவங்க, Bus Driver மார் எல்லாரும், நானா, ஒரு Pack! என்று கேட்டு வர ஆரம்பிச்சாங்க.",
7:"வாடிக்கையாளர்கள் எப்போதும் மலிவான விலையை மட்டும் தேடுவதில்லை. அவர்களுடைய பிரச்சினைக்கு ஒரு தீர்வைத் தேடுகிறார்கள். விலைப் போட்டியில இறங்க முன்னம், உங்கள் வாடிக்கையாளருக்கு எது முக்கியம் என்று கண்டுபிடியுங்கள்.",
8:"உங்கள் ஊரில இப்படி புத்திசாலித்தனமா வியாபாரம் செய்யும் கடை ஏதாவது இருக்கா? Comment இல சொல்லுங்க. இந்த வீடியோவை ஒரு கடை முதலாளிக்கு Share பண்ணுங்க."}
TEMPO=1.10; VOD='vo'; N=8; SR=24000; fps=30
gaps={1:2.6,6:0.9}
aud=[np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{VOD}/seg{i}.wav','-af',f'atempo={TEMPO}','-ar',str(SR),'-ac','1','-f','f32le','-']),np.float32) for i in range(1,N+1)]
t=0.3; vo=[]
for i,x in enumerate(aud,1):
    d=len(x)/SR; vo.append((t,d)); t+=d+gaps.get(i,0.6)
endc=round(vo[-1][0]+vo[-1][1]+0.4,3); total=round(endc+3.6,2)
P=[a for a,d in vo]
scenes=[0, round(P[0]+vo[0][1]+0.25,3)]+[round(P[i]-0.3,3) for i in range(1,N)]+[endc,total]
chunks=[];subs=[]
def span(x):
    hop=SR//100; e=np.array([np.sqrt((x[k*hop:(k+1)*hop]**2).mean()) for k in range(len(x)//hop)]); th=e.max()*0.08; idx=np.where(e>th)[0]
    return idx[0]/100, (idx[-1]+1)/100
def group(words):
    gs=[];cur=[]
    for i,w in enumerate(words):
        cur.append(i); txt=' '.join(words[j] for j in cur); nxt=words[i+1] if i+1<len(words) else ''
        eng=bool(re.match(r'[A-Za-z]',w)) and bool(re.match(r'[A-Za-z]',nxt)) and not w.endswith(',')
        if not eng and (len(txt)>=19 or len(cur)>=3 or w[-1] in ',.?!:'): gs.append(cur);cur=[]
    if cur:
        if gs and len(' '.join(words[j] for j in cur))<7: gs[-1]+=cur
        else: gs.append(cur)
    return gs
for k in range(1,N+1):
    st,d=vo[k-1]; a0,b0=span(aud[k-1]); a0+=st; b0+=st
    words=SEG[k].split(); wl=[len(w)+(4 if w[-1] in ',.?!:' else 1) for w in words]; cum=np.concatenate([[0],np.cumsum(wl)])/sum(wl)
    wt=lambda i: a0+(b0-a0)*cum[i]
    for g in group(words): chunks.append({'a':round(wt(g[0])-0.05,3),'b':round(wt(g[-1]+1),3),'text':' '.join(words[j] for j in g),'seg':k})
    cur=[]
    for i,w in enumerate(words):
        cur.append(i)
        if w[-1] in '.?!' or len(cur)>=9 or i==len(words)-1:
            subs.append({'a':round(wt(cur[0])-0.05,3),'b':round(wt(cur[-1]+1)+.1,3),'text':' '.join(words[j] for j in cur)});cur=[]
for L in (chunks,subs):
    for k in range(len(L)-1): L[k]['b']=min(L[k]['b'],L[k+1]['a'])
lev=np.zeros(int(total*fps)+2)
for (st,d),x in zip(vo,aud):
    hop=SR//fps
    for k in range(len(x)//hop):
        j=int(round(st*fps))+k
        if j<len(lev): lev[j]=np.sqrt((x[k*hop:(k+1)*hop]**2).mean())
lev=np.clip(lev/(np.percentile(lev[lev>0],95)+1e-9),0,1)
tl={'total':total,'scenes':scenes,'endcard':endc,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'chunks':chunks,'tempo':TEMPO,'vodir':VOD,'para':{str(i+1):round(a,3) for i,(a,d) in enumerate(vo)},'level':[round(float(v),3) for v in lev]}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False)
def ts(x): m=int(x//60); s=x%60; return f"00:{m:02d}:{int(s):02d},{min(int(round((s-int(s))*1000)),999):03d}"
with open(f'{S}/build/subs.ta.srt','w') as f:
    for k,c in enumerate(subs,1): f.write(f"{k}\n{ts(c['a'])} --> {ts(c['b'])}\n{c['text']}\n\n")
print(total,scenes,len(chunks))
