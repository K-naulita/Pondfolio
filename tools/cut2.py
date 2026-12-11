import numpy as np
from PIL import Image
from scipy import ndimage as ndi
SRC='/tmp/claude-0/-home-claude/b40b1b49-ac6f-55db-a8f5-129280a62c8b/scratchpad/pond/naulita-pondfolio/assets/ide/'
OUT='/home/claude/pondfolio/public/img/'
# view-master: colour-based mask
im=Image.open(SRC+'ASSET PHONE.jpg').convert('RGB')
a=np.asarray(im).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2]
red=(r>110)&(r-g>55)&(r-b>45)
dark=(a.max(2)<85)
m=red|dark
m=ndi.binary_closing(m,iterations=5)
m=ndi.binary_fill_holes(m)
lab,n=ndi.label(m)
sizes=ndi.sum(m,lab,range(1,n+1))
m=lab==(1+int(np.argmax(sizes)))
m=ndi.binary_opening(m,iterations=2)
alpha=ndi.gaussian_filter(m.astype(float),1.3)
alpha=np.clip((alpha-0.35)/0.4,0,1)
Image.fromarray(np.dstack([a,alpha*255]).astype(np.uint8)).save(OUT+'viewmaster.png')
# reel: smoother outer edge
im=Image.open(SRC+'ASSET PHONE 2.jpg').convert('RGB')
a=np.asarray(im).astype(float)
bgish=(a.min(2)>244)
lab,n=ndi.label(bgish)
sizes=ndi.sum(bgish,lab,range(1,n+1))
keep=np.zeros_like(bgish)
for i,s in enumerate(sizes):
    if s>150: keep|=(lab==i+1)
disc=~keep
disc=ndi.binary_opening(disc,iterations=2)
disc=ndi.binary_closing(disc,iterations=2)
alpha=ndi.gaussian_filter(disc.astype(float),1.6)
alpha=np.clip((alpha-0.4)/0.35,0,1)
Image.fromarray(np.dstack([a,alpha*255]).astype(np.uint8)).save(OUT+'reel.png')
