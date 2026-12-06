import {localStreetLamps} from './street-lantern-placement-v1.mjs';
// North wing continuation. Same scene coordinates as residence-v1.mjs.
export const northResidence=Object.freeze({
 approach:[
  {x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},
  {x0:52.98,x1:55.70,z0:-31.73,z1:-26.55}
 ],
 bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},
 lawns:[
  {x0:47.55,x1:52.91,z0:-42.26,z1:-37.70},
  {x0:55.85,x1:61.58,z0:-42.26,z1:-37.70},
  {x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},
  {x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}
 ],
 paths:[
  {x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},
  {x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},
  {x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},
  {x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},
  {x0:46.20,x1:62.75,z0:-44.27,z1:-42.41}
 ],
 trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],
 arcade:Array.from({length:6},(_,i)=>-42.55+i*1.96).filter(z=>Math.abs(z+36.73)>1.5),
 posts:localStreetLamps([[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.90,-37.42],[51.93,-42.46],[56.72,-42.44]]),
 entry:{x:54.34,z:-24.79},
 northGate:{x:54.34,z:-44.46,label:'Ворота к садовому проходу',open:true,next:'gardenPassage'},
 eastGate:{x:63.24,z:-36.73,label:'Ворота к соседним покоям',open:true,next:'chamberNorth'},
 westGate:{x:45.8,z:-36.73,label:'Галерея к читальне',open:true,next:'archiveLink'}
});
export function northResidenceAt(x,z){
 const inside=(a)=>x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1;
 const r=northResidence;
 if(inside(r.bounds)){
   if(z>-31.52&&(x<53.04||x>55.64))return null;
   if(r.arcade.some(t=>Math.hypot(x-46.1,z-t)<.31||Math.hypot(x-47.24,z-t)<.31))return null;
   if(r.posts.some(([px,pz])=>Math.hypot(x-px,z-pz)<.27)||r.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r))return null;
   return {id:'privateCourt',surface:r.lawns.some(inside)?'grass':'stone'};
 }
 if(r.approach.some(inside))return {id:'northPassage',surface:'stone'};
 return null;
}
