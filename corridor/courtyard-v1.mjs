import {localStreetLamps} from './street-lantern-placement-v1.mjs';
// Courtyard phase 1. Coordinates are in the same scene/metres as the gallery.
// Buildings are exterior shells; no story interactions or room interiors.
export const innerYard=Object.freeze({
 bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.90},
 pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},
 bridges:[
  {id:'mainBridge',x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}
 ],
 lawns:[
  {id:'oldLawn',x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},
  {id:'westSouthLawn',x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},
  {id:'eastNorthLawn',x0:25.48,x1:33.91,z0:-20.39,z1:-15.0},
  {id:'eastSouthLawn',x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}
 ],
 paths:[
  {id:'axial',x0:10.10,x1:34.68,z0:-14.27,z1:-11.63},
  {id:'westWaterside',x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},
  {id:'eastWaterside',x0:23.81,x1:25.70,z0:-20.52,z1:-5.47},
  {id:'northLoop',x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},
  {id:'southLoop',x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},
  {id:'southGate',x0:25.84,x1:28.0,z0:-5.64,z1:-4.68}
 ],
 trees:[
  {x:13.33,z:-17.87,r:.43,variant:1},
  {x:13.87,z:-8.55,r:.44,variant:2},
  {x:28.35,z:-18.64,r:.43,variant:3},
  {x:31.60,z:-17.42,r:.37,variant:0},
  {x:31.51,z:-7.89,r:.44,variant:4}
 ],
 posts:localStreetLamps([[11.2,-14.64],[12.15,-11.19],[16.29,-14.70],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]]),
 exits:{
  east:{x:34.74,z:-12.95,label:'Ворота к жилому крылу',next:'eastPassage',open:true},
  south:{x:26.92,z:-4.96,label:'Южный проход',next:'southPassage',open:true},
  north:{x:18.25,z:-21.14,label:'Северная галерея двора',next:'readingPassage',open:true}
 }
});

export const inRect=(a,x,z)=>x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1;
const waterClearance={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34};
const yardSpurs={id:'entrySpur',x0:10.07,x1:11.0,z0:-14.80,z1:-11.1};
export function yardAt(x,z){
 if(!inRect(innerYard.bounds,x,z)&&!inRect(yardSpurs,x,z))return null;
 if(x<10.58&&!inRect(yardSpurs,x,z))return null;
 if(innerYard.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r))return null;
 if(innerYard.posts.some(([px,pz])=>Math.hypot(x-px,z-pz)<.27))return null;
 const bridge=innerYard.bridges.find(a=>inRect(a,x,z));
 if(bridge)return {id:bridge.id,surface:'bridge'};
 if(inRect(waterClearance,x,z))return null;
 const lawn=innerYard.lawns.find(a=>inRect(a,x,z));
 if(lawn)return {id:lawn.id,surface:'grass'};
 return {id:'courtyardStone',surface:'stone'};
}
export function courtyardElevation(x,z){
 const b=innerYard.bridges.find(a=>inRect(a,x,z));
 if(!b)return 0;
 const t=(x-b.x0)/(b.x1-b.x0);
 return b.crest*Math.sin(Math.PI*t)**2;
}
