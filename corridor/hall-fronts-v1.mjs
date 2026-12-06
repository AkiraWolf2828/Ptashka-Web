// One entrance bay per existing hall. Decorative doors do not make interior
// volumes walkable; only the named story portal has an animated doorway.
export const LADY_HALL_ID='east-palaces-2:main';
export const LADY_HALL_PORTAL='ladyHall';
export function hallFront(hall){
 if(hall.kind==='tower')return null;
 const royal=hall.kind==='royal',side=hall.face==='n'?-1:1;
 const bays=Math.min(15,Math.max(3,Math.floor(hall.w/(hall.monument?8:royal?5.5:3.5)))|1);
 const live=hall.id===LADY_HALL_ID,z=hall.z+side*hall.d/2;
 return {id:hall.id,x:hall.x,z,side,bays,live,width:live?2.84:Math.min(royal?4.6:2.86,(hall.w-.8)/bays-.27)};
}
export function ladyHallGate(halls){
 const hall=halls.find(h=>h.id===LADY_HALL_ID);
 if(!hall)return null;
 const f=hallFront(hall);
 return Object.freeze({id:LADY_HALL_PORTAL,label:'Церемониальный зал Чэнцянь-гуна',x:f.x,z:f.z,axis:'z',connected:true,portal:LADY_HALL_PORTAL});
}
