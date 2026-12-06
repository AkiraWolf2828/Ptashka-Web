export const GALLERY_END_EAVE=.78;
const key=(x,z)=>x.toFixed(3)+','+z.toFixed(3);
export const galleryEndKey=key;
export function galleryJunctions(galleries){
 const ends=new Map();
 for(const r of galleries){
  if(r.pavilion||Math.hypot(r.a-r.x,r.b-r.z)<2.2||(r.x!==r.a&&r.z!==r.b))continue;
  for(const [x,z,dx,dz] of [[r.x,r.z,r.a-r.x,r.b-r.z],[r.a,r.b,r.x-r.a,r.z-r.b]]){
   const id=key(x,z),j=ends.get(id)??{x,z,alongX:false,alongZ:false,r:0,carved:false,arms:[0,0,0,0]};
   j.alongX||=r.z===r.b;j.alongZ||=r.x===r.a;
   j.arms[dx<0?0:dz>0?1:dx>0?2:3]=r.w;
   j.r=Math.max(j.r,r.w+.745);j.carved||=!!r.carved;ends.set(id,j);
  }
 }
 return new Map([...ends].filter(([,j])=>j.alongX&&j.alongZ));
}
export function trimGallery(r,joins){
 const L=Math.hypot(r.a-r.x,r.b-r.z);
 const a0=r.pavilion?0:joins.get(key(r.x,r.z))?.r??0,a1=r.pavilion?0:joins.get(key(r.a,r.b))?.r??0;
 if(!a0&&!a1)return {...r,trimStart:false,trimEnd:false,L};
 const dx=(r.a-r.x)/L,dz=(r.b-r.z)/L;
 return {...r,x:r.x+dx*a0,z:r.z+dz*a0,a:r.a-dx*a1,b:r.b-dz*a1,L:L-a0-a1,trimStart:!!a0,trimEnd:!!a1};
}
