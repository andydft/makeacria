import base64, json, os, sys, urllib.request
from pathlib import Path
img = Path(sys.argv[1])
prompt = sys.argv[2] if len(sys.argv) > 2 else "Descreva esta imagem em detalhes."
b64 = base64.b64encode(img.read_bytes()).decode()
payload = {
    "model": "qwen/qwen3.8-27b",
    "messages": [{"role":"user","content":[
        {"type":"text","text":prompt},
        {"type":"image_url","image_url":{"url":"data:image/png;base64,"+b64}}
    ]}],
    "temperature": 0.2,
    "max_tokens": 900
}
req = urllib.request.Request(
    "https://api.groq.com/openai/v1/chat/completions",
    data=json.dumps(payload).encode(),
    headers={"Authorization":"Bearer "+os.environ.get("GROQ_API_KEY",""), "Content-Type":"application/json","User-Agent":"Mozilla/5.0"}
)
with urllib.request.urlopen(req, timeout=120) as resp:
    data=json.loads(resp.read())
print(data["choices"][0]["message"]["content"])
