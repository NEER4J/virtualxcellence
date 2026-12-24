"""Makes the soft backgrounds behind the small mockups (public/assets/imgs/scenes).

Run from the repository root with the free Adobe Stock originals in a folder:
    STOCK=path/to/originals python3 scripts/scenes.py        (needs Pillow and numpy)
Names are listed in src/content/scenes.ts.
"""
import numpy as np, os
from PIL import Image, ImageFilter, ImageEnhance
S = os.environ.get('STOCK', 'stock/')  # originals, named <Adobe Stock id>.jpg. They aren't kept in this repository.
P = 'public/assets/imgs/'; O = P + 'scenes/'
os.makedirs(O,exist_ok=True)
def fit(im,w=1400,h=1000,cx=.5,cy=.5):
    r=max(w/im.width,h/im.height); im=im.resize((round(im.width*r)+1,round(im.height*r)+1),Image.LANCZOS); x=int((im.width-w)*cx); y=int((im.height-h)*cy); return im.crop((x,y,x+w,y+h))
def save(im,n,q=70): im.save(O+n+'.webp','WEBP',quality=q,method=6); print(n,os.path.getsize(O+n+'.webp')//1024,'KB')
def smear(im,angle,length,passes=2):
    big=im.rotate(angle,resample=Image.BICUBIC,expand=False).resize((im.width,im.height)); a=np.asarray(big,dtype=np.float32)
    for _ in range(passes):
        c=np.cumsum(np.pad(a,((0,0),(length,length),(0,0)),mode='edge'),axis=1); a=(c[:,2*length:]-c[:,:-2*length])/(2*length); a=a[:,:im.width]
    return Image.fromarray(a.clip(0,255).astype('uint8')).rotate(-angle,resample=Image.BICUBIC)
def grain(im,k=5):
    a=np.asarray(im,dtype=np.float32); n=np.random.default_rng(3).normal(0,k,a.shape[:2])[...,None]; return Image.fromarray((a+n).clip(0,255).astype('uint8'))
o=lambda i: Image.open(S+i+'.jpg').convert('RGB')
soft=lambda im,c=.82: ImageEnhance.Color(im).enhance(c)
save(soft(fit(o('289320771'))),'hill'); save(fit(o('317823565')),'haze'); save(soft(fit(o('434281489'),cx=.55)),'meadow',64); save(soft(fit(o('507885075'),1200,857)),'dune',50); save(soft(fit(o('276749196')),.75),'lavender',64); save(soft(fit(o('218458752'),cy=.7),.75),'alps',58); save(fit(o('383144303')),'white'); save(fit(o('180453659')),'sky')
b=smear(fit(o('434281489'),2600,1950),32,90); save(soft(grain(b.crop((600,475,2000,1475)))),'brush',62)
b=smear(fit(o('218458752'),2000,1500,cy=.9),-24,110); save(grain(b.crop((300,250,1700,1250))),'grass',62)
b=smear(fit(o('393823537'),2000,1500),18,120); save(grain(b.crop((300,250,1700,1250))),'dusk',62)
# places, softened so the card in front stays the subject
for n,f,cx,cy in [('office','site/hero-team',.6,.5),('desk','site/pair',.2,.5),('warehouse','site/warehouse-poster',.5,.5),('clinic','site/healthcare',.1,.4),('class','site/education',.5,.5),('plant','site/factory',.4,.4),('shop','site/retail',.9,.4),('bank','site/payment',.4,.5),('racks','site/datacentre',.6,.5),('city','site/toronto',.6,.4),('hall','site/columns',.6,.5),('room','site/boardroom-poster',.5,.3)]:
    im=fit(Image.open(P+f+'.webp').convert('RGB'),1000,714,cx,cy).filter(ImageFilter.GaussianBlur(11)); save(im,n,72)
