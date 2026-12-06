import {escortProject} from './escort-route-v1.mjs';
const record=(id,along,look,pitch,line)=>{
 const s=escortProject(...along).s;
 return Object.freeze({id,s,look,pitch,line});
};
// Notes are things Min Min can point out in this palace; no relationship
// counters or story flags are changed by hearing or skipping them.
export const ESCORT_SIGHTS=Object.freeze([
 record('koi-pond',[18.4,-12.95],[29.1,-19.05],-.14,'Видите пруд слева, госпожа? Вечером карпы подплывают к мостику. У фонарей легче разглядеть, какие они разные.'),
 record('private-garden',[48,-17.44],[57.5,-25.1],-.055,'От северных ворот можно пройти в сад при покоях. Днём у воды прохладнее, чем в этих дворах.'),
 record('court-lanterns',[74.95,-26],[87.3,-43.1],-.02,'Под крышей фонари подвешены, а во дворе стоят на столбах. Если возвращаться после сумерек, галерею легко узнать по огням.'),
 record('junior-doors',[244.7,-88.6],[252,-100.8],-.05,'Видите тихий двор впереди? Комнаты младших наложниц выходят в общую галерею. Вечером здесь говорят вполголоса.')
]);
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const eased=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
export const wrapEscortAngle=x=>Math.atan2(Math.sin(x),Math.cos(x));
export function createEscortVista(sights){return (s,x,z,guideYaw)=>{
 let out=null;
 for(const a of sights){
  const shift=s-a.s;
  if(shift< -3.4||shift>14.1)continue;
  const weight=eased(-3.4,1.9,shift)*(1-eased(8.7,14.1,shift));
  const yaw=Math.atan2(x-a.look[0],z-a.look[1]);
  return {...a,weight,yaw,focus:guideYaw+clamp(wrapEscortAngle(yaw-guideYaw),-.36,.36)*weight};
 }
 return out;
};}
export const escortVista=createEscortVista(ESCORT_SIGHTS);
