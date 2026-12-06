import assert from 'node:assert/strict';
import {COURTYARD_GARDENS,GARDEN_DRAW_CAP,courtyardGreenClear,nearbyCourtyardGarden,gardenBedPermit,STONE_NOOK,stoneNookClear} from '../corridor/side-garden-botany-v1.mjs';
import {courtyardTileGeometry} from '../corridor/side-garden-render-v1.mjs';
import {eastGardenAt,eastGardenPlan} from '../corridor/east-garden-v1.mjs';
import {gardenAt,gardenPlan,distanceToRun} from '../corridor/garden-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
assert(GARDEN_DRAW_CAP.desktop<=150&&GARDEN_DRAW_CAP.phone>=100);
assert(!nearbyCourtyardGarden(162,534));
assert(nearbyCourtyardGarden(72.58,-66.52));
assert(nearbyCourtyardGarden(54.34,-54.39));
const b=eastGardenPlan.bridge;
for(let x=b.x0+.02;x<b.x1-.02;x+=.05){
 assert.equal(eastGardenAt(x,(b.z0+b.z1)/2).surface,'bridge');
 assert(courtyardGreenClear(x,(b.z0+b.z1)/2));
}
for(const [i,p] of [eastGardenPlan,gardenPlan].entries()){
 const o=COURTYARD_GARDENS[i],a=i===0?eastGardenAt:gardenAt;
 assert(o.trees.length>=6&&o.ground.length>210&&o.shrubs.length>=80&&o.wallBloomCount>=18);
 let samples=0;
 for(const run of p.paths)for(let k=1;k<run.length;k++){
  const [x,z]=run[k-1],[u,v]=run[k],n=Math.ceil(Math.hypot(u-x,v-z)/.08);
  for(let j=1;j<n;j++){
   const X=x+(u-x)*j/n,Z=z+(v-z)*j/n;
   if(a(X,Z)&&walkable(X,Z,false)){assert(courtyardGreenClear(X,Z));samples++;}
  }
 }
 for(const s of o.trees){
  assert(gardenBedPermit(o.id,s.x,s.z,s.r+.27));assert(!courtyardGreenClear(s.x,s.z));
 }
 const geo=courtyardTileGeometry([...o.trees,...o.shrubs,...o.ground]);
 assert(geo.attributes.position.array.every(Number.isFinite));
 assert(geo.boundingBox.max.y>5.5);
 assert(geo.index.count<710000);
 let nearMiddle=0,min=9,wet=0;
 const pts=geo.attributes.position;
 for(let j=0;j<pts.count;j++){
   const x=pts.getX(j),y=pts.getY(j),z=pts.getZ(j);
   if(y>.95)continue;
   const d=Math.min(...p.paths.map(r=>distanceToRun(x,z,r)));
   min=Math.min(min,d);if(d<p.pathHalfWidth-.22)nearMiddle++;
   const w=p.water??p.pond;
   if(i===0? x>w.x0&&x<w.x1&&z>w.z0&&z<w.z1:Math.hypot((x-w.x)/w.rx,(z-w.z)/w.rz)<1)wet++;
 }
 console.log(o.id,{tree:o.trees.length,shrubs:o.shrubs.length,ground:o.ground.length,samples,triangles:geo.index.count/3,nearMiddle,min,wet});
 assert.equal(nearMiddle,0);
 assert.equal(wet,0);
}
assert.equal(STONE_NOOK.chairs.length,4);
assert(!stoneNookClear(STONE_NOOK.x,STONE_NOOK.z));
for(const c of STONE_NOOK.chairs)assert(!stoneNookClear(c.x,c.z));
for(const [x,z] of STONE_NOOK.steps)assert(gardenAt(x,z)&&courtyardGreenClear(x,z));
console.log('single pedestal, four seats, and seven clear stepping stones PASS');
assert(COURTYARD_GARDENS[0].showcase>=12);
assert.equal(COURTYARD_GARDENS[1].showcase,0);
const accents=COURTYARD_GARDENS[0].shrubs.filter(s=>s.showcase);
assert(accents.some(o=>o.x<75&&o.z<-67.9)&&accents.some(o=>o.x<75&&o.z>-65.3));
assert(accents.some(o=>o.x>79&&o.z<-67.9)&&accents.some(o=>o.x>79&&o.z>-65.3));
console.log('flower displays present on both banks and both sides of bridge');
const lane=STONE_NOOK.steps,lamp=gardenPlan.lamps[0];
assert(Math.hypot(lamp[0]-55.96,lamp[1]+53.55)>1);
assert(gardenAt(55.96,-53.55)&&!gardenAt(...lamp));
assert(distanceToRun(...lamp,lane)>.95);
let litRouteSamples=0;
for(let i=1;i<lane.length;i++){
 const [a,b]=lane[i-1],[x,z]=lane[i],d=Math.hypot(x-a,z-b),ns=Math.ceil(d/.035);
 for(let j=0;j<=ns;j++)for(const p of (i===lane.length-1?[-.12,0,.12]:[-.22,0,.22])){
  const X=a+(x-a)*j/ns+p*(z-b)/d,Z=b+(z-b)*j/ns-p*(x-a)/d;
  assert(gardenAt(X,Z)&&walkable(X,Z,false)&&courtyardGreenClear(X,Z),[X,Z]);
  litRouteSamples++;
 }
}
console.log(litRouteSamples,'walkway samples clear of the relocated lantern');
