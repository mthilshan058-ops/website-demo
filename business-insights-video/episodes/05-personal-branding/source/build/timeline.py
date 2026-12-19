import json, subprocess, numpy as np
import os
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPO=1.10; VOD='vo'; N=11
durs=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{S}/{VOD}/seg{i}.wav']).decode())/TEMPO for i in range(1,N+1)]
# (start,end) in original seg seconds; None=end
subs_raw={
1:[(0,2.3,"அண்மைக்காலமாக எமது பிராந்தியத்தில்"),(2.3,None,"ஒரு நல்ல மாற்றத்தைக் காணக்கூடியதாக இருக்கின்றது.")],
2:[(0,4.0,"பல வணிக உரிமையாளர்கள் தங்களுடைய தயாரிப்புகள் மற்றும் சேவைகளைப் பற்றி"),(4.1,None,"அவர்களே நேரடியாக முகநூல் வீடியோக்களில் பேச ஆரம்பித்திருக்கின்றார்கள்.")],
3:[(0,1.95,"இது வெறுமனே ஒரு விளம்பரம் மாத்திரமல்ல."),(2.1,6.3,"அவர்களுக்கென மக்கள் மத்தியில் ஒரு தனிப்பட்ட அடையாளமும் உருவாகிக்கொண்டிருக்கின்றது."),(6.5,None,"இதனைத்தான் Personal Branding என்று குறிப்பிடுகின்றோம்.")],
4:[(0,2.5,"இது எவ்வாறு வணிக வளர்ச்சிக்கு உதவுகின்றது?"),(2.8,5.7,"உதாரணமாக, இரண்டு நிறுவனங்கள் ஒரே வகையான பொருட்களை"),(5.7,None,"விற்பனை செய்கின்றன என்று வைத்துக்கொள்வோம்.")],
5:[(0,4.0,"ஒரு நிறுவனத்தின் தயாரிப்புகள் மாத்திரமே வாடிக்கையாளர்களுக்குத் தெரிந்திருக்கின்றன."),(4.3,7.0,"ஆனால், மற்றைய நிறுவனத்தின் தயாரிப்புகளுடன்"),(7.0,None,"அதன் உரிமையாளரும் மக்களுக்கு நன்கு அறிமுகமானவராக இருக்கின்றார்.")],
6:[(0,3.05,"அந்த உரிமையாளரின் வீடியோக்களைத் தொடர்ச்சியாகப் பார்ப்பதன் மூலம்,"),(3.1,6.0,"அவரது அனுபவம், தயாரிப்புகளின் தரம் மற்றும்"),(6.0,None,"சேவைகள் தொடர்பான புரிதல் வாடிக்கையாளர்களுக்கு உருவாகின்றது.")],
7:[(0,2.75,"ஒரு பொருளைக் கொள்வனவு செய்ய வேண்டிய தேவை ஏற்படும்போது,"),(2.9,6.1,"ஏற்கனவே அறிமுகமான, நம்பிக்கையான அந்த வணிகம்"),(6.1,None,"வாடிக்கையாளர்களின் நினைவுக்கு வருவதற்கான வாய்ப்பு அதிகமாக இருக்கின்றது.")],
8:[(0,2.55,"இதன் மூலம் புதிய வாடிக்கையாளர்களைப் பெற்றுக்கொள்ளவும்,"),(2.6,6.25,"ஏற்கனவே இருக்கின்ற வாடிக்கையாளர்களுடனான உறவை வலுப்படுத்தவும்,"),(6.3,None,"வணிகத்தின் Goodwill ஐ அதிகரிக்கவும் முடியும்.")],
9:[(0,4.25,"இதற்காக ஒவ்வொரு வீடியோவிலும் பொருட்களை விற்பனை செய்ய வேண்டிய அவசியமில்லை."),(4.5,6.9,"உங்களுடைய துறை சார்ந்த அறிவு, அனுபவம்,"),(6.9,8.9,"தயாரிப்புகளின் சிறப்பம்சங்கள் மற்றும்"),(8.9,None,"வாடிக்கையாளர்களுக்குப் பயனுள்ள ஆலோசனைகளைத் தொடர்ச்சியாகப் பகிர்ந்துகொள்ளுங்கள்.")],
10:[(0,2.9,"இவ்வாறு உருவாகின்ற நம்பிக்கை, காலப்போக்கில்"),(2.9,5.95,"வணிகத்தின் வருமானத்தையும் வளர்ச்சியையும் அதிகரிக்க உதவுகின்றது."),(6.3,9.95,"Personal Branding என்பது உங்களைப் பிரபலப்படுத்துவது மாத்திரமல்ல."),(10.1,13.3,"உங்களுடைய வணிகத்தின் மீது மக்களுக்கு நம்பிக்கையை உருவாக்குவதற்கான"),(13.3,None,"ஒரு Marketing Strategy ஆகும்.")],
11:[(0,3.35,"இது போன்ற பயனுள்ள வணிகத் தகவல்களைத் தொடர்ந்து அறிந்துகொள்ள"),(3.4,None,"எனது முகநூல் பக்கத்தை Follow செய்யுங்கள்.")],
}
gaps=[0.55]*9+[1.2]
t=0.6; vo=[]; subs=[]
for i,d in enumerate(durs,1):
    vo.append((t,d))
    for a,b,txt in subs_raw[i]:
        subs.append({'a':round(t+a/TEMPO,3),'b':round(t+(b/TEMPO if b is not None else d)+0.12,3),'text':txt})
    if i<N: t+=d+gaps[i-1]
total=round(vo[-1][0]+vo[-1][1]+3.0,2)
scenes=[0]+[round(vo[i][0]-0.3,3) for i in range(1,N)]+[total]
fps=30; lev=np.zeros(int(total*fps)+2)
for i,(st,d) in enumerate(vo,1):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{VOD}/seg{i}.wav','-af',f'atempo={TEMPO}','-ar','24000','-ac','1','-f','f32le','-']),np.float32)
    hop=24000//fps
    for k in range(len(x)//hop):
        j=int(round(st*fps))+k
        if j<len(lev): lev[j]=np.sqrt((x[k*hop:(k+1)*hop]**2).mean())
lev=np.clip(lev/ (np.percentile(lev[lev>0],95)+1e-9),0,1)
for k in range(len(subs)-1): subs[k]['b']=min(subs[k]['b'],subs[k+1]['a'])
chunks=[]
for c in subs:
    ws=c['text'].split(); groups=[]; cur=[]
    for w in ws:
        cur.append(w)
        if len(' '.join(cur))>=20 or (len(cur)>=3) or w[-1] in ',.?':
            groups.append(cur); cur=[]
    if cur:
        if groups and len(' '.join(cur))<8: groups[-1]+=cur
        else: groups.append(cur)
    # keep English phrases together
    tot=sum(len(' '.join(g))+4 for g in groups); t0=c['a']; span=c['b']-c['a']
    for g in groups:
        d=span*(len(' '.join(g))+4)/tot; chunks.append({'a':round(t0,3),'b':round(t0+d,3),'text':' '.join(g)}); t0+=d
tl={'total':total,'scenes':scenes,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'chunks':chunks,'tempo':TEMPO,'vodir':VOD,'para':{str(i+1):round(a,3) for i,(a,d) in enumerate(vo)},'level':[round(float(v),3) for v in lev]}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False)
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; ms=int(round((s-int(s))*1000)); return f"{h:02d}:{m:02d}:{int(s):02d},{min(ms,999):03d}"
with open(f'{S}/build/subs.ta.srt','w') as f:
    for k,c in enumerate(subs,1): f.write(f"{k}\n{ts(c['a'])} --> {ts(c['b'])}\n{c['text']}\n\n")
print(total,scenes)
