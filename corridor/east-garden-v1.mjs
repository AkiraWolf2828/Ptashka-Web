import {localStreetLamps} from './street-lantern-placement-v1.mjs';
import {gardenPlan,distanceToRun} from './garden-v1.mjs';

// A small eastward wing of the residential garden. Metres, north is negative Z.
const gate=gardenPlan.eastGate;
export const eastGardenPlan=Object.freeze({
 approach:{x0:64.39,x1:68.35,z0:gate.z-1.11,z1:gate.z+1.11},
 bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},
 water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.60},
 bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},
 pathHalfWidth:.86,
 paths:[
  [[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],
  [[79.47,-66.52],[82.57,-66.52],[85.05,-65.70],[89.32,-65.70]],
  [[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]
 ],
 trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],
 rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],
 lamps:localStreetLamps([[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]]),
 eastGate:{x:89.50,z:-65.70,open:true,label:'Ворота к боковой галерее'}
});
const rect=(a,x,z)=>x>=a.x0&&x<=a.x1&&z>=a.z0&&z<=a.z1;
export function eastGardenAt(x,z){
 const p=eastGardenPlan,b=p.bridge;
 if(!rect(p.bounds,x,z))return rect(p.approach,x,z)?{id:'eastGardenPassage',surface:'stone'}:null;
 if(x<p.bounds.x0+.45&&!rect(p.approach,p.approach.x1,z))return null;
 if(rect(b,x,z))return {id:'eastGarden',surface:'bridge'};
 const w=p.water;
 if(rect({x0:w.x0-.18,x1:w.x1+.18,z0:w.z0-.18,z1:w.z1+.18},x,z))return null;
 if(p.trees.concat(p.rocks).some(t=>Math.hypot(x-t.x,z-t.z)<t.r)||p.lamps.some(([a,c])=>Math.hypot(x-a,z-c)<.27))return null;
 return {id:'eastGarden',surface:p.paths.some(a=>distanceToRun(x,z,a)<=p.pathHalfWidth)?'stone':'grass'};
}
export function eastGardenElevation(x,z){
 const b=eastGardenPlan.bridge;
 if(!rect(b,x,z))return 0;
 const t=(x-b.x0)/(b.x1-b.x0);
 return Math.sin(Math.PI*t)**2*b.height;
}
