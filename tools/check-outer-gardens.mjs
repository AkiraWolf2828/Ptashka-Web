import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
import {OUTER_GARDENS as plans,outerGardenClear} from '../corridor/outer-gardens-v1.mjs';
import {pondBankFlowers} from '../corridor/pond-fish-plan-v1.mjs';
import {movedStreetLampClear} from '../corridor/street-lantern-placement-v1.mjs';
let sampled=0,total=0;
for(const p of plans){
 const visible=new Set(p.trees.map(o=>o.kind));
 assert(visible.size>=3);assert(p.benches.length);assert(p.trails.length>=3);assert(p.rocks.length>=2);
 for(const path of p.trails)for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],d=Math.hypot(u-x,v-z),k=Math.ceil(d*5);
  for(let n=0;n<=k;n++){
   const h=n/k,a=x+(u-x)*h,b=z+(v-z)*h;
   for(const q of [-.22,0,.22]){
    const X=a+q*(v-z)/d,Z=b-q*(u-x)/d;
    assert(walkable(X,Z,false)&&outerGardenClear(X,Z)&&movedStreetLampClear(X,Z,false),[p.id,path,i,X,Z]);
    sampled++;
   }
  }
 }
 for(const [x,z] of p.entries)assert(walkable(x,z,false)&&outerGardenClear(x,z),[p.id,x,z]);
 for(const visitor of grounds.gates.filter(g=>g.id.startsWith(p.id+':')))assert(outerGardenClear(visitor.x,visitor.z));
 const count=p.trees.length+p.shrubs.length+p.ground.length;total+=count;
 const {b,span,id}=p.pond,rx=(b.x1-b.x0)/2,rz=(b.z1-b.z0)/2,mid=(b.z1+b.z0)*.5;
 const blooms=pondBankFlowers(id,rx,rz);assert(blooms.length>=8);
 for(const [x,z,r] of blooms){
  const bound=.54*r;
  assert(Math.abs(x)+bound<rx&&Math.abs(z)+bound<rz&&(z+mid-bound>span.z1||z+mid+bound<span.z0),[p.id,x,z,r]);
 }
 for(const o of [...p.rocks,...p.benches,...p.trees])assert(!outerGardenClear(o.x,o.z));
 console.log(p.id,count,p.trees.length,p.shrubs.length,p.ground.length,p.rocks.length,p.benches.length,blooms.length);
}
assert(total>=1800);
console.log(sampled,'unobstructed trail samples');
