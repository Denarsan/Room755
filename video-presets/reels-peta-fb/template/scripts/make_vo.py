import asyncio, os, json, subprocess, edge_tts
V="id-ID-ArdiNeural"
P=[
 ("h1","Jalan kaki pulang ke rumah,","+16%","+1Hz"),
 ("h2","butuh dua puluh delapan tahun!","+12%","+6Hz"),
 ("k1","Ini Karl Bushby.","+16%","+2Hz"),
 ("k2","Tahun 1998, dia mulai jalan dari ujung Chile, tanpa naik kendaraan.","+20%","+1Hz"),
 ("s1","Argentina, Peru, Ekuador, Kolombia,","+20%","+1Hz"),
 ("s2","lalu nekat tembus Darien Gap, hutan paling maut di Amerika.","+18%","-1Hz"),
 ("n1","Amerika Tengah, Meksiko, Amerika Serikat, Kanada, sampai Alaska.","+20%","+1Hz"),
 ("b1","Tahun 2006, nyebrang Selat Bering,","+16%","+0Hz"),
 ("b2","jalan kaki di atas laut yang membeku!","+16%","+5Hz"),
 ("a1","Siberia, Mongolia, Cina, Kazakhstan.","+20%","+1Hz"),
 ("a2","Laut Kaspia?","+14%","+4Hz"),
 ("a3","Direnangi! Dua ratus delapan puluh delapan kilometer.","+20%","+2Hz"),
 ("e1","Turki, Bulgaria, Rumania, Hungaria, Belgia, Prancis.","+20%","+1Hz"),
 ("e2","Selat Inggris?","+14%","+4Hz"),
 ("e3","Direnangi juga!","+14%","+1Hz"),
 ("f1","November 2026, akhirnya dia sampai di rumah ibunya.","+14%","-2Hz"),
 ("f2","Sekitar lima puluh ribu kilometer, tiga puluh satu negara.","+18%","+1Hz"),
 ("f3","Mimin? Ke warung aja naik motor.","+14%","+4Hz"),
]
async def main():
    res={}
    for k,t,r,p in P:
        c=edge_tts.Communicate(t,V,rate=r,pitch=p,volume="+5%",proxy=os.environ.get("HTTPS_PROXY"),boundary="WordBoundary")
        words=[];audio=b""
        async for ch in c.stream():
            if ch["type"]=="audio": audio+=ch["data"]
            elif ch["type"]=="WordBoundary": words.append({"w":ch["text"],"s":ch["offset"]/1e7,"e":(ch["offset"]+ch["duration"])/1e7})
        mp=f"public/vo/{k}.mp3";open(mp,"wb").write(audio)
        out=subprocess.run(["ffmpeg","-i",mp,"-af","silencedetect=n=-45dB:d=0.2","-f","null","-"],capture_output=True,text=True).stderr
        ss=[float(l.split()[-1]) for l in out.splitlines() if "silence_start" in l]
        end=ss[-1] if ss and ss[-1]>words[-1]["e"]-0.05 else words[-1]["e"]+0.1
        subprocess.run(["ffmpeg","-v","error","-y","-i",mp,"-af",f"atrim=0:{end+0.08},afade=t=out:st={end-0.02}:d=0.1,equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=4800:t=q:w=1.5:g=-3","-ar","48000",f"public/vo/{k}.wav"])
        os.remove(mp)
        res[k]={"words":words,"end":end,"text":t}
    json.dump(res,open("src/vo.json","w"),indent=1,ensure_ascii=False)
    tot=sum(v["end"]-v["words"][0]["s"] for v in res.values())
    for k,v in res.items(): print(k,round(v["end"]-v["words"][0]["s"],2),[w["w"] for w in v["words"]])
    print("speech",round(tot,2))
asyncio.run(main())
