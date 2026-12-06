import assert from 'node:assert/strict';
import {ESCORT_PATH,ESCORT_STEPS,escortLength,escortPoint,escortProject,escortLead,escortStops,acceptEscortLine,readEscort,spawnEscort} from '../corridor/escort-route-v1.mjs';
import {palace,walkable,step} from '../corridor/layout-garden-study.mjs';
import {shinWing,approachGate,gateMotion} from '../corridor/shin-wing-v1.mjs';
import {movedStreetLampClear} from '../corridor/street-lantern-placement-v1.mjs';
import {doorAccess} from '../corridor/door-access-v1.mjs';
const clear=(x,z)=>walkable(x,z,false)&&movedStreetLampClear(x,z,false);
assert.deepEqual(ESCORT_PATH[0],[palace.route.spawn.x,palace.route.spawn.z]);
const last=ESCORT_PATH.at(-1),room=shinWing.gates.find(g=>g.id==='shinRoom');
assert(last[0]===room.x&&last[1]>room.z+.11&&last[1]<room.z+1.86);
for(let s=0;s<escortLength;s+=.07){
 const p=escortPoint(s);
 assert(clear(p.x,p.z),[s,p]);
 const q=escortProject(p.x,p.z,s-5,s+5);
 assert(q.distance<1e-7&&Math.abs(q.s-s)<1e-7);
}
let row=spawnEscort(),x=ESCORT_PATH[0][0],z=ESCORT_PATH[0][1],vx=0,vz=0,start=0;
const gates=shinWing.gates.filter(o=>!o.portal&&o.id!=='cabinet').map(g=>({g,t:0}));
const arrive=()=>{assert.equal(row.waiting,true);row=acceptEscortLine(row);start++;vx=vz=0;};
arrive();
for(let frame=0;frame<60*155&&!row.done;frame++){
 const dt=1/60,target=escortStops[row.next],p=escortProject(x,z,row.s-12,Math.min(target,row.s+3.1));
 const q=escortPoint(Math.min(target,p.s+.47,row.s+.36)),dx=q.x-x,dz=q.z-z,pace=Math.min(4.65/Math.max(.35,Math.hypot(dx,dz)),8);
 for(const d of gates)d.t=gateMotion(d.t,approachGate(x,z,d.g,d.t>0).near,dt);
 const alpha=1-Math.exp(-dt/.085);vx+=(dx*pace-vx)*alpha;vz+=(dz*pace-vz)*alpha;
 [x,z]=step(x,z,vx*dt,vz*dt,(u,v)=>clear(u,v)&&gates.every(({g,t})=>approachGate(u,v,g).clear||t>=.78),false);
 row=escortLead(row,x,z,dt);
 if((frame%178)===0)row=readEscort(JSON.parse(JSON.stringify(row)));
 if(row.waiting)arrive();
}
assert(row.done,[row,x,z]);
assert.equal(start,ESCORT_STEPS.length);
assert.equal(doorAccess({...room,connected:true,requires:[]},null),'portal');
assert(Math.cos(escortPoint(escortLength).yaw)>.25);
console.log(Math.round(escortLength),'metres, five story stops, no collisions, room and saved position verified');
