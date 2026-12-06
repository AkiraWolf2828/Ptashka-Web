import {localStreetLamps} from './street-lantern-placement-v1.mjs';
import {inRect} from './courtyard-v1.mjs';
// This completes the fictional private enclosure of Ka Min, not the historic floor plan.
const rect=(x0,x1,z0,z1)=>({x0,x1,z0,z1});
const gate=(side,axis,open=true,label='')=>({side,axis,open,label});
const tree=(x,z,variant)=>({x,z,r:.45,variant});
function link(id,label,line,w=1.21){
 const arms=line.slice(1).map(([x,z],i)=>{
  const [a,b]=line[i],first=i===0?.42:w,last=i===line.length-2?.42:w;
  if(a===x){
   const f=Math.sign(z-b);return rect(x-w,x+w,Math.min(b-f*first,z+f*last),Math.max(b-f*first,z+f*last));
  }
  const f=Math.sign(x-a);return rect(Math.min(a-f*first,x+f*last),Math.max(a-f*first,x+f*last),z-w,z+w);
 });
 return {id,label,line,w,arms};
}
const courts=[
 {id:'southCourt',label:'Южный двор',bounds:rect(16.7,48.2,-.68,17.92),
  gates:[gate('n',26.92),gate('e',4.25),gate('s',33.1,false,'К внешнему двору')],
  lawns:[rect(18.14,23.93,1.3,7.85),rect(35.35,45.55,1.12,3.0),rect(33.8,45.55,6.35,9.2)],
  trees:[tree(20.3,5.08,1),tree(38.57,2.0,2),tree(44.11,7.96,3)],lamps:localStreetLamps([[24.05,2.70],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]]),
  rooms:[
   {id:'reception',label:'Малая приёмная',bounds:rect(19.2,31.72,10,16.62),door:gate('n',25.46),style:'reception',
    furniture:[{kind:'table',x:25.46,z:14.94,w:3.3,d:.9},{kind:'bench',x:24.41,z:15.96,w:.67,d:.52},{kind:'bench',x:26.51,z:15.96,w:.67,d:.52},{kind:'bench',x:21.12,z:13.05,w:.67,d:2.55},{kind:'bench',x:29.91,z:13.05,w:.67,d:2.55}]},
   {id:'guardRoom',label:'Комнаты личной стражи',bounds:rect(36.03,45.51,11.02,16.53),door:gate('n',40.77),style:'guard',
    furniture:[{kind:'rack',x:44.57,z:13.52,w:.68,d:2.78},{kind:'bench',x:37.14,z:14.36,w:.64,d:2.25},{kind:'chest',x:40.76,z:15.32,w:1.55,d:.66}]}
  ]},
 {id:'archiveCourt',label:'Двор у читальни',bounds:rect(9.84,40.02,-43.96,-25.34),
  gates:[gate('s',18.25),gate('e',-36.73),gate('n',31.1,false,'К западным дворцам')],
  lawns:[rect(11.98,15.92,-32.95,-26.96),rect(21.05,28.42,-32.67,-27.14),rect(33.0,38.67,-34.51,-27.22),rect(27.5,35.86,-42.42,-38.76)],
  trees:[tree(13.71,-29.3,3),tree(26.45,-29.53,0),tree(35.29,-31.32,2),tree(32.84,-40.58,4)],lamps:localStreetLamps([[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]]),
  rooms:[{id:'readingRoom',label:'Читальня',bounds:rect(11.53,25.24,-42.35,-34.62),door:gate('s',18.38),style:'reading',
   furniture:[{kind:'rack',x:12.48,z:-38.32,w:.68,d:4.69},{kind:'rack',x:24.27,z:-38.39,w:.68,d:4.69},{kind:'table',x:18.37,z:-39.86,w:3.15,d:1.24},{kind:'bookWall',x:15.41,z:-41.49,w:3.92,d:.52},{kind:'bookWall',x:21.33,z:-41.49,w:3.92,d:.52}]}]},
 {id:'chamberCourt',label:'Двор личных покоев',bounds:rect(68.22,93.49,-49.76,-11.72),
  gates:[gate('w',-17.44),gate('w',-36.73),gate('e',-32.05,true,'К покоям Шин Хе')],
  lawns:[rect(70.14,76.37,-48.12,-39.42),rect(79.80,91.74,-47.62,-38.86),rect(69.53,72.19,-32.22,-22.05),rect(80.04,91.09,-18.96,-13.02)],
  trees:[tree(72.57,-44.12,1),tree(87.87,-43.83,0),tree(70.69,-27.49,4),tree(87.27,-15.73,2)],lamps:localStreetLamps([[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]]),
  rooms:[{id:'privateChamber',label:'Личные покои',bounds:rect(79.03,91.63,-29.82,-20.3),door:gate('w',-25.06),style:'private',
   furniture:[{kind:'bed',x:87.97,z:-26.6,w:3.67,d:2.66},{kind:'screen',x:86.82,z:-22.98,w:3.03,d:.35},{kind:'chest',x:81.38,z:-28.77,w:2.27,d:.63}]}]},
 {id:'upperCourt',label:'Дальний садовый двор',bounds:rect(53.03,100.29,-94.76,-85.35),
  gates:[gate('s',54.34),gate('s',95.94),gate('n',75.24,false,'К Императорскому саду')],
  lawns:[rect(57.28,69.94,-93.47,-90.96),rect(79.25,92.89,-93.47,-90.96),rect(61.35,71.22,-88.16,-86.29),rect(78.81,91.72,-88.16,-86.29)],
  trees:[tree(60.32,-92.05,4),tree(67.59,-92.07,0),tree(82.57,-92.06,2),tree(90.03,-92.03,3),tree(85.81,-87.18,1)],lamps:localStreetLamps([[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]]),
  rooms:[]}
];
const links=[
 link('southPassage','Южный проход',[[26.92,-5.24],[26.92,-.68]],1.15),
 link('southLink','Галерея к жилому двору',[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),
 link('readingPassage','Северная галерея двора',[[18.25,-21.14],[18.25,-25.34]]),
 link('archiveLink','Галерея между дворами',[[40.02,-36.73],[45.96,-36.73]]),
 link('chamberSouth','Проход к личным покоям',[[61.44,-17.44],[68.22,-17.44]]),
 link('chamberNorth','Северный проход к покоям',[[63.06,-36.73],[68.22,-36.73]]),
 link('upperWest','Дальняя садовая галерея',[[54.34,-71.48],[54.34,-85.35]]),
 link('upperEast','Проход в дальний садовый двор',[[95.94,-82.4],[95.94,-85.35]])
];
export const imperialWing=Object.freeze({courts,links});
export const imperialLabels=Object.fromEntries([...courts,...links,...courts.flatMap(c=>c.rooms)].map(({id,label})=>[id,label]));
const nearEdge=(b,x,z,d=.20)=>[(x-b.x0<d&&'w'),(b.x1-x<d&&'e'),(z-b.z0<d&&'n'),(b.z1-z<d&&'s')].filter(Boolean);
const gateAxis=(side,x,z)=>side==='w'||side==='e'?z:x;
const through=(s,g,x,z)=>g?.open&&g.side===s&&Math.abs(gateAxis(s,x,z)-g.axis)<1.13;
export function imperialAt(x,z){
 for(const l of links)if(l.arms.some(a=>inRect(a,x,z)))return {id:l.id,surface:'stone'};
 for(const c of courts){
  const b=c.bounds;if(!inRect(b,x,z))continue;
  if(nearEdge(b,x,z,.32).some(s=>!c.gates.some(g=>through(s,g,x,z))))return null;
  if(c.trees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r)||c.lamps.some(([a,d])=>Math.hypot(x-a,z-d)<.28))return null;
  for(const r of c.rooms){
   const a=r.bounds,pad=.17;
   if(!inRect(rect(a.x0-pad,a.x1+pad,a.z0-pad,a.z1+pad),x,z))continue;
   if(!nearEdge(a,x,z,.21).every(s=>through(s,r.door,x,z)))return null;
   if(r.furniture.some(f=>Math.abs(x-f.x)<f.w/2+.1&&Math.abs(z-f.z)<f.d/2+.1))return null;
   return {id:r.id,surface:'stone'};
  }
  return {id:c.id,surface:c.lawns.some(a=>inRect(a,x,z))?'grass':'stone'};
 }
 return null;
}
