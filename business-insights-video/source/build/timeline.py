import json, subprocess, os
S='/tmp/claude-0/s/757181696730/scratchpad'
TEMPO=1.06
durs=[]
for i in range(1,9):
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{S}/vo/seg{i}.wav']).decode())
    durs.append(d/TEMPO)
subs_raw={
1:[(0,None,"ஒரு சிறிய கடையில் மரவள்ளிக்கிழங்கு Chips ஒரு Packet 100 ரூபாய்க்கு விற்கப்படுகிறது.")],
2:[(0,4.56,"அதே வகையான Chips ஒரு Supermarket-ல் 200 ரூபாய்க்கு விற்கப்படுகிறது."),(4.56,None,"ஏன் இந்த வித்தியாசம்?")],
3:[(0,1.8,"முதலாவது – Packaging."),(1.8,None,"சாதாரண Packet ஒன்றை அழகான, தரமான Packaging ஆக மாற்றலாம்.")],
4:[(0,2.3,"இரண்டாவது – Branding."),(2.3,None,"பொருளுக்கு ஒரு பெயர், Logo மற்றும் தனித்துவமான அடையாளத்தை உருவாக்கலாம்.")],
5:[(0,2.05,"மூன்றாவது – Quality."),(2.05,None,"ஒவ்வொரு Packet-லும் ஒரே மாதிரியான சுவையையும் தரத்தையும் பேண வேண்டும்.")],
6:[(0,2.4,"நான்காவது – Marketing."),(2.4,4.75,"ஒரு சிறிய கடையுடன் நின்றுவிடாமல்"),(4.75,None,"Supermarkets, Online Platforms மற்றும் WhatsApp மூலமாகப் புதிய வாடிக்கையாளர்களைச் சென்றடையலாம்.")],
7:[(0,4.7,"ஒரு பொருளின் பெறுமதி அதன் உற்பத்திச் செலவில் மாத்திரம் தங்கியிருப்பதில்லை."),(4.7,9.25,"அதனை எவ்வாறு சந்தைப்படுத்துகிறோம் என்பதிலும் தங்கியிருக்கிறது."),(9.25,None,"இதுதான் Value Addition.")],
8:[(0,1.6,"இது போன்ற வணிக வாய்ப்புகள்,"),(1.6,6.4,"Marketing Strategies மற்றும் புதிய Business Ideas பற்றிய பயனுள்ள தகவல்களைத்"),(6.4,7.9,"தொடர்ந்து அறிந்துகொள்ள,"),(7.9,None,"Mohamed Thilshan Uwais ஐ Follow செய்யுங்கள்.")],
}
t=0.6; vo=[]; subs=[]
for i,d in enumerate(durs,1):
    vo.append((t,d))
    for a,b,txt in subs_raw[i]:
        a2=t+a/TEMPO; b2=t+(b/TEMPO if b is not None else d)
        subs.append({'a':round(a2,3),'b':round(b2+0.15,3),'text':txt})
    t+=d+0.6
total=round(vo[-1][0]+vo[-1][1]+2.8,2)
scenes=[0]+[round(vo[i][0]-0.35,3) for i in range(1,8)]+[total]
tl={'total':total,'scenes':scenes,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'tempo':TEMPO}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False,indent=1)
print(total, scenes)
