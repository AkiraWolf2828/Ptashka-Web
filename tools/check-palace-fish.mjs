import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {grounds} from '../corridor/grounds-v1.mjs';
import {innerYard} from '../corridor/courtyard-v1.mjs';
import {POND_FISH,pondFishPose} from '../corridor/imperial-pond-craft-v1.mjs';
import {FIRST_POND_FISH,FISH_PROFILES,courtyardFish,channelShoals} from '../corridor/pond-fish-plan-v1.mjs';
const {koiLane,KOI_VARIETIES,KOI_SIZE_CM,koiPattern}=await import('../corridor/koi-varieties-v1.mjs');
const koiSeen=new Set(),sizesSeen=new Set(),placements=new Map();
const types=lanes=>new Set(lanes.map(l=>l[8]??'koi'));
const check=(rows,x,z,y,inside,below)=>{
 for(const [i,l] of rows.entries()){
  const species=l[8]??'koi',size=l[4],r=(species==='koi'?.60:species==='goldfish'?.49:.40)*size;
  if(species==='koi'){
   assert(Object.hasOwn(KOI_VARIETIES,l[7])&&KOI_SIZE_CM.includes(l[10]));
   assert(Math.abs(size*.94*100-l[10])<1e-8);
   koiSeen.add(l[7]);sizesSeen.add(l[10]);
   const k=x+':'+z;placements.set(k,(placements.get(k)??0)+1);
  }
  for(let j=0;j<180;j++){
   const t=j/180*(Math.PI*2/l[6]);
   const [u,h,v,a]=pondFishPose(x,z,y,l,t,i,true),[p,,q]=pondFishPose(x,z,y,l,t+12,i,true);
   assert(inside(u,v,r),JSON.stringify({species,l,u,v,r,x,z}));
   const dorsal=(species==='goldfish'?.184:species==='gudgeon'?.084:.139)*size;
   assert(h+dorsal<y&&h-dorsal>below,JSON.stringify({h,y,dorsal,below}));
   assert((p-u)*Math.cos(a)-(q-v)*Math.sin(a)>0);
  }
 }
};
const rect=(b,span)=> (u,v,r)=>u-r>b.x0&&u+r<b.x1&&v-r>b.z0&&v+r<b.z1&&(!span||v+r<span.z0||v-r>span.z1);
assert(types(FIRST_POND_FISH).size===2);
check(FIRST_POND_FISH,21.5,-13.23,-.095,rect(innerYard.pool,innerYard.bridges[0]),-.57);
let basins=1,patches=0,fishCount=FIRST_POND_FISH.length;
for(const {b,id,span} of grounds.water){
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
 if(id.endsWith(':pond')){
  const lanes=id==='imperial-garden:pond'?POND_FISH:courtyardFish((b.x1-b.x0)*.5,(b.z1-b.z0)*.5,id,!!span);
  assert(types(lanes).size>=2,id);
  assert(new Set(lanes.filter(a=>a[8]==='koi').map(a=>a[7])).size>=2,id);
  check(lanes,x,z,-.18,rect(b,span),-.657);basins++;fishCount+=lanes.length;
 }else{
  const shoals=channelShoals(id,b);assert(shoals.length>=2,id);
  for(const s of shoals){
   assert(types(s.lanes).size===2);
   check(s.lanes,s.x,s.z,s.y,rect(b),-.78);
   patches++;fishCount+=s.lanes.length;
  }
 }
}
const walk=readFileSync(new URL('../corridor/walk.mjs',import.meta.url),'utf8');
// Check the explicit local garden compositions against real water footprints.
const {school}=await import('../corridor/pond-fish-plan-v1.mjs');
const {gardenPlan}=await import('../corridor/garden-v1.mjs');
const {eastGardenPlan}=await import('../corridor/east-garden-v1.mjs');

const read=which=>Function('school','koiLane','return '+walk.match(new RegExp('const '+which+'PondLife=addGardenPondLife\\(scene,\\{[\\s\\S]*?lanes:(.*?)\\n','m'))[1])(school,koiLane);
const g=gardenPlan.pond,e=eastGardenPlan.water,b=eastGardenPlan.bridge;
const rooms=read('garden'),east=read('east');
assert(types(rooms).size===3&&types(east).size===3);
check(rooms,g.x,g.z,-.093,(u,v,r)=>((Math.abs(u-g.x)+r)/g.rx)**2+((Math.abs(v-g.z)+r)/g.rz)**2<1,-.568);
check(east,(e.x0+e.x1)*.5,(e.z0+e.z1)*.5,-.115,rect(e,b),-.59);
assert(koiSeen.size===10&&sizesSeen.size===10);
assert.equal(new Set(POND_FISH.filter(k=>k[8]==='koi').map(k=>k[7])).size,10);
const signatures=new Set();
for(const tone of Object.values(KOI_VARIETIES)){
 const sig=[];
 for(let i=0;i<32;i++)for(let j=0;j<30;j++){
  const p=koiPattern(tone.mark,-.35+.66*i/31,-Math.PI/2+j/29*Math.PI);
  assert(Object.values(p).every(v=>v>=0&&v<=1));
  sig.push(...Object.values(p).map(v=>Math.round(v*10)));
 }
 assert(sig.some(Boolean));signatures.add(JSON.stringify(sig));
}
assert.equal(signatures.size,10,'each variety has a distinct painted pattern');
console.log({koiVarieties:koiSeen.size,koiSizes:[...sizesSeen].sort((a,b)=>a-b),koiHabitats:placements.size});
console.log({basins:basins+2,channelPatches:patches,fish:fishCount+rooms.length+east.length},'shape, direction, water depth and clearance passed');
