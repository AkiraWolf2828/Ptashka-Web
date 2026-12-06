import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
import {buildImperialPond,POND_WATER_Y,POND_FLOWERS,POND_FISH,pondFishPose} from '../corridor/imperial-pond-craft-v1.mjs';
const a=grounds.water.find(w=>w.id==='imperial-garden:pond'),{b,span}=a,x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
const low=POND_WATER_Y-.477,mid=(span.z0+span.z1)*.5;
assert.equal(grounds.bridges.filter(w=>w.id.startsWith(a.id)).length,1);
for(let s=span.x0+.05;s<span.x1-.05;s+=.07){
 for(const k of [-.85,-.4,0,.4,.85])assert(walkable(s,mid+k,false),[s,k]);
 assert(!walkable(s,-345,false)||s<b.x0||s>b.x1);
}
for(const [u,v,k] of POND_FLOWERS){
 const r=k*.80;
 assert(x+u-r>b.x0&&x+u+r<b.x1&&z+v-r>b.z0&&z+v+r<b.z1);
 assert(z+v+r<span.z0||z+v-r>span.z1);
}
for(const [i,l] of POND_FISH.entries()){
 for(let j=0;j<=540;j++){
  const t=j*80,[u,h,v,rot]=pondFishPose(x,z,POND_WATER_Y,l,t,i,true),[nu,,nv]=pondFishPose(x,z,POND_WATER_Y,l,t+9,i,true);
  const r=l[4]*.62;
  assert(u-r>b.x0&&u+r<b.x1&&v-r>b.z0&&v+r<b.z1,[i,t,u,v]);
  assert(v+r<span.z0||v-r>span.z1,[i,t,v,r]);
  assert(h>low&&h<POND_WATER_Y);
  assert((nu-u)*Math.cos(rot)-(nv-v)*Math.sin(rot)>0,'fish facing backwards');
 }
}
let lim=0;
const rec=([x,y,z,w,h,d,m,rot=0])=>{
 if(y<.08||x<span.x0||x>span.x1)return;
 const e=Math.abs(Math.sin(rot)*w/2)+Math.abs(Math.cos(rot)*d/2);
 if((z>=span.z0&&z<=span.z0+.45)||(z<=span.z1&&z>=span.z1-.45))lim=Math.max(lim,e+Math.min(z-span.z0,span.z1-z));
 assert(Math.abs(z-mid)>1.17+Math.min(e,.33),'bridge rail in the walking corridor');
};
const result=buildImperialPond(a,{box:(...a)=>rec(a),cyl:(u,y,v,r,h)=>rec([u,y,v,r*2,h,r*2]),surface:c=>c,finish:{register(){}}});
assert(result.clearLane>2.4&&lim<.43);
console.log(result,'fish routes, floral clearance and bridge crossing passed');
