import subprocess
S=[0,8,17,25.5,34.5,43,50.5,56]
durs=[float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'm/{i}.wav'])) for i in range(7)]
inputs=[];filt=[];cues=[]
for i,d in enumerate(durs):
    st=S[i]+0.35; avail=S[i+1]-st-0.2
    tempo=max(1.0,d/avail); nd=d/tempo
    inputs+=['-i',f'm/{i}.wav']
    filt.append(f"[{i}]atempo={tempo:.3f},adelay={int(st*1000)}:all=1[a{i}]")
    cues.append((round(st,2),round(st+nd,2),round(tempo,3)))
filt.append(''.join(f'[a{i}]' for i in range(7))+'amix=inputs=7:normalize=0,apad,atrim=0:56,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[out]')
subprocess.run(['ffmpeg','-y','-loglevel','error',*inputs,'-filter_complex',';'.join(filt),'-map','[out]','-ac','2','vo.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo.wav','-b:a','160k','vo.mp3'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ez-garage-value-proposition.mp4','-i','vo.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','final.mp4'],check=True)
print(cues)
