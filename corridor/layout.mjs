import {patrolHeight,onStairs} from './patrol-v1.mjs';
import {groundsAt,groundsElevation} from './grounds-v1.mjs';
import {yardAt,courtyardElevation,innerYard} from './courtyard-v1.mjs';
import {residenceAt,residencePlan} from './residence-v1.mjs';
import {northResidence,northResidenceAt} from './north-residence-v1.mjs';
import {gardenPlan,gardenAt,chamberBridgeHeight} from './garden-v1.mjs';
import {eastGardenAt,eastGardenElevation} from './east-garden-v1.mjs';
import {sideGalleryPlan,sideGalleryAt} from './side-gallery-v1.mjs';
import {imperialAt} from './imperial-wing-v1.mjs';
import {shinWingAt} from './shin-wing-v1.mjs';
// Fixed palace coordinates in metres (Y up). The yard and its lawn meet the gallery without a scene change.
export const palace={
  rooms:{
    cabinet:{id:'cabinet',label:'Кабинет императора',anchor:[0,0,9.3]},
    gallery:{id:'gallery',label:'Дворцовая галерея',walkable:[
      {id:'northWing',x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},
      {id:'eastTurn',x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1},
    ]},
    courtyard:{id:'courtyard',label:'Внутренний двор',anchor:[10.3,0,-12.95]},
    eastPassage:{id:'eastPassage',label:'Восточный проход',entry:residencePlan.entries.fromYard},
    residence:{id:'residence',label:'Первый жилой двор',entry:residencePlan.entries.toCourt},
    privateCourt:{id:'privateCourt',label:'Северный двор при покоях',entry:northResidence.entry},
    garden:{id:'garden',label:'Сад при покоях',entry:gardenPlan.entry,accessFrom:'privateCourt'},
    eastGarden:{id:'eastGarden',label:'Восточный сад',entry:gardenPlan.eastGate,accessFrom:'garden'},
    sideGallery:{id:'sideGallery',label:'Боковая галерея',entry:sideGalleryPlan.entry,accessFrom:'eastGarden'},
  },
  portals:{
    cabinetDoor:{id:'cabinetDoor',between:['cabinet','gallery'],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:'../?cabinet=1&from=corridor'},
    courtyardGate:{id:'courtyardGate',between:['gallery','courtyard'],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},
    eastGate:{id:'eastGate',between:['courtyard','eastPassage'],at:[innerYard.exits.east.x,0,innerYard.exits.east.z],facing:[1,0]},
    residenceGate:{id:'residenceGate',between:['eastPassage','residence'],at:[residencePlan.entries.toCourt.x,0,residencePlan.entries.toCourt.z],facing:[1,0]},
    northResidenceGate:{id:'northResidenceGate',between:['residence','privateCourt'],at:[northResidence.entry.x,0,northResidence.entry.z],facing:[0,-1]},
    gardenGate:{id:'gardenGate',between:['privateCourt','garden'],at:[gardenPlan.entry.x,0,gardenPlan.entry.z],facing:[0,-1]},
    eastGardenGate:{id:'eastGardenGate',between:['garden','eastGarden'],at:[gardenPlan.eastGate.x,0,gardenPlan.eastGate.z],facing:[1,0]},
    sideGalleryGate:{id:'sideGalleryGate',between:['eastGarden','sideGallery'],at:[sideGalleryPlan.entry.x,0,sideGalleryPlan.entry.z],facing:[1,0]}
  },
  route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}
};
const contains=({x0,x1,z0,z1},x,z)=>x>=x0&&x<=x1&&z>=z0&&z<=z1;
export const courtyardAt=yardAt;
export {courtyardElevation,residenceAt,northResidenceAt,gardenAt,eastGardenAt,sideGalleryAt,imperialAt,shinWingAt};
export const terrainElevation=(x,z,layer)=>courtyardElevation(x,z)+eastGardenElevation(x,z)+chamberBridgeHeight(x,z)+groundsElevation(x,z,layer);
export function walkable(x,z,layer){
 if(layer===true)return patrolHeight(x,z)!==null;
 if(layer===false&&onStairs(x,z)&&(patrolHeight(x,z)??0)>.19)return false;
 return !!shinWingAt(x,z)||!!imperialAt(x,z)||!!sideGalleryAt(x,z)||!!eastGardenAt(x,z)||!!gardenAt(x,z)||!!northResidenceAt(x,z)||!!residenceAt(x,z)||!!courtyardAt(x,z)||palace.rooms.gallery.walkable.some(a=>contains(a,x,z))||!!groundsAt(x,z,true,layer);
}
// Movement on each axis picks a layer using the staircase entrances, not
// the position alone. Low gate passages and the raised crest can overlap.
export function step(x,z,dx,dz,allow=()=>true,upper=false,occupy=()=>true){
 function move(a,b){
  const at=patrolHeight(a,b),old=upper?patrolHeight(x,z):null;
  if(upper){
   if(at!==null&&Math.abs(at-(old??0))<.21){if(occupy(a,b,true,x,z,upper)){x=a;z=b;}return;}
   if((old??0)>.19)return;
  }
  if(at!==null&&at<.19&&onStairs(a,b)){if(occupy(a,b,true,x,z,upper)){x=a;z=b;upper=true;}return;}
  if(walkable(a,b,false)&&allow(a,b)&&occupy(a,b,false,x,z,upper)){x=a;z=b;upper=false;}
 }
 move(x+dx,z);move(x,z+dz);
 return [x,z,upper];
}
