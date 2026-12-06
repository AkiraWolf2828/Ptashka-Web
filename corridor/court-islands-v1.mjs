import {grounds} from './grounds-v1.mjs';
import {innerYard} from './courtyard-v1.mjs';
import {residencePlan} from './residence-v1.mjs';
import {northResidence} from './north-residence-v1.mjs';
import {imperialWing} from './imperial-wing-v1.mjs';
import {shinWing,waitingCourt} from './shin-wing-v1.mjs';
import {gardenPlan} from './garden-v1.mjs';
import {eastGardenPlan} from './east-garden-v1.mjs';
import {ESCORT_PATH} from './escort-route-v1.mjs';
import {streetLampPosition} from './street-lantern-placement-v1.mjs';

const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const inside=(b,x,z,r=0)=>x>=b.x0+r&&x<=b.x1-r&&z>=b.z0+r&&z<=b.z1-r;
const rectDistance=(b,x,z)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1));
const dist=(a,x,z)=>Math.hypot(x-a.x,z-a.z);
const R=n=>{const f=Math.sin(9.501+n*19.881)*43758.5453;return f-Math.floor(f);};
const nearRun=(line,x,z,r)=>line.some(([a,b],i)=>{
 if(!i)return false;
 const [u,v]=line[i-1],du=a-u,dv=b-v;
 const t=clamp(((x-u)*du+(z-v)*dv)/(du*du+dv*dv||1),0,1);
 return Math.hypot(x-u-t*du,z-v-t*dv)<r;
});
const old=[
 ['inner-yard',innerYard.bounds,innerYard.lawns,'pond',innerYard.trees,innerYard.posts],
 ['first-residence',residencePlan.bounds,residencePlan.lawns,'residence',residencePlan.trees,residencePlan.posts],
 ['north-residence',northResidence.bounds,northResidence.lawns,'residence',northResidence.trees,northResidence.posts],
 ...imperialWing.courts.map(c=>[c.id,c.bounds,c.lawns,c.id==='upperCourt'?'pond':'residence',c.trees,c.lamps]),
 ['junior-concubines',shinWing.court,shinWing.lawns,'ladies',shinWing.trees,shinWing.posts],
 ['waiting-court',waitingCourt.bounds,waitingCourt.lawns,'ladies',waitingCourt.trees,waitingCourt.posts]
];
const overdressed=[...grounds.courts.filter(c=>c.style==='garden').map(c=>c.b),gardenPlan.bounds,eastGardenPlan.bounds];
const existingTrees=[...grounds.trees,...old.flatMap(([, , , ,t])=>t??[])];
const gates=[...grounds.gates,...grounds.doors,...grounds.thresholds,...shinWing.gates];
const pointLamps=[
 ...grounds.lanterns.map(([x,z])=>streetLampPosition(x,z)),
 ...old.flatMap(([, , , , ,p])=>p??[]).map(([x,z])=>[x,z])
].map(([x,z])=>({x,z}));
const water=grounds.water.map(o=>o.b).concat(innerYard.pool);
const scenery=[...grounds.halls.map(o=>o.b),...grounds.rockeries.map(({x,z,r})=>({x0:x-r,x1:x+r,z0:z-r,z1:z+r})),
 ...grounds.serviceProps.map(p=>p.b),
 ...grounds.ladiesDecor.benches.map(({x,z,w,d})=>({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2}))];
const existingPaths=[...innerYard.paths,...innerYard.bridges,...residencePlan.paths,...northResidence.paths,
 ...imperialWing.links.flatMap(l=>l.arms),...shinWing.arms,
 ...grounds.formal.links.flatMap(l=>[l.b,...(l.ramps??[]).map(a=>a.b)]).filter(Boolean)];
const beds=grounds.lawns.map(b=>{
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
 const c=grounds.courts.find(c=>inside(c.b,x,z));
 return {b,id:c?.id??'perimeter',theme:c?.style??'plaza'};
}).concat(old.flatMap(([id,b,patches,theme])=>patches.map(p=>({b:p,id,theme}))));
export const COURT_ISLAND_BEDS=Object.freeze(beds.filter(({b})=>!overdressed.some(a=>inside(a,(b.x0+b.x1)*.5,(b.z0+b.z1)*.5))));
const palettes={
 plaza:['jade','moss','jade','sedge','cream','jade','fern','moss'],
 royal:['jade','moss','cream','redleaf','jade','fern','peony','hosta'],
 service:['jade','moss','sedge','fern','ivory','ground','jade','hosta'],
 ladies:['azalea','jade','peony','rose','hosta','eastCamellia','cream','fern'],
 residence:['moss','rose','jade','hosta','cream','redleaf','fern','violet'],
 pond:['hosta','fern','jade','cream','sedge','rose','moss','peony']
};
const low=new Set(['sedge','fern','hosta','ground','violet']);
export function courtIslandPermit(b,x,z,r,tree=false){
 if(!inside(b,x,z,r+.05)||overdressed.some(a=>rectDistance(a,x,z)<r+.06))return false;
 const legacy=grounds.reserves.some(a=>inside(a,x,z,r+.10));
 if((!legacy&&grounds.paths.some(a=>rectDistance(a,x,z)<r+.08))||existingPaths.some(a=>rectDistance(a,x,z)<r+.08)||
    water.some(a=>rectDistance(a,x,z)<r+.30))return false;
 if(gates.some(a=>dist(a,x,z)<(tree?2.75:1.55)+r)||pointLamps.some(a=>dist(a,x,z)<.40+r))return false;
 if(nearRun(ESCORT_PATH,x,z,r+(tree?2.25:.84)))return false;
 if(scenery.some(a=>rectDistance(a,x,z)<r+.10))return false;
 return !existingTrees.some(a=>dist(a,x,z)<(tree?2.15+.72*r:r*.70+.20));
}
const treesNear=new Map();
const key=(x,z)=>Math.floor(x/8)+','+Math.floor(z/8);
function layout({b,id,theme},i){
 const W=b.x1-b.x0,D=b.z1-b.z0,min=Math.min(W,D),rows=[],treeRows=[],style=palettes[theme]??palettes.residence;
 const seed=2147+i*6023;
 const plant=(kind,x,z,r,h,n,tree=false)=>{
  if(!courtIslandPermit(b,x,z,r,tree))return false;
  if(rows.some(o=>dist(o,x,z)<(r+o.r)*(tree?1.06:o.tree&&low.has(kind)?.54:.79)))return false;
  const row=Object.freeze({kind:kind==='ivory'?'cream':kind,x,z,r,h,seed:n,tree});rows.push(row);
  if(tree){treeRows.push(row);const tile=key(x,z);if(!treesNear.has(tile))treesNear.set(tile,[]);treesNear.get(tile).push(row);}
  return true;
 };
 // Tall accents stay in the middle of broad beds, not on the entrance axis.
 const tall=min>5.8?Math.min(3,Math.max(1,Math.floor(W*D/68))):0;
 for(let j=0;j<57&&treeRows.length<tall;j++){
  const n=seed+j*89.263,x=b.x0+W*(.18+.64*R(n)),z=b.z0+D*(.18+.64*R(n+9));
  const k=theme==='ladies'?'magnolia':theme==='service'?'cypress':theme==='plaza'?'pine':j%3===0?'magnolia':'ginkgo';
  const r=Math.min(min*.30,1.14+.52*R(n+7));
  plant(k,x,z,r,2.4+1.55*R(n+31),n,true);
 }
 // Interlaced drifts: wide masses, flowers on the edges, low fillers in gaps.
 const pitch=Math.max(1.15,Math.min(3.1,Math.sqrt(W*D/36)));
 const nx=Math.max(1,Math.ceil(W/pitch)),nz=Math.max(1,Math.ceil(D/pitch)),dx=W/nx,dz=D/nz,cells=[];
 for(let j=0;j<nz;j++)for(let k=0;k<nx;k++){
  const n=seed+j*17.83+k*101.19;
  cells.push({n,x:b.x0+(k+.5+(R(n)-.5)*.51)*dx,z:b.z0+(j+.5+(R(n+1)-.5)*.51)*dz,
   style:(Math.floor(j/2)+k+Math.floor(R(n+37)*3))%style.length});
 }
 for(const {n,x,z,style:s} of cells){
  const k=style[s],r=Math.min(min*.30,Math.min(dx,dz)*(.42+.24*R(n+9)));
  plant(k,x,z,r,Math.min(low.has(k)?.53:1.18,r*(low.has(k)?.58:.78)+.16*R(n+47)),n);
 }
 const limit=Math.min(88,Math.max(min<1.6?3:7,Math.ceil(nx*nz*1.30)));
 for(let j=0;j<Math.min(480,limit*8)&&rows.length<limit;j++){
  const n=seed+12907+j*115.19,x=b.x0+W*R(n),z=b.z0+D*R(n+17);
  const k=style[(j+3)%style.length],r=Math.min(min*.29,Math.max(.16,pitch*(.24+.17*R(n+23))));
  plant(k,x,z,r,Math.min(low.has(k)?.46:.80,r*.79+.12),n);
 }
 // Slim borders where an existing path already cuts a lawn; select only
 // non-trunk plants so the original walking line remains open.
 if(rows.length<5)for(let j=0;j<320&&rows.length<8;j++){
  const n=seed+66391+j*53.03;
  plant(j%4===0?'violet':j%3===0?'sedge':'hosta',b.x0+W*R(n),b.z0+D*R(n+9),
   Math.min(.25,min*.29),.18+.16*R(n+11),n);
 }
 return Object.freeze({id,b,rows:Object.freeze(rows)});
}
export const COURT_ISLANDS=Object.freeze(COURT_ISLAND_BEDS.map(layout));
export function courtIslandClear(x,z){
 const a=Math.floor(x/8),b=Math.floor(z/8);
 for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){
  if(treesNear.get(i+','+j)?.some(o=>dist(o,x,z)<.32))return false;
 }
 return true;
}
