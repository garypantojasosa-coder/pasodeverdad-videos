import os; os.environ["PV_FMT"] = "land"
from lprops import *
img = Image.new("RGBA", (W, H))
img.alpha_composite(grad((30, 30, 60), (90, 70, 110)))
d = ImageDraw.Draw(img, "RGBA")
for i in range(18):
    a = i*math.pi/9
    d.polygon([(520, 560), (520 + math.cos(a)*2200, 560 + math.sin(a)*2200), (520 + math.cos(a + .09)*2200, 560 + math.sin(a + .09)*2200)], fill=(255, 210, 90, 26))
g = Image.new("RGBA", (W, H)); ImageDraw.Draw(g).ellipse((120, 160, 920, 960), fill=(255, 220, 120, 120)); img.alpha_composite(g.filter(ImageFilter.GaussianBlur(90)))
pts = bolt_pts(760, -40, 560, 330, 7, 8, 60)
gl = Image.new("RGBA", (W, H)); ImageDraw.Draw(gl).line(pts, fill=(255, 240, 160, 230), width=90); img.alpha_composite(gl.filter(ImageFilter.GaussianBlur(30)))
d = ImageDraw.Draw(img, "RGBA"); d.line(pts, fill=(255, 216, 60, 255), width=36, joint="curve"); d.line(pts, fill=(255, 255, 245, 255), width=14, joint="curve")
p = mk(eyes="wide", mouth="o", spike=1.2, hat_on=False, soot=.6, brow=18, af=(2.7, .2), ab=(-2.7, -.2))
draw_fig(img, ROY, p, 520, 1560, sc=1.35)
P = Particles(); P.emit(560, 330, 60, (100, 500), (255, 230, 100, 255), 1.0, size=(5, 11)); P.step(.25); P.draw(img)
# text
def big(txt, y, col, size, x=1430):
    f = anton(size); dd = ImageDraw.Draw(img)
    while dd.textlength(txt, font=f) > 960: size -= 6; f = anton(size)
    dd.text((x, y), txt, font=f, fill=col, anchor="mm", stroke_width=12, stroke_fill=(16, 16, 22))
big("LA MUERTE", 190, (255, 206, 40), 200)
big("NO PUDO", 390, (255, 255, 255), 200)
big("CON ELLOS", 590, (255, 255, 255), 200)
for i, k in enumerate(["jul", "vio", "ves", "yam"]): put(img, medallion(k), 1070 + i*240, 860, sc=.62)
pf = mont(44, "Black"); dd = ImageDraw.Draw(img); tw = dd.textlength("5 HISTORIAS REALES", font=pf)
dd.rounded_rectangle((60, 960 - 46, 60 + tw + 60, 960 + 40), 40, fill=(206, 50, 40)); dd.text((90 + tw/2, 960), "5 HISTORIAS REALES", font=pf, fill=(255, 255, 255), anchor="mm")
dd.rounded_rectangle((56, 46, 108, 98), 13, fill=(255, 206, 40)); dd.text((82, 72), "PV", font=mont(34, "Black"), fill=(20, 20, 26), anchor="mm")
vignette(img, 110)
out = img.convert("RGB").resize((1280, 720), Image.LANCZOS)
os.makedirs("covers", exist_ok=True); out.save("covers/PV_LARGO1_miniatura.jpg", quality=92); print("ok")
