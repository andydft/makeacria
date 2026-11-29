import asyncio, edge_tts, json, os
base = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linhas-no-mapa\05-mapa-mundi-engana"
text = """Esse mapa que você aprendeu na escola está mentindo pra você.
Ele parece normal. Mas o jeito de desenhar o mundo no plano muda tudo.
Nele, a Groenlândia parece gigante, quase do tamanho da África.
Mas no tamanho real, a África é muito maior. A diferença é chocante.
Isso acontece porque transformar um planeta redondo em mapa plano sempre distorce algo.
Não é necessariamente um erro. É uma escolha: toda projeção distorce tamanho, forma ou distância.
O problema é que isso molda como a gente enxerga o mundo.
No mapa, tamanho é uma escolha. No mundo real, não."""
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
