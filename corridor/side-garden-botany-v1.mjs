import {gardenPlan,gardenAt,distanceToRun} from './garden-v1.mjs';
import {eastGardenPlan,eastGardenAt} from './east-garden-v1.mjs';

export const GARDEN_DRAW_CAP=Object.freeze({desktop:132,phone:112,tiles:106});
const east=eastGardenPlan, room=gardenPlan;
const cfg=[
 {id:'east',p:east,at:eastGardenAt,seed:6911,forest:[['cypress',70.08,-69.15,5.75],['pine',69.85,-63.15,5.36],['cypress',83.85,-74.18,5.38],['ginkgo',87.5,-68.30,6.42],['pine',85.12,-61.05,5.54],['bamboo',83.57,-59.22,3.55],['bamboo',74.11,-71.14,3.13],['bamboo',74.71,-61.43,3.41]]},
 {id:'rooms',p:room,at:gardenAt,seed:7841,forest:[['magnolia',47.42,-54.4,4.62],['pine',46.91,-68.45,5.44],['magnolia',59.26,-57.04,5.23],['ginkgo',61.36,-68.99,5.65],['pine',57.76,-68.22,5.31],['bamboo',62.8,-59.35,3.12],['bamboo',46.60,-55.89,2.95]]}
];
export const random=n=>{const x=Math.sin(21.3+n*12.881)*43758.5453;return x-Math.floor(x);};
const rectDistance=(x,z,b)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1));
const inside=(x,z,b,m=0)=>x>b.x0+m&&x<b.x1-m&&z>b.z0+m&&z<b.z1-m;
const dist=(a,x,z)=>Math.hypot(a.x-x,a.z-z);
const wetDist=(p,x,z)=>{
 if(p.water)return rectDistance(x,z,p.water);
 const w=p.pond;return (Math.hypot((x-w.x)/w.rx,(z-w.z)/w.rz)-1)*Math.min(w.rx,w.rz);
};
export const nearbyCourtyardGarden=(x,z,r=GARDEN_DRAW_CAP.tiles+7)=>cfg.some(o=>rectDistance(x,z,o.p.bounds)<r);
export const inCourtyardGarden=(x,z)=>cfg.some(o=>inside(x,z,o.p.bounds));
export function gardenBedPermit(id,x,z,margin=0){
 const {p,at}=cfg.find(q=>q.id===id);
 if(!inside(x,z,p.bounds,.31+margin)||at(x,z)?.surface!=='grass'||wetDist(p,x,z)<.31+margin)return false;
 if(p.paths.some(run=>distanceToRun(x,z,run)<p.pathHalfWidth+.11+margin))return false;
 if(p.pavilion&&Math.hypot(x-p.pavilion.x,z-p.pavilion.z)<2.57+margin)return false;
 if(p.bridge&&rectDistance(x,z,p.bridge)<.29+margin)return false;
 return !p.trees.concat(p.rocks).some(a=>dist(a,x,z)<a.r+margin+.13)&&
  !p.lamps.some(([a,b])=>Math.hypot(x-a,z-b)<.32+margin);
}
function townPlan(o){
 const {p,id,seed,forest}=o,b=p.bounds,trees=[],shrubs=[],ground=[];
 for(const [i,[k,x,z,height]] of forest.entries()){
  const rad=k==='bamboo'?.51:.40;
  let found=null;
  for(let j=0;j<=5&&!found;j++)for(let m=0;m<13&&!found;m++){
   const a=m*2.39996+i*.64,d=j*.27,u=x+Math.sin(a)*d,v=z+Math.cos(a)*d;
   if(gardenBedPermit(id,u,v,rad+.27)&&!trees.some(a=>dist(a,u,v)<2.42))found={kind:k,x:u,z:v,r:rad,h:height,seed:seed+i*883};
  }
  if(found)trees.push(found);
 }
 const bloomy=id==='rooms';
 const palettes=bloomy?['peony','jade','rose','fern','cream','jade','redleaf','peony','fern','hosta']:
                       ['jade','fern','moss','jade','hosta','fern','jade','fern','cream','azalea'];
 for(let j=0;j<1750;j++){
  const n=seed+j*93.177,x=b.x0+.66+(b.x1-b.x0-1.32)*random(n),z=b.z0+.69+(b.z1-b.z0-1.38)*random(n+1);
  const k=palettes[Math.floor(random(n+71)*palettes.length)];
  let r=(k==='fern'||k==='hosta'?.34:.53)+random(n+2)*(bloomy?.52:.64);
  if(!gardenBedPermit(id,x,z,r*.78)||trees.some(t=>dist(t,x,z)<t.r+r*.42))continue;
  if(shrubs.some(s=>dist(s,x,z)<s.r*.72+r*.73+.065))continue;
  // Room garden favors flowers on the walk to the pavilion and the eastern corners.
  const choice=bloomy&&x>55.6&&z< -57&&z> -64&&j%3===0?'peony':k;
  const H=(choice==='fern'||choice==='hosta'?.54:choice==='moss'?.38:.77)+random(n+13)*.31;
  shrubs.push({x,z,r,h:r*H,kind:choice,seed:n});
 }
 // Dense low cover, with uneven islands instead of a carpet on paths.
 for(let j=0;j<1800;j++){
  const n=seed+j*157.771,x=b.x0+.4+(b.x1-b.x0-.8)*random(n+18),z=b.z0+.4+(b.z1-b.z0-.8)*random(n+38);
  const kind=wetDist(p,x,z)<1.17?'sedge':j%7===0?'hosta':j%8===0?'fern':j%19===0&&bloomy?'violet':'ground';
  const r=(kind==='hosta'?.20:kind==='fern'?.18:.12)+random(n+127)*.24;
  if(!gardenBedPermit(id,x,z,r*.77)||trees.some(t=>dist(t,x,z)<t.r*.82)||shrubs.some(a=>dist(a,x,z)<a.r*.76)||ground.some(a=>dist(a,x,z)<.14+.52*(r+a.r)))continue;
  ground.push({kind,x,z,r,h:r*(kind==='sedge'?1.5:.65+.54*random(n+21)),seed:n});
 }
 return {id,b,trees,shrubs,ground};
}
export const COURTYARD_GARDENS=cfg.map(townPlan);
export function courtyardGreenClear(x,z){
 for(const g of COURTYARD_GARDENS){
  if(inside(x,z,g.b)&&g.trees.some(t=>dist(t,x,z)<t.r))return false;
 }
 return true;
}
