"""Pack approved generated turnarounds into foot-aligned game textures.
Usage: pack-staff-fan.py [maid|attendant|worker|min] source.png [supplemental.png]
32 distinct sprite cells are required. No manufactured or mirrored frames.
"""
from pathlib import Path
import sys
import hashlib
import numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageFilter, ImageOps

def split(image, count, cols=8):
    a=np.asarray(image.convert('RGBA'))
    assert image.mode=='RGBA', 'A true alpha channel is required'
    matte=a[:,:,3]
    labels,n=ndi.label(matte>180)
    regions=ndi.find_objects(labels)
    counts=np.bincount(labels.flatten())
    threshold=a.shape[0]*a.shape[1]/count*.027
    actors=[(i,r) for i,r in enumerate(regions,1) if r and counts[i]>threshold
            and r[0].stop-r[0].start>a.shape[0]/(count//cols)*.55]
    assert len(actors)==count, (len(actors),count)
    actors.sort(key=lambda t:(t[1][0].start+t[1][0].stop)*.5)
    ordered=[t for k in range(0,count,cols) for t in sorted(actors[k:k+cols],key=lambda t:t[1][1].start)]
    output=[]
    for i,(ry,rx) in ordered:
        y0,y1=max(0,ry.start-4),min(a.shape[0],ry.stop+4)
        x0,x1=max(0,rx.start-4),min(a.shape[1],rx.stop+4)
        clip=a[y0:y1,x0:x1,:].copy()
        solid=labels[y0:y1,x0:x1]==i
        # The input alpha can contain isolated light paper pixels or coloured
        # speckles. Use the connected matte and reconstruct its soft edges.
        core=ndi.binary_fill_holes(solid)
        # Keep true open spaces. Fill only a small interior hole in the matte.
        holes,hn=ndi.label(core&~solid)
        hsz=np.bincount(holes.ravel())
        solid |= (holes>0)&(hsz[holes]<14)&(clip[:,:,3]>50)
        safe=ndi.binary_dilation(solid,iterations=2)
        alpha=np.where(safe,clip[:,:,3],0).astype(np.uint8)
        alpha=np.where(alpha<68,0,alpha).astype(np.uint8)
        nearest=ndi.distance_transform_edt(~solid,return_distances=False,return_indices=True)
        for k in range(3):
            rgb=clip[:,:,k]
            rgb[~solid]=rgb[tuple(nearest)][~solid]
        clip[:,:,3]=alpha
        out=Image.fromarray(clip)
        box=out.getchannel('A').getbbox()
        assert box
        output.append(out.crop(box))
    assert len({hashlib.sha256(im.tobytes()).digest() for im in output})==count
    return output

def align(im,w,h,top,sole):
    target=sole-top
    scale=min(target/im.height,(w-14)/im.width)
    scaled=im.resize((round(im.width*scale),round(im.height*scale)),Image.Resampling.LANCZOS)
    # Anchor using the body axis, not the held tray/basket's most distant edge.
    a=np.asarray(scaled.getchannel('A'))
    ys=a.shape[0]
    axis=[]
    for i in [int(ys*.25),int(ys*.73),int(ys*.87)]:
        xs=np.where(a[i]>160)[0]
        if len(xs): axis.append((xs[0]+xs[-1])/2)
    center=round(np.median(axis)) if axis else scaled.width//2
    x=min(w-5-scaled.width,max(5,w//2-center))
    t=Image.new('RGBA',(w,h))
    t.alpha_composite(scaled,(x,sole-scaled.height))
    return t

def atlas(frames,w,h):
    assert len(frames)==32
    out=Image.new('RGBA',(w*8,h*4))
    for k,frame in enumerate(frames):out.alpha_composite(frame,(w*(k%8),h*(k//8)))
    return out

if __name__=='__main__':
    role,src,*extras=sys.argv[1:]
    root=Path(__file__).resolve().parents[1]/'corridor'/'story'
    im=Image.open(src)
    if role=='min-close':
        assert len(extras)==3, 'Four 4×2 turn sheets in directional order are required'
        inputs=[im,*[Image.open(path) for path in extras]]
        # The approved third production sheet was drawn facing the wrong
        # side. Correct the direction of its seven independent rear views
        # as a unit (their images aren't reused from the opposite bank).
        groups=[split(img,8,cols=4) for img in inputs]
        groups[2][1:]=[ImageOps.mirror(v) for v in groups[2][1:]]
        close=[align(v,384,896,24,880) for group in groups for v in group]
        close_root=root/'min-min-close-v1'
        close_root.mkdir(exist_ok=True)
        for group in range(4):
            high=Image.new('RGBA',(1536,1792))
            for j,frame in enumerate(close[group*8:(group+1)*8]):
                high.alpha_composite(frame,(384*(j%4),896*(j//4)))
            path=close_root/f'{group}.webp'
            high.save(path,method=6,quality=85,exact=False)
            print(path.name,high.size,path.stat().st_size)
        small=[v.resize((192,448),Image.Resampling.LANCZOS) for v in close]
        dest=root/'min-min-fan-v2.webp'
        atlas(small,192,448).save(dest,method=6,quality=83,exact=False)
        print(dest.name,32,dest.stat().st_size)
        sys.exit(0)
    if role=='min':
        w,h=192,448
        old=Image.open(root/'min-min-fan-v1.webp')
        oldcells=[old.crop(((i%4)*w,(i//4)*h,(i%4+1)*w,(i//4+1)*h)) for i in range(16)]
        bottoms=[v.getchannel('A').point(lambda k:255 if k>160 else 0).getbbox()[3] for v in oldcells]
        tops=[v.getchannel('A').point(lambda k:255 if k>160 else 0).getbbox()[1] for v in oldcells]
        fresh=[align(o,w,h,round(np.median(tops)),round(np.median(bottoms))) for o in split(im,16)]
        frames=[cell for pair in zip(oldcells,fresh) for cell in pair]
        dest=root/'min-min-fan-v2.webp'
    else:
        assert role in ['maid','attendant','worker']
        w,h=176,384
        if extras and role in ('maid','attendant'):
            cells=split(im,28,cols=7)
            inserts=split(Image.open(extras[0]),4,cols=4)
            # Convert the 7-slot source strips into 8 by inserting real
            # intermediate illustrations between angles 1/2, 8/9, etc.
            for i,angle in enumerate([2,10,18,26]):
                cells.insert(angle,inserts[i])
        else:
            cells=split(im,32)
            if extras and role=='worker':
                # The near-back frame touches the source image border.
                cells[15]=split(Image.open(extras[0]),1,cols=1)[0]
        frames=[align(o,w,h,11,374) for o in cells]
        dest=root/('staff-'+role+'-fan-v1.webp')
    out=atlas(frames,w,h);out.save(dest,method=6,quality=85,exact=False)
    print(dest.name,len(frames),out.size,dest.stat().st_size)
