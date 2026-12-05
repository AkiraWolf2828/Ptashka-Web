import {makeGardenVariety,GARDEN_PLANTS} from './garden-variety-v1.mjs';
import {composeImperialGarden} from './imperial-garden-finish-v1.mjs';

export function mountLiveGarden(scene,finish,main,options){
 const report=composeImperialGarden({...options,scene,finish,stand:GARDEN_PLANTS});
 main.dataset.gardenFinish=JSON.stringify(report);
 return makeGardenVariety(scene,finish,main,options.stream);
}
