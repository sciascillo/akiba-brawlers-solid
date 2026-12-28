import sys, math
from PIL import Image, ImageDraw
src, out_obj, out_map = sys.argv[1], sys.argv[2], sys.argv[3]
verts=[]; faces=[]; mat='base'
for line in open(src, errors='replace'):
    p=line.split()
    if not p: continue
    if p[0]=='v': verts.append(tuple(float(x) for x in p[1:4]))
    elif p[0]=='usemtl': mat=p[1]
    elif p[0]=='f': faces.append(([int(t.split('/')[0])-1 for t in p[1:4]], mat))
# keep city geometry within 175m, drop base disc
kept=[]
for idx,m in faces:
    if m=='base': continue
    cx=sum(verts[i][0] for i in idx)/3; cy=sum(verts[i][1] for i in idx)/3
    if math.hypot(cx,cy)<=175 and all(verts[i][1]>=-35 for i in idx): kept.append((idx,m))  # no partial slabs at the south cut
used=sorted({i for idx,m in kept for i in idx})
remap={old:n+1 for n,old in enumerate(used)}
with open(out_obj,'w') as f:
    f.write('# Akihabara city skeleton from OpenStreetMap data (c) OSM contributors, ODbL\n')
    f.write('# Cropped to 175 m radius for Akiba Brawlers Solid; units metres, Z up\n')
    for i in used:
        x,y,z=verts[i]; f.write(f'v {x:.2f} {y:.2f} {z:.2f}\n')
    cur=None
    for idx,m in kept:
        if m!=cur: f.write(f'usemtl {m}\n'); cur=m
        f.write('f '+' '.join(str(remap[i]) for i in idx)+'\n')
print('kept faces',len(kept),'verts',len(used))
# top-down map
W=1200; img=Image.new('RGB',(W,W),(24,26,40)); d=ImageDraw.Draw(img)
cols={'building':(190,170,150),'road':(70,76,92),'railway':(70,170,100)}
for idx,m in sorted(kept,key=lambda t:0 if t[1]!='building' else 1):
    pts=[(W/2+verts[i][0]*2.6, W/2-verts[i][1]*2.6) for i in idx]
    d.polygon(pts,fill=cols.get(m,(150,150,150)))
d.ellipse([W/2-6,W/2-6,W/2+6,W/2+6],fill=(255,60,60))
img.save(out_map)
print('map saved')
