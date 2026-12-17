import json, subprocess, numpy as np
import os
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPO=1.10; VOD='vo'
NSEG=8
durs=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{S}/{VOD}/seg{i}.wav']).decode())/TEMPO for i in range(1,NSEG+1)]
parts=json.load(open(f'{S}/{VOD}/parts.json'))   # paragraph -> segment + offset (s, original speed)
# cues per paragraph, in that paragraph's own (original-speed) seconds; None = end of paragraph
cues={
1:[(0,2.75,"வீட்டில் நன்றாகச் சமைக்கத் தெரிந்த எத்தனையோ பெண்களிடம்,"),(2.9,6.35,"ஒரு வணிகத்தை ஆரம்பிப்பதற்கான திறமை ஏற்கனவே இருக்கின்றது."),(6.55,9.65,"ஆனால், அந்தத் திறமையை எவ்வாறு வருமானமாக மாற்றுவது"),(9.65,None,"என்பதுதான் பலருக்குத் தெரிவதில்லை.")],
2:[(0,1.85,"உதாரணமாக, உங்களுக்கு நன்றாகப்"),(1.85,None,"பிரியாணி சமைக்கத் தெரியும் என்று வைத்துக்கொள்வோம்.")],
3:[(0,3.2,"இதற்காக ஆரம்பத்திலேயே ஒரு Restaurant ஐத் திறக்கவோ,"),(3.2,None,"கடையொன்றை வாடகைக்குப் பெறவோ தேவையில்லை.")],
4:[(0,1.9,"உரிய அனுமதிகளுடன் வீட்டிலிருந்தே"),(1.9,None,"ஒரு Cloud Kitchen Business ஐ ஆரம்பிக்கலாம்.")],
5:[(0,2.75,"ஆரம்பத்தில் ஒரு சாதாரண Facebook Page மற்றும்"),(2.75,None,"WhatsApp Business Account இருந்தாலே போதும்.")],
6:[(0,2.7,"உங்களுடைய உணவுகளின் புகைப்படங்கள், Menu, விலை"),(2.7,6.05,"மற்றும் Order செய்வதற்கான WhatsApp இலக்கம் என்பவற்றை"),(6.05,None,"Facebook Page இல் பதிவிடுங்கள்.")],
7:[(0,3.45,"சொந்தப் பிரதேசத்திலுள்ள Facebook Groups, WhatsApp Groups"),(3.45,None,"மற்றும் Reels மூலமாக உங்களுடைய உணவுகளைச் சந்தைப்படுத்தலாம்.")],
8:[(0,4.0,"முன்கூட்டியே Orders ஐப் பெற்றுக்கொண்டு, அதற்கேற்ப உணவுகளைத் தயாரித்து,"),(4.0,6.85,"மாலை 6 மணி முதல் இரவு 10 மணி வரை"),(6.85,None,"Collection மற்றும் Delivery சேவைகளை வழங்கலாம்.")],
9:[(0,3.85,"ஆரம்பத்தில் தினமும் ஐந்து அல்லது பத்து Orders என்ற இலக்குடன் ஆரம்பித்து,"),(3.95,6.15,"வாடிக்கையாளர்களின் நம்பிக்கையைப் பெற்று,"),(6.15,None,"படிப்படியாக வணிகத்தை வளர்த்துக்கொள்ளலாம்.")],
10:[(0,2.45,"வாடிக்கையாளர்களின் எண்ணிக்கை அதிகரிக்கும்போது"),(2.45,4.5,"Website, Online Ordering System"),(4.5,None,"மற்றும் Digital Marketing போன்றவற்றையும் அறிமுகப்படுத்தலாம்.")],
11:[(0,1.9,"இந்த வணிகத்தை எவ்வாறு ஆரம்பிப்பது,"),(1.9,4.1,"உணவுகளுக்கு எவ்வாறு விலை நிர்ணயிப்பது,"),(4.1,8.1,"Facebook மூலம் வாடிக்கையாளர்களை எவ்வாறு பெற்றுக்கொள்வது என்பது தொடர்பான"),(8.1,None,"இலவச வழிகாட்டலைப் பெற்றுக்கொள்ள CLOUD KITCHEN என்று Comment செய்யுங்கள்.")],
12:[(0,2.1,"வீட்டிலிருந்து ஒரு தொழிலை ஆரம்பிக்க"),(2.1,5.2,"ஆர்வமுள்ள பெண்களுக்கு இந்த வீடியோவைப் பகிர்ந்துகொள்ளுங்கள்."),(5.3,7.95,"அவர்களுடைய திறமை ஒரு வணிகமாக மாறுவதற்கு"),(7.95,None,"இந்தத் தகவல் உதவியாக இருக்கலாம்.")],
}
gaps=[0.5]*6+[0.8]; LEAD=0.6; TAIL=3.0
t=LEAD; vo=[]
for i,d in enumerate(durs,1):
    vo.append((t,d))
    if i<NSEG: t+=d+gaps[i-1]
# paragraph global start (time of paragraph-local 0) and end
para={}; 
segpars={}
for p,v in parts.items(): segpars.setdefault(v['seg'],[]).append(int(p))
for s,ps in segpars.items():
    ps.sort()
    for k,p in enumerate(ps):
        st=vo[s-1][0]+parts[str(p)]['off']/TEMPO
        en=(vo[s-1][0]+parts[str(ps[k+1])]['off']/TEMPO-0.25) if k+1<len(ps) else vo[s-1][0]+vo[s-1][1]
        para[p]=(st,en)
subs=[]
for p in sorted(cues):
    st,en=para[p]
    for a,b,txt in cues[p]:
        A=st+a/TEMPO; B=(st+b/TEMPO) if b is not None else en
        subs.append({'a':round(A,3),'b':round(B+0.1,3),'text':txt})
for k in range(len(subs)-1):
    subs[k]['b']=min(subs[k]['b'],subs[k+1]['a'])
total=round(vo[-1][0]+vo[-1][1]+TAIL,2)
scenes=[0]+[round(vo[i][0]-0.3,3) for i in range(1,NSEG)]+[total]
fps=30; lev=np.zeros(int(total*fps)+2)
for i,(st,d) in enumerate(vo,1):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{VOD}/seg{i}.wav','-af',f'atempo={TEMPO}','-ar','24000','-ac','1','-f','f32le','-']),np.float32)
    hop=24000//fps
    for k in range(len(x)//hop):
        j=int(round(st*fps))+k
        if j<len(lev): lev[j]=np.sqrt((x[k*hop:(k+1)*hop]**2).mean())
lev=np.clip(lev/(np.percentile(lev[lev>0],95)+1e-9),0,1)
tl={'total':total,'scenes':scenes,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'tempo':TEMPO,'vodir':VOD,
    'para':{str(p):round(v[0],3) for p,v in para.items()},'level':[round(float(v),3) for v in lev]}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False)
# SRT
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)):03d}"
with open(f'{S}/build/subs.ta.srt','w') as f:
    for k,c in enumerate(subs,1): f.write(f"{k}\n{ts(c['a'])} --> {ts(c['b'])}\n{c['text']}\n\n")
print(total,scenes); print({p:round(v[0],2) for p,v in para.items()})
