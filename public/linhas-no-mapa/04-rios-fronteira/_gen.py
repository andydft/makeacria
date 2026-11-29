import asyncio, edge_tts, json, os
base = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linhas-no-mapa\04-rios-fronteira"
text = """Por que um rio vira fronteira em um lugar... e no outro corta o país ao meio?
Um rio parece a fronteira perfeita. É fácil de ver no mapa.
Às vezes, ele realmente vira a divisa: de um lado, um país; do outro, outro.
Mas em outros lugares, o rio passa por dentro do mesmo país, levando vida e comércio.
Quem decide isso não é o rio. É a história: guerra, acordo, política e geografia.
E tem mais: rio muda de curso. A água se mexe, mas a fronteira no papel nem sempre acompanha.
Aí uma linha azul que parecia simples pode virar dor de cabeça.
O rio segue o caminho dele. A fronteira é que tenta acompanhar."""
VOICE="pt-BR-AntonioNeural"; RATE="-5%"; PITCH="-2Hz"
async def main():
    os.makedirs(base, exist_ok=True)
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    with open(os.path.join(base,"narracao.mp3"),"wb") as f:
        async for chunk in comm.stream():
            if chunk["type"]=="audio": f.write(chunk["data"])
    comm2 = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")
    words=[]; vtt=["WEBVTT",""]; idx=1
    def fmt(t):
        h=int(t//3600); m=int((t%3600)//60); s=t%60; return f"{h:02d}:{m:02d}:{s:06.3f}"
    async for chunk in comm2.stream():
        if chunk["type"]=="WordBoundary":
            off=chunk["offset"]/10_000_000; dur=chunk["duration"]/10_000_000; w=chunk["text"]
            words.append({"text":w,"offset":round(off,3),"duration":round(dur,3)})
            vtt += [str(idx), f"{fmt(off)} --> {fmt(off+dur)}", w, ""]; idx+=1
    json.dump({"voice":VOICE,"rate":RATE,"pitch":PITCH,"text":text,"words":words}, open(os.path.join(base,"words.json"),"w",encoding="utf-8"), ensure_ascii=False, indent=2)
    open(os.path.join(base,"narracao.vtt"),"w",encoding="utf-8").write("\n".join(vtt))
    print(len(words), words[-1]["offset"]+words[-1]["duration"])
asyncio.run(main())
