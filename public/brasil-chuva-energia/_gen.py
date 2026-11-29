import asyncio, edge_tts, pathlib
text = """Você já reparou que, quando falta chuva... a conta de luz pode subir?
Parece estranho... mas no Brasil, isso faz muito sentido.

Muita da energia do país vem das hidrelétricas.
Funciona assim: a água fica no reservatório, desce com força, gira a turbina... e vira eletricidade.

Quando chove pouco, o nível dos reservatórios cai. E gerar energia fica mais difícil.
Aí o sistema precisa ligar outras fontes, que costumam ser... mais caras.

É aí que entra a bandeira tarifária: quando fica mais caro gerar, isso pode aparecer na sua conta.

Por isso, no Brasil, chuva não é só clima. Também mexe com energia... e planejamento.
A saída é ter uma matriz mais diversificada: água, sol e vento... trabalhando juntos."""
async def main():
    c = edge_tts.Communicate(text, "pt-BR-AntonioNeural", rate="-5%", pitch="-2Hz")
    await c.save(r"C:\Users\Pichau\cartoon-short\jimi-broom-short\public\brasil-chuva-energia\narracao.mp3")
asyncio.run(main())
print("ok")
