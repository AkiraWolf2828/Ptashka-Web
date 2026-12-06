import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {hallFront,ladyHallGate,LADY_HALL_ID} from '../corridor/hall-fronts-v1.mjs';
import {doorAccess} from '../corridor/door-access-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
const plans=grounds.halls.filter(h=>h.kind!=='tower').map(h=>{
 const f=hallFront(h);
 assert(f.width>1&&f.width<(h.w-.8)/f.bays&&f.bays%2===1,h.id);
 assert(f.side===1?Math.abs(f.z-h.b.z1)<.001:Math.abs(f.z-h.b.z0)<.001,h.id);
 return f;
});
assert.equal(plans.filter(h=>h.live).length,1);
const hall=plans.find(f=>f.id===LADY_HALL_ID),g=ladyHallGate(grounds.halls);
assert.equal(doorAccess(g,{}),'portal');
assert(Math.hypot(g.x-262,g.z+204.87)<.001);
assert(walkable(g.x,g.z+1.24,false));
assert(!walkable(g.x,g.z-.30,false),'the front portal must never let a player walk through the wall');
console.log(plans.length,'hall doors, one story portal with matching destination');
