import {CatmullRomCurve3,Vector3} from 'three';
import {grounds,groundsAt} from './grounds-v1.mjs';
import {stoneModel,stoneMargin,footprintDistance} from './garden-weathered-stone-v1.mjs';
let garden=grounds.courts.find(c=>c.id==='imperial-garden');
export const GARDEN_BOUNDS=garden.b;
const D=(x,z,a,b)=>Math.hypot(a-x,b-z);
const hash=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
const nearBox=(x,z,b,d=0)=>x>b.x0-d&&x<b.x1+d&&z>b.z0-d&&z<b.z1+d;
export const inImperialGarden=(x,z)=>nearBox(x,z,GARDEN_BOUNDS);
export const nativeGardenTrees=grounds.trees.filter(e=>inImperialGarden(e.x,e.z));
export const nativeGardenRocks=grounds.rockeries.filter(e=>inImperialGarden(e.x,e.z));
export const pool=grounds.water.find(w=>w.id==='imperial-garden:pond');
export const PAVILION={x:183,z:-338.5,r:4.15,n:4,yaw:Math.PI/4,big:true};
export const GAZEBO={x:56.2,z:-348.85,r:2.99,n:8,yaw:Math.PI/8,big:false};
export const SUMMER_GAZEBO={x:37.5,z:-294.95,r:3.26,n:6,yaw:Math.PI/6,big:false,summer:true};
export const GROVE_OPENING={x:111,z:-374};
export const BENCHES=[[87.4,-359.7,.1],[104.1,-317.4,Math.PI],[178.7,-333,Math.PI/2],[202.25,-322.5,Math.PI*.20]];
export const STONES=[
 [88.7,-366.9,1.52,3.8,.56],[78,-367.7,1.24,2.50,-.22],[72,-365,1.56,2.96,1.7],
 [155,-347,1.4,2.15,1.14],[186.8,-357.1,1.13,2.42,.14],[184.8,-357.63,.93,1.87,.52],
 [43.5,-347.6,1.36,2.70,-.34],[123.9,-315.1,.95,1.50,.22]
];
const nearFeature=(x,z)=>[PAVILION,GAZEBO,SUMMER_GAZEBO].some(g=>D(x,z,g.x,g.z)<g.r+1.15)||
 D(x,z,GROVE_OPENING.x,GROVE_OPENING.z)<3.6||BENCHES.some(([a,b])=>D(x,z,a,b)<2.10)||
 STONES.some(([a,b,r])=>D(x,z,a,b)<r+.85);
const waterNear=(x,z,pad=0)=>nearBox(x,z,pool.b,pad);
export const GARDEN_ROUTES=[
 {id:'south-entry',w:1.55,points:[[162,-291.1],[162,-301.8],[160.3,-312.0],[162,-325],[162,-338.5]]},
 {id:'north-entry',w:1.57,points:[[162,-386.0],[162,-375.5],[162,-360],[162,-348],[162,-338.5]]},
 {id:'west-entry',w:1.24,points:[[18.6,-300],[31,-300.7],[44,-301.0],[55.2,-301.0],[65,-304.1],[73,-307.0],[90,-308.2],[97.4,-308.8]]},
 {id:'south-shore',w:1.15,points:[[55.2,-301.0],[59.8,-314.3],[70.7,-319.1],[84.3,-318.6],[97.4,-318.65],[108.4,-319.25],[115.7,-319.54],[118,-318.9],[121.5,-317.8],[128,-317.9],[141,-320.0],[150,-315.7],[160.3,-312.0]]},
 {id:'flower-path',w:1.03,points:[[97.4,-308.8],[98,-314.2],[97.4,-318.65]]},
 {id:'west-bank',w:1.05,points:[[59.8,-314.3],[57.4,-328.1],[60.4,-338.5],[61.5,-345.5],[61.5,-356.8],[57.4,-362.3],[50.3,-365.5],[43.5,-374.5],[51,-382],[60,-382.5],[78,-381.7],[94.3,-377.9]]},
 {id:'west-bridge',w:1.16,points:[[60.4,-338.5],[62.9,-338.5],[64.89,-338.5]]},
 {id:'gazebo',w:1.0,points:[[61.5,-345.5],[60.3,-348.3],[56.2,-348.85],[51.8,-350.4],[50.8,-357],[50.3,-365.5]]},
 {id:'east-bridge',w:1.18,points:[[124.5,-338.5],[130.9,-338.5],[149.5,-339],[162,-338.5]]},
 {id:'east-bank',w:1.09,points:[[128,-317.9],[130.9,-328.2],[130.9,-338.5],[131.1,-350.9],[128.3,-359.6],[119.0,-365.1],[111.4,-367.9],[102,-362.4],[87.0,-360.9]]},
 {id:'north-shore',w:1.04,points:[[61.5,-356.8],[69,-359.6],[79,-360.1],[87,-360.9],[102,-362.4],[111.4,-367.9]]},
 {id:'moon-grove',w:1.12,points:[[94.3,-377.9],[101.7,-374],[111,-374],[125.1,-374],[143.4,-377],[151,-380],[162,-382]]},
 {id:'pavilion',w:1.32,points:[[162,-338.5],[174,-338.5],[183,-338.5],[189.3,-338.2],[192.7,-341.4],[197,-340.8],[207.9,-337]]},
 {id:'east-long',w:1.18,points:[[183,-338.5],[181,-328],[184,-318.4],[191,-311.1],[208,-314.8],[219.0,-313],[219.0,-305],[225,-300],[226,-300]]},
 {id:'north-east',w:1.10,points:[[183,-338.5],[180.1,-345.1],[176,-357.2],[172.9,-368.4],[175.4,-376.2],[172,-382],[162,-382]]},
 {id:'east-grove',w:1.05,points:[[207.9,-337],[207,-346.1],[203.6,-356.9],[199,-369.4],[197,-380.3],[189.1,-382],[172,-382]]},
 {id:'meadow-cross',w:1.12,points:[[160.3,-312.0],[170.8,-307.0],[182.3,-311.1],[191,-311.1]]},
 {id:'summer-gazebo',w:1.02,points:[[29.0,-300.64],[31.8,-297.45],[35.0,-295.33],[37.5,-294.95],[40.6,-295.50],[43.0,-297.62],[44,-301]]},
];
function distanceSegment(x,z,a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));
 return D(x,z,a[0]+t*dx,a[1]+t*dz);
}
export const gardenCurve=points=>new CatmullRomCurve3(points.map(([x,z])=>new Vector3(x,0,z)),false,'centripetal');
const rawPath=(b)=>b.x1>17&&b.x0<227&&b.z1> -388&&b.z0< -289;
const nativePaths=grounds.paths.filter(rawPath).map(b=>({
 x0:Math.max(GARDEN_BOUNDS.x0,b.x0),x1:Math.min(GARDEN_BOUNDS.x1,b.x1),
 z0:Math.max(GARDEN_BOUNDS.z0,b.z0),z1:Math.min(GARDEN_BOUNDS.z1,b.z1)
}));
const nativeDist=(x,z,b)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1));
const cells=new Map(), pitch=8;
export const PAVING_SPANS=[...nativePaths];
const key=(x,z)=>Math.floor(x/pitch)+':'+Math.floor(z/pitch);
for(const [id,{w,points}] of GARDEN_ROUTES.entries()){
 const c=gardenCurve(points),p=c.getSpacedPoints(Math.ceil(c.getLength()/.40)).map(q=>[q.x,q.z]);
 for(let j=1;j<p.length;j++){
  const a=p[j-1],b=p[j],rec=[a,b,w,id],extent=8+w;
  PAVING_SPANS.push({x0:Math.min(a[0],b[0])-w-.58,x1:Math.max(a[0],b[0])+w+.58,
                    z0:Math.min(a[1],b[1])-w-.58,z1:Math.max(a[1],b[1])+w+.58});
  for(let x=Math.floor((Math.min(a[0],b[0])-extent)/pitch);x<=Math.floor((Math.max(a[0],b[0])+extent)/pitch);x++)
   for(let z=Math.floor((Math.min(a[1],b[1])-extent)/pitch);z<=Math.floor((Math.max(a[1],b[1])+extent)/pitch);z++){
    const k=x+':'+z;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(rec);
   }
 }
}
function rectField(x,z,b,r=0){
 const w=(b.x1-b.x0)*.5,h=(b.z1-b.z0)*.5;
 const qx=Math.abs(x-(b.x0+w))-w+r,qz=Math.abs(z-(b.z0+h))-h+r;
 return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-r;
}
const merge=(a,b,k)=>Math.min(a,b)-Math.max(0,k-Math.abs(a-b))**2/(4*k);
function ribbons(x,z){
 let d0=99,d1=99,id0=-1,id1=-1;
 for(const [a,b,w,id] of cells.get(key(x,z))||[]){
  const d=distanceSegment(x,z,a,b)-w;
  if(id===id0){d0=Math.min(d,d0);}
  else if(id===id1){
   d1=Math.min(d,d1);
   if(d1<d0){[d0,d1]=[d1,d0];[id0,id1]=[id1,id0];}
  }else if(d<d0){d1=d0;id1=id0;d0=d;id0=id;}
  else if(d<d1){d1=d;id1=id;}
 }
 return merge(d0,d1,.95);
}
export function gardenPavingField(x,z){
 let native=99;
 for(const b of nativePaths)native=Math.min(native,rectField(x,z,b,.23));
 const ground=Math.max(rectField(x,z,GARDEN_BOUNDS),-rectField(x,z,pool.b));
 const bridge=rectField(x,z,pool.span);
 return Math.max(merge(ribbons(x,z),native,.78),Math.min(ground,bridge));
}
export function pathClearance(x,z){
 let d=gardenPavingField(x,z);
 for(const b of nativePaths)d=Math.min(d,nativeDist(x,z,b));
 return d;
}
const awayFromRoute=(x,z,pad)=>pathClearance(x,z)>pad;
// Slabs mark the formal axes, irregular setts the shore, and gravel
// the quieter loops. Neighboring bands blend without a join line.
const byTrail=[0,0,2,1,1,2,0,1,0,1,1,2,0,2,2,2,2,2];
export function gardenTrailStyle(x,z){
 const d=[60,60,60];
 for(const [a,b,w,id] of cells.get(key(x,z))||[]){
  const k=byTrail[id]??2;
  d[k]=Math.min(d[k],distanceSegment(x,z,a,b)-w);
 }
 for(const b of nativePaths)d[0]=Math.min(d[0],rectField(x,z,b,.23)-.035);
 const low=Math.min(...d),v=d.map(t=>Math.max(0,1-(t-low)/1.24)**2),sum=v[0]+v[1]+v[2];
 return v.map(t=>t/sum);
}
export const WALL_GARDENS=[
 {id:'west-rill',x:27.3,z:-342.4,rx:5.4,rz:8.2,theme:0}, // moss, ferns, layered pine
 {id:'west-gate',x:29.0,z:-311.4,rx:5.7,rz:4.55,theme:1}, // blossoms and lawn
 {id:'north-moon',x:122.3,z:-382.1,rx:8.3,rz:3.26,theme:0},
 {id:'north-bamboo',x:200.1,z:-382.45,rx:8.2,rz:2.86,theme:0},
 {id:'east-maple',x:219.5,z:-358.7,rx:3.99,rz:7.7,theme:2}, // autumn reds
 {id:'east-pond',x:220.3,z:-325.3,rx:3.23,rz:5.22,theme:0},
 {id:'south-plum',x:79.4,z:-295.91,rx:10.4,rz:3.33,theme:1},
 {id:'south-peony',x:124.4,z:-296.1,rx:9.55,rz:3.7,theme:1},
 {id:'south-east',x:199.5,z:-294.1,rx:7.8,rz:2.77,theme:2}
];
const lawnDistance=(g,x,z)=>Math.hypot((x-g.x)/g.rx,(z-g.z)/g.rz);
export const clearingCore=(x,z)=>WALL_GARDENS.some(g=>lawnDistance(g,x,z)<.69);

// These same dimensions draw the grounded stones and define their footprints.
const shapePiece=(x,z,a,b,h,yaw,kind)=>({x,z,a,b,h,yaw,kind});
function rocks(){
 const p=[];
 for(const [i,[x,z,r,h,angle]] of STONES.entries()){
  p.push(shapePiece(x,z,r*.975,r*.72,Math.max(.38,r*.36),angle,'monolith-plan'));
  for(let j=0;j<4;j++){
   const t=i*.61+j*2.39,d=r*(1.12+.20*hash(i*63+j)),
         u=x+Math.cos(t)*d,v=z+Math.sin(t)*d,m=r*(.19+.13*hash(i*31+j+13));
   if(awayFromRoute(u,v,m+.32)&&!waterNear(u,v,m+.18))p.push(shapePiece(u,v,m,m*.80,.39+m*.34,t,'scree'));
  }
 }
 for(const [i,{x,z,r,h}] of nativeGardenRocks.entries()){
  const a=Math.min(r*.85,Math.max(.5,pathClearance(x,z)-.35)),b=a*(.70+.14*hash(i+83)),rot=hash(i+86)*Math.PI*2;
  p.push(shapePiece(x,z,a,b,h*.95,rot,'bedrock'));
  for(let j=0;j<3;j++){
   const t=i*1.62+j*2.39,d=r*(.67+j*.20),
         u=x+Math.cos(t)*d,v=z+Math.sin(t)*d,m=r*(.22+.12*hash(i*61+j));
   if(awayFromRoute(u,v,m+.38)&&!waterNear(u,v,m+.18))p.push(shapePiece(u,v,m,m*.82,h*(.24+j*.05),t,'scree'));
  }
 }
 return p;
}
export const ROCK_PIECES=rocks();
export const GARDEN_MONOLITHS=STONES.map((spec,seed)=>{
 const [x,z,r]=spec;return {x,z,r,...stoneModel(spec,seed)};
});
export function rockBlocks(x,z){
 for(const m of GARDEN_MONOLITHS)
  if(D(x,z,m.x,m.z)<m.r*1.17+stoneMargin&&footprintDistance(x,z,m.foot)<stoneMargin)return true;
 for(const r of ROCK_PIECES){
  if(r.kind==='monolith-plan'||r.h<.27||Math.hypot(x-r.x,z-r.z)>Math.max(r.a,r.b)+.26)continue;
  const c=Math.cos(r.yaw),s=Math.sin(r.yaw),u=x-r.x,v=z-r.z;
  if(((u*c+v*s)/(r.a*1.03+.20))**2+((-u*s+v*c)/(r.b*1.03+.20))**2<1)return true;
 }
 return false;
}

export const plantEnvelope=([kind,x,z,h,i,spread=1])=>
 ({pine:.73,cypress:1.75,ginkgo:.77,sophora:3.72,crabapple:.86,magnolia:.86,bamboo:2.05,peony:.66,maple:1.27,plum:.86}[kind]??.9)*spread;

const farFromTrees=(x,z,trees,pad)=>trees.every(t=>D(x,z,t[1],t[2])>pad);
export function canPlace(x,z,margin=0){
 return inImperialGarden(x,z)&&groundsAt(x,z,true,false)&&!waterNear(x,z,margin)&&
 !nearFeature(x,z)&&[PAVILION,GAZEBO,SUMMER_GAZEBO].every(g=>D(x,z,g.x,g.z)>g.r+.8+margin);
}
const decorations=(x,z,pad)=>ROCK_PIECES.some(({x:a,z:b,a:r,b:t})=>D(x,z,a,b)<Math.max(t,r)+pad);
function fits(row,positions,margin=.15){
 const [kind,x,z]=row,r=plantEnvelope(row);
 return x>19.65&&x<224.1&&z> -385.35&&z< -291.7&&groundsAt(x,z,true,false)&&
 !waterNear(x,z,r*.62+.32)&&awayFromRoute(x,z,r+margin)&&!decorations(x,z,r*.47+.4)&&
 !nearFeature(x,z)&&farFromTrees(x,z,positions,kind==='peony'?.72:kind==='bamboo'?1.5:2.3);
}
function positionPlants(items,reserve=[]){
 const held=[...reserve],fixed=[],move=[];
 for(const a of items){
  if(fits(a,held)){held.push(a);fixed.push(a);}
  else move.push(a);
 }
 for(const a of move){
  const [kind,x,z,h,seed]=a;
  let found=null;
  for(let ring=1;ring<=31&&!found;ring++)for(let j=0;j<20&&!found;j++){
   const t=(j/20+hash(seed+ring*.737)*.15)*Math.PI*2;
   const candidate=[kind,x+Math.cos(t)*ring*.41,z+Math.sin(t)*ring*.41,...a.slice(3)];
   if(fits(candidate,held))found=candidate;
  }
  if(!found)continue;
  held.push(found);fixed.push(found);
 }
 const idx=new Map(fixed.map(p=>[p[4],p]));
 return items.map(x=>idx.get(x[4])).filter(Boolean);
}
const belts=[
 [29,99,-385,-357,['pine','cypress','ginkgo','maple','pine','cypress'],14],
 [28,149,-357,-296,['sophora','magnolia','pine','plum','crabapple','maple','cypress'],12],
 [96,156,-384,-344,['ginkgo','magnolia','cypress','maple','pine','ginkgo','plum'],13],
 [169,219,-384,-342,['pine','ginkgo','maple','cypress','plum','crabapple','pine'],14],
 [169,221,-336,-295,['magnolia','crabapple','sophora','plum','pine','maple','magnolia'],13],
 [20,48,-332,-296,['maple','pine','magnolia','ginkgo','plum'],10],
 [49,88,-303,-292,['crabapple','plum','maple','pine','cypress'],9],
 [208,224,-372,-328,['pine','maple','magnolia','plum'],7]
];
export function imperialPlantPlan(approved){
 const stand=positionPlants(approved);
 const woody=stand.filter(([k])=>k!=='peony'&&k!=='bamboo');
 const species=['pine','cypress','magnolia','crabapple','pine','ginkgo','cypress','sophora','pine','ginkgo'];
 const fallback=[];
 for(const [i,t] of nativeGardenTrees.entries()){
  // Remap legacy positions through the same clear walk envelope.
  const k=species[i%species.length];
  const height=(k==='sophora'?4.8:k==='crabapple'?4.35:k==='magnolia'?4.65:5.21)*t.s;
  fallback.push([k,t.x,t.z,height,159+i,1,true]);
 }
 for(const item of positionPlants(fallback,stand)){stand.push(item);woody.push(item);}
 for(const [i,[x0,x1,z0,z1,kinds,n]] of belts.entries()){
  let m=0;
  for(let j=0;j<550&&m<n;j++){
   const h=i*919+j*3+860,x=x0+(x1-x0)*hash(h),z=z0+(z1-z0)*hash(h+1);
   const k=kinds[m%kinds.length],height=(k==='pine'?4.6:k==='crabapple'?3.74:k==='sophora'?4.55:k==='plum'?3.6:k==='maple'?3.9:4.7)+.82*hash(h+2);
   const item=[k,x,z,height,3000+i*743+j,1,true];
   if(!canPlace(x,z,2.10)||!fits(item,stand,.25)||!farFromTrees(x,z,woody,5.15))continue;
   stand.push(item);woody.push(item);m++;
  }
 }
 const flowerBeds=[[52,-311,4.0,6],[76,-315,3.1,6],[81,-363.9,3.8,6],[100.8,-376.9,3.5,6],[119.5,-360,3,6],
   [134.5,-344.3,4,6],[174.1,-330.7,3.3,6],[183.8,-321.4,4.5,6],[202,-313.6,4.7,7],[205,-363,4.5,6]];
 const bambooSites=[[44,-337],[61,-365],[79,-378],[102,-358.2],[116,-315.7],[137,-356],[173,-365],[192,-349],[208,-332],[212,-302]];
 for(const [i,[x,z]] of bambooSites.entries())if(canPlace(x,z,.80)&&fits(['bamboo',x,z,3.22+hash(i+448)*1.12,701+i,1,true],stand,.23)){
  stand.push(['bamboo',x,z,3.22+hash(i+448)*1.12,701+i,1,true]);
 }
 for(const [i,[x,z,r,n]] of flowerBeds.entries())for(let j=0;j<n*3;j++){
  const h=i*149+j*3+971, a=hash(h)*Math.PI*2,d=(.25+.75*hash(h+1))*r;
  const u=x+Math.cos(a)*d,v=z+Math.sin(a)*d*.67;
  const item=['peony',u,v,.56+hash(h+2)*.49,971+i*24+j,1,true];
  if(!canPlace(u,v,.30)||!fits(item,stand,.17))continue;
  stand.push(item);
 }
 for(const [j,g] of WALL_GARDENS.entries()){
  const species=g.theme===1?['plum','crabapple','magnolia','pine']:g.theme===2?['maple','maple','cypress','ginkgo']:['pine','cypress','ginkgo','magnolia'];
  let planted=0;
  for(let i=0;i<42&&planted<3;i++){
   const k=8121+j*129+i*5,f=hash(k)*Math.PI*2,r=1.04+.48*hash(k+1);
   const x=g.x+Math.cos(f)*g.rx*r,z=g.z+Math.sin(f)*g.rz*r,kind=species[planted%species.length];
   const p=[kind,x,z,(kind==='plum'?3.57:kind==='maple'?3.76:4.46)+.45*hash(k+2),k,1,true];
   if(!fits(p,stand,.41)||!farFromTrees(x,z,woody,4.35))continue;
   stand.push(p);woody.push(p);planted++;
  }
 }
 return stand;
}
export function groundcoverPlan(stand){
 const patches=[
 [42,-311,9,5,21],[70,-311,6,6,20],[86,-320,14,2,16],[114,-316,15,4,28],
 [57,-359,6,8,22],[73,-367,14,8,46],[91,-374,13,9,32],[114,-379,14,7,30],
 [133,-362,11,8,28],[145,-350,11,9,25],[172,-349,10,9,28],
 [185,-325,12,8,32],[193,-376,21,8,40],[211,-312,11,9,31],[184,-304,12,6,30],
 [140,-310,13,8,24],[49,-345,6,11,28],[208,-341,9,13,25],[142,-379,13,9,24],
 [91.0,-312.5,5.3,4.2,22],[102.8,-313.6,4.8,4.0,23],[111.7,-313,4.6,3.8,15],[84,-358.0,9,3,18],
 [125.6,-355.6,4.5,5.3,24],[199,-331,8.5,4.5,33],
 [49,-373,9,10,37],[98,-351,6,3,14],[136,-323.6,10,8,33],[143,-361,13,9,35],
 [158,-332,9,9,34],[181,-351,10,7,33],[172,-376,9,7,34],[209,-376,11,8,36],
 [214,-344,7,12,35],[201,-308,10,7,33],[190,-317,9,8,27],[218,-303,6,7,26],
 [77,-294.4,11,4,27],[106,-301,10,7,32],[56,-319,11,8,28],[48,-331,7,8,27],
 [25,-304.1,5.4,3.8,24],[27.5,-294.5,6.6,2.1,25],[46.9,-295.0,6.1,2.5,34],
 [41.0,-309.4,8.5,4.7,30],[54,-304.0,12,4,29],[69.8,-296.1,12,3,33],
 [214,-364,9.3,7.3,36],[218,-353,6.2,6.1,26],[28.5,-321,9.3,7.0,37],
 ];
 const cover=[];
 for(const [k,[x,z,rx,rz,n]] of patches.entries())for(let j=0;j<n*3;j++){
  const h=k*327+j*5+33857,a=hash(h)*Math.PI*2,r=Math.sqrt(hash(h+1)),u=x+rx*r*Math.cos(a),v=z+rz*r*Math.sin(a);
  const shrub=j%3===0||j%8===1,size=shrub?.62+hash(h+2)*.74:.23+hash(h+2)*.40;
  if(clearingCore(u,v)||!canPlace(u,v,.33+size*.22)||!awayFromRoute(u,v,size*1.14+.24)||decorations(u,v,size*.40)||
    !farFromTrees(u,v,stand,shrub?.75:.27))continue;
  cover.push([u,v,size,a,shrub?['shrub','heath','spire'][Math.floor(hash(h+4)*3)]:j%6===2?'fern':j%5===3?'flower':'grass',h]);
  if(cover.filter(p=>Math.floor((p[5]-33857)/327)===k).length>=n)break;
 }
 for(const [j,g] of WALL_GARDENS.entries()){
  const pattern=g.theme===0?['shrub','fern','spire','fern','shrub','grass']:
    g.theme===1?['heath','heath','shrub','fern','flower','heath']:['spire','heath','shrub','fern','heath','shrub'];
  const skip=hash(j+57)*Math.PI*2;
  for(let i=0;i<68;i++){
   const k=j*500+i*5+15101,a=(i/68)*Math.PI*2+skip,stretch=.88+hash(k+2)*.35;
   const x=g.x+Math.cos(a)*g.rx*stretch,z=g.z+Math.sin(a)*g.rz*stretch;
   const kind=pattern[i%pattern.length],size=.39+hash(k+1)*(kind==='spire'||kind==='shrub'?1.0:.54);
   if(!canPlace(x,z,.35+size*.20)||!awayFromRoute(x,z,size*1.14+.24)||decorations(x,z,size*.49)||
      !farFromTrees(x,z,stand,.66+size*.29)||cover.slice(-225).some(([a,b,r])=>D(x,z,a,b)<.31+(r+size)*.185))continue;
   cover.push([x,z,size,a,kind,k]);
  }
 }
 const herbBeds=[
  ['hosta',30.5,-338.8,4.0,4.0,13],['hosta',47.1,-347.6,4.3,4.8,13],
  ['hosta',87.5,-371.8,5.4,3.3,13],['hosta',114,-377,5.9,3.9,14],
  ['hosta',181.5,-352.1,4.1,5.2,12],['hosta',218.7,-348,4.0,6.1,12],
  ['iris',60.6,-355.9,3.8,4.1,13],['iris',69.5,-362.2,4,2.2,14],
  ['iris',104.2,-357.6,5.7,2.4,15],['iris',128.0,-343.9,4.2,5.9,15],
  ['iris',109.9,-315.6,5.7,2.5,15],['iris',194.8,-345,4.8,4.3,13],
  ['redleaf',74.1,-298.6,9,3.8,8],['redleaf',213.2,-353,4.9,5.5,10],
  ['redleaf',49,-307.2,8.0,3.8,9],['redleaf',135,-373.6,7.2,4.4,9]
 ];
 for(const [j,[kind,x,z,rx,rz,n]] of herbBeds.entries()){
  let k=0;
  for(let i=0;i<n*7&&k<n;i++){
   const h=i*5+j*779+31025,a=hash(h)*Math.PI*2,r=Math.sqrt(hash(h+1));
   const u=x+Math.cos(a)*rx*r,v=z+Math.sin(a)*rz*r,size=kind==='redleaf'?.64+hash(h+2)*.49:.43+hash(h+2)*.42;
   if(clearingCore(u,v)||!canPlace(u,v,.35+size*.23)||!awayFromRoute(u,v,size*1.14+.24)||decorations(u,v,size*.45)||
      !farFromTrees(u,v,stand,.61+size*.26)||cover.slice(-225).some(([a,b,r])=>D(u,v,a,b)<.39+(r+size)*.24))continue;
   cover.push([u,v,size,a,kind,h]);k++;
  }
 }
 // Second planting layer: broad, connected masses in remaining gaps,
 // rather than random specimens in the centers of the nine glades.
 const drifts=[
  [29,-359,8.7,9.3,63,0],[34,-324,10.6,8.7,59,1],[26,-315,5.4,6.7,42,1],
  [52,-304,9.4,5.8,56,1],[67,-295,8.9,3.8,45,2],[97,-296,8.1,3.4,47,1],
  [101,-308,14,5.6,75,1],[135,-304,10.4,6.8,65,2],[153,-297,6.0,4.0,27,0],
  [182,-296,11.3,4.3,62,1],[209,-296,9.1,4.0,59,2],[218,-317,6.5,6.0,43,1],
  [214,-341,7.0,7.4,50,0],[217,-361,8.0,9.0,62,2],[217,-375,7.6,7.8,59,0],
  [188,-383,9.8,4.0,31,0],[164,-382,11.4,4.1,39,0],[141,-378,13.3,7.6,70,2],
  [108,-382,11,4.8,62,0],[83,-383,12,3.7,58,0],[55,-382,11.3,4.6,58,1],
  [39,-375,7.9,6.3,45,0],[53,-361,10.2,5.6,49,0],[98,-364,6.2,4.5,44,1],
  [140,-350,9.8,9.3,56,0],[177,-355,10.4,9.1,65,2],[194,-325,10.2,7.8,65,1],
  [191.8,-357.6,6.5,4.0,41,0],[178.9,-361,6.6,4.0,37,2],[216,-343.1,4.5,4.8,36,1]
 ];
 const occupied=new Map(),cell=2.1;
 const plantKey=(x,z)=>Math.floor(x/cell)+':'+Math.floor(z/cell);
 const remember=p=>{const k=plantKey(p[0],p[1]);if(!occupied.has(k))occupied.set(k,[]);occupied.get(k).push(p);};
 for(const p of cover)remember(p);
 const mix=[
  ['fern','hosta','shrub','spire','grass','shrub','hosta','shrub','fern','shrub'],
  ['heath','flower','shrub','heath','redleaf','iris','flower','heath','shrub','flower'],
  ['redleaf','heath','spire','flower','shrub','heath','redleaf','shrub','hosta','fern'],
 ];
 for(const [j,[x,z,rx,rz,n,style]] of drifts.entries()){
  let placed=0;
  for(let i=0;i<n*11&&placed<n;i++){
   const h=i*8+j*1931+981007,a=hash(h)*Math.PI*2,t=Math.sqrt(hash(h+1));
   const u=x+Math.cos(a)*rx*t,v=z+Math.sin(a)*rz*t;
   const kind=mix[style][(i+j)%mix[style].length],broad=['shrub','heath','spire','redleaf'].includes(kind);
   const size=broad?.49+hash(h+2)*.75:.34+hash(h+2)*.52;
   if(clearingCore(u,v)||!canPlace(u,v,.31+size*.22)||!awayFromRoute(u,v,size*1.14+.24)
      ||decorations(u,v,size*.42)||!farFromTrees(u,v,stand,.37+size*.31))continue;
   const ix=Math.floor(u/cell),iz=Math.floor(v/cell);
   let conflict=false;
   for(let a=-1;a<=1&&!conflict;a++)for(let b=-1;b<=1&&!conflict;b++){
    const q=occupied.get((ix+a)+':'+(iz+b))??[];
    if(q.some(([x,z,r])=>D(x,z,u,v)<.35+(r+size)*(broad?.38:.23)))conflict=true;
   }
   if(conflict)continue;
   const p=[u,v,size,a,kind,h];cover.push(p);remember(p);placed++;
  }
 }
 return cover;
}
