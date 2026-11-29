import asyncio, edge_tts, json, os
base = r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\linhas-no-mapa\06-paises-sem-saida-mar"
text = """Como um país inteiro fica preso sem nenhuma saída para o mar?
Isso é um país sem litoral: cercado por terra por todos os lados.
Para chegar ao mar, ele precisa passar pelo território de outros países.
Não é um caso raro. Existe em várias partes do mundo.
Por isso, acordos e rotas com vizinhos viram parte da vida do país.
Isso pode significar mais custo, mais burocracia e mais dependência.
Quando a geografia fecha a porta, a negociação abre o caminho.
Sem mar no mapa, mas com muita dependência na vida real."""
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
