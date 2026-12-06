export const STAFF_YAW_VIEWS=32;
export const PALACE_STAFF_RANK=Object.freeze({JUNIOR:'junior-concubine',SENIOR:'senior-consort',EMPRESS:'empress'});
const cap=(v,l,h)=>Math.max(l,Math.min(v,h));
const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));
const TAU=Math.PI*2;
export const staffDirections=(heading,bearing)=>{
 const f=((heading-bearing)*STAFF_YAW_VIEWS/TAU%STAFF_YAW_VIEWS+STAFF_YAW_VIEWS)%STAFF_YAW_VIEWS;
 const i=Math.floor(f),p=f-i;
 if(p<.34)return {a:i,b:i,t:0,frame:i};
 const k=(i+1)%STAFF_YAW_VIEWS;
 if(p>.66)return {a:k,b:k,t:0,frame:k};
 const q=(p-.34)/.32;return {a:i,b:k,t:q*q*(3-2*q),frame:p<.50?i:k};
};
export function staffCourtesy(rank,role){
 const junior=rank===PALACE_STAFF_RANK.JUNIOR;
 // Non-ceremonial greetings in the game's fictional court. Sentries stay at
 // their posts, and a passing worker acknowledges without putting down a load.
 const depth=role==='guard'?0:junior?(role==='maid'?.042:role==='attendant'?.033:.022):
  rank===PALACE_STAFF_RANK.EMPRESS?.135:.088;
 return {depth,reach:junior?2.85:3.4,limit:role==='guard'?.72:role==='worker'?1.6:2.55};
}
export function approachStaff(state,{dt,t,distance,playerBearing,seen,role,rank=PALACE_STAFF_RANK.JUNIOR,reduced=false}){
 const c=staffCourtesy(rank,role);
 let event=false;
 if(state.engaged){
  if(distance>c.reach+1.15||!seen){state.engaged=false;state.greet=-Infinity;}
 }else if(seen&&distance<=c.reach){
  state.engaged=true;
  if(t-state.lastGreet>=10500){
   state.lastGreet=t;state.greet=t;event=true;
  }
 }
 const base=state.base,goal=base+(state.engaged?cap(wrap(playerBearing-base),-c.limit,c.limit):0);
 state.yaw=state.yaw+wrap(goal-state.yaw)*(reduced?1:1-Math.exp(-cap(dt,0,.1)*6.8));
 const seconds=(t-state.greet)/1000;
 const arc=seconds>=0&&seconds<1.14?Math.sin(cap((seconds-.17)/.94,0,1)*Math.PI)**2:0;
 state.nod=reduced?0:c.depth*arc;
 return {event,engaged:state.engaged,yaw:state.yaw,nod:state.nod};
}
export const staffPose=heading=>({base:heading,yaw:heading,engaged:false,greet:-Infinity,lastGreet:-Infinity,nod:0});
