import {grounds,groundsAt} from './grounds-v1.mjs';
import {walkable} from './layout.mjs';
import {FREE_EXPLORATION} from './door-access-v1.mjs';
import {patrolHeight} from './patrol-v1.mjs';

const pts=new Map(grounds.keypoints.map(p=>[p.id,p]));
const sides=[['north','Северная'],['east','Восточная'],['south','Южная'],['west','Западная']];
const picked={
 'north-gate':[162,-414,0],'south-gate':[162,534,0],
 'west-gate':[-210,183,Math.PI/2],'east-gate':[505,183,-Math.PI/2],
 'north-wall':[208,-424.4,-Math.PI/2,true],
 'emperor':[0,7.77,Math.PI],
 'grand-plaza':[162,355,0], 'inner-gate':[162,17,0],'taihe-gate':[162,390,Math.PI],
 'bridges':[162,469,Math.PI], 'west-palaces':[-14,-234,0],
 'east-palaces':[254.48,-105.65,0], 'imperial-family':[162,-41,0],
 'embankment':[162,592,0],
};
const alias={
 northwest:'northwest:service-front','archives-inner':'archives-inner:service-front',
 kitchen:'kitchen:service-front',workshops:'workshops:service-front','east-service':'east-service:service-front',
 attendants:'attendants:service-front','guards-west':'guards-west:service-front',
 'west-culture':'west-culture:ritual-front','east-culture':'east-culture:ritual-front','ancestral':'ancestral:ritual-front',
};
const labels={
 'north-wall':'Северный дозорный ход','east-palaces':'У двери покоев Шин Хе',
 'west-palaces':'Вход со стороны западных дворцов',emperor:'У двери кабинета императора',
 'imperial-family':'Вход во двор Небесной чистоты',embankment:'Южная набережная',
 bridges:'Подход к мостам Золотой воды',
};
const local=[
 ['emperor','emperor:inner','Внутренний двор у пруда',16,-12.95,-Math.PI/2],
 ['emperor','emperor:residence','Первый жилой двор',53.7,-17.44,-Math.PI/2],
 ['emperor','emperor:private','Северный двор при покоях',56.25,-29.3,0],
 ['emperor','emperor:garden','Сад при покоях',54.34,-54.39,0],
 ['emperor','emperor:east','Восточный сад',72.58,-66.52,-Math.PI/2],
 ['emperor','emperor:gallery','Боковая галерея',95.94,-71.7,0],
 ['east-palaces','east-garden-court','Садовый двор Восточного крыла',358.5,-158,0],
 ['east-palaces','shin:entrance','Вход во двор младших наложниц',244.7,-87.5,0],
 ['east-palaces','shin:waiting','Двор сопровождения',274,-122,0],
];
function choosePoint(x,z,wall,clear){
 const test=(u,v)=>walkable(u,v,wall)&&(!wall||patrolHeight(u,v)!==null)&&clear(u,v,wall)
  &&[[.25,0],[-.25,0],[0,.25],[0,-.25]].every(([dx,dz])=>walkable(u+dx,v+dz,wall)&&clear(u+dx,v+dz,wall));
 if(test(x,z))return [x,z];
 for(const d of [.45,.85,1.3,2,2.7,3.8])for(let i=0;i<16;i++){
  const t=i*Math.PI/8,u=x+Math.sin(t)*d,v=z+Math.cos(t)*d;
  if(test(u,v))return [u,v];
 }
 return null;
}
export function destinations(zones,clear=()=>true){
 if(!FREE_EXPLORATION)return [];
 const names=new Map(zones.map(z=>[z.id,z.title])),list=[];
 function add(region,id,label,x,z,yaw=0,wall=false){
  if(!names.has(region)||![x,z,yaw].every(Number.isFinite))return;
  const p=choosePoint(x,z,wall,clear);
  if(p)list.push(Object.freeze({id,region,label,x:p[0],z:p[1],yaw,wall}));
 }
 for(const [id,title] of names){
  const q=pts.get(alias[id]??id),a=picked[id]??(q&&[q.x,q.z,0]);
  if(a)add(id,id,labels[id]??title,...a);
 }
 for(const a of local) add(...a);
 for(const q of grounds.ladies){
  const from=pts.get(q.id+':forecourt'),back=pts.get(q.id+':back-garden');
  add(q.wing,q.id+':forecourt',q.name+' · передний двор',from.x,from.z,0);
  add(q.wing,q.id+':back-garden',q.name+' · сад',back.x,back.z,0);
 }
 for(const [id,label,degree] of [['family-union','Двор Зала союза',0],['family-empress','Двор Земного спокойствия',0]]){
  const p=pts.get(id);add('imperial-family',id,label,p.x,p.z,degree);
 }
 for(const [id,title] of sides){
  const q=pts.get('embankment-'+id);if(id!=='south')add('embankment','embankment-'+id,title+' набережная',q.x,q.z,id==='north'?Math.PI:id==='east'?Math.PI/2:-Math.PI/2);
  if(id==='north')continue;
  const a=grounds.patrol.segments.find(s=>s.id===id), t=a.lo+(a.hi-a.lo)*.52;
  add('north-wall','wall-'+id,title+' стена',a.axis==='x'?t:a.wall,a.axis==='x'?a.wall:t,a.axis==='x'?-Math.PI/2:Math.PI,true);
 }
 return list;
}
export function walkingSpeed(shift,joy){
 const t=Math.max(0,Math.min(1,(joy-.84)/.16));
 return shift?5.7:3+2.7*t*t*(3-2*t);
}
