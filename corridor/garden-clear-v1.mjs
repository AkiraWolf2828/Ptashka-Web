import {GAZEBO,SUMMER_GAZEBO,PAVILION,BENCHES,inImperialGarden,rockBlocks} from './imperial-garden-plan-v1.mjs';
const TAU=Math.PI*2;
export function gardenClear(x,z){
 if(!inImperialGarden(x,z))return true;
 if(BENCHES.some(([a,b,r])=>{const c=Math.cos(r),s=Math.sin(r),u=x-a,v=z-b;return Math.abs(u*c-v*s)<1.30&&Math.abs(u*s+v*c)<.43;}))return false;
 if(rockBlocks(x,z))return false;
 for(const {x:a,z:b,n,r,yaw,big} of [PAVILION,GAZEBO,SUMMER_GAZEBO]){
  if(Math.hypot(x-a,z-b)>r+.35)continue;
  const rad=r*(big?.73:.76);
  for(let i=0;i<n;i++){const t=yaw+i*TAU/n;if(Math.hypot(x-a-rad*Math.cos(t),z-b-rad*Math.sin(t))<.31)return false;}
 }
 return true;
}
