import asyncio, edge_tts, json, re, os
base = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linhas-no-mapa\01-pais-dentro-de-outro"
text = """Existe um país inteiro cercado por outro país. Como isso é possível?
Isso tem nome: enclave. Um território totalmente cercado por outro país.
O caso mais famoso é Lesoto, um país inteiro dentro da África do Sul.
Na Europa, Vaticano e San Marino ficam cercados pela Itália.
Isso não aconteceu por acaso. Foi história, guerra, acordo e fronteira mudando com o tempo.
Então é só uma curiosidade de mapa? Não. Quem vive ali depende do vizinho para comércio, estrada e até saída.
Uma linha no mapa pode decidir a vida de muita gente.
No mapa, parece simples. Na vida real, nunca é."""
VOICE="pt-BR-AntonioNeural"; RATE="-5%"; PITCH="-2Hz"
async def main():
    os.makedirs(base, exist_ok=True)
    comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
    submaker = edge_tts.SubMaker()
    with open(os.path.join(base,"narracao.mp3"),"wb") as f:
        async for chunk in comm.stream():
            if chunk["type"]=="audio":
                f.write(chunk["data"])
            elif chunk["type"] in ("WordBoundary","SentenceBoundary"):
                pass
    # second pass for vtt/words
    comm2 = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")
    words=[]
    vtt_lines=["WEBVTT",""]
    idx=1
    async for chunk in comm2.stream():
        if chunk["type"]=="audio":
            pass
        elif chunk["type"]=="WordBoundary":
            offset=chunk["offset"]/10_000_000
            dur=chunk["duration"]/10_000_000
            w=chunk["text"]
            words.append({"text":w,"offset":round(offset,3),"duration":round(dur,3)})
            def fmt(t):
                h=int(t//3600); m=int((t%3600)//60); s=t%60
                return f"{h:02d}:{m:02d}:{s:06.3f}"
            vtt_lines.append(str(idx))
            vtt_lines.append(f"{fmt(offset)} --> {fmt(offset+dur)}")
            vtt_lines.append(w)
            vtt_lines.append("")
            idx+=1
    with open(os.path.join(base,"words.json"),"w",encoding="utf-8") as f:
        json.dump({"voice":VOICE,"rate":RATE,"pitch":PITCH,"text":text,"words":words},f,ensure_ascii=False,indent=2)
    with open(os.path.join(base,"narracao.vtt"),"w",encoding="utf-8") as f:
        f.write("\n".join(vtt_lines))
    print(len(words))
asyncio.run(main())
