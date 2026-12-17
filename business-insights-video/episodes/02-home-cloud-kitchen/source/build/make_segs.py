# Build scene segments seg1..8.wav from the 12 verified paragraph takes (vo/pNN.wav).
import wave, json, os, numpy as np
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GROUPS=[[1],[2,3],[4],[5,6,7],[8],[9],[10],[11,12]]
JOIN=0.32; PAD=0.06
parts={}
for si,g in enumerate(GROUPS,1):
    out=[]; pos=0.0
    for p in g:
        w=wave.open(f'{S}/vo/p{p:02d}.wav'); sr=w.getframerate(); nch=w.getnchannels()
        a=np.frombuffer(w.readframes(w.getnframes()),np.int16)
        if nch>1: a=a.reshape(-1,nch)[:,0]
        e=np.abs(a.astype(float))>300; i=max(0,np.argmax(e)-int(PAD*sr)); j=min(len(a),len(e)-np.argmax(e[::-1])+int(PAD*sr))
        if out: out.append(np.zeros(int(JOIN*sr),np.int16)); pos+=JOIN
        parts[p]={'seg':si,'off':round(pos-i/sr,4)}
        out.append(a[i:j]); pos+=(j-i)/sr
    y=np.concatenate(out); o=wave.open(f'{S}/vo/seg{si}.wav','w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
    print(si,round(len(y)/sr,2))
json.dump(parts,open(f'{S}/vo/parts.json','w'))
