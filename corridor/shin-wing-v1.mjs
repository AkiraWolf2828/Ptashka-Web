import {inRect} from './courtyard-v1.mjs';
const rect=(x0,x1,z0,z1)=>({x0,x1,z0,z1});
const line=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],w=2.16;
const arms=line.slice(1).map(([x,z],i)=>{
 const [a,b]=line[i],first=i===0?.34:w,last=i===line.length-2?.34:w;
 if(x===a){const d=Math.sign(z-b);return rect(x-w,x+w,Math.min(b-d*first,z+d*last),Math.max(b-d*first,z+d*last));}
 const d=Math.sign(x-a);return rect(Math.min(a-d*first,x+d*last),Math.max(a-d*first,x+d*last),z-w,z+w);
});
const court=rect(240.13,258.53,-104.05,-91.35);
const formerRoom=rect(241.37,257.24,-112.24,-103.98);
const gallery=rect(240.94,258.05,-107.08,-103.98);
const room=rect(252.56,257.86,-112.33,-107.08);
const courtyardEntry=249.34,threshold=254.48;
const adjacentRooms=[
 {id:'juniorRoomWest',x:243.68,bounds:rect(241.13,246.43,-112.33,-107.08)},
 {id:'juniorRoomMiddle',x:249.40,bounds:rect(246.43,252.56,-112.33,-107.08)}
];
const g=(id,label,x,z,axis,guardSide,pair=false)=>({id,label,x,z,axis,guardSide,pair});
// First playable slice beyond the guest quarters. The geometry lives in
// the same world coordinates as the approved plan, not a separate scene.
const walkWidth=1.51;
export const waitingCourt=Object.freeze({
 line:[[258.53,-101],[274,-101],[274,-114]],w:walkWidth,
 arms:[rect(258.18,275.51,-102.51,-99.49),rect(272.49,275.51,-114.34,-99.49)],
 bounds:rect(260,285,-134,-114),
 lawns:[rect(261.12,269.02,-126.44,-115.60),rect(278.06,283.64,-130.29,-116.12)],
 trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],
 lamps:[[271.22,-116.70],[277.10,-119.10],[282.39,-132.04]],
 hall:{x:270.09,z:-130.02,w:13.12,d:6.11},
 pillars:[[264.14,-127.50],[267.99,-127.50],[271.99,-127.50],[276.01,-127.50],
          [264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],
 benches:[{x:267.20,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],
 screen:{x:270.04,z:-132.83,w:4.58,d:.16},
 closedEast:{x:285,z:-124.0},
 mapTrace:[[249.34,-100.04],[252.0,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]
});
export function waitingCourtAt(x,z){
 const p=waitingCourt;
 if(p.arms.some(a=>inRect(a,x,z)))return {id:'shinSideWalk',surface:'stone'};
 const b=p.bounds;
 if(!inRect(b,x,z)||z<b.z0+.25||x<b.x0+.23||x>b.x1-.23)return null;
 if(z>b.z1-.32&&Math.abs(x-p.line.at(-1)[0])>1.15)return null;
 if(p.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r)
  ||[...p.pillars,...p.lamps].some(([a,c])=>Math.hypot(x-a,z-c)<.27)
  ||[...p.benches,p.screen].some(a=>Math.abs(x-a.x)<a.w/2+.11&&Math.abs(z-a.z)<a.d/2+.10))return null;
 return {id:'shinWaiting',surface:p.lawns.some(a=>inRect(a,x,z))?'grass':'stone'};
}

export const shinWing=Object.freeze({
 line,arms,w,court,room,threshold,gallery,courtyardEntry,adjacentRooms,
 lawns:[rect(241.66,246.31,-101.98,-94.48),rect(252.03,257.07,-102.72,-101.78),rect(252.03,257.07,-100.22,-93.39)],
 trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],
 posts:[[246.5,-100.36],[252.16,-100.45]],
 furniture:[
  {kind:'bed',x:254.24,z:-111.20,w:2.46,d:1.59},
  {kind:'dinner',x:256.76,z:-109.43,w:1.03,d:.65},
  {kind:'mirror',x:257.17,z:-111.53,w:.87,d:.43},
  {kind:'chest',x:253.18,z:-109.28,w:.95,d:.48}
 ],
 labels:{shinWest:'Служебный проход',shinCross:'Поперечная галерея',shinEast:'Галерея восточного крыла',shinCourt:'Общий двор младших наложниц',shinJunior:'Общая галерея младших наложниц',shinRoom:'Покои Шин Хе',shinSideWalk:'Боковой проход женского крыла',shinWaiting:'Двор сопровождения'},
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
  g('shinShared','Вход в общую галерею',courtyardEntry,court.z0,'z',1),
  g('shinRoom','Дверь в покои Шин Хе',threshold,room.z1,'z',0),
  g('shinSide','Боковые ворота женского крыла',258.53,-101,'x',-1),
  g('waitingYard','Ворота двора сопровождения',274,-114,'z',-1)
 ],
 mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...line,[244.7,-95.12],[249.34,-99.7],[courtyardEntry,court.z0],[courtyardEntry,-105.65],[threshold,-105.65],[threshold,room.z1],[threshold,-109.28]]
});
export function shinWingAt(x,z){
 const p=shinWing;
 if(p.arms.some(a=>inRect(a,x,z))){
  if(z<-23.0&&x>238)return {id:'shinEast',surface:'stone'};
  if(x>112.6)return {id:'shinCross',surface:'stone'};
  return {id:'shinWest',surface:'stone'};
 }
 const O=p.room,C=p.court,G=p.gallery;
 if(inRect(O,x,z)){
  if((z>O.z1-.29&&Math.abs(x-p.threshold)>1.05)||z<O.z0+.25||x<O.x0+.24||x>O.x1-.27)return null;
  if(p.furniture.some(f=>Math.abs(x-f.x)<f.w/2+.11&&Math.abs(z-f.z)<f.d/2+.12))return null;
  return {id:'shinRoom',surface:'stone'};
 }
 if(inRect(G,x,z)){
  if(x<G.x0+.23||x>G.x1-.23)return null;
  if((z<G.z0+.24&&Math.abs(x-p.threshold)>1.08)||(z>G.z1-.31&&Math.abs(x-p.courtyardEntry)>1.08))return null;
  return {id:'shinJunior',surface:'stone'};
 }
 if(inRect(C,x,z)){
  if((z<C.z0+.30&&Math.abs(x-p.courtyardEntry)>1.08)||(z>C.z1-.33&&Math.abs(x-244.7)>1.11)||x<C.x0+.24||(x>C.x1-.24&&Math.abs(z-waitingCourt.line[0][1])>1.12))return null;
  if(p.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r)||p.posts.some(([a,b])=>Math.hypot(x-a,z-b)<.27))return null;
  return {id:'shinCourt',surface:p.lawns.some(a=>inRect(a,x,z))?'grass':'stone'};
 }
 return waitingCourtAt(x,z);
}
// Re-home saves from the former standalone room without disturbing the
// rest of the recorded palace. Future saves in the new room take priority.
export function juniorSaveFallback(point){
 if(!point||!inRect(formerRoom,point.x,point.z))return null;
 const changed=shinWingAt(point.x,point.z);
 if(!changed||(point.label==='Покои Шин Хе'&&changed.id!=='shinRoom'))return {x:threshold,z:-105.74,yaw:0,pitch:-.04};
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
