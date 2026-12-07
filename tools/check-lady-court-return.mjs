import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-garden-study.mjs';
import {walkable,step} from '../corridor/layout-garden-study.mjs';
import {LADY_HALL_VISTA as vista,LADY_COURT_GATE,hallFront,ladyHallGate} from '../corridor/hall-fronts-v1.mjs';
import {morningPath} from '../corridor/morning-escort-v1.mjs';
import {doorAccess} from '../corridor/door-access-v1.mjs';
import {approachGate,gateMotion,shinWing} from '../corridor/shin-wing-v1.mjs';
import {gardenTreeClear} from '../corridor/garden-specimens-v1.mjs';
import {gardenClear} from '../corridor/garden-clear-v1.mjs';
import {courtyardGreenClear} from '../corridor/side-garden-botany-v1.mjs';
import {outerGardenClear} from '../corridor/outer-gardens-v1.mjs';
import {courtIslandClear} from '../corridor/court-islands-v1.mjs';
import {ladyHallSightClear} from '../corridor/hall-fronts-v1.mjs';
import {movedStreetLampClear} from '../corridor/street-lantern-placement-v1.mjs';

const p=grounds.halls.find(h=>h.id===vista.pavilion);
const g=grounds.gates.find(g=>g.id===LADY_COURT_GATE);
assert(g&&p&&hallFront(p).through);
assert.equal(g.z,hallFront(p).z);
assert.equal(doorAccess({...g,requires:[]},{}),'open');
assert.equal(doorAccess({...ladyHallGate(grounds.halls),requires:[]},{}),'portal');
const sideGateId=['east-palaces-2:e','east-palaces-2:w'];
for(const id of sideGateId)assert.equal(grounds.gates.find(o=>o.id===id)?.connected,true);
const {turnZ,streetX}=vista.exit;
const line=[[vista.x,vista.exitZ],[vista.x,turnZ],[streetX,turnZ],...morningPath.slice(0,-8).reverse()];
const plants=[gardenTreeClear,gardenClear,courtyardGreenClear,outerGardenClear,courtIslandClear,ladyHallSightClear,movedStreetLampClear];
const nearGates=[...grounds.gates,...grounds.thresholds,...shinWing.gates];
const ground=(x,z)=>plants.every(f=>f(x,z,false));
function traverse(points){
 let [x,z]=points[0],meters=0;
 const amounts=nearGates.map(()=>0),latched=nearGates.map(()=>false);
 for(const [u,v] of points.slice(1)){
  const [a,b]=[x,z],length=Math.hypot(u-x,v-z);
  meters+=length;
  const n=Math.ceil(length/.045);
  for(let i=1;i<=n;i++){
   for(let j=0;j<nearGates.length;j++){
    const gate=nearGates[j];latched[j]=gate.connected!==false&&approachGate(x,z,gate,latched[j]).near;
    amounts[j]=gateMotion(amounts[j],latched[j],.014,false);
   }
   const q=[a+(u-a)*i/n,b+(v-b)*i/n];
   const allowed=(cx,cz)=>ground(cx,cz)&&nearGates.every((gate,j)=>amounts[j]>=.78||approachGate(cx,cz,gate).clear);
   assert(walkable(...q,false)&&allowed(...q),JSON.stringify({x,z,target:q}));
   [x,z]=step(x,z,q[0]-x,q[1]-z,allowed,false);
  }
  assert(Math.hypot(x-u,z-v)<.002,JSON.stringify({end:[x,z],wanted:[u,v]}));
 }
 return meters;
}
assert(traverse(line)>135);
assert(traverse([...line].reverse())>135);
const door=shinWing.gates.find(g=>g.id==='shinRoom');
const [x,z]=line.at(-1);
assert(Math.abs(x-door.x)<1.17&&z>door.z+.11&&z<door.z+1.86);
console.log('Roofed gate, outer wall, east avenue and chamber door traversable in both directions.');
