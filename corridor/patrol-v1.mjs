// The elevated ring is a distinct walk layer. At the gate openings
// that layer and the ground passage deliberately overlap in plan.
export const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const has=(b,x,z)=>x>=b.x0&&x<=b.x1&&z>=b.z0&&z<=b.z1;
const level=8.77,half=1.44;
const sides=[
 {id:'north',label:'Северная стена',axis:'x',wall:-425,lo:-222,hi:517,inward:1},
 {id:'east',label:'Восточная стена',axis:'z',wall:517,lo:-425,hi:521,inward:-1},
 {id:'south',label:'Южная стена',axis:'x',wall:521,lo:-222,hi:517,inward:-1},
 {id:'west',label:'Западная стена',axis:'z',wall:-222,lo:-425,hi:521,inward:1}
];
const box=(side,lo,hi,a,b)=>{
 const u=side.wall+Math.min(a*side.inward,b*side.inward),v=side.wall+Math.max(a*side.inward,b*side.inward);
 return side.axis==='x'?rect(lo,u,hi,v):rect(u,lo,v,hi);
};
const segments=sides.map(s=>({...s,b:box(s,s.lo-half,s.hi+half,-half,half)}));
const corners=[
 {id:'north-west',x:-222,z:-425,label:'Северо-западная угловая башня'},
 {id:'north-east',x:517,z:-425,label:'Северо-восточная угловая башня'},
 {id:'south-east',x:517,z:521,label:'Юго-восточная угловая башня'},
 {id:'south-west',x:-222,z:521,label:'Юго-западная угловая башня'},
].map(c=>({...c,b:rect(c.x-half,c.z-half,c.x+half,c.z+half)}));
const stairs=[
 ['north',208,'garden-stairs','Лестница со стороны Императорского сада'],
 ['north',488,'tower-stairs','Лестница у северо-восточной башни'],
 ['east',-154,'east-garden-stairs','Лестница у сада Ниншоу'],
 ['east',236,'east-service-stairs','Лестница у восточных складов'],
 ['south',20,'south-guard-stairs','Лестница у караульных дворов'],
 ['south',310,'south-servant-stairs','Лестница у двора прислуги'],
 ['west',205,'west-kitchen-stairs','Лестница у дворцовых кухонь'],
 ['west',-169,'west-residence-stairs','Лестница у западных резиденций']
].map(([id,t,id2,label])=>{
 const s=sides.find(a=>a.id===id);
 return {...s,t,id:id2,label,run:box(s,t-1.94,t+1.94,3.74,23.74),
  landing:box(s,t-1.94,t+1.94,1.30,3.76)};
});
const oldNorth=rect(193.25,-426.38,501.5,-423.51);
export const patrol={level,half,segments,corners,stairs};
export function patrolHeight(x,z){
 for(const s of segments)if(has(s.b,x,z))return level;
 for(const {run,landing,axis,wall,inward} of stairs){
  if(has(landing,x,z))return level;
  if(has(run,x,z))return level*Math.max(0,Math.min(1,(23.74-((axis==='x'?z:x)-wall)*inward)/20));
 }
 return null;
}
export function legacyPatrol(x,z){
 return has(oldNorth,x,z)||stairs.slice(0,2).some(s=>has(s.run,x,z)||has(s.landing,x,z));
}
export function patrolSite(x,z){
 for(const c of corners)if(has(c.b,x,z))return {id:'wall-patrol',zone:'north-wall',label:c.label,surface:'stone'};
 for(const s of segments)if(has(s.b,x,z))return {id:'wall-patrol',zone:'north-wall',label:'Дозорный ход · '+s.label.toLowerCase(),surface:'stone'};
 for(const {run,landing,id,label} of stairs)
  if(has(run,x,z)||has(landing,x,z))return {id,zone:'north-wall',label,surface:'stone'};
 return null;
}
export const onStairs=(x,z)=>stairs.some(s=>has(s.run,x,z)||has(s.landing,x,z));
