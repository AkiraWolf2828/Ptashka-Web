// One entrance bay per existing hall. Decorative doors do not make interior
// volumes walkable; only the named story portal has an animated doorway.
export const LADY_HALL_ID='east-palaces-2:main';
export const LADY_HALL_PORTAL='ladyHall';
export const LADY_COURT_GATE='east-palaces-2:south-passage';
export function hallFront(hall){
 if(hall.kind==='tower')return null;
 const royal=hall.kind==='royal',side=hall.face==='n'?-1:1;
 const bays=Math.min(15,Math.max(3,Math.floor(hall.w/(hall.monument?8:royal?5.5:3.5)))|1);
 const live=hall.id===LADY_HALL_ID,through=hall.id===LADY_HALL_VISTA.pavilion,z=hall.z+side*hall.d/2;
 return {id:hall.id,x:hall.x,z,side,bays,live,through,width:live||through?2.84:Math.min(royal?4.6:2.86,(hall.w-.8)/bays-.27)};
}
export function ladyHallGate(halls){
 const hall=halls.find(h=>h.id===LADY_HALL_ID);
 if(!hall)return null;
 const f=hallFront(hall);
 return Object.freeze({id:LADY_HALL_PORTAL,label:'Церемониальный зал Чэнцянь-гуна',x:f.x,z:f.z,axis:'z',connected:true,portal:LADY_HALL_PORTAL});
}

// Shared stage blocking for the painted exit and the walkable 3D view.
// Keep the doorway camera on the south axis: flower beds flank the stone
// path and the small pavilion closes the view, not a second closed gate.
export const LADY_HALL_VISTA=Object.freeze({
 court:'east-palaces-2',pavilion:'east-palaces-2:chamber',
 x:262,exitZ:-203.6,yaw:Math.PI,
 path:{x0:259.65,z0:-204.05,x1:264.35,z1:-188.16},
 exit:{gateZ:-188,wallZ:-183,turnZ:-179.9,streetX:292,half:1.55},
 plum:[[258.05,-198.94,4.52,421],[266.04,-198.22,4.78,728],[256.15,-194.32,3.54,629],[267.80,-193.91,3.79,532]],
 canopy:[[254.2,-189.32,6.12,181],[271.36,-189.76,6.53,212]],
 layered:[
  ['magnolia',249.1,-197.1,5.6,921,1.10],['bamboo',251.05,-191.8,4.35,230,.95],
  ['plum',273.3,-196.4,4.25,684,1.13],['bamboo',274.15,-186.5,4.8,393,1.12],
  ['ginkgo',254.72,-184.95,6.8,315,1.11],['magnolia',270.5,-185.7,5.8,602,1.03]
 ],
 beds:[{x0:253.65,z0:-202.20,x1:259.34,z1:-191.04},{x0:264.65,z0:-202.20,x1:272.74,z1:-191.04}],
 rocks:[[257.00,-200.52,1.02,.58],[267.07,-199.72,1.20,.69],[257.14,-195.18,.72,.44],[267.57,-195.55,.97,.55]]
});
export const ladyHallSightClear=(x,z)=>!(
 LADY_HALL_VISTA.plum.some(([px,pz])=>Math.hypot(x-px,z-pz)<.40)||
 LADY_HALL_VISTA.canopy.some(([px,pz])=>Math.hypot(x-px,z-pz)<.46)||
 LADY_HALL_VISTA.layered.some(([kind,px,pz])=>Math.hypot(x-px,z-pz)<(kind==='bamboo'?.48:.40))||
 LADY_HALL_VISTA.rocks.some(([px,pz,r])=>Math.hypot(x-px,z-pz)<r*.48+.15)
);
