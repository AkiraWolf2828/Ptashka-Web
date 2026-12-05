import {GARDEN_ROUTES,groundcoverPlan,STONES,MOON,GAZEBO,PAVILION,nativeGardenTrees,pool,pathClearance,plantEnvelope,ROCK_PIECES,rockBlocks} from '../corridor/imperial-garden-plan-v1.mjs';
import {gardenClear,gardenCurve} from '../corridor/imperial-garden-finish-v1.mjs';
import {GARDEN_PLANTS,GARDEN_STATIONS} from '../corridor/garden-variety-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
import {groundsAt,grounds} from '../corridor/grounds-v1.mjs';
const plants=(x,z)=>GARDEN_PLANTS.every(([k,u,v,h,s,sp=1])=>k==='peony'||Math.hypot(u-x,v-z)>(k==='sophora'?.55*sp:k==='bamboo'?.31:.37*sp));
const check=(x,z)=>[walkable(x,z,false),gardenClear(x,z),plants(x,z)];
console.log('TREES',GARDEN_PLANTS.filter(t=>!['peony','bamboo'].includes(t[0])).length,'SPECIMENS',GARDEN_PLANTS.length,'PATCHES',groundcoverPlan(GARDEN_PLANTS).length);
let bad=0;
for(const a of GARDEN_PLANTS){
 if(pathClearance(a[1],a[2])<plantEnvelope(a)+.11){console.log('PLANT FOOTPRINT',a);bad++;}
}
for(const [x,z,r] of groundcoverPlan(GARDEN_PLANTS)){
 if(pathClearance(x,z)<1.12*r+.20){console.log('GROUND COVER FOOTPRINT',x,z,r);bad++;}
}
for(const r of ROCK_PIECES){
 if(r.h>=.27&&!rockBlocks(r.x,r.z)){console.log('STONE WITHOUT COLLISION',r);bad++;}
 if(pathClearance(r.x,r.z)<Math.max(r.a,r.b)+.15){console.log('STONE ON WALK',r);bad++;}
}
for(const {id,points} of GARDEN_ROUTES){
 const c=gardenCurve(points),n=Math.ceil(c.getLength()/.22);let misses=[];
 for(let i=0;i<=n;i++){const {x,z}=c.getPointAt(i/n);const q=check(x,z);if(q.includes(false))misses.push([i,x.toFixed(2),z.toFixed(2),q.map(Number).join('')]);}
 if(misses.length){bad+=misses.length;console.log(id,misses.length,misses.filter((m,j)=>j===0||j===misses.length-1||j%3===0));}
}
for(const [i,p] of GARDEN_STATIONS.entries()){
 const r=check(p.x,p.z);if(r.includes(false)){bad++;console.log('VIEW',i,p.label,r,p.x,p.z);}
}
console.log('ROUTE BAD',bad); if(process.argv.includes('--strict')&&bad)process.exitCode=1;
