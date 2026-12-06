import {localStreetLamps} from './street-lantern-placement-v1.mjs';
// Fields are in scene metres (x east, z south). No teleport or extra scene.
export const residencePlan=Object.freeze({
 approach:[
  {id:'eastThroat',x0:34.40,x1:38.1,z0:-14.27,z1:-11.63},
  {id:'frontRun',x0:37.92,x1:42.40,z0:-14.62,z1:-11.37},
  {id:'turnRun',x0:39.08,x1:42.40,z0:-18.99,z1:-11.37},
  {id:'backRun',x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},
  {id:'courtThroat',x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}
 ],
 bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},
 lawns:[
  {x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},
  {x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},
  {x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},
  {x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}
 ],
 paths:[
  {x0:44.70,x1:61.64,z0:-18.96,z1:-15.88},
  {x0:53.38,x1:55.30,z0:-24.64,z1:-10.06},
  {x0:45.19,x1:46.25,z0:-24.06,z1:-10.70},
  {x0:60.70,x1:61.44,z0:-24.06,z1:-10.70}
 ],
 trees:[
  {x:48.57,z:-22.11,r:.45,variant:2},
  {x:57.47,z:-21.22,r:.44,variant:1},
  {x:50.95,z:-12.61,r:.43,variant:3}
 ],
 posts:localStreetLamps([[46.56,-19.10],[49.82,-15.58],[55.83,-19.10],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]]),
 entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},
 exits:{east:{x:61.62,z:-17.44,label:'Ворота жилого крыла',next:'chamberSouth',open:true},
        north:{x:54.34,z:-24.78,label:'Северный двор при покоях',next:'privateCourt',open:true},
        south:{x:54.34,z:-9.91,label:'Галерея к южному двору',next:'southLink',open:true}}
});
export function residenceAt(x,z){
 const inside=(a)=>x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1;
 const r=residencePlan;
 if(inside(r.bounds)){
   if(x<45.15&&(z<-18.83||z>-16.06))return null;
   if(r.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r)||r.posts.some(([px,pz])=>Math.hypot(x-px,z-pz)<.27))return null;
   return {id:'residence',surface:r.lawns.some(inside)?'grass':'stone'};
 }
 if(r.approach.some(inside))return {id:'eastPassage',surface:'stone'};
 return null;
}
