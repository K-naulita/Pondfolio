import sys, numpy as np
from PIL import Image, ImageCms, ImageFilter
from scipy import ndimage as ndi
SRC='/tmp/claude-0/-home-claude/b40b1b49-ac6f-55db-a8f5-129280a62c8b/scratchpad/pond/naulita-pondfolio/assets/ide/'
OUT='/home/claude/pondfolio/public/img/'
import os; os.makedirs(OUT,exist_ok=True)

def alpha_from_white(rgb, lo=236, hi=252):
    a=np.asarray(rgb).astype(float)
    d=a.min(axis=2)            # whiteness
    al=np.clip((hi-d)/(hi-lo),0,1)
    return al

# ---- fish
im=Image.open(SRC+'ASSET FISH.jpg').convert('RGB')
a=np.asarray(im).astype(float)
sat=a.max(2)-a.min(2)
al=np.clip((sat-14)/40,0,1)
mask=al>0.05
mask=ndi.binary_closing(mask,iterations=6)
lab,n=ndi.label(mask)
objs=ndi.find_objects(lab)
k=0
rgba=np.dstack([a,al*255]).astype(np.uint8)
for i,sl in enumerate(objs):
    h=sl[0].stop-sl[0].start; w=sl[1].stop-sl[1].start
    if h*w<9000: continue
    pad=8
    y0=max(sl[0].start-pad,0);y1=min(sl[0].stop+pad,im.height)
    x0=max(sl[1].start-pad,0);x1=min(sl[1].stop+pad,im.width)
    m=(lab[y0:y1,x0:x1]==i+1)
    m=ndi.binary_dilation(m,iterations=8)
    crop=rgba[y0:y1,x0:x1].copy()
    crop[...,3]=(crop[...,3]*m).astype(np.uint8)
    k+=1
    Image.fromarray(crop).save(OUT+f'fish-{k}.png')
print('fish',k)

# ---- view-master
im=Image.open(SRC+'ASSET PHONE.jpg')
if im.mode=='CMYK':
    im=im.convert('RGB')
a=np.asarray(im.convert('RGB')).astype(float)
sat=a.max(2)-a.min(2)
# red body: strong saturation; also dark handle & whitish disc at top. Use distance from bg via flood fill
bgish=(a.min(2)>228)
lab,n=ndi.label(bgish)
edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bg=np.isin(lab,list(edge))
fg=~bg
fg=ndi.binary_opening(fg,iterations=2)
fg=ndi.binary_fill_holes(fg)
alpha=ndi.gaussian_filter(fg.astype(float),1.2)
rgba=np.dstack([a,alpha*255]).astype(np.uint8)
Image.fromarray(rgba).save(OUT+'viewmaster.png')
print('vm',im.size)

# ---- reel
im=Image.open(SRC+'ASSET PHONE 2.jpg').convert('RGB')
a=np.asarray(im).astype(float)
bgish=(a.min(2)>246)
lab,n=ndi.label(bgish)
# every white component (outside + 12 windows + small slots) becomes transparent
sizes=ndi.sum(bgish,lab,range(1,n+1))
keep=np.zeros_like(bgish)
for i,s in enumerate(sizes):
    if s>150: keep|=(lab==i+1)
alpha=1-ndi.gaussian_filter(keep.astype(float),0.9)
rgba=np.dstack([a,alpha*255]).astype(np.uint8)
Image.fromarray(rgba).save(OUT+'reel.png')
# window mask for centers
wl,wn=ndi.label(keep)
print('reel comps',wn, [ (int(s)) for s in ndi.sum(keep,wl,range(1,wn+1))])
for i in range(1,wn+1):
    cy,cx=ndi.center_of_mass(wl==i); print(i,int(cx),int(cy),int((wl==i).sum()))
