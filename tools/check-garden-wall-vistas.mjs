import assert from 'node:assert/strict';
import {planWallVistas} from '../corridor/garden-wall-vistas-v1.mjs';
import {GARDEN_PLANTS} from '../corridor/garden-specimens-v1.mjs';
import {groundcoverPlan,pathClearance,rockBlocks,clearingCore,GARDEN_BOUNDS as B} from '../corridor/imperial-garden-plan-v1.mjs';
const plants=groundcoverPlan(GARDEN_PLANTS),w=planWallVistas(GARDEN_PLANTS,plants);
assert.equal(plants.length,w.rest.length+w.absorbed.length);
assert.equal(plants.length+GARDEN_PLANTS.length,3690);
assert(w.strips.length>=20&&w.newLobes.length>=70);
assert(new Set(w.strips.map(s=>s.side)).size===4);
for(const {x,z,r} of w.newLobes){
 assert(pathClearance(x,z)>r+.4);
 assert(!clearingCore(x,z)&&!rockBlocks(x,z));
 assert(Math.min(x-B.x0,B.x1-x,z-B.z0,B.z1-z)<11);
}
const old=w.absorbed.reduce((a,p)=>a+({heath:3*(180+86+7*80),shrub:3*(180+86),spire:4*(180+86),redleaf:4*(180+86)}[p[4]]),0);
const baked=w.strips.flatMap(s=>s.forms).reduce((a,p)=>a+234*(p.fresh?(p.r>1.28?3:2):(p.h>.64?2:1))+(p.fresh?25:16)*4+(p.theme!==0?(p.fresh?16:9)*10:0),0);
assert(baked<old);
console.log({beds:w.strips.length,repacked:w.absorbed.length,additional:w.newLobes.length,oldTriangles:old,bakedTriangles:baked,percent:Math.round(baked/old*100)});
