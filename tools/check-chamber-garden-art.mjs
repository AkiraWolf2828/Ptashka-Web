import assert from 'node:assert/strict';
import {gardenAt,chamberBridge,chamberBridgeHeight,arcadePosts,arcadeLength,arcadePoint} from '../corridor/garden-v1.mjs';
import {walkable,step,terrainElevation} from '../corridor/layout.mjs';
const a=chamberBridge,z=(a.z0+a.z1)*.5;
for(let x=a.x0;x<=a.x1;x+=.05){
 assert(walkable(x,z));assert(Math.abs(terrainElevation(x,z,false)-chamberBridgeHeight(x,z))<.005);
}
assert(terrainElevation((a.x0+a.x1)*.5,z,false)>.8);
assert(!walkable(49.8,a.z0-.02));assert(!walkable(49.8,a.z1+.02));
assert(walkable(a.x0-.04,z));assert(walkable(a.x1+.04,z));
for(let u=0;u<=arcadeLength;u+=.05){const [x,z]=arcadePoint(u,0);assert(walkable(x,z));}
for(const {x,z} of arcadePosts)assert(!gardenAt(x,z));
console.log('Arcade and bridge traversable; bridge rails and columns remain solid.');
