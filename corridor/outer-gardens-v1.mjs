import {grounds,groundsAt} from './grounds-v1.mjs';
import {distanceToRun} from './garden-v1.mjs';
import {random as R} from './side-garden-botany-v1.mjs';

const cfg=[
 {id:'cining-garden',seed:2611,theme:'cining',sizes:[28,282,514],colors:['jade','hosta','eastIvory','cream','jade','rose','fern','moss'],trees:['willow','cypress','magnolia','pine'],
  trails:[
   [[-129,46],[-142,46],[-149,48.5],[-160,49.5],[-170.5,50.2],[-173,59],[-171.4,66.5],[-172,77],[-168,83],[-156,85],[-147,84],[-140,81],[-133.8,79],[-129,81.3]],
   [[-172,77],[-175,82.5],[-171.6,88.5],[-167,90.4]],
   [[-171.4,66.5],[-168.1,66.5]],
   [[-129,57],[-120,54],[-113,51],[-102,53],[-98,59],[-103,66.5]],
   [[-106.1,66.5],[-106.1,75],[-101,81],[-91,84],[-86,89],[-80.8,90]]
  ], entries:[[-129,36],[-80.8,90]], rocks:[[-176,46,2.1,2.05],[-159,83,1.35,1.50],[-112,54.2,1.4,1.35]],
  benches:[[-166.9,92.4,.15],[-150.1,49.1,-.07],[-98,77,1.1]],
  accents:[[-134.5,63.15,'eastIvory',.78],[-134.64,70.42,'rose',.89],[-134.68,71.88,'fern',.66],[-122.85,64.1,'eastIvory',.88],[-121.2,68.85,'rose',.94],[-131.8,62.12,'rose',.82],[-131.64,70.7,'cream',.82]],
  specimen:[['willow',-159,51.9,8.9],['willow',-173.5,72.5,9.3],['willow',-143.0,81.5,8.5],['willow',-158.4,81.2,8.9],['magnolia',-120.0,49.4,7.8],['cypress',-114,84,9.9],['pine',-104,40,9.8]]},
 {id:'qianlong-garden',seed:7811,theme:'ningshou',sizes:[28,270,484],colors:['moss','redleaf','jade','eastCamellia','fern','eastIvory','peony','jade'],trees:['pine','ginkgo','cypress','magnolia','bamboo'],
  trails:[
   [[436,-255],[444,-252],[450,-251],[463,-250],[467.8,-246.6],[469.5,-239],[468.4,-232],[468,-221],[466,-213],[460,-210],[449,-210.5],[442,-209],[436,-207]],
   [[468.4,-232],[465.7,-231]],
   [[436,-256],[429,-255],[423,-251],[417,-244],[419,-237],[419,-231]],
   [[419,-231],[414.5,-226],[413,-220],[420,-215],[427,-213],[436,-211]],
   [[420,-215],[408,-209],[407,-199],[415,-196],[425,-195],[436,-196]]
  ], entries:[[436,-270],[436,-192],[400,-198],[470,-198]], rocks:[[409,-244,3.8,4.7],[412,-235,2.1,3.25],[423,-244.7,2.3,3.65],[472,-244,1.45,3.0],[460,-204.5,2.7,4.2],[411,-205.5,2.35,3.75],[452,-253.8,2.3,3.75],[467,-217,1.2,2.8]],
  benches:[[460,-208,.15],[405,-197,1.5]],
  specimen:[['pine',409,-240,8.5],['ginkgo',427,-264,9.2],['pine',450,-254,10.4],['pine',457,-206.5,10.1],['cypress',470.7,-224,8.4],['magnolia',422,-211,7.7],['bamboo',405.8,-217.8,5.9]]},
 {id:'east-garden-court',seed:9351,theme:'eastern',sizes:[11,110,220],colors:['peony','eastCamellia','eastIvory','azalea','jade','hosta','fern','violet'],trees:['magnolia','bamboo','ginkgo','willow'],
  trails:[
   [[358.5,-204],[355,-202],[350.67,-198],[350.71,-193.55],[350.71,-183],[350.72,-172.2],[354,-167.6],[358.5,-165]],
   [[362.6,-183],[365,-177.7],[364.7,-171.3],[362.0,-167.3],[358.5,-165]],
   [[358.5,-201],[362.8,-199],[364.7,-195],[365.2,-189],[362.6,-183]]
  ], entries:[[358.5,-208],[358.5,-158]], rocks:[[365.7,-203,1.18,1.65],[352.3,-196,1.0,1.22]],
  benches:[[351.5,-207,1.05]], specimen:[['magnolia',352.4,-201.2,7.7],['magnolia',364.2,-187.7,7.5],['willow',351.4,-169.4,6.8],['ginkgo',363.7,-158.3,7.9],['bamboo',352.0,-159.9,5.7]]}
];
const D=(b,x,z)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1));
const inside=(b,x,z,m=0)=>x>b.x0+m&&x<b.x1-m&&z>b.z0+m&&z<b.z1-m;
const wrapBox=(x,z,u,v,r)=>({x0:Math.min(x,u)-r,x1:Math.max(x,u)+r,z0:Math.min(z,v)-r,z1:Math.max(z,v)+r});
const near=([x,z],u,v)=>Math.hypot(x-u,z-v);
const combine=(l,t)=>l[Math.floor(R(t)*l.length)];
const foliage=(k,x,z,r,h,seed,showcase=false)=>({kind:k,x,z,r,h,seed,showcase});
const allMaps=cfg.map(c=>{
 const b=grounds.courts.find(g=>g.id===c.id).b,pond=grounds.water.find(g=>g.id===c.id+':pond');
 const paths=grounds.paths.filter(r=>r.x0<b.x1&&r.x1>b.x0&&r.z0<b.z1&&r.z1>b.z0),
 lamps=grounds.lanterns.filter(([x,z])=>D(b,x,z)<3),
 shelter=grounds.galleries.filter(r=>D(b,r.x,r.z)<5||D(b,r.a,r.b)<5).map(r=>wrapBox(r.x,r.z,r.a,r.b,r.w+.55)),
 builtTrees=grounds.trees.filter(r=>!inside(b,r.x,r.z)&&D(b,r.x,r.z)<3),
 gate=grounds.gates.filter(g=>g.id.startsWith(c.id+':'));
 const wide=c.theme==='eastern'?.61:c.theme==='ningshou'?.91:1.04;
 const inGate=(x,z,m=0)=>gate.some(g=>Math.hypot(g.x-x,g.z-z)<3.05+m);
 const permitted=(x,z,r=0,threshold=wide)=>{
  if(!inside(b,x,z,.64+r)||!groundsAt(x,z,true,false)||inGate(x,z,r)||D(pond.b,x,z)<.40+r||
    paths.some(p=>D(p,x,z)<r+.16)||shelter.some(p=>D(p,x,z)<r+.21)||
    c.trails.some(t=>distanceToRun(x,z,t)<threshold+r+.09))return false;
  return !lamps.some(l=>near(l,x,z)<.51+r)&&!builtTrees.some(t=>Math.hypot(t.x-x,t.z-z)<.63+r)&&!c.entries.some(e=>near(e,x,z)<1.9+r);
 };
 return {...c,b,pond,paths,wide,permitted,inGate};
});
function planned(p){
 const {b,seed,sizes,permitted,colors}=p,w=b.x1-b.x0,d=b.z1-b.z0;
 const trees=[],shrubs=[],ground=[],rocks=[],benches=[];
 const tries=(x,z,n,limit,pass)=>{
  for(let j=0;j<=limit;j++)for(let i=0;i<12;i++){
   const a=i*2.39996+n*.43,k=j*.38,u=x+Math.cos(a)*k,v=z+Math.sin(a)*k;
   if(pass(u,v))return [u,v];
  }
  return null;
 };
 for(const [i,[x,z,r,h]] of p.rocks.entries()){
  const a=tries(x,z,i,7,(u,v)=>permitted(u,v,r*.83)&&rocks.every(o=>Math.hypot(o.x-u,o.z-v)>o.r+r+.75));
  if(a)rocks.push({x:a[0],z:a[1],r,h,seed:seed+2417+i*127});
 }
 for(const [i,[x,z,a]] of p.benches.entries()){
  const q=tries(x,z,i,6,(u,v)=>permitted(u,v,1.08)&&rocks.every(o=>Math.hypot(o.x-u,o.z-v)>o.r+1.15));
  if(q)benches.push({x:q[0],z:q[1],a,r:1.08,seed:seed+199+i});
 }
 const obstruction=(x,z,r)=> rocks.some(o=>Math.hypot(o.x-x,o.z-z)<o.r*.83+r)||benches.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r);
 for(const [i,[kind,x,z,h]] of p.specimen.entries()){
  const r=kind==='bamboo'?.48:.45,a=tries(x,z,i,10,(u,v)=>permitted(u,v,r)&&!obstruction(u,v,r)&&trees.every(o=>Math.hypot(u-o.x,v-o.z)>2.0));
  if(a)trees.push(foliage(kind,...a,r,h,seed+i*883,true));
 }
 const anchors=[];
 // Accent clusters at the bend of a path or seen from the pond, never underfoot.
 for(const path of p.trails)for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],L=near(path[i-1],u,v);
  for(const s of [-1,1])for(let j=1;j<=Math.min(5,Math.floor(L/2.5));j++){
   const n=seed+anchors.length*331.7+i*197+j*81+s*73,x1=x+(u-x)*j/(Math.ceil(L/2.5)+1),z1=z+(v-z)*j/(Math.ceil(L/2.5)+1);
   anchors.push([x1+s*(v-z)/L*(p.wide+1.36),z1-s*(u-x)/L*(p.wide+1.36),n]);
  }
 }
 for(const [i,[x,z,k,r]] of (p.accents??[]).entries()){
  const a=tries(x,z,i,4,(u,v)=>permitted(u,v,r*.86)&&!obstruction(u,v,r*.68)&&shrubs.every(o=>Math.hypot(o.x-u,o.z-v)>(o.r+r)*.88));
  if(a)shrubs.push(foliage(k,...a,r,.57+r*.65,seed+4481+i*113,true));
 }
 for(const [x,z,n] of anchors){
  const r=.70+.53*R(n),k=combine(colors,n+17),a=tries(x,z,n,3,(u,v)=>permitted(u,v,r*.90)&&!obstruction(u,v,r*.75)&&
    trees.every(o=>Math.hypot(o.x-u,o.z-v)>o.r+r*.66)&&shrubs.every(o=>Math.hypot(o.x-u,o.z-v)>(o.r+r)*.86));
  if(a)shrubs.push(foliage(k,...a,r,.64+r*.76,n,true));
 }
 for(let i=0;i<1700&&trees.length<sizes[0];i++){
  const n=seed+i*193.2215+157,x=b.x0+R(n)*w,z=b.z0+R(n+17)*d,
   kind=combine(p.trees,n+53),r=kind==='bamboo'?.50:.45;
  if(!permitted(x,z,r+.23)||obstruction(x,z,r)||trees.some(o=>Math.hypot(x-o.x,z-o.z)<(p.theme==='eastern'?3.2:5.7))||
     shrubs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r))continue;
  const h=kind==='bamboo'?4.5+R(n+113)*1.8:6.5+R(n+113)*3.65;
  trees.push(foliage(kind,x,z,r,h,n));
 }
 for(let i=0;i<5600&&shrubs.length<sizes[1];i++){
  const n=seed+i*79.366+9304,x=b.x0+R(n)*w,z=b.z0+R(n+27)*d;
  const bank=D(p.pond.b,x,z),wall=Math.min(x-b.x0,b.x1-x,z-b.z0,b.z1-z);
  const patches=.54+.25*Math.sin(x*.31)*Math.cos(z*.23)+.16*Math.sin(x*.13+z*.37);
  if(wall>5.4&&bank>5.7&&R(n+23)>patches)continue;
  const r=.65+R(n+44)*(p.theme==='eastern'?1.0:1.62),kind=bank<3.1&&i%3===0?'hosta':combine(colors,n+19);
  if(!permitted(x,z,r*.84)||obstruction(x,z,r*.74)||trees.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+r*.59)||
     shrubs.some(o=>Math.hypot(o.x-x,o.z-z)<(o.r+r)*.81))continue;
  shrubs.push(foliage(kind,x,z,r,r*(.48+.38*R(n+17)),n));
 }
 for(let i=0;i<6200&&ground.length<sizes[2];i++){
  const n=seed+i*88.775+1990,x=b.x0+R(n)*w,z=b.z0+R(n+1)*d,
   r=.23+.37*R(n+15),nearWater=D(p.pond.b,x,z)<2;
  if(!permitted(x,z,r*.82)||obstruction(x,z,r*.67)||trees.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r*.5)||
     ground.some(o=>Math.hypot(o.x-x,o.z-z)<(r+o.r)*.80)||
     shrubs.some(o=>Math.hypot(o.x-x,o.z-z)<o.r*.57))continue;
  if(!nearWater&&(i%4===0)&&R(n+23)<.7&&shrubs.every(o=>Math.hypot(o.x-x,o.z-z)>o.r+2.55))continue;
  ground.push(foliage(nearWater?'sedge':combine(['fern','violet','hosta','ground','ground','ground'],n+17),x,z,r,.16+R(n+32)*.28,n));
 }
 return {...p,trees,rocks,benches,shrubs,ground};
}
export const OUTER_GARDENS=allMaps.map(planned);
export function outerGardenClear(x,z){
 for(const p of OUTER_GARDENS){
  if(!inside(p.b,x,z))continue;
  if(p.trees.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+.10)||
     p.rocks.some(o=>Math.hypot(x-o.x,z-o.z)<o.r*.86+.12)||
     p.benches.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+.13))return false;
 }
 return true;
}

export const onOuterGardenWalk=(x,z)=>OUTER_GARDENS.some(p=>inside(p.b,x,z)&&p.trails.some(t=>distanceToRun(x,z,t)<p.wide+.15));
