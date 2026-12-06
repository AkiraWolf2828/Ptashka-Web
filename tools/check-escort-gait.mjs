import assert from 'node:assert/strict';
import {createEscortGait,ESCORT_STRIDE,escortFoot} from '../corridor/escort-gait-v1.mjs';
let lifted=new Set(), plantedMin=2;
for(let i=0;i<200;i++){
 const phase=i/200,feet=[escortFoot(phase,-1),escortFoot(phase,1)];
 plantedMin=Math.min(plantedMin,feet.filter(f=>f.planted).length);
 if(feet[0].lift>.06)lifted.add(-1);
 if(feet[1].lift>.06)lifted.add(1);
 assert(feet.every(f=>f.lift>=0&&f.lift<=.094));
}
assert.deepEqual([...lifted].sort(),[-1,1]);
assert.equal(plantedMin,1);
const epsilon=1e-4,a=escortFoot(.12,-1),b=escortFoot(.12+epsilon,-1);
assert(Math.abs((b.forward-a.forward)+ESCORT_STRIDE*epsilon)<1e-8,'stance foot stays fixed in world coordinates');
const gait=createEscortGait();
assert.equal(gait.tick(0,1/60,true).walking,false);
let last=gait.tick(.026,1/60,true);
assert(last.walking);
for(let i=0;i<30;i++)last=gait.tick(0,1/60,true);
assert.equal(last.walking,false);
assert.equal(gait.tick(.04,1/60,false).feet.length,0);
console.log('Alternating foot plants, bounded lift, distance-based cadence, standing without root bob');
