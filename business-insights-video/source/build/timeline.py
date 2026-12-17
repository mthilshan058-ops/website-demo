import json, subprocess, numpy as np
S='/tmp/claude-0/s/757181696730/scratchpad'
TEMPO=1.04; VOD='vo2'
durs=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{S}/{VOD}/seg{i}.wav']).decode())/TEMPO for i in range(1,9)]
# (start,end) in original seg seconds; None=end
subs_raw={
1:[(0,1.9,"ஒரு சிறிய கடையில்,"),(2.2,4.85,"மரவள்ளிக்கிழங்கு Chips ஒரு Packet,"),(5.0,None,"100 ரூபாய்க்கு விற்கப்படுகிறது.")],
2:[(0,5.0,"அதே வகையான Chips, ஒரு Supermarket-ல் 200 ரூபாய்க்கு விற்கப்படுகிறது."),(5.4,None,"ஏன் இந்த வித்தியாசம்?")],
3:[(0,2.0,"முதலாவது – Packaging."),(2.1,None,"சாதாரண Packet ஒன்றை, அழகான, தரமான Packaging ஆக மாற்றலாம்.")],
4:[(0,2.0,"இரண்டாவது – Branding."),(2.1,None,"பொருளுக்கு ஒரு பெயர், Logo மற்றும் தனித்துவமான அடையாளத்தை உருவாக்கலாம்.")],
5:[(0,2.2,"மூன்றாவது – Quality."),(2.4,None,"ஒவ்வொரு Packet-லும், ஒரே மாதிரியான சுவையையும் தரத்தையும் பேண வேண்டும்.")],
6:[(0,2.3,"நான்காவது – Marketing."),(2.4,4.8,"ஒரு சிறிய கடையுடன் நின்றுவிடாமல்,"),(4.8,8.9,"Supermarkets, Online Platforms மற்றும் WhatsApp"),(8.9,None,"மூலமாகப் புதிய வாடிக்கையாளர்களைச் சென்றடையலாம்.")],
7:[(0,5.0,"ஒரு பொருளின் பெறுமதி, அதன் உற்பத்திச் செலவில் மாத்திரம் தங்கியிருப்பதில்லை."),(5.1,9.2,"அதனை எவ்வாறு சந்தைப்படுத்துகிறோம் என்பதிலும் தங்கியிருக்கிறது."),(9.3,None,"இதுதான் Value Addition.")],
8:[(0,1.85,"இது போன்ற வணிக வாய்ப்புகள்,"),(1.85,6.7,"Marketing Strategies மற்றும் புதிய Business Ideas பற்றிய பயனுள்ள தகவல்களைத்"),(6.7,8.1,"தொடர்ந்து அறிந்துகொள்ள,"),(8.1,None,"எனது முகநூல் பக்கத்தை Follow செய்யுங்கள்.")],
}
gaps=[0.55,0.55,0.55,0.55,0.55,0.55,1.3]
t=0.6; vo=[]; subs=[]
for i,d in enumerate(durs,1):
    vo.append((t,d))
    for a,b,txt in subs_raw[i]:
        subs.append({'a':round(t+a/TEMPO,3),'b':round(t+(b/TEMPO if b is not None else d)+0.12,3),'text':txt})
    if i<8: t+=d+gaps[i-1]
total=round(vo[-1][0]+vo[-1][1]+2.8,2)
scenes=[0]+[round(vo[i][0]-0.35,3) for i in range(1,8)]+[total]
# per-frame voice level (30fps) for presenter waveform
fps=30; lev=np.zeros(int(total*fps)+2)
for i,(st,d) in enumerate(vo,1):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{VOD}/seg{i}.wav','-af',f'atempo={TEMPO}','-ar','24000','-ac','1','-f','f32le','-']),np.float32)
    hop=24000//fps
    for k in range(len(x)//hop):
        j=int(round(st*fps))+k
        if j<len(lev): lev[j]=np.sqrt((x[k*hop:(k+1)*hop]**2).mean())
lev=np.clip(lev/ (np.percentile(lev[lev>0],95)+1e-9),0,1)
tl={'total':total,'scenes':scenes,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'tempo':TEMPO,'vodir':VOD,'level':[round(float(v),3) for v in lev]}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False)
print(total,scenes)
