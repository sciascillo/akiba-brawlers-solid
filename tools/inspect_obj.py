import sys, collections, math
path = sys.argv[1]
verts=[]; uvs=0; normals=0; faces=0; tris=0
groups=[]; objects=[]; materials=[]; mtllib=[]
face_sizes=collections.Counter()
comments=[]
with open(path, 'r', errors='replace') as f:
    for line in f:
        line=line.strip()
        if not line: continue
        if line.startswith('#'):
            if len(comments)<12: comments.append(line[:160])
            continue
        parts=line.split()
        k=parts[0]
        if k=='v' and len(parts)>=4:
            try: verts.append(tuple(float(x) for x in parts[1:4]))
            except ValueError: pass
        elif k=='vt': uvs+=1
        elif k=='vn': normals+=1
        elif k=='f':
            faces+=1; n=len(parts)-1; face_sizes[n]+=1; tris+=max(0,n-2)
        elif k=='o': objects.append(' '.join(parts[1:])[:80])
        elif k=='g': groups.append(' '.join(parts[1:])[:80])
        elif k=='usemtl': materials.append(' '.join(parts[1:])[:80])
        elif k=='mtllib': mtllib.append(' '.join(parts[1:])[:120])
print('comments:', comments)
print('vertices', len(verts), 'uvs', uvs, 'normals', normals, 'faces', faces, 'triangles', tris)
print('face_sizes', dict(face_sizes))
print('objects', len(objects), objects[:30])
print('groups', len(groups), groups[:30])
print('mtllib', mtllib)
print('materials_used', len(set(materials)), sorted(set(materials))[:40])
if verts:
    for i,axis in enumerate('xyz'):
        vals=[v[i] for v in verts]
        print(axis, 'min', round(min(vals),4), 'max', round(max(vals),4), 'size', round(max(vals)-min(vals),4))
    # vertex color presence check via raw v lines handled outside
