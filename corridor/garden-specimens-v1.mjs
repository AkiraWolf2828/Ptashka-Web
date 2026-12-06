import {chooseHighTrees} from './garden-high-canopy-v1.mjs';
import {imperialPlantPlan,inImperialGarden,GARDEN_BOUNDS,pathClearance} from './imperial-garden-plan-v1.mjs';
const APPROVED_PLANTS=[
 ['pine',87.5,-316.3,4.35,2],['pine',69.7,-317.8,4.05,3],
 ['cypress',83.9,-319.1,5.43,8],['cypress',91.0,-358.0,5.62,21],['cypress',130.55,-334.0,5.63,23],
 ['magnolia',91.55,-316.85,4.33,9],['magnolia',118.3,-316.8,4.4,21],
 ['crabapple',101.85,-317.0,4.62,14],['crabapple',105.79,-318.2,3.83,33],
 ['sophora',110.9,-314.93,5.06,22],['sophora',126.2,-322.72,5.1,31],
 ['ginkgo',106.03,-313.0,5.28,23],['ginkgo',121.91,-320.0,5.6,25],
 ['bamboo',115.7,-318.9,3.55,27],['bamboo',120.3,-319.0,3.45,22],['bamboo',90.4,-319.9,3.39,29],
 ['peony',95.38,-315.42,.96,31],['peony',96.27,-315.73,.80,34],['peony',99.63,-315.93,.85,37],
 ['peony',98.91,-315.77,.82,43],['peony',90.15,-315.85,.88,46],['peony',101.45,-315.87,.88,49],
 ['peony',112.24,-317.08,.90,51],['peony',113.10,-317.19,.88,54],
 ['peony',89.65,-319.37,.79,61],['peony',97.05,-318.77,.89,65],
 // One new broad-crowned specimen of each species on the east lawn.
 ['pine',145.3,-314.0,4.78,36,1.31],['cypress',146.1,-298.15,5.67,82,1.29],
 ['sophora',176.8,-314.4,5.37,44,1.30],['magnolia',198.0,-315.55,4.65,79,1.28],
 ['crabapple',193.45,-298.8,4.88,51,1.26],['ginkgo',204.0,-303.90,5.80,62,1.27]
];
export const GARDEN_PLANTS=imperialPlantPlan(APPROVED_PLANTS);
export const GARDEN_HIGH_CANOPY=chooseHighTrees(GARDEN_PLANTS,GARDEN_BOUNDS,pathClearance);
export const highCanopyReport=()=>{
 const zones={},species={};let min=Infinity,max=0;
 for(const {band,kind,height} of GARDEN_HIGH_CANOPY.values()){
  zones[band]=(zones[band]??0)+1;species[kind]=(species[kind]??0)+1;
  min=Math.min(min,height);max=Math.max(max,height);
 }
 return {count:GARDEN_HIGH_CANOPY.size,zones,species,min:+min.toFixed(1),max:+max.toFixed(1)};
};

const cell=(x,z)=>Math.floor(x/8)+':'+Math.floor(z/8);
const stems=new Map();
for(const row of GARDEN_PLANTS){
 const [kind,x,z,h,s,spread=1]=row;
 const high=GARDEN_HIGH_CANOPY.get(row);
 if(kind==='peony')continue;
 const key=cell(x,z),r=kind==='bamboo'?.31:kind==='sophora'?.55*spread:.37*spread;
 if(!stems.has(key))stems.set(key,[]);
 stems.get(key).push([x,z,high?.stemRadius??r]);
}
export function gardenTreeClear(x,z){
 if(!inImperialGarden(x,z))return true;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
  const group=stems.get(cell(x+a*8,z+b*8));if(!group)continue;
  if(group.some(([u,v,r])=>(x-u)**2+(z-v)**2<=r*r))return false;
 }
 return true;
}
