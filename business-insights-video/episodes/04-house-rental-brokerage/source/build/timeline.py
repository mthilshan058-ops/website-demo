import json, subprocess, numpy as np
import os
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPO=1.10; VOD='vo'; N=11
durs=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{S}/{VOD}/seg{i}.wav']).decode())/TEMPO for i in range(1,N+1)]
# (start,end) in original seg seconds; None=end
subs_raw={
1:[(0,1.85,"சொந்தமாக ஒரு வீடுகூட இல்லாமல்,"),(2.0,None,"வீட்டு வாடகைத் துறையில் ஒரு வணிகத்தை ஆரம்பிக்கலாம்.")],
2:[(0,3.75,"கொழும்பு போன்ற நகரங்களில் தொழில், கல்வி மற்றும் குடும்பத் தேவைகளுக்காக"),(4.0,7.6,"வீடுகளையும் அறைகளையும் வாடகைக்குத் தேடுகின்றவர்கள் இருக்கின்றார்கள்."),(7.9,11.8,"அதேபோன்று தங்களது வீடுகளை வாடகைக்கு வழங்குவதற்குப் பொருத்தமான"),(11.9,None,"வாடகையாளர்களைத் தேடுகின்ற வீட்டு உரிமையாளர்களும் இருக்கின்றார்கள்.")],
3:[(0,3.6,"இந்த இரண்டு தரப்பினரையும் இணைப்பதன் மூலம் ஒரு வணிகத்தை உருவாக்கலாம்."),(4.0,None,"இதனைத்தான் House Rental Brokerage என்று குறிப்பிடுகின்றோம்.")],
4:[(0,4.3,"இந்த வணிகத்தை ஆரம்பிப்பதற்கு நீங்கள் கொழும்பிலேயே வசிக்க வேண்டிய அவசியமில்லை."),(4.6,None,"இலங்கையின் எந்தப் பிரதேசத்திலிருந்தும் இதனை நிர்வகிக்கலாம்.")],
5:[(0,2.8,"முதலில் வீட்டு உரிமையாளர்களுடன் தொடர்புகளை ஏற்படுத்தி,"),(3.0,5.6,"அவர்களுடைய அனுமதியுடன் வீடுகளின் புகைப்படங்கள்,"),(5.8,8.8,"வீடியோக்கள், அமைவிடம், மாதாந்த வாடகை மற்றும்"),(8.9,None,"ஏனைய வசதிகள் தொடர்பான தகவல்களைச் சேகரித்துக்கொள்ளுங்கள்.")],
6:[(0,4.3,"இதற்காக அழகான Website ஒன்றையும் Facebook Page ஒன்றையும் உருவாக்கிக்கொள்ளலாம்."),(4.7,7.1,"வாடிக்கையாளர்கள் Website மூலமாகத் தங்களுடைய Budget"),(7.1,9.7,"மற்றும் விரும்புகின்ற பிரதேசத்திற்கு ஏற்ப"),(9.8,None,"வீடுகளைத் தேடி, WhatsApp மூலமாகத் தொடர்புகொள்ளக்கூடிய வசதியை உருவாக்கலாம்.")],
7:[(0,2.6,"Facebook மூலமாக வீடுகளின் புகைப்படங்களையும்"),(2.7,None,"Property Tour வீடியோக்களையும் சந்தைப்படுத்தலாம்.")],
8:[(0,2.4,"வாடிக்கையாளர்களுக்கு வீடுகளை அறிமுகப்படுத்தி,"),(2.5,5.4,"வாடகை ஒப்பந்தம் வெற்றிகரமாக மேற்கொள்ளப்படும்போது,"),(5.4,8.3,"முன்கூட்டியே இணங்கிக்கொண்ட Commission ஒன்றைப் பெற்றுக்கொள்ளலாம்."),(8.8,11.5,"ஆரம்பத்திலேயே கொழும்பில் அலுவலகம் ஒன்றை அமைக்கவோ,"),(11.6,None,"Mobile App ஒன்றை உருவாக்கவோ அவசியமில்லை.")],
9:[(0,3.85,"உரிய வணிகப் பதிவு, அனுமதிகள் மற்றும் நம்பகமான சேவையுடன்"),(3.85,5.4,"சிறிய அளவில் ஆரம்பித்து,"),(5.5,8.8,"பின்னர் கண்டி, காலி, யாழ்ப்பாணம் போன்ற நகரங்களுக்கும்"),(8.9,None,"இந்த வணிகத்தை விரிவுபடுத்தலாம்.")],
10:[(0,2.9,"இங்கு வீடுகள் உங்களுக்குச் சொந்தமாக இருக்க வேண்டியதில்லை."),(3.1,5.6,"இருக்கின்ற வீடுகளையும் தேவைப்படுகின்ற மனிதர்களையும்"),(5.6,None,"இணைப்பதுதான் உங்களுடைய Business Model.")],
11:[(0,2.8,"இது போன்ற வணிக யோசனைகளைத் தொடர்ச்சியாக அறிந்துகொள்ள"),(2.9,None,"எனது முகநூல் பக்கத்தை Follow செய்யுங்கள்.")],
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
tl={'total':total,'scenes':scenes,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'tempo':TEMPO,'vodir':VOD,'para':{str(i+1):round(a,3) for i,(a,d) in enumerate(vo)},'level':[round(float(v),3) for v in lev]}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False)
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; ms=int(round((s-int(s))*1000)); return f"{h:02d}:{m:02d}:{int(s):02d},{min(ms,999):03d}"
with open(f'{S}/build/subs.ta.srt','w') as f:
    for k,c in enumerate(subs,1): f.write(f"{k}\n{ts(c['a'])} --> {ts(c['b'])}\n{c['text']}\n\n")
print(total,scenes)
