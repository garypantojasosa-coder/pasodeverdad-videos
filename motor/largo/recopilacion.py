"""Video largo diario de YouTube: recopilación temática de shorts ya hechos (16:9, 1280x720, ≤90 MB, −14 LUFS).
Uso: python3 motor/largo/recopilacion.py plan.json salida.mp4
plan.json = {"titulo_intro": ["LÍNEA 1","LÍNEA 2",...], "intro_guion": "texto para Brian",
             "capitulos": [{"id":"PV21","video":"videos/...mp4","titulo":"EL ESPÍA QUE…","recorte_final":2.0}, ...]}
Escribe también salida.json con el inicio de cada capítulo (para los capítulos de la descripción)."""
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(f"{HERE}/../..")
ANTON = "/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf"
plan = json.load(open(sys.argv[1])); out = sys.argv[2]
work = f"/tmp/largo_{os.getpid()}"; os.makedirs(work, exist_ok=True)

def run(cmd): subprocess.run(cmd, check=True)
def dur(f): return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], capture_output=True, text=True).stdout)
def font(s): return ImageFont.truetype(ANTON, s)

def wrap(d, txt, f, maxw):
    lines, cur = [], ""
    for w in txt.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) > maxw and cur: lines.append(cur); cur = w
        else: cur = t
    return lines + ([cur] if cur else [])

def panel(num, titulo, path):
    """Rótulo transparente 1280x720: número grande y título del capítulo en los laterales, arriba."""
    im = Image.new("RGBA", (1280, 720)); d = ImageDraw.Draw(im)
    d.text((215, 120), f"#{num}", font=font(120), fill=(255, 210, 63), anchor="mm", stroke_width=8, stroke_fill=(26, 20, 36))
    f = font(46); ls = wrap(d, titulo, f, 380)
    y = 210
    for l in ls:
        d.text((215, y), l, font=f, fill=(255, 253, 246), anchor="ma", stroke_width=6, stroke_fill=(26, 20, 36)); y += 58
    d.rounded_rectangle((870, 40, 1240, 100), 30, fill=(255, 210, 63), outline=(26, 20, 36), width=5)
    d.text((1055, 70), "PASÓ DE VERDAD", font=font(36), fill=(26, 20, 36), anchor="mm")
    im.save(path)

def segment(src, ov, dst, cut_end, fade=.35):
    D = dur(src) - cut_end
    fc = (f"[0:v]split[a][b];[a]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=24:2,eq=brightness=-0.18[bg];"
          f"[b]scale=-2:720[fg];[bg][fg]overlay=(W-w)/2:0[v1];[v1][1:v]overlay=0:0,"
          f"fade=t=in:st=0:d={fade},fade=t=out:st={D-fade:.3f}:d={fade},fps=30,format=yuv420p[v];"
          f"[0:a]aformat=sample_rates=44100:channel_layouts=stereo,afade=t=in:st=0:d={fade},afade=t=out:st={D-fade:.3f}:d={fade}[a]")
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-i", ov, "-t", f"{D:.3f}", "-filter_complex", fc, "-map", "[v]", "-map", "[a]",
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "pcm_s16le", dst])
    return D

# ---- tarjetas con voz de Brian sobre un capítulo desenfocado con texto grande (intro, intro de capítulo, cierre)
def card(lines, guion, src, dst, tag):
    g = f"{work}/{tag}.txt"; open(g, "w").write(guion)
    run(["python3", f"{ROOT}/motor/voz/voz_brian.py", g, f"{work}/{tag}.mp3", f"{work}/{tag}.json"])
    cd = dur(f"{work}/{tag}.mp3") + 0.6
    im = Image.new("RGBA", (1280, 720)); d = ImageDraw.Draw(im)
    y = 360 - len(lines) * 66
    for i, l in enumerate(lines):
        s = 118
        while d.textlength(l, font=font(s)) > 1180: s -= 4
        d.text((640, y), l, font=font(s), fill=(255, 210, 63) if i % 2 else (255, 253, 246), anchor="mt", stroke_width=9, stroke_fill=(26, 20, 36)); y += s * 1.22
    im.save(f"{work}/{tag}.png")
    fc = (f"[0:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=30:2,eq=brightness=-0.3,"
          f"zoompan=z='1+0.0008*on':d=1:s=1280x720:fps=30[bg];[bg][1:v]overlay=0:0,fade=t=in:st=0:d=0.3,fade=t=out:st={cd-.35:.2f}:d=0.35,format=yuv420p[v];"
          f"[2:a]aformat=sample_rates=44100:channel_layouts=stereo,apad[a]")
    run(["ffmpeg", "-y", "-loglevel", "error", "-stream_loop", "-1", "-i", src, "-i", f"{work}/{tag}.png", "-i", f"{work}/{tag}.mp3", "-t", f"{cd:.2f}",
         "-filter_complex", fc, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-c:a", "pcm_s16le", dst])
    return cd

first = os.path.join(ROOT, plan["capitulos"][0]["video"])
idur = card(plan["titulo_intro"], plan["intro_guion"], first, f"{work}/s00.mkv", "intro")
segs = [f"{work}/s00.mkv"]; starts = []; t = idur
for i, c in enumerate(plan["capitulos"], 1):
    panel(i, c["titulo"], f"{work}/p{i}.png")
    starts.append(dict(id=c["id"], titulo=c["titulo"], inicio=round(t, 2)))
    if c.get("intro"):
        t += card([f"#{i}", c["titulo"]], c["intro"], os.path.join(ROOT, c["video"]), f"{work}/c{i:02d}.mkv", f"c{i:02d}")
        segs.append(f"{work}/c{i:02d}.mkv")
    t += segment(os.path.join(ROOT, c["video"]), f"{work}/p{i}.png", f"{work}/s{i:02d}.mkv", c.get("recorte_final", 2.0))
    segs.append(f"{work}/s{i:02d}.mkv")
if plan.get("cierre_guion"):
    segs.append(f"{work}/zz.mkv"); card(plan.get("cierre_titulo", ["¿CUÁL TE HA SALIDO?", "SUSCRÍBETE"]), plan["cierre_guion"], os.path.join(ROOT, plan["capitulos"][0]["video"]), f"{work}/zz.mkv", "zz")
open(f"{work}/list.txt", "w").write("".join(f"file '{s}'\n" for s in segs))
run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", f"{work}/list.txt", "-c", "copy", f"{work}/all.mkv"])
total = dur(f"{work}/all.mkv"); assert total <= 600, f"dura {total:.0f} s (>10 min)"
# dos pasadas de vídeo a ~1 Mb/s + loudnorm a −14 LUFS
kb = int(min(1000, (88 * 8 * 1024) / total - 140))
# una pasada con tope de bitrate (la doble pasada falló el 22-12 con «Incomplete MB-tree stats file»)
run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{work}/all.mkv", "-c:v", "libx264", "-preset", "medium", "-b:v", f"{kb}k", "-maxrate", f"{int(kb*1.15)}k", "-bufsize", f"{2*kb}k",
     "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-movflags", "+faststart", out])
json.dump(dict(duracion=round(dur(out), 1), capitulos=starts, mb=round(os.path.getsize(out) / 1e6, 1)), open(os.path.splitext(out)[0] + ".json", "w"), ensure_ascii=False, indent=1)
print("ok", out, round(dur(out), 1), "s", round(os.path.getsize(out) / 1e6, 1), "MB")
