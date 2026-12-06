// Fixed world coordinates, shared with the playable palace. No scene jump.
export const ESCORT_PATH=Object.freeze([
 [0,7.64],[0,-12.95],[40.72,-12.95],[40.72,-17.44],[74.95,-17.44],
 [74.95,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],
 [244.7,-95.12],[246.41,-98.38],[249.34,-100.04],[249.34,-105.65],
 [254.48,-105.65],[254.48,-106.20]
]);
export const ESCORT_STEPS=Object.freeze([
 {at:0.0,place:'За дверью кабинета',title:'Госпожа Пак?',speaker:'Минь Минь',line:'Простите, госпожа. Я Минь Минь. Мне велели проводить вас до отведённых вам покоев.',reply:'Шин Хе: Благодарю. Покажи дорогу.',action:'Пойти за Минь Минь'},
 {at:1,place:'Поворот к внутреннему двору',title:'У внутреннего двора',speaker:'Минь Минь',line:'Прошу за мной. Через мост короче, а за восточными воротами будет жилой двор.',reply:'Шин Хе: Я запомню. Здесь и впрямь легко свернуть не туда.',action:'Продолжить путь'},
 {at:7,place:'Поперечная галерея',title:'По крытой галерее',speaker:'Минь Минь',line:'Отсюда всё прямо до ворот, госпожа. За ними начинается женское крыло. На обратном пути держитесь фонарей под крышей.',reply:null,action:'Идти дальше'},
 {at:10,place:'Двор младших наложниц',title:'Тихий двор',speaker:'Минь Минь',line:'Это общий двор, госпожа. Ваша комната в дальней части галереи. Сейчас покажу, какая дверь.',reply:null,action:'К галерее покоев'},
 {at:14,place:'У двери первых покоев',title:'Покои Шин Хе',speaker:'Минь Минь',line:'Вот ваши покои, госпожа. Ужин и чай уже на столе. Если больше ничего не угодно, я откланяюсь.',reply:'Шин Хе: Спасибо, Минь Минь. Завтра привезут мои вещи. Прошу доставить их до рассвета: я должна быть готова к поклону старшей жене Его Величества.',action:'К двери покоев'}
]);
const clamp=(t,a,b)=>Math.max(a,Math.min(t,b));
const wrapped=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function createEscortRoute(path,steps){
 const lengths=[0];for(let i=1;i<path.length;i++)lengths.push(lengths[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const escortLength=lengths.at(-1),escortStops=steps.map(o=>lengths[o.at]);
 const spawnEscort=()=>({version:1,next:0,s:0,waiting:true,done:false});
 function readEscort(row){
  if(row?.version!==1||!Number.isInteger(row.next)||row.next<0||row.next>=steps.length||!Number.isFinite(row.s))return null;
  const lo=escortStops[Math.max(0,row.next-1)],hi=escortStops[row.next];
  return {version:1,next:row.next,s:clamp(row.s,lo,hi),waiting:row.waiting===true,done:row.done===true,...(Array.isArray(row.vistas)?{vistas:row.vistas.filter(x=>typeof x==='string').slice(0,8)}:{})};
 }
 function escortPoint(s){
  s=clamp(s,0,escortLength);
  const i=Math.max(1,lengths.findIndex((v,i)=>i>0&&v>=s)),n=lengths[i]-lengths[i-1],k=clamp((s-lengths[i-1])/n,0,1);
  const [x,z]=path[i-1],[u,v]=path[i];
  return {x:x+(u-x)*k,z:z+(v-z)*k,yaw:Math.atan2(x-u,z-v),i,s};
 }
 function escortProject(x,z,from=-Infinity,to=Infinity){
  let result={s:0,distance:Infinity}; 
  for(let i=1;i<path.length;i++){
   if(lengths[i]<from||lengths[i-1]>to)continue;
   const [a,b]=path[i-1],[u,v]=path[i],n=lengths[i]-lengths[i-1];
   const k=clamp(((x-a)*(u-a)+(z-b)*(v-b))/(n*n),clamp((from-lengths[i-1])/n,0,1),clamp((to-lengths[i-1])/n,0,1));
   const dist=Math.hypot(x-(a+(u-a)*k),z-(b+(v-b)*k));
   if(dist<result.distance)result={s:lengths[i-1]+k*n,distance:dist};
  }
  return result;
 }
 function escortLead(row,x,z,dt){
  if(row.done||row.waiting)return row;
  const stop=escortStops[row.next],p=escortProject(x,z,row.s-11,Math.min(stop,row.s+4.0));
  const s=p.distance<8.5?Math.min(stop,Math.max(row.s,Math.min(row.s+4.45*dt,p.s+3.1))):row.s;
  if(s>=stop-.015&&Math.hypot(x-escortPoint(stop).x,z-escortPoint(stop).z)<(row.next===steps.length-1?.46:1.55))return {...row,s:stop,waiting:true};
  return s===row.s?row:{...row,s};
 }
 function acceptEscortLine(row){
  if(!row.waiting||row.done)return row;
  return row.next===steps.length-1?{...row,done:true,waiting:false,s:escortLength}:{...row,next:row.next+1,waiting:false};
 }

 // Camera aim samples a chord across the route rather than the tiny movement
 // target. It starts to turn before the footpath corner and settles beyond it.
 function escortHeading(s){
  const a=escortPoint(s-1.42),b=escortPoint(s+2.50);
  return Math.atan2(a.x-b.x,a.z-b.z);
 }
 return Object.freeze({steps,escortLength,escortStops,spawnEscort,readEscort,escortPoint,escortProject,escortLead,acceptEscortLine,escortHeading});
}
export const eveningEscort=createEscortRoute(ESCORT_PATH,ESCORT_STEPS);
export const {escortLength,escortStops,spawnEscort,readEscort,escortPoint,escortProject,escortLead,acceptEscortLine,escortHeading}=eveningEscort;
export function approachEscortCamera(yaw,angular,target,dt){
 const h=clamp(dt,0,.12);
 if(h===0)return {yaw,angular};
 const d=wrapped(target-yaw);
 // Soft braking keeps both speed and acceleration finite, including at the
 // ±π wrap and when a hand look has left the camera facing the other way.
 const vmax=1.44,amax=2.7;
 const ideal=Math.sign(d)*Math.min(vmax,Math.sqrt(2*amax*Math.abs(d)),Math.abs(d)*4.0);
 const v=angular+clamp(ideal-angular,-amax*h,amax*h);
 const step=v*h;
 if(Math.sign(d)===Math.sign(step)&&Math.abs(step)>=Math.abs(d))return {yaw:yaw+d,angular:0};
 return {yaw:yaw+step,angular:v};
}
