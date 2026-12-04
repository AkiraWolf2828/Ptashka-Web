import {inRect} from './courtyard-v1.mjs';
const rect=(x0,x1,z0,z1)=>({x0,x1,z0,z1});
const line=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],w=2.16;
const arms=line.slice(1).map(([x,z],i)=>{
 const [a,b]=line[i],first=i===0?.34:w,last=i===line.length-2?.34:w;
 if(x===a){const d=Math.sign(z-b);return rect(x-w,x+w,Math.min(b-d*first,z+d*last),Math.max(b-d*first,z+d*last));}
 const d=Math.sign(x-a);return rect(Math.min(a-d*first,x+d*last),Math.max(a-d*first,x+d*last),z-w,z+w);
});
const court=rect(240.13,258.53,-104.05,-91.35);
const room=rect(241.37,257.24,-112.24,-103.98);
const g=(id,label,x,z,axis,guardSide,pair=false)=>({id,label,x,z,axis,guardSide,pair});
export const shinWing=Object.freeze({
 line,arms,w,court,room,threshold:249.34,
 lawns:[rect(241.66,246.31,-101.98,-94.48),rect(252.03,257.07,-102.72,-93.39)],
 trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],
 posts:[[246.5,-100.36],[252.16,-100.45]],
 furniture:[
  {kind:'bed',x:253.94,z:-109.89,w:3.34,d:2.55},
  {kind:'dinner',x:249.44,z:-109.51,w:1.55,d:.88},
  {kind:'mirror',x:243.1,z:-110.61,w:1.56,d:.62},
  {kind:'chest',x:244.52,z:-105.20,w:1.43,d:.69},
  {kind:'cabinet',x:256.08,z:-106.17,w:.63,d:1.30}
 ],
 labels:{shinWest:'Служебный проход',shinCross:'Поперечная галерея',shinEast:'Галерея восточного крыла',shinCourt:'Двор у покоев Шин Хе',shinRoom:'Покои Шин Хе'},
 gates:[
  g('cabinet','Дверь кабинета',0,9.3,'z',-1,true),
  g('yard','Ворота внутреннего двора',10.15,-12.95,'x',1,true),
  g('yardEast','Восточные ворота двора',34.78,-12.95,'x',-1,true),
  g('residence','Ворота жилого двора',44.59,-17.44,'x',1),
  g('residenceEast','Ворота жилого крыла',61.63,-17.44,'x',-1),
  g('chamberCourt','Ворота двора личных покоев',68.22,-17.44,'x',1),
  g('shinStart','Ворота к восточному крылу',93.49,-32.05,'x',-1,true),
  g('cross','Ворота поперечной галереи',139.82,-20.4,'x',-1),
  g('screen','Двери восточной галереи',244.70,-53.12,'z',1),
  g('shinCourt','Ворота двора Шин Хе',244.70,-91.35,'z',1,true),
  g('shinRoom','Дверь в покои Шин Хе',249.34,-104.05,'z',1)
 ],
 mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...line,[244.7,-95.12],[249.34,-99.7],[249.34,-104.05],[249.34,-106.50]]
});
export function shinWingAt(x,z){
 const p=shinWing;
 if(p.arms.some(a=>inRect(a,x,z))){
  if(z<-23.0&&x>238)return {id:'shinEast',surface:'stone'};
  if(x>112.6)return {id:'shinCross',surface:'stone'};
  return {id:'shinWest',surface:'stone'};
 }
 const O=p.room,C=p.court;
 if(inRect(O,x,z)){
  if((z>O.z1-.29&&Math.abs(x-p.threshold)>1.05)||z<O.z0+.25||x<O.x0+.24||x>O.x1-.27)return null;
  if(p.furniture.some(f=>Math.abs(x-f.x)<f.w/2+.11&&Math.abs(z-f.z)<f.d/2+.12))return null;
  return {id:'shinRoom',surface:'stone'};
 }
 if(inRect(C,x,z)){
  if((z<C.z0+.30&&Math.abs(x-p.threshold)>1.08)||(z>C.z1-.33&&Math.abs(x-244.7)>1.11)||x<C.x0+.24||x>C.x1-.24)return null;
  if(p.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r)||p.posts.some(([a,b])=>Math.hypot(x-a,z-b)<.27))return null;
  return {id:'shinCourt',surface:p.lawns.some(a=>inRect(a,x,z))?'grass':'stone'};
 }
 return null;
}
// Start the swing before the player reaches the lintel, even on an
// oblique approach. Keep the leaves open slightly farther away than
// the opening distance to avoid repeatedly reversing at the boundary.
export function approachGate(x,z,lock,wasOpen=false){
 const along=lock.axis==='x'?x-lock.x:z-lock.z,cross=lock.axis==='x'?z-lock.z:x-lock.x;
 const travel=Math.abs(along),offset=Math.abs(cross);
 const near=(travel<(wasOpen?3.7:3.2)&&offset<(wasOpen?1.98:1.84))
            ||(travel<.92&&offset<1.98);
 return {along,cross,near,clear:travel>.24||offset>=1.43};
}
export function gateMotion(amount,near,dt,reduced=false){
 const target=near?1:0;
 if(reduced)return target;
 return Math.min(1,Math.max(0,amount+Math.max(-2.2*dt,Math.min(3.75*dt,target-amount))));
}
