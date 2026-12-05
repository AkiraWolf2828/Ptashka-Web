import {initTreeForms,treeSpecies,treeFormKey} from '../corridor/garden-tree-forms-v1.mjs';
import {GARDEN_ROUTES,groundcoverPlan,STONES,GROVE_OPENING,GAZEBO,PAVILION,nativeGardenTrees,pool,pathClearance,plantEnvelope,ROCK_PIECES,rockBlocks,gardenPavingField,SUMMER_GAZEBO,GARDEN_MONOLITHS,WALL_GARDENS,gardenTrailStyle} from '../corridor/imperial-garden-plan-v1.mjs';
import {gardenClear,gardenCurve} from '../corridor/imperial-garden-finish-v1.mjs';
import {GARDEN_PLANTS,GARDEN_STATIONS} from '../corridor/garden-variety-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
import {groundsAt,grounds} from '../corridor/grounds-v1.mjs';
const plants=(x,z)=>GARDEN_PLANTS.every(([k,u,v,h,s,sp=1])=>k==='peony'||Math.hypot(u-x,v-z)>(k==='sophora'?.55*sp:k==='bamboo'?.31:.37*sp));
const check=(x,z)=>[walkable(x,z,false),gardenClear(x,z),plants(x,z)];
console.log('TREES',GARDEN_PLANTS.filter(t=>!['peony','bamboo'].includes(t[0])).length,'SPECIMENS',GARDEN_PLANTS.length,'PATCHES',groundcoverPlan(GARDEN_PLANTS).length);
let bad=0;
for(const a of GARDEN_PLANTS){
 if(pathClearance(a[1],a[2])<plantEnvelope(a)+.11){console.log('PLANT FOOTPRINT',a);bad++;}
}
for(const [x,z,r] of groundcoverPlan(GARDEN_PLANTS)){
 if(pathClearance(x,z)<1.12*r+.20){console.log('GROUND COVER FOOTPRINT',x,z,r);bad++;}
}
for(const r of ROCK_PIECES){
 if(r.h>=.27&&!rockBlocks(r.x,r.z)){console.log('STONE WITHOUT COLLISION',r);bad++;}
 if(pathClearance(r.x,r.z)<Math.max(r.a,r.b)+.15){console.log('STONE ON WALK',r);bad++;}
}
for(const {id,points} of GARDEN_ROUTES){
 const c=gardenCurve(points),n=Math.ceil(c.getLength()/.22);let misses=[];
 for(let i=0;i<=n;i++){const {x,z}=c.getPointAt(i/n);const q=[...check(x,z),gardenPavingField(x,z)<-.16];if(q.includes(false))misses.push([i,x.toFixed(2),z.toFixed(2),q.map(Number).join('')]);}
 if(misses.length){bad+=misses.length;console.log(id,misses.length,misses.filter((m,j)=>j===0||j===misses.length-1||j%3===0));}
}
for(const [i,p] of GARDEN_STATIONS.entries()){
 const r=check(p.x,p.z);if(r.includes(false)){bad++;console.log('VIEW',i,p.label,r,p.x,p.z);}
}
const axes=GARDEN_ROUTES.map(({points})=>points.flatMap((p,i)=>{
 if(i===points.length-1)return [p];
 const q=points[i+1],n=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/.55);
 return Array.from({length:n},(_,j)=>[p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n]);
}));
const reached=new Set([0]);let last=0;
while(last!==reached.size){
 last=reached.size;
 for(const i of [...reached])for(let j=0;j<axes.length;j++){
  if(reached.has(j))continue;
  if(axes[i].some(([x,z])=>axes[j].some(([a,b])=>Math.hypot(x-a,z-b)<1.70)))reached.add(j);
 }
}
if(reached.size!==GARDEN_ROUTES.length){console.log('DISCONNECTED', [...Array(axes.length).keys()].filter(i=>!reached.has(i)));bad++;}
if(gardenPavingField(SUMMER_GAZEBO.x,SUMMER_GAZEBO.z)>=0||!gardenClear(SUMMER_GAZEBO.x,SUMMER_GAZEBO.z))bad++;
if(!gardenClear(GROVE_OPENING.x,GROVE_OPENING.z-1.6)||!gardenClear(GROVE_OPENING.x,GROVE_OPENING.z+1.6)){console.log('GROVE OPENING BLOCKED');bad++;}
for(const m of GARDEN_MONOLITHS){
 const n=m.positions.length/3,edge=new Map();
 let volume=0,base=Infinity;
 for(let j=1;j<m.positions.length;j+=3)base=Math.min(base,m.positions[j]);
 for(let j=0;j<m.indices.length;j+=3){
  const tri=m.indices.slice(j,j+3);
  for(let k=0;k<3;k++){
   const a=tri[k],b=tri[(k+1)%3],edgeId=Math.min(a,b)*n+Math.max(a,b);
   edge.set(edgeId,(edge.get(edgeId)||0)+1);
  }
  const [a,b,c]=tri.map(i=>[m.positions[i*3]-m.x,m.positions[i*3+1],m.positions[i*3+2]-m.z]);
  volume+=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);
 }
 const e=[...edge.values()];
 if(base>=-.025||e.some(n=>n!==2)||n-edge.size+m.indices.length/3!==2||volume<=0||
    !rockBlocks(m.x,m.z)||rockBlocks(m.x+m.r*1.35+.20,m.z)&&!rockBlocks(m.x+m.r*1.35-.01,m.z)){
  console.log('STONE MESH/FOOTPRINT FAILED',m.x,m.z,volume,base,n-edge.size+m.indices.length/3);bad++;
 }
}
console.log('CLOSED GROUNDED BOULDERS',GARDEN_MONOLITHS.length);
const planted=groundcoverPlan(GARDEN_PLANTS);
if(GARDEN_PLANTS.length+planted.length<2500){console.log('PLANTING COVERAGE BELOW TARGET');bad++;}
console.log('COUNT OF PLANTED SPECIMENS AND GROUPS',GARDEN_PLANTS.length+planted.length);
for(const g of WALL_GARDENS){
 const border=planted.filter(([x,z])=>Math.abs(1-Math.hypot((x-g.x)/g.rx,(z-g.z)/g.rz))<.32);
 if(border.length<17||gardenPavingField(g.x,g.z)<.60){
  console.log('CLEARING FAILED',g.id,border.length);bad++;
 }
}
for(const [i,v] of GARDEN_STATIONS.slice(27,30).entries()){
 const x=v.x-Math.sin(v.yaw)*1.45,z=v.z-Math.cos(v.yaw)*1.45;
 if(gardenPavingField(x,z)>=0||gardenTrailStyle(x,z)[i]<.82){console.log('PAVING STYLE FAILED',i);bad++;}
}
const forms=initTreeForms(GARDEN_PLANTS);
for(const k of treeSpecies){
 const a=GARDEN_PLANTS.filter(([kind,x,z,,seed])=>kind===k&&forms.has(treeFormKey(kind,x,z,seed)));
 const unique=new Set(a.map(([kind,x,z,,seed])=>forms.get(treeFormKey(kind,x,z,seed))[10]));
 if(unique.size!==3){console.log('TREE FORM FAILED',k,unique.size);bad++;}
}
for(const k of ['iris','hosta','redleaf'])if(planted.filter(p=>p[4]===k).length<20){console.log('UNDERSTOREY FAILED',k);bad++;}
console.log('TREE SPECIES WITH 3 DISTINCT FORMS',treeSpecies.length);
console.log('WALL CLEARINGS',WALL_GARDENS.length,'GROUND STYLES',3);
console.log('CONNECTED ROUTES',reached.size);
console.log('ROUTE BAD',bad); if(process.argv.includes('--strict')&&bad)process.exitCode=1;
