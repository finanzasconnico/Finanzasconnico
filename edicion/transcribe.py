import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
for f in sys.argv[1:]:
    pcm=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    a=np.frombuffer(pcm,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language='es',word_timestamps=True,vad_filter=False,
        initial_prompt='Eh, este, o sea, bueno, mmm. Hoy hablamos de Nvidia, NVDA, acciones, CEDEARs.')
    out=[{'start':s.start,'end':s.end,'text':s.text,'words':[(w.start,w.end,w.word) for w in s.words]} for s in segs]
    json.dump(out,open(f+'.json','w'),ensure_ascii=False)
    print('==',f); [print(f"{s['start']:.2f}-{s['end']:.2f}{s['text']}") for s in out]
