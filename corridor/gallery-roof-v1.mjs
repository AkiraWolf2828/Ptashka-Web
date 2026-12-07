import {GALLERY_END_EAVE} from './gallery-junction-v1.mjs';
import {galleryOverhang} from './gallery-cover-v1.mjs';

const THICK=.16,Y=3.54;
const rise=r=>r.pavilion?1.14:.68;

function profile(r){
 const radius=galleryOverhang(r), width=r.pavilion?5.3:r.w*2+.15, s=width*.22, h=rise(r);
 return [[-radius,0],[-s,.52*h],[0,h],[s,.52*h],[radius,0]];
}
function newFace(){return {v:[],idx:[],uv:[]};}
function put(o,points,uv,reverse=false){
 const n=o.v.length/3;
 for(let i=0;i<points.length;i++){o.v.push(...points[i]);o.uv.push(...uv[i]);}
 for(let i=1;i<points.length-1;i++)o.idx.push(...(reverse?[n,n+i+1,n+i]:[n,n+i,n+i+1]));
}
const mapPlane=([x,y,z])=>[x/2.5,-z/2.5];
export function galleryRunRoof(r){
 const outer=profile(r),d={top:newFace(),underside:newFace(),fascia:newFace()};
 const dx=(r.a-r.x)/r.L,dz=(r.b-r.z)/r.L,x=r.x,z=r.z;
 const t0=r.trimStart?0:-GALLERY_END_EAVE,t1=r.L+(r.trimEnd?0:GALLERY_END_EAVE);
 const pos=(t,q,h,drop=0)=>[x+dx*t-dz*q,Y+h-drop,z+dz*t+dx*q];
 let len=0;
 for(let i=1;i<outer.length;i++){
  const [a,h]=outer[i-1],[b,k]=outer[i], u=len;len+=Math.hypot(b-a,k-h);
  const pts=drop=>[pos(t0,a,h,drop),pos(t0,b,k,drop),pos(t1,b,k,drop),pos(t1,a,h,drop)];
  const sx=r.craft?2.45:2.5,sy=r.craft?1.85:2.5;
  const uv=[[t0/sx,u/sy],[t0/sx,len/sy],[t1/sx,len/sy],[t1/sx,u/sy]];
  put(d.top,pts(0),uv);put(d.underside,pts(THICK),uv,true);
  for(const [t,trim,reverse] of [[t0,r.trimStart,true],[t1,r.trimEnd,false]])if(!trim)
   put(d.fascia,[pos(t,a,h),pos(t,b,k),pos(t,b,k,THICK),pos(t,a,h,THICK)],[[a,h],[b,k],[b,k-THICK],[a,h-THICK]],reverse);
 }
 for(const i of [0,outer.length-1]){
  const [a,h]=outer[i];
  put(d.fascia,[pos(t0,a,h),pos(t1,a,h),pos(t1,a,h,THICK),pos(t0,a,h,THICK)],[[t0,0],[t1,0],[t1,-THICK],[t0,-THICK]],i!==0);
 }
 return d;
}
export function galleryCornerRoof({x,z,r,arms}){
 const d={top:newFace(),underside:newFace(),fascia:newFace()}, c=[x,Y+.68,z], lower=p=>[p[0],p[1]-THICK,p[2]];
 const dirs=[[-1,0],[0,1],[1,0],[0,-1]];
 for(const [i,[dx,dz]] of dirs.entries()){
  const w=arms[i],shape=w?profile({w}):[[-r,0],[r,0]];
  if(shape[0][0]>-r+.001)shape.unshift([-r,0]);
  if(shape.at(-1)[0]<r-.001)shape.push([r,0]);
  const points=shape.map(([q,h])=>[x+dx*r+dz*q,Y+h,z+dz*r-dx*q]);
  for(let n=1;n<points.length;n++){
   const a=points[n-1],b=points[n], t=[a,b,c];
   put(d.top,t,t.map(mapPlane));put(d.underside,t.map(lower),t.map(mapPlane),true);
   if(!w||shape[n-1][0]<-w-.745||shape[n][0]>w+.745)
    put(d.fascia,[a,lower(a),lower(b),b],[[0,0],[0,THICK],[1,THICK],[1,0]]);
  }
 }
 return d;
}
