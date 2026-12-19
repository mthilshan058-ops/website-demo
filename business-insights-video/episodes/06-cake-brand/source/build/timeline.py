import json, subprocess, os, sys, re
import numpy as np
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.join(S,'build'))
from script import SEG,W
TEMPO=1.10; VOD='vo'; N=14
durs=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{S}/{VOD}/seg{i}.wav']).decode())/TEMPO for i in range(1,N+1)]
gaps=[0.55]*(N-1)
t=0.25; vo=[]
for i,d in enumerate(durs):
    vo.append((t,d))
    if i<N-1: t+=d+gaps[i]
total=round(vo[-1][0]+vo[-1][1]+3.2,2)
scenes=[0]+[round(vo[i][0]-0.3,3) for i in range(1,N)]+[total]
chunks=[]; subs=[]
for k in range(1,N+1):
    st=vo[k-1][0]; words=SEG[k].split(); ts,end=W[k]; nw,nt=len(words),len(ts)
    wt=[st+ts[min(nt-1,round(i*nt/nw))]/1000/TEMPO for i in range(nw)]
    wend=st+end/1000/TEMPO
    # chunks: 2-4 words, break at punctuation, keep English runs together
    groups=[];cur=[]
    for i,w in enumerate(words):
        cur.append(i); txt=' '.join(words[j] for j in cur)
        nxt=words[i+1] if i+1<nw else ''
        eng=bool(re.match(r'[A-Za-z]',w)) and bool(re.match(r'[A-Za-z]',nxt)) and not w.endswith(',')
        if not eng and (len(txt)>=19 or len(cur)>=3 or w[-1] in ',.?'):
            groups.append(cur);cur=[]
    if cur:
        if groups and len(' '.join(words[j] for j in cur))<7: groups[-1]+=cur
        else: groups.append(cur)
    for g in groups:
        chunks.append({'a':round(wt[g[0]]-0.05,3),'b':round(wt[g[-1]+1] if g[-1]+1<nw else wend+0.15,3),'text':' '.join(words[j] for j in g),'seg':k})
    # sentence cues for SRT
    sent=[];cur=[]
    for i,w in enumerate(words):
        cur.append(i)
        if w[-1] in '.?' or (w[-1]==',' and len(cur)>=7) or len(cur)>=10:
            sent.append(cur);cur=[]
    if cur: sent.append(cur)
    for g in sent:
        subs.append({'a':round(wt[g[0]]-0.05,3),'b':round(wt[g[-1]+1] if g[-1]+1<nw else wend+0.15,3),'text':' '.join(words[j] for j in g)})
m=[]
for c in chunks:
    if m and m[-1]['seg']==c['seg'] and (c['b']-c['a']<0.5 or m[-1]['b']-m[-1]['a']<0.5) and len((m[-1]['text']+' '+c['text']))<=34:
        m[-1]['b']=c['b'];m[-1]['text']+=' '+c['text']
    else: m.append(dict(c))
chunks=m
for _ in range(6):
    for k,c in enumerate(chunks):
        d=c['b']-c['a']
        if d>=0.62: continue
        need=0.62-d
        P=chunks[k-1] if k>0 and chunks[k-1]['seg']==c['seg'] else None
        N=chunks[k+1] if k+1<len(chunks) and chunks[k+1]['seg']==c['seg'] else None
        dp=(P['b']-P['a']-0.62) if P else -1; dn=(N['b']-N['a']-0.62) if N else -1
        if dp>=dn and dp>0: x=min(need,dp); c['a']=round(c['a']-x,3); P['b']=c['a']
        elif dn>0: x=min(need,dn); c['b']=round(c['b']+x,3); N['a']=c['b']
for L in (chunks,subs):
    for k in range(len(L)-1): L[k]['b']=min(L[k]['b'],L[k+1]['a'])
fps=30; lev=np.zeros(int(total*fps)+2)
for i,(st,d) in enumerate(vo,1):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'{S}/{VOD}/seg{i}.wav','-af',f'atempo={TEMPO}','-ar','24000','-ac','1','-f','f32le','-']),np.float32)
    hop=24000//fps
    for k in range(len(x)//hop):
        j=int(round(st*fps))+k
        if j<len(lev): lev[j]=np.sqrt((x[k*hop:(k+1)*hop]**2).mean())
lev=np.clip(lev/(np.percentile(lev[lev>0],95)+1e-9),0,1)
tl={'total':total,'scenes':scenes,'vo':[{'start':round(a,3),'dur':round(d,3)} for a,d in vo],'subs':subs,'chunks':chunks,'tempo':TEMPO,'vodir':VOD,'para':{str(i+1):round(a,3) for i,(a,d) in enumerate(vo)},'level':[round(float(v),3) for v in lev]}
json.dump(tl,open(f'{S}/build/timeline.json','w'),ensure_ascii=False)
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; ms=int(round((s-int(s))*1000)); return f"{h:02d}:{m:02d}:{int(s):02d},{min(ms,999):03d}"
with open(f'{S}/build/subs.ta.srt','w') as f:
    for k,c in enumerate(subs,1): f.write(f"{k}\n{ts(c['a'])} --> {ts(c['b'])}\n{c['text']}\n\n")
print(total,scenes)
