import json, subprocess, sys
sys.path.insert(0,'/tmp/claude-0/-home-user-Finanzasconnico/5d719283-1a37-5915-b0e3-2552177a3af9/scratchpad')
from autocut import keeps
spec=json.load(open(sys.argv[1])); stage=sys.argv[2]  # 'cut' or 'final'
R='raw/'; name=spec['name']
segs=[];t=0
for c in spec['clips']:
    ks=spec.get('override',{}).get(c) or keeps(f'{R}IMG_{c}.MOV',f'{R}IMG_{c}.MOV.json')
    for a,b in ks: segs.append((c,a,b)); t+=b-a
total=t
inputs=[];idx={};fc=[]
for c in spec['clips']: idx[c]=len(idx); inputs+=['-i',f'{R}IMG_{c}.MOV']
for i,(c,a,b) in enumerate(segs):
    z=1.0 if i%2==0 else 1.1
    fc.append(f'[{idx[c]}:v]trim={a}:{b},setpts=PTS-STARTPTS,scale=iw*{z}:ih*{z},crop=1080:1920,fps=30,format=yuv420p,setsar=1[v{i}]')
    fc.append(f'[{idx[c]}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.03:.3f}:d=0.03[a{i}]')
n=len(segs)
fc.append(''.join(f'[v{i}][a{i}]' for i in range(n))+f'concat=n={n}:v=1:a=1[cv][ca]')
if stage=='final':
    FIX=spec.get('fix',{}); HL=set(spec.get('hl',[]))
    words=[]
    for sg in json.load(open(f'out/{name}_cut.mp4.json')):
        for a,b,txt in sg['words']:
            words.append([a,b,FIX.get(txt.strip(),txt.strip())])
    import re
    m=[]
    for w in words:
        if m and w[2].startswith('&'):
            m[-1]=[m[-1][0],w[1],m[-1][2]+w[2]]
        elif m and (re.match(r'^[.,]?\d',w[2]) and re.match(r'.*\d$',m[-1][2]) and w[2][0] in '.,' or w[2] in ('%','%.','%,')):
            m[-1]=[m[-1][0],w[1],m[-1][2]+w[2]]
        else: m.append(w)
    words=m
    for olds,news in spec.get('phrase',[]):
        i=0
        while i<=len(words)-len(olds):
            if [w[2].lower() for w in words[i:i+len(olds)]]==[o.lower() for o in olds]:
                a=words[i][0]; b=words[i+len(olds)-1][1]
                rep=[[a+(b-a)*k/len(news),a+(b-a)*(k+1)/len(news),t] for k,t in enumerate(news)]
                words[i:i+len(olds)]=rep; i+=len(news)
            else: i+=1
    groups=[];cur=[]
    for w in words:
        if cur and len(' '.join(x[2] for x in cur+[w]))>17:
            groups.append(cur);cur=[]
        cur.append(w)
        if len(cur)==3 or w[2][-1] in ',.?' or (len(cur)==2 and len(''.join(x[2] for x in cur))>12):
            groups.append(cur);cur=[]
    if cur:groups.append(cur)
    def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
    WHITE='&H00F1F6F8&';GOLD='&H005AC1E8&';GREEN='&H002E3D1A&'
    hook=spec.get('hook')
    ass=open('/tmp/claude-0/-home-user-Finanzasconnico/5d719283-1a37-5915-b0e3-2552177a3af9/scratchpad/ass_header.txt').read()
    if hook:
        ass=ass.replace('[Events]','Style: Hook,FCN Sans,112,&H00F1F6F8&,&H00F1F6F8&,&H002E3D1A&,&H002E3D1A&,-1,0,0,0,100,100,0,0,3,22,0,8,70,70,260,1\n\n[Events]')
        lines=hook.split('|')
        txt=r'\N'.join(r'{\c&H005AC1E8&\fs112}'+l[1:] if l.startswith('*') else r'{\c&H00F1F6F8&\fs68}'+l for l in lines)
        ass+=f'Dialogue: 1,0:00:00.00,0:00:03.20,Hook,,0,0,0,,{{\\fad(0,250)}}{txt}\n'
    if spec.get('notes'):
        ass=ass.replace('[Events]','Style: Note,FCN Sans,46,&H00F1F6F8&,&H00F1F6F8&,&H002E3D1A&,&H002E3D1A&,-1,0,0,0,100,100,0,0,3,14,0,8,90,90,300,1\n\n[Events]',1)
        for a,b,t in spec['notes']:
            ass+=f'Dialogue: 2,{ts(a)},{ts(b)},Note,,0,0,0,,{{\\fad(150,150)}}{t}\n'
    for gi,g in enumerate(groups):
        gend=groups[gi+1][0][0] if gi+1<len(groups) else total
        if gend-g[-1][1]>0.6: gend=g[-1][1]+0.4
        for wi,w in enumerate(g):
            s=w[0]; e=g[wi+1][0] if wi+1<len(g) else gend
            parts=[]
            for wj,x in enumerate(g):
                T=x[2].upper()
                key=T.strip(',.?¿!¡')
                col=GOLD if (wj==wi or key in HL) else WHITE
                pop=r'\fscx108\fscy108' if wj==wi else ''
                parts.append(r'{\c'+col+pop+'}'+T+r'{\fscx100\fscy100}')
            intro=r'{\fad(60,0)}' if wi==0 else ''
            ass+=f'Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{intro}'+' '.join(parts)+'\n'
    open(f'out/{name}.ass','w').write(ass)
    src='cv'
    for k,(a,b,png) in enumerate(spec.get('broll',[])):
        D=b-a; inputs+=['-loop','1','-t',f'{D:.2f}','-i',png]; ii=len(inputs)//2-1
        ii=sum(1 for x in inputs if x=='-i')-1
        fc.append(f"[{ii}:v]scale=1080:1920,zoompan=z='min(1+0.0012*on,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,format=yuva420p,fade=in:st=0:d=0.15:alpha=1,fade=out:st={D-0.18:.2f}:d=0.18:alpha=1,setpts=PTS-STARTPTS+{a}/TB[br{k}]")
        fc.append(f"[{src}][br{k}]overlay=enable='between(t,{a},{b})':eof_action=pass[cb{k}]"); src=f'cb{k}'
    fc.append(f"[{src}]subtitles=out/{name}.ass:fontsdir=../fonts[vo]")
    fc.append('[ca]highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=7[ao]')
    out=f'out/{name}.mp4'; v=['-c:v','libx264','-preset','medium','-crf','21','-maxrate','12M','-bufsize','24M','-profile:v','high']
else:
    fc.append('[cv]null[vo]'); fc.append('[ca]anull[ao]')
    out=f'out/{name}_cut.mp4'; v=['-c:v','libx264','-preset','ultrafast','-crf','30']
cmd=['ffmpeg','-y','-v','error']+inputs+['-filter_complex',';'.join(fc),'-map','[vo]','-map','[ao]']+v+['-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',out]
subprocess.run(cmd,check=True)
print(name,stage,'total',round(total,2),'segs',n)
