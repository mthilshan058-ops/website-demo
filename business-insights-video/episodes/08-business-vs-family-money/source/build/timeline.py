import json, subprocess, os, re
import numpy as np
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEG={1: 'அக்கரைப்பற்று பிரதான வீதியில், ரியாஸ் அவர்களின் Bakery அமைந்துள்ளது. காலை முதல் இரவு வரை வாடிக்கையாளர்கள் நிறைந்திருக்கிறார்கள். Cash Drawer எப்போதும் பணத்தால் நிரம்பியிருக்கிறது.', 2: 'ஆனால், வீட்டுக்கு அரிசி தேவையென்றாலும், பிள்ளைகளின் வகுப்புக் கட்டணம் என்றாலும், திருமண வீட்டுக்கான அன்பளிப்பு என்றாலும், அந்தப் பணம் அதே Drawer இலிருந்துதான் எடுக்கப்படுகிறது.', 3: 'மாத இறுதியில், மா விநியோகஸ்தருக்குச் செலுத்தக்கூட பணம் இல்லை. இவ்வளவு விற்பனை இருந்தும், லாபம் எங்கே செல்கிறது? என்று அவருக்கே புரியவில்லை.', 4: 'அப்போது, பல்கலைக்கழகத்தில் கணக்கியல் கற்கும் அவரது மகள், ஒரு குறிப்பேட்டைக் கொடுத்து இவ்வாறு கூறினார்: வாப்பா, வியாபாரப் பணமும் குடும்பப் பணமும் ஒன்றல்ல.', 5: 'அன்றிலிருந்து அவர் மூன்று மாற்றங்களைச் செய்தார். வியாபாரத்துக்கென்று தனியான வங்கிக் கணக்கு. தனக்கென்று ஒரு நிலையான மாதச் சம்பளம். ஒவ்வொரு நாளும் வரவு, செலவுகளைப் பதிவு செய்தல்.', 6: 'மூன்று மாதங்களில், உண்மையான லாபம் எவ்வளவு என்பது தெளிவாகத் தெரிந்தது. விநியோகஸ்தருக்கு உரிய நேரத்தில் பணம் செலுத்தப்பட்டது. புதிய Oven வாங்குவதற்கான சேமிப்பும் உருவானது.', 7: 'விற்பனை அதிகரிப்பதால் மட்டும் லாபம் தெரிவதில்லை. வியாபாரப் பணத்தையும் குடும்பப் பணத்தையும் தனித்தனியாகப் பேணும்போதுதான், உண்மையான லாபம் கண்ணுக்குத் தெரியும்.', 8: 'நீங்கள் உங்கள் வியாபாரத்திலிருந்து உங்களுக்கென்று ஒரு சம்பளம் எடுக்கிறீர்களா? உங்கள் கருத்தை Comment\u00a0இல் பதிவிடுங்கள். இந்த வீடியோவை ஒரு வியாபார உரிமையாளருடன் பகிர்ந்துகொள்ளுங்கள்.'}
TEMPO=1.15; VOD='vo'; N=8; SR=24000; fps=30
gaps={6:0.8}
aud=[np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{VOD}/seg{i}.wav','-af',f'atempo={TEMPO}','-ar',str(SR),'-ac','1','-f','f32le','-']),np.float32) for i in range(1,N+1)]
t=1.0; vo=[]
for i,x in enumerate(aud,1):
    d=len(x)/SR; vo.append((t,d)); t+=d+gaps.get(i,0.4)
endc=round(vo[-1][0]+vo[-1][1]+0.4,3); total=round(endc+3.6,2)
P=[a for a,d in vo]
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
if True:
    a1,b1=span(aud[0]); w1=SEG[1].split(); L1=[len(w)+(4 if w[-1] in ',.?!:' else 1) for w in w1]; k1=w1.index('அமைந்துள்ளது.')+1; s1=vo[0][0]+a1+(b1-a1)*sum(L1[:k1])/sum(L1)
    scenes=[0, round(s1+0.15,3), round(P[0]+(b1-a1)*0.0+s1-P[0]+2.75,3), round(P[1]-0.3,3), round(P[2]-0.3,3), round(P[3]-0.3,3), round(P[5]-0.3,3), round(P[6]-0.3,3), round(P[7]-0.3,3), endc, total]
for k in range(1,N+1):
    st,d=vo[k-1]; a0,b0=span(aud[k-1]); a0+=st; b0+=st
    words=SEG[k].split(' '); wl=[len(w)+(4 if w[-1] in ',.?!:' else 1) for w in words]; cum=np.concatenate([[0],np.cumsum(wl)])/sum(wl)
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
