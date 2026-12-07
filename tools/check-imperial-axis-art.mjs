import assert from 'node:assert/strict';
import {grounds,groundsAt,groundsElevation} from '../corridor/grounds-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
import {UMEN_LIONS,goldenBridgeLift,artDaylight} from '../corridor/imperial-axis-art-v1.mjs';
const water=grounds.bridges.filter(g=>g.id.startsWith('golden-water-'));
assert.equal(water.length,5);
for(const {b} of water){
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
 assert(groundsElevation(x,z,false)>.55);
 assert.equal(groundsElevation(x,b.z0,false),0);
 assert.equal(groundsElevation(x,b.z1,false),0);
 for(let i=0;i<=100;i++){
  const z=b.z0+(b.z1-b.z0)*i/100;
  assert(walkable(x,z,false));
  assert.equal(groundsElevation(x,z,false),goldenBridgeLift(b,z));
 }
 assert(!groundsAt(b.x1+.40,z,true,false));
}
for(const {x,z} of UMEN_LIONS)assert(!walkable(x,z,false));
for(let z=507;z<534;z+=.15)assert(walkable(162,z,false),z);
assert.equal(artDaylight({}),null);
assert.equal(artDaylight({lunch:{dawn:{phase:'departure'}}}),'dawn');
assert.equal(artDaylight({lunch:{dawn:{phase:'done'}}}),null);
assert.equal(artDaylight({lunch:{dawn:{phase:'done'},returnChapter:{phase:'done'}}}),'night');
console.log('Five smooth bridge profiles, water boundary, stone bases and intact gate axis checked.');
