import {localStreetLamps} from './street-lantern-placement-v1.mjs';
// Courtyard garden beside the northern apartments, not the whole Imperial Garden.
export const chamberBridge={x0:46.17,x1:55.31,z0:-62.48,z1:-60.66};
const onChamberBridge=(x,z)=>x>=chamberBridge.x0&&x<=chamberBridge.x1&&z>=chamberBridge.z0&&z<=chamberBridge.z1;
export const chamberBridgeHeight=(x,z)=>onChamberBridge(x,z)
  ? .81*Math.sin(Math.PI*(x-chamberBridge.x0)/(chamberBridge.x1-chamberBridge.x0))**2:0;
const hub={x:60.39,z:-61.95,r:1.88};
// The pond arcade matches the angle and sightline of the lunch walk artwork.
export const pondArcade={x:54.56,z:-55.59,a:55.46,b:-60.12,half:1.28};
const l=Math.hypot(pondArcade.a-pondArcade.x,pondArcade.b-pondArcade.z);
const dx=(pondArcade.a-pondArcade.x)/l,dz=(pondArcade.b-pondArcade.z)/l;
export const arcadePoint=(u,v)=>[pondArcade.x+dx*u-dz*v,pondArcade.z+dz*u+dx*v];
export const arcadeLength=l;
export const arcadePosts=[.08,l*.5,l-.08].flatMap(u=>[-1,1].map(side=>{
 const [x,z]=arcadePoint(u,side*pondArcade.half);return {x,z,r:.29};
}));
export const gardenPlan=Object.freeze({
 approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],
 bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},
 pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},
 pathHalfWidth:.88,
 paths:[
  [[54.34,-51.40],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],
  [[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],
  [[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],
  [[55.31,-63.9],[57.64,-65.37],[60.40,-66.43],[62.62,-66.62],[64.46,-66.52]]
 ],
 trees:[
  {x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},
  {x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},
  {x:58.32,z:-69.39,r:.48,variant:4}
 ],
 rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.40,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],
 lamps:localStreetLamps([[56.05,-52.42],[51.54,-55.89],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32],[45.52,-59.81],[53.16,-60.65],[51.85,-65.73],[46.11,-66.73]]),
 pavilion:{...hub,columns:Array.from({length:6},(_,i)=>[hub.x+Math.cos(i*Math.PI/3+Math.PI/6)*hub.r,hub.z+Math.sin(i*Math.PI/3+Math.PI/6)*hub.r])},
 entry:{x:54.34,z:-44.46},
 northGate:{x:54.34,z:-71.65,label:'Дальние садовые ворота',open:true,next:'upperWest'},
 eastGate:{x:64.64,z:-66.52,label:'Ворота в соседний сад',open:true,next:'eastGarden'}
});
export function distanceToRun(x,z,run){
 let d=Infinity;
 for(let i=1;i<run.length;i++){
  const [a,b]=run[i-1],[u,v]=run[i],dx=u-a,dz=v-b;
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
  d=Math.min(d,Math.hypot(x-a-dx*t,z-b-dz*t));
 }
 return d;
}
export function gardenAt(x,z){
 const inside=(a)=>x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1;
 const r=gardenPlan;
 if(!inside(r.bounds))return r.approach.some(inside)?{id:'gardenPassage',surface:'stone'}:null;
 if(z>-51.97&&(x<53.05||x>55.64))return null;
 const p=r.pond;
 if(onChamberBridge(x,z))return z>chamberBridge.z0+.10&&z<chamberBridge.z1-.10
   ?{id:'garden',surface:'bridge'}:null;
 if(chamberBridgeHeight(x,Math.max(chamberBridge.z0,Math.min(chamberBridge.z1,z)))>.21&&
    z>chamberBridge.z0-.16&&z<chamberBridge.z1+.16)return null;
 if(Math.hypot((x-p.x)/(p.rx+.18),(z-p.z)/(p.rz+.18))<1)return null;
 if([...r.trees,...r.rocks,...arcadePosts].some(t=>Math.hypot(x-t.x,z-t.z)<t.r)||r.lamps.some(([px,pz])=>Math.hypot(x-px,z-pz)<.27)||r.pavilion.columns.some(([px,pz])=>Math.hypot(x-px,z-pz)<.31))return null;
 if(Math.hypot(x-hub.x,z-hub.z)<2.33)return {id:'gardenPavilion',surface:'stone'};
 return {id:'garden',surface:r.paths.some(a=>distanceToRun(x,z,a)<=r.pathHalfWidth)?'stone':'grass'};
}
