import {eastGardenPlan} from './east-garden-v1.mjs';

// Garden threshold, sheltered turn, and upper run share the same metre grid.
const entry=eastGardenPlan.eastGate;
const west=94.46,east=97.42,north=-82.52,south=-64.22,center=(west+east)/2;
export const sideGalleryPlan=Object.freeze({
 entry,
 arms:[
  {x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},
  {x0:94.42,x1:97.22,z0:north+.12,z1:south-.12}
 ],
 frame:{west,east,north,south,center,neckNorth:-67.15,neckSouth:-64.25},
 bays:[-80.83,-78.30,-75.77,-73.24,-70.71,-68.18],
 lanterns:[-80.12,-76.24,-72.38,-68.55],
 path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],
 end:{x:center,z:north,open:true,label:'Ворота в дальний садовый двор'}
});
export function sideGalleryAt(x,z){
 const p=sideGalleryPlan;
 if(!p.arms.some(a=>x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1))return null;
 // Leave room between the opened door leaves where the garden meets the covered floor.
 if(x<p.entry.x+.5&&Math.abs(z-p.entry.z)>1.11)return null;
 return {id:'sideGallery',surface:'stone'};
}
