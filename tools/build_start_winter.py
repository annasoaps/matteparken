"""Build the winter version of Matteparken's EXACT original start background.
Run: python tools/build_start_winter.py
The input is never overwritten; all coordinates remain pixel-identical.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
src = ROOT / "assets/asset_004_67f3dcefe27d25d0.webp"
dst = ROOT / "assets/startkarta-winter.webp"
image = Image.open(src).convert("RGB")
a = np.asarray(image).astype(np.float32)
r,g,b = a[:,:,0],a[:,:,1],a[:,:,2]
height,width = r.shape
rng = np.random.default_rng(20261201)
grain = rng.normal(0,4,(height,width)).astype(np.float32)
lum = .299*r+.587*g+.114*b

# Bright, grassy ground becomes textured cool snow. Dense forest keeps its shape,
# and highlighted branches get a light frosting.
green = (g > r*1.065) & (g > b*.975) & (g-r > 8)
ground = green & (lum > 62)
darktrees = green & ~ground
snow_strength = np.ones_like(lum,dtype=np.float32)
snow = np.stack([
    np.clip(233 + (lum-92)*.13 + grain, 212, 252),
    np.clip(240 + (lum-92)*.10 + grain, 222, 251),
    np.clip(249 + (lum-92)*.07 + grain, 234, 255)
],axis=-1)
coverage = (ground.astype(np.float32)*snow_strength*.98)[...,None]
a = a*(1-coverage)+snow*coverage
# Evergreen canopy: crisp winter blues in sunlit needles, retain dark outlines.
foliage_highlight = darktrees & (lum>47)
shimmer = (rng.random((height,width))>.79) & foliage_highlight
a[shimmer] = a[shimmer]*.56 + np.array([207,229,244])*.44

# The lake in the original image stays in exactly the same shape: change only
# actual water-coloured pixels, leaving stones, reeds and shoreline intact.
water_seed = (b>r*1.24)&(b>g*.94)&(g>49)&(b>85)
# Close tiny dark water ripples and lily pads while preserving the original bank.
water_img=Image.fromarray((water_seed*255).astype('uint8'),'L')
water=np.asarray(water_img.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.MinFilter(15)))>128
ice = np.stack([
  np.clip(129+(lum-100)*.07+grain,117,166),
  np.clip(190+(lum-100)*.06+grain,178,216),
  np.clip(233+(lum-100)*.04+grain,222,247)
],axis=-1)
a[water]=a[water]*.025+ice[water]*.975
# Stone highlights also acquire snow, without removing rocky texture.
grey = (np.abs(r-g)<26)&(np.abs(g-b)<28)&(lum>102)
stone_snow = grey & (rng.random((height,width)) > .65)
a[stone_snow] = .7*a[stone_snow]+.3*np.array([234,244,251])
# Neutralise remaining green saturation lightly to unify the winter palette.
a=np.clip(a,0,255).astype(np.uint8)
output=Image.fromarray(a,'RGB')
draw=ImageDraw.Draw(output,'RGBA')
# Ice cracks are confined to blue ice by checking the input mask at each segment.
for i in range(78):
    x=int(width*(.64+rng.random()*.38))
    y=int(height*(.40+rng.random()*.60))
    if not (0<=x<width and 0<=y<height and water[y,x]):continue
    nodes=[(x,y)]
    for j in range(int(rng.integers(2,6))):
        x1=int(x + (j+1)*rng.integers(8,19))
        y1=int(y + (j+1)*rng.integers(-9,11))
        if not (0<=x1<width and 0<=y1<height and water[y1,x1]):break
        nodes.append((x1,y1))
    if len(nodes)>1:
        draw.line(nodes,fill=(246,253,255,140),width=1)
# Discrete snowbanks hug the paths, rather than a white screen-wide overlay.
path = ((r>g*1.10)&(g>b*1.10)&(r>105)).astype('uint8')*255
pathimg=Image.fromarray(path,'L')
nearby=np.array(pathimg.filter(ImageFilter.MaxFilter(13)))>30
at_edge = nearby & (path<30) & (rng.random((height,width))>.994)
draw=ImageDraw.Draw(output,'RGBA')
ys,xs=np.where(at_edge)
for x,y in zip(xs[::12],ys[::12]):
    radius=int(rng.integers(2,5))
    draw.ellipse((int(x-radius),int(y-radius),int(x+radius),int(y+radius)),fill=(246,252,255,205))
output.save(dst,'WEBP',quality=92,method=6)
test=Image.open(dst)
assert test.size==image.size
print(f"Winter map: {dst.name}, {width}x{height}, {dst.stat().st_size} bytes, snow={int(ground.sum())}, ice={int(water.sum())}")
