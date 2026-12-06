import {createEscortRoute} from './escort-route-v1.mjs';
import {createEscortVista} from './escort-sights-v1.mjs';
// Use the paved north aisle and the existing garden gate; the eastern
// flowerbed is walkable in free exploration, but never part of this escort.
const approach=[
 [254.48,-105.65],[249.34,-105.65],[249.34,-101.12],[259.8,-101.12],
 [274,-101.12],[274,-120.0],[274,-124]
];
const street=[
 [292,-188.9],[291,-190.5],[282,-190.5],[263.1,-190.5],[262,-191.5],
 [262,-197.6],[262,-200.0],[262,-203.62]
];
const oldCrossing=[
 [278.2,-124],[279.9,-125.05],[282.28,-125.05],[283.78,-124],[291,-124],[292,-125]
];
const gardenCrossing=[
 [276.6,-125.9],[277.16,-127],[277.16,-130],[277.65,-131.2],[285,-131.2],
 [289.54,-131.2],[289.54,-140.5],[292,-140.5]
];
export const MORNING_ROUTE_REVISION=2;
export const morningPath=Object.freeze([...approach,...gardenCrossing,...street]);
export const morningSteps=Object.freeze([
 {at:0,place:'У покоев Шин Хе',title:'Куда вы направляетесь, госпожа?',speaker:'Минь Минь',
  line:'Доброе утро, госпожа. Куда вы хотите пойти?',
  reply:'Шин Хе: Проводи меня, пожалуйста, в покои старшей жены. Я должна выразить ей своё почтение.',action:'Пойти за Минь Минь'},
 {at:5,place:'Двор сопровождения',title:'Дорога к восточным дворцам',speaker:'Минь Минь',
  line:'Обойдём цветник по дорожке, госпожа. Садовый переход выведет нас на Длинную восточную улицу.',action:'Идти дальше'},
 {at:morningPath.length-7,place:'У Чэнцянь-гуна',title:'Ворота Чэнцянь-гуна',speaker:'Минь Минь',
  line:'Нам сюда, госпожа. Зал старшей жены за внутренним садом.',action:'Войти во двор'},
 {at:morningPath.length-1,place:'У южных дверей зала',title:'У дверей церемониального зала',speaker:'Минь Минь',
  line:'Мы пришли, госпожа. Дальше вы войдёте сами, а я подожду здесь.',reply:'Шин Хе: Благодарю, Минь Минь.',action:'К дверям зала'}
]);
export const morningEscort=createEscortRoute(morningPath,morningSteps);
export const morningLook=createEscortVista([
 {id:'morning-waiting-court',s:morningEscort.escortProject(274,-116.5).s,look:[281,-126.8],pitch:-.04,line:'Утром здесь тише, чем на самой улице, госпожа.'},
 {id:'morning-pond',s:morningEscort.escortProject(262,-199.7).s,look:[250,-200.45],pitch:-.10,line:'За этим прудом уже видны двери зала.'}
]);

const previous=createEscortRoute([...approach,...oldCrossing,...street],morningSteps.map((step,i)=>({...step,at:[0,5,14,20][i]})));
export function restoreMorningEscort(raw,spot){
 if(raw?.routeRevision===MORNING_ROUTE_REVISION)return {row:morningEscort.readEscort(raw),auto:raw.auto===true};
 const row=previous.readEscort(raw);
 if(!row)return {row:null,auto:false};
 const route=morningEscort;
 if(row.done||row.waiting)return {row:{...row,s:row.done?route.escortLength:route.escortStops[row.next]},auto:raw.auto===true};
 const lo=route.escortStops[Math.max(0,row.next-1)],hi=route.escortStops[row.next];
 // An older save in the flowerbed rejoins one safe paved point, without
 // replaying an already dismissed dialogue or resetting the game.
 const oldPoint=previous.escortPoint(row.s);
 if(row.next===2&&(oldPoint.z>=-137&&oldPoint.z<=-123.9||spot?.x>=277&&spot?.x<=292.5&&spot?.z<=-122&&spot?.z>=-137)){
  const landing={x:274,z:-123.64,yaw:0,pitch:-.025};
  return {row:{...row,s:route.escortProject(landing.x,landing.z,lo,hi).s},landing,auto:true};
 }
 return {row:{...row,s:route.escortProject(oldPoint.x,oldPoint.z,lo,hi).s},auto:raw.auto===true};
}
