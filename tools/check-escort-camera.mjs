import assert from 'node:assert/strict';
import {escortHeading,escortLength,approachEscortCamera} from '../corridor/escort-route-v1.mjs';
const angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
for(const fps of [20,30,60,120]){
 const dt=1/fps;let yaw=0,angular=0,maxDelta=0,maxRate=0;
 for(let s=0;s<escortLength;s+=4.65*dt){
  const before=yaw;
  ({yaw,angular}=approachEscortCamera(yaw,angular,escortHeading(s),dt));
  maxDelta=Math.max(maxDelta,Math.abs(angle(yaw,before)));
  maxRate=Math.max(maxRate,Math.abs(angular));
  assert(Number.isFinite(yaw)&&Number.isFinite(angular));
 }
 assert(maxDelta<=1.44*dt+1e-8);
 assert(maxRate<=1.44+1e-8);
 for(let j=0;j<4*fps;j++)({yaw,angular}=approachEscortCamera(yaw,angular,escortHeading(escortLength),dt));
 assert(Math.abs(angle(yaw,escortHeading(escortLength)))<.03&&Math.abs(angular)<.12);
}
const cross=approachEscortCamera(3.13,0,-3.13,.05);
assert(angle(cross.yaw,3.13)>0&&angle(cross.yaw,3.13)<.016);
const midway=escortHeading(19.2);
assert(midway<-.25&&midway>-1.4);
console.log('upcoming turn is anticipated; yaw stays speed-bounded at 20–120 fps and crosses angle wrap');
