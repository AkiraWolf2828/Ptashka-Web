import {gardenPlan,gardenAt,distanceToRun} from './garden-v1.mjs';
import {eastGardenPlan,eastGardenAt} from './east-garden-v1.mjs';

export const GARDEN_DRAW_CAP=Object.freeze({desktop:132,phone:112,tiles:106});
const east=eastGardenPlan, room=gardenPlan;
const cfg=[
 {id:'east',p:east,at:eastGardenAt,seed:6911,forest:[['cypress',70.08,-69.15,5.75],['pine',69.85,-63.15,5.36],['cypress',83.85,-74.18,5.38],['ginkgo',87.5,-68.30,6.42],['pine',85.12,-61.05,5.54],['bamboo',83.57,-59.22,3.55],['bamboo',74.11,-71.14,3.13],['bamboo',74.71,-61.43,3.41]]},
 {id:'rooms',p:room,at:gardenAt,seed:7841,forest:[['magnolia',47.42,-54.4,4.62],['pine',46.91,-68.45,5.44],['magnolia',59.26,-57.04,5.23],['ginkgo',61.36,-68.99,5.65],['pine',57.76,-68.22,5.31],['bamboo',62.8,-59.35,3.12],['bamboo',46.60,-55.89,2.95]]}
];
const nookX=61.68,nookZ=-54.17;
export const STONE_NOOK=Object.freeze({
 x:nookX,z:nookZ,r:.68,
 chairs:Array.from({length:4},(_,i)=>{
  const a=Math.PI/4+i*Math.PI/2;
  return {x:nookX+Math.cos(a)*1.275,z:nookZ+Math.sin(a)*1.275,a,r:.37};
 }),
 steps:[[55.62,-53.49],[56.42,-53.49],[57.21,-53.20],[57.99,-53.00],[58.78,-53.01],[59.55,-53.16],[60.25,-53.45]]
});
export const stoneNookClear=(x,z)=>Math.hypot(x-accord.x,z-accord.z)>accord.r+.13&&
 accord.chairs.every(c=>Math.hypot(x-c.x,z-c.z)>c.r+.10);
const accord=STONE_NOOK;
const keptNook=(x,z,m=0)=>Math.hypot(x-nookX,z-nookZ)<1.86+m||
 STONE_NOOK.steps.some(([a,b])=>Math.hypot(x-a,z-b)<.36+m);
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
export function gardenBedPermit(id,x,z,margin=0,nookBorder=false){
 const {p,at}=cfg.find(q=>q.id===id);
 if(!inside(x,z,p.bounds,.31+margin)||at(x,z)?.surface!=='grass'||wetDist(p,x,z)<.31+margin)return false;
 if(id==='rooms'){
  if(!nookBorder&&keptNook(x,z,margin))return false;
  if(nookBorder&&(!stoneNookClear(x,z)||
    STONE_NOOK.chairs.some(o=>dist(o,x,z)<o.r+margin+.15)||
    STONE_NOOK.steps.some(([a,b])=>Math.hypot(x-a,z-b)<.36+margin)))return false;
 }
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
 const wallBlooms=[];
 for(let side=0;side<4;side++){
  const vertical=side<2,lo=vertical?b.z0:b.x0,hi=vertical?b.z1:b.x1;
  for(let lane=0;lane<2;lane++)for(let j=0;j<20;j++){
   const n=seed+13927+side*3321+lane*1217+j*47,
    v=lo+1.15+j*1.08+lane*.48+(random(n+1)-.5)*.49;
   if(v>hi-1.10)break;
   const d=(lane===0?1.14:2.55)+(random(n+3)-.47)*.34;
   const [x,z]=[[b.x0+d,v],[b.x1-d,v],[v,b.z0+d],[v,b.z1-d]][side];
   const r=.57+.28*random(n+2);
   if(!gardenBedPermit(id,x,z,r*.80)||
      trees.some(t=>dist(t,x,z)<t.r+r*.46)||
      wallBlooms.some(s=>dist(s,x,z)<(s.r+r)*.91))continue;
   if(lane===1&&random(n+11)<(bloomy?.61:.75))continue;
   const band=(side+Math.floor(j/3))%5,colors=bloomy?['peony','rose','cream','peony','rose']:['azalea','cream','azalea','rose','cream'];
   wallBlooms.push({kind:colors[band],x,z,r,h:r*(.94+.28*random(n+7)),seed:n,wall:true});
  }
 }
 if(bloomy)for(const [i,[x,z,r,kind]] of [
  [63.52,-52.38,.58,'rose'],[63.49,-53.48,.57,'peony'],[63.53,-54.60,.53,'cream'],
  [63.61,-55.65,.53,'rose'],[62.42,-52.42,.51,'cream'],[61.42,-52.39,.51,'peony']
 ].entries()){
  if(!gardenBedPermit(id,x,z,r*.78,true)||
    wallBlooms.some(o=>dist(o,x,z)<o.r*.72+r*.58))continue;
  wallBlooms.push({kind,x,z,r,h:r*(.99+.12*random(seed+i)),seed:seed+28407+i*118,wall:true});
 }
 shrubs.push(...wallBlooms);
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
 // Small linking clumps occupy leftover corners between the larger accents.
 for(let j=0;j<1250&&shrubs.length<(bloomy?83:92);j++){
  const n=seed+27661+j*117.779,x=b.x0+.74+(b.x1-b.x0-1.48)*random(n),
   z=b.z0+.73+(b.z1-b.z0-1.46)*random(n+1),r=.42+.17*random(n+79);
  if(!gardenBedPermit(id,x,z,r*.80)||trees.some(t=>dist(t,x,z)<t.r+r*.44)||
      shrubs.some(o=>dist(o,x,z)<(r+o.r)*.72))continue;
  const kind=(bloomy?['peony','rose','fern','jade','cream']:['azalea','jade','cream','hosta'])[j%(bloomy?5:4)];
  shrubs.push({x,z,r,h:r*(.77+.22*random(n+91)),kind,seed:n});
 }
 // Flower silhouettes read from both gates and across the bridge, not
 // just from the remote wall. The close-to-water rows remain compact.
 let showcase=0;
 if(id==='east')for(const [i,[x,z,w,kind]] of [
  [71.03,-67.95,.79,'eastAzalea'],[71.12,-64.25,.84,'eastIvory'],
  [74.32,-65.07,.72,'eastAzalea'],[74.49,-68.11,.77,'eastCamellia'],
  [74.67,-69.43,.67,'eastAzalea'],[74.70,-70.51,.60,'eastIvory'],
  [74.46,-63.82,.70,'eastAzalea'],[74.56,-62.51,.61,'eastCamellia'],
  [80.19,-64.40,.73,'eastIvory'],[80.20,-63.12,.66,'eastAzalea'],
  [80.10,-68.38,.74,'eastAzalea'],[80.20,-69.65,.68,'eastCamellia'],
  [83.95,-67.29,.89,'eastCamellia'],[84.37,-63.64,.86,'eastAzalea'],
  [86.32,-66.99,.85,'eastAzalea'],[87.48,-63.92,.76,'eastIvory'],
  [85.15,-74.08,.90,'eastIvory'],[87.11,-73.77,.88,'eastAzalea'],
  [71.14,-57.79,.79,'eastAzalea'],[72.71,-57.57,.79,'eastCamellia']
 ].entries()){
  const n=seed+37187+i*83;
  let loc=null;
  for(let j=0;j<=4&&!loc;j++)for(let m=0;m<13&&!loc;m++){
   const a=m*2.39+i*.66,d=j*.16,u=x+Math.sin(a)*d,v=z+Math.cos(a)*d;
   if(gardenBedPermit(id,u,v,w*.80+.055)&&!trees.some(t=>dist(t,u,v)<t.r+w*.51)&&
      !shrubs.some(t=>t.showcase&&dist(t,u,v)<(t.r+w)*.88))loc={x:u,z:v};
  }
  if(!loc)continue;
  // Replace only an overlapping shrub. Preserve the rest of the greener bed.
  for(let j=shrubs.length-1;j>=0;j--){
   const o=shrubs[j];
   if(!o.showcase&&!o.wall&&dist(o,loc.x,loc.z)<o.r*.53+w*.56)shrubs.splice(j,1);
  }
  shrubs.push({x:loc.x,z:loc.z,r:w,h:w*(.93+.18*random(n+1)),kind,seed:n,showcase:true});
  showcase++;
 }
 // Dense low cover, with uneven islands instead of a carpet on paths.
 for(let j=0;j<(bloomy?1890:1800);j++){
  const n=seed+j*157.771,x=b.x0+.4+(b.x1-b.x0-.8)*random(n+18),z=b.z0+.4+(b.z1-b.z0-.8)*random(n+38);
  const kind=wetDist(p,x,z)<1.17?'sedge':j%7===0?'hosta':j%8===0?'fern':j%19===0&&bloomy?'violet':'ground';
  const r=(kind==='hosta'?.20:kind==='fern'?.18:.12)+random(n+127)*.24;
  if(!gardenBedPermit(id,x,z,r*.77)||trees.some(t=>dist(t,x,z)<t.r*.82)||shrubs.some(a=>dist(a,x,z)<a.r*.76)||ground.some(a=>dist(a,x,z)<.14+.52*(r+a.r)))continue;
  ground.push({kind,x,z,r,h:r*(kind==='sedge'?1.5:.65+.54*random(n+21)),seed:n});
 }
 return {id,b,trees,shrubs,ground,wallBloomCount:shrubs.filter(o=>o.wall).length,showcase};
}
export const COURTYARD_GARDENS=cfg.map(townPlan);
export function courtyardGreenClear(x,z){
 if(!stoneNookClear(x,z))return false;
 for(const g of COURTYARD_GARDENS){
  if(inside(x,z,g.b)&&g.trees.some(t=>dist(t,x,z)<t.r))return false;
 }
 return true;
}
