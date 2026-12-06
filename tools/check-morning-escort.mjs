import assert from 'node:assert/strict';
import {morningEscort as r,morningLook,morningPath,morningSteps,restoreMorningEscort,MORNING_ROUTE_REVISION} from '../corridor/morning-escort-v1.mjs';
import {walkable,step,terrainElevation} from '../corridor/layout-garden-study.mjs';
import {movedStreetLampClear} from '../corridor/street-lantern-placement-v1.mjs';
import {gardenTreeClear} from '../corridor/garden-specimens-v1.mjs';
import {gardenClear} from '../corridor/garden-clear-v1.mjs';
import {courtyardGreenClear} from '../corridor/side-garden-botany-v1.mjs';
import {outerGardenClear} from '../corridor/outer-gardens-v1.mjs';
import {courtIslandClear} from '../corridor/court-islands-v1.mjs';
import {shinWing,waitingCourtAt,approachGate,gateMotion} from '../corridor/shin-wing-v1.mjs';
import {grounds} from '../corridor/grounds-garden-study.mjs';
import {postKit} from '../corridor/guard-roster-v1.mjs';
import {guardPostPosition} from '../corridor/guard-post-position-v1.mjs';
import {ladyHallSightClear} from '../corridor/hall-fronts-v1.mjs';
import {makeGuardClearance} from '../corridor/guard-distance-v1.mjs';

const needed=['shinShared','shinSide','waitingYard','waitingGarden:e:-131.2','east-palaces-2:e'];
const gates=[...shinWing.gates,...grounds.thresholds,...grounds.gates].filter((g,i,a)=>needed.includes(g.id)&&a.findIndex(v=>v.id===g.id)===i);
assert.deepEqual(gates.map(g=>g.id).sort(),[...needed].sort());
const plants=[movedStreetLampClear,gardenTreeClear,gardenClear,courtyardGreenClear,outerGardenClear,courtIslandClear,ladyHallSightClear];
const clear=(x,z)=>plants.every(f=>f(x,z,false))&&waitingCourtAt(x,z)?.surface!=='grass';
const migrated=restoreMorningEscort({version:1,next:2,s:60,waiting:false,done:false},{x:280,z:-124.5});
assert(migrated.auto&&migrated.landing&&waitingCourtAt(migrated.landing.x,migrated.landing.z)?.surface==='stone');
assert.equal(migrated.row.next,2);
assert.equal(restoreMorningEscort({...migrated.row,routeRevision:MORNING_ROUTE_REVISION,auto:false}).auto,false);
const posts=[];
for(const g of gates){
 const kit=postKit(g);if(!kit)continue;
 const heading=g.axis==='x'?Math.PI/2:0,face=kit==='boundary'&&g.id.startsWith('east-palaces-')?-(g.guardSide??1):(g.guardSide??1);
 for(const side of (g.pair||g.id.startsWith('waitingGarden:'))?[-1,1]:[1]){
  const [x,z]=guardPostPosition(g.id,side,g.x+Math.cos(heading)*side*1.93+Math.sin(heading)*face*.78,g.z-Math.sin(heading)*side*1.93+Math.cos(heading)*face*.78);
  const a=shinWing.court;
  if(x>a.x0+.10&&x<a.x1-.10&&z>a.z0+.10&&z<a.z1-.10)continue;
  posts.push([x,terrainElevation(x,z,false),z]);
 }
}
const guard=makeGuardClearance(posts,terrainElevation);
for(let s=0;s<=r.escortLength;s+=.07){
 const p=r.escortPoint(s);
 assert(walkable(p.x,p.z,false)&&clear(p.x,p.z)&&guard(p.x,p.z,false),JSON.stringify({s,p,walk:walkable(p.x,p.z,false),plant:plants.map(f=>[f.name,f(p.x,p.z,false)]),posts}));
 const view=morningLook(s,p.x,p.z,r.escortHeading(s));
 if(view)assert(Math.abs(view.focus-r.escortHeading(s))<=.36001);
}
assert(walkable(morningPath[0][0]-1.6,morningPath[0][1]+.68,false),'Min Min stands in the gallery, not inside the room');
const t=.016,opens=gates.map(()=>0),waiting=gates.map(()=>false);
const doorsClear=(x,z)=>gates.every((g,i)=>opens[i]>=.78||approachGate(x,z,g).clear);
let [x,z]=morningPath[0],vx=0,vz=0,row=r.spawnEscort(),ticks=0;
const reached=[];
for(;ticks<16000&&!row.done;ticks++){
 if(row.waiting){reached.push(row.next);assert.deepEqual(r.readEscort(JSON.parse(JSON.stringify(row))),row);row=r.acceptEscortLine(row);vx=vz=0;if(row.done)break;}
 const target=r.escortStops[row.next],proj=r.escortProject(x,z,row.s-12,Math.min(target,row.s+3.1));
 const q=r.escortPoint(Math.min(target,proj.s+.47,row.s+.36)),dx=q.x-x,dz=q.z-z,pace=Math.min(4.65/Math.max(.35,Math.hypot(dx,dz)),8);
 for(let i=0;i<gates.length;i++){
  const g=gates[i];waiting[i]=approachGate(x,z,g,waiting[i]).near;opens[i]=gateMotion(opens[i],waiting[i],t,false);
 }
 const blend=1-Math.exp(-t/.085);vx+=(dx*pace-vx)*blend;vz+=(dz*pace-vz)*blend;
 [x,z]=step(x,z,vx*t,vz*t,(a,b)=>clear(a,b)&&doorsClear(a,b),false,guard);
 row=r.escortLead(row,x,z,t);
}
assert.deepEqual(reached,morningSteps.map((_,i)=>i),JSON.stringify({x,z,row}));
assert(morningPath.some(([x,z])=>x===285&&z===-131.2));
assert(Math.abs(x-262)<1.17&&z> -204.87+.18&&z< -204.87+2.18);
console.log(Math.round(r.escortLength)+' m, four saved dialogue stops; collision/doors/guards and arrival verified in '+(ticks*t).toFixed(1)+' s');
