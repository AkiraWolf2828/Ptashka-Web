import {GALLERY_END_EAVE,galleryJunctions,trimGallery} from './gallery-junction-v1.mjs';

// Match the plan of the visible roof, not the walking strip between posts.
export function galleryOverhang(r){return (r.pavilion?5.3:r.w*2+.15)/2+.67;}
export function galleryCover(galleries){
 const corners=galleryJunctions(galleries);
 const spans=galleries.map(r=>trimGallery(r,corners)).filter(r=>r.L>=.56);
 const joints=[...corners.values()];
 return (x,z,margin=0)=>{
  if(joints.some(j=>Math.abs(x-j.x)<=j.r+margin&&Math.abs(z-j.z)<=j.r+margin))return true;
  return spans.some(r=>{
   const dx=(r.a-r.x)/r.L,dz=(r.b-r.z)/r.L,px=x-r.x,pz=z-r.z;
   const along=px*dx+pz*dz,across=px*dz-pz*dx;
   return along>=-(r.trimStart?0:GALLERY_END_EAVE)-margin&&along<=r.L+(r.trimEnd?0:GALLERY_END_EAVE)+margin&&Math.abs(across)<=galleryOverhang(r)+margin;
  });
 };
}
export function legacyCovered(rects,x,z,pad=.22){
 return rects.some(a=>x>=a.x0-pad&&x<=a.x1+pad&&z>=a.z0-pad&&z<=a.z1+pad);
}
