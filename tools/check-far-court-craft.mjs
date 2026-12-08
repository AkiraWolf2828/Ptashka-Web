import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {walkable} from '../corridor/layout.mjs';
import {doorAccess} from '../corridor/door-access-v1.mjs';
import {patrolHeight} from '../corridor/patrol-v1.mjs';
import {farFamily,farCourtAt,upperHallRoof,isCulturePrincipal,farGalleryRuns} from '../corridor/far-court-craft-v1.mjs';
const selected=grounds.gates.filter(g=>farFamily(g.id.split(':')[0]));
const counts={};
for(const g of selected){
 const id=g.id.split(':')[0];counts[id]=(counts[id]||0)+1;
 assert.equal(doorAccess({...g,requires:g.requires||[]},{}),'open',g.id);
 for(let d=-1.65;d<=1.65;d+=.05){
  assert(walkable(g.x+(g.axis==='x'?d:0),g.z+(g.axis==='z'?d:0),false),[g.id,d].join(' '));
 }
}
assert.deepEqual(counts,{princes:9,'north-east-princes':5,ancestral:6,retirement:6});
for(const id of ['west-culture:principal','east-culture:principal']){
 assert(grounds.halls.some(r=>r.id===id&&r.kind==='royal'));
 assert(isCulturePrincipal(id));assert(!upperHallRoof(id,'royal'));
}
for(const id of ['outer-south','outer-north'])assert(upperHallRoof(id,'royal'));
assert.equal(farFamily('east-palaces-2'),null);
assert.equal(farCourtAt(435.5,-170,grounds.courts),'retirement');
const joins=farGalleryRuns(grounds.galleries);
assert.equal(joins.length,grounds.galleries.length-2);
assert(joins.some(g=>g.x===435.5&&g.a===435.5&&g.z===-187&&g.b===-154));
const stair=grounds.patrol.stairs.find(a=>a.id==='east-garden-stairs');
let prev=-1;
for(let x=493.26;x<=517;x+=.05){
 const h=patrolHeight(x,stair.t);assert(h>=prev);prev=h;
 assert(walkable(x,stair.t,true));
}
assert.equal(patrolHeight(517,stair.t),grounds.patrol.level);
console.log('26 open far gates and full passage axes; continuous Ningshou gallery roof and east wall stair verified',counts);
