import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]));out=sys.argv[2];cols=4;w,h=360,640
rows=(len(fs)+cols-1)//cols;S=Image.new('RGB',(cols*w,rows*h),'black')
for i,f in enumerate(fs):S.paste(Image.open(f).resize((w,h)),((i%cols)*w,(i//cols)*h))
S.save(out,quality=85)
