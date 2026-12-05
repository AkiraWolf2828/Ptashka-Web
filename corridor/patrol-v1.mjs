// North wall watch route. Terrain below is unchanged; only the stairs
// connect the courtyards to the high deck, never a horizontal step.
const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const has=(b,x,z)=>x>=b.x0&&x<=b.x1&&z>=b.z0&&z<=b.z1;
const level=8.77,railHalf=1.94;
const ridge=rect(193.25,-426.38,501.5,-423.51);
const stairs=[
 {id:'garden-stairs',label:'Лестница со стороны Императорского сада',x:208},
 {id:'tower-stairs',label:'Лестница у северо-восточной башни',x:488}
].map(s=>({...s,run:rect(s.x-railHalf,-421.26,s.x+railHalf,-401.26),
 landing:rect(s.x-railHalf,-423.70,s.x+railHalf,-421.25)}));
export const patrol={level,ridge,stairs,
 name:'Дозорный ход северной стены',
 outlooks:[{x:222.5,z:-425,label:'Вид на Императорский сад'},{x:483,z:-425,label:'Вид к северо-восточной башне'}]};
export function patrolHeight(x,z){
 if(has(ridge,x,z))return level;
 for(const {run,landing} of stairs){
  if(has(landing,x,z))return level;
  if(has(run,x,z))return level*Math.max(0,Math.min(1,(run.z1-z)/(run.z1-run.z0)));
 }
 return null;
}
export function patrolSite(x,z){
 if(has(ridge,x,z))return {id:'wall-patrol',zone:'north-wall',label:patrol.name,surface:'stone'};
 for(const {run,landing,id,label} of stairs)
  if(has(run,x,z)||has(landing,x,z))return {id,zone:'north-wall',label,surface:'stone'};
 return null;
}
export function patrolStep(x,z,a,b){
 const start=patrolHeight(x,z),end=patrolHeight(a,b);
 return (start===null&&end===null)||Math.abs((start??0)-(end??0))<.21;
}
