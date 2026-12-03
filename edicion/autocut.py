import json, subprocess, sys, numpy as np
def db_profile(f,hop=0.02):
    pcm=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    a=np.frombuffer(pcm,np.int16).astype(np.float32)/32768
    n=int(16000*hop); fr=a[:len(a)//n*n].reshape(-1,n)
    return 20*np.log10(np.sqrt((fr**2).mean(1))+1e-9), len(a)/16000
def keeps(f, wordsjson, hop=0.02, maxgap=0.30, pre=0.10, post=0.18):
    db,dur=db_profile(f,hop)
    lo,hi=np.percentile(db,10),np.percentile(db,90)
    thr=lo+0.4*(hi-lo)
    sp=db>thr
    # first word ends: whisper's first word start is unreliable but ends ok; last word end
    ws=[w for s in json.load(open(wordsjson)) for w in s['words']]
    # intervals
    iv=[];i=0;N=len(sp)
    while i<N:
        if sp[i]:
            j=i
            while j<N and sp[j]: j+=1
            iv.append([i*hop,j*hop]); i=j
        else: i+=1
    iv=[x for x in iv if x[1]-x[0]>=0.06]
    # merge short gaps
    m=[]
    for a,b in iv:
        if m and a-m[-1][1]<maxgap: m[-1][1]=b
        else: m.append([a,b])
    # restrict to speech region per whisper (last word end + margin)
    last=ws[-1][1]+0.35 if ws else dur
    m=[[a,min(b,last)] for a,b in m if a<last]
    out=[]
    for a,b in m:
        a=max(0,a-pre); b=min(dur,b+post)
        if out and a-out[-1][1]<0.2: out[-1][1]=b
        else: out.append([round(a,2),round(b,2)])
    return out
if __name__=='__main__':
    for f in sys.argv[1:]: print(f, keeps(f,f+'.json'))
