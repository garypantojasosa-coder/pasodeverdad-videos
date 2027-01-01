"""Genera la lámina de puntos propia (no es una lámina de Ishihara) para PV142: número 29 rojo/naranja sobre verdes,
con colores en la misma línea de confusión de la deuteranopía (solo cambia el cono M) → un deuteranópe no ve el número.
Escribe plate142.js con DOTS y las paletas normal (PN) y simulada (PD, Viénot/Brettel 1999 deutan)."""
import numpy as np, json
from PIL import Image, ImageDraw, ImageFont
rng=np.random.default_rng(29)
R=400
img=Image.new('L',(2*R,2*R),0);d=ImageDraw.Draw(img)
f=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf',500)
bb=d.textbbox((0,0),'29',font=f);w,h=bb[2]-bb[0],bb[3]-bb[1]
d.text((R-w/2-bb[0],R-h/2-bb[1]-10),'29',font=f,fill=255)
M=np.array(img)>128
# empaquetado de círculos
dots=[];G={}
def near(x,y):
    gx,gy=int(x//50),int(y//50)
    for i in range(gx-1,gx+2):
        for j in range(gy-1,gy+2):
            yield from G.get((i,j),[])
for k in range(400000):
    ph=k/400000
    r=rng.uniform(11,18) if ph<.15 else (rng.uniform(8,13) if ph<.5 else rng.uniform(5,8))
    a=rng.uniform(0,2*np.pi);q=np.sqrt(rng.uniform(0,1))*(R-r-4)
    x,y=R+q*np.cos(a),R+q*np.sin(a)
    if all((X-x)**2+(Y-y)**2>=(RR+r+2.5)**2 for (X,Y,RR,_) in near(x,y)):
        t=(x,y,r,bool(M[int(y),int(x)]))
        dots.append(t);G.setdefault((int(x//50),int(y//50)),[]).append(t)
# colores
def lin(c): c=np.array(c)/255;return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def srgb(c): c=np.clip(c,0,1);return np.round(255*np.where(c<=.0031308,12.92*c,1.055*c**(1/2.4)-.055)).astype(int)
RGB2LMS=np.array([[17.8824,43.5161,4.11935],[3.45565,27.1554,3.86714],[.0299566,.184309,1.46709]])
LMS2RGB=np.linalg.inv(RGB2LMS)
def deut(lms):L,Mm,S=lms;return np.array([L,.494207*L+1.24827*S,S])  # Viénot 1999
base=[(176,150,60),(160,140,50),(190,165,80),(150,128,48),(200,170,90)]
PN=[];PD=[]
for i,b in enumerate(base):
    lms=RGB2LMS@lin(b)
    for sgn in (+1,-1):  # +: verde (fondo), -: rojo/naranja (número)
        l2=lms.copy();l2[1]*=(1+sgn*.17)
        rgb=LMS2RGB@l2;PN.append([int(v) for v in srgb(rgb)])
        PD.append([int(v) for v in srgb(LMS2RGB@deut(l2))])
out=[]
for (x,y,r,ins) in dots:
    b=int(rng.integers(0,5));ci=b*2+(1 if ins else 0)
    out.append([round(x-R,1),round(y-R,1),round(r,1),ci])
hx=lambda c:'#%02x%02x%02x'%tuple(c)
js=f"const DOTS={json.dumps(out)};\nconst PN={json.dumps([hx(c) for c in PN])};\nconst PD={json.dumps([hx(c) for c in PD])};\n"
open('plate142.js','w').write(js)
print(len(out),[hx(c) for c in PN],[hx(c) for c in PD])
# vista previa
for name,P in (('n',PN),('d',PD)):
    im=Image.new('RGB',(2*R,2*R),(30,30,40));dd=ImageDraw.Draw(im)
    for x,y,r,ci in out: dd.ellipse((x+R-r,y+R-r,x+R+r,y+R+r),fill=tuple(P[ci]))
    im.save(f'/tmp/claude-0/-home-claude-pasodeverdad-videos/948f4d5c-023e-51f0-924a-d6a7ac7c77c9/scratchpad/plate_{name}.png')
