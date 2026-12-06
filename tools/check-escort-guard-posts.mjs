import assert from 'node:assert/strict';
import {guardPostPosition} from '../corridor/guard-post-position-v1.mjs';
import {makeGuardClearance,GUARD_DISTANCE} from '../corridor/guard-distance-v1.mjs';
import {postKit} from '../corridor/guard-roster-v1.mjs';
import {escortLength,escortPoint,escortProject} from '../corridor/escort-route-v1.mjs';
import {shinWing} from '../corridor/shin-wing-v1.mjs';
import {imperialWing} from '../corridor/imperial-wing-v1.mjs';
import {walkable,terrainElevation} from '../corridor/layout-garden-study.mjs';
import {movedStreetLampClear} from '../corridor/street-lantern-placement-v1.mjs';

const actualAngles={chamberCourt:-Math.PI/2,screen:Math.PI};
const routeGuards=[];
for(const gate of shinWing.gates) {
 if(!gate.guardSide||!postKit(gate)) continue;
 for(const side of gate.pair?[-1,1]:[1]){
  const a=actualAngles[gate.id]??(gate.axis==='x'?Math.PI/2:0);
  const x=gate.x+Math.cos(a)*side*1.93+Math.sin(a)*gate.guardSide*.78;
  const z=gate.z-Math.sin(a)*side*1.93+Math.cos(a)*gate.guardSide*.78;
  const [u,v]=guardPostPosition(gate.id,side,x,z);
  assert(walkable(u,v,false),'unsupported guard: '+gate.id);
  assert(movedStreetLampClear(u,v,false),'guard on lamp: '+gate.id);
  assert(escortProject(u,v).distance>=GUARD_DISTANCE+.40,'guard occupies path: '+gate.id);
  const court=shinWing.court;
  assert(!(u>court.x0+.10&&u<court.x1-.10&&v>court.z0+.10&&v<court.z1-.10),'guard inside junior courtyard: '+gate.id);
  routeGuards.push([u,terrainElevation(u,v,false),v]);
 }
}
const chamber=imperialWing.courts.find(c=>c.id==='chamberCourt');
const [x,z]=guardPostPosition('chamberCourt',1,67.44,-15.51);
assert(x>chamber.bounds.x0+.50&&z>-20&&z<-19);
assert(chamber.lamps.every(([u,v])=>Math.hypot(u-x,v-z)>GUARD_DISTANCE));
const clear=makeGuardClearance(routeGuards,terrainElevation);
for(let s=0;s<escortLength;s+=.07){
 const p=escortPoint(s);
 assert(clear(p.x,p.z,false),'guard collision stalls escort at metre '+s.toFixed(2));
}
console.log(routeGuards.length,'escort guard posts retained; 5,559 route positions clear');
