import {strict as assert} from 'node:assert';
import {siteStaff,STAFF_PINS} from '../corridor/palace-staff-sites-v1.mjs';
import {PALACE_STAFF_RANK,STAFF_YAW_VIEWS,staffDirections,staffCourtesy,approachStaff,staffPose} from '../corridor/staff-etiquette-v1.mjs';
import {escortProject} from '../corridor/escort-route-v1.mjs';
import {terrainElevation,walkable} from '../corridor/layout.mjs';
import {grounds} from '../corridor/grounds-v1.mjs';
import {courtIslandClear} from '../corridor/court-islands-v1.mjs';

assert.equal(STAFF_YAW_VIEWS,32);
assert.equal(new Set(Array.from({length:32},(_,i)=>staffDirections(i*Math.PI/16,0).frame)).size,32);
for(let i=0;i<320;i++){
 const f=staffDirections(i*Math.PI/160,0);
 assert.equal(f.a,f.b);assert.equal(f.t,0);
}
const step=Math.PI/16;
assert.equal(staffDirections(step*.51,0,0).frame,0); // preserve outline near a boundary
assert.equal(staffDirections(step*.60,0,0).frame,1);
const rank=PALACE_STAFF_RANK.JUNIOR;
for(const role of ['maid','attendant','worker','guard']){
 const p=staffPose(0),call=(distance,t,seen=true)=>approachStaff(p,{dt:.06,t,distance,playerBearing:1.55,rank,role,seen});
 assert(!call(5,1000).event);
 const greet=call(2.4,1100);assert(greet.event&&greet.engaged&&greet.yaw>0);
 const lower=call(2.45,1720);assert(!lower.event);
 assert(lower.nod<=.042);
 if(role==='guard'){assert.equal(lower.nod,0);assert(lower.yaw<.73);}
 else assert(lower.nod>.012);
 assert(!call(2.4,2100,false).engaged);
 assert(!call(2.4,2700).event);
 assert(!call(5,13900).engaged);
 assert(call(2.4,14000).event);
}
assert(staffCourtesy(rank,'maid').depth<staffCourtesy(PALACE_STAFF_RANK.SENIOR,'maid').depth);
assert(staffCourtesy(PALACE_STAFF_RANK.SENIOR,'maid').depth<staffCourtesy(PALACE_STAFF_RANK.EMPRESS,'maid').depth);
const list=siteStaff((x,z)=>walkable(x,z,false)&&courtIslandClear(x,z)&&Math.abs(terrainElevation(x,z,false))<.37,grounds.gates);
assert(list.length>35);
for(const a of list)assert(escortProject(a.x,a.z).distance>=1.88);
assert(list.every(a=>a.role!=='worker'||!grounds.ladies.some(({b})=>a.x>b.x0&&a.x<b.x1&&a.z>b.z0&&a.z<b.z1)));
console.log(list.length,'validated posts out of',STAFF_PINS.length,'pins; 32 headings; restrained rank-aware greetings; cooldown and guard limits OK');
