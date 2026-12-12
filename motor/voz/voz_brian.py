"""Voz oficial del canal desde el 12-12-2026: Brian (Microsoft Edge, en-US-BrianMultilingualNeural) hablando español.
Elegida por el usuario. Gratis y sin créditos.

Uso:  python3 motor/voz/voz_brian.py guion.txt salida.mp3 [palabras.json]
- Genera la voz con rate +6% y pitch -3Hz, la procesa como narrador (EQ + compresión + -14 LUFS)
  y guarda los tiempos de cada palabra (para subtítulos) en palabras.json: [{"w":..,"start":s,"end":s}, ...].
- Instalar antes:  pip install --break-system-packages -q edge-tts
- Usa el certificado del proxy de la sesión (/root/.ccr/ca-bundle.crt) si existe.
- Pausas: usa «...» o comas en el guion. Escribe los nombres extranjeros como se pronuncian.
"""
import asyncio, json, os, ssl, subprocess, sys

CA = "/root/.ccr/ca-bundle.crt"
if os.path.exists(CA):
    _orig = ssl.create_default_context
    def _ctx(*a, **k):
        k["cafile"] = CA
        return _orig(*a, **k)
    ssl.create_default_context = _ctx

import edge_tts  # noqa: E402

VOZ = "en-US-BrianMultilingualNeural"
FILTRO = ("highpass=f=70,equalizer=f=120:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1.5:g=2,"
          "acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=11")


async def generar(texto, crudo):
    c = edge_tts.Communicate(texto, VOZ, rate="+6%", pitch="-3Hz", boundary="WordBoundary")
    palabras = []
    with open(crudo, "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                s = ch["offset"] / 1e7
                palabras.append({"w": ch["text"], "start": round(s, 3), "end": round(s + ch["duration"] / 1e7, 3)})
    return palabras


def main():
    guion, salida = sys.argv[1], sys.argv[2]
    pal_json = sys.argv[3] if len(sys.argv) > 3 else os.path.splitext(salida)[0] + "_palabras.json"
    texto = open(guion, encoding="utf-8").read().strip()
    crudo = salida + ".crudo.mp3"
    palabras = None
    for intento in range(3):
        try:
            palabras = asyncio.run(asyncio.wait_for(generar(texto, crudo), 120))
            if os.path.getsize(crudo) > 1000:
                break
        except Exception as e:  # el servicio a veces corta la conexión: reintentar
            print("intento", intento + 1, "falló:", e, file=sys.stderr)
    else:
        sys.exit("No se pudo generar la voz de Brian (servicio de Edge caído).")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", crudo, "-af", FILTRO,
                    "-ar", "44100", "-b:a", "192k", salida], check=True)
    os.remove(crudo)
    json.dump(palabras, open(pal_json, "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print("ok", salida, len(palabras), "palabras")


if __name__ == "__main__":
    main()
