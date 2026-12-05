import {grounds,groundsAt} from './grounds-v1.mjs';
let garden=grounds.courts.find(c=>c.id==='imperial-garden');
export const GARDEN_BOUNDS=garden.b;
const D=(x,z,a,b)=>Math.hypot(a-x,b-z);
const hash=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
const nearBox=(x,z,b,d=0)=>x>b.x0-d&&x<b.x1+d&&z>b.z0-d&&z<b.z1+d;
export const inImperialGarden=(x,z)=>nearBox(x,z,GARDEN_BOUNDS);
export const nativeGardenTrees=grounds.trees.filter(e=>inImperialGarden(e.x,e.z));
export const pool=grounds.water.find(w=>w.id==='imperial-garden:pond');
export const PAVILION={x:183,z:-338.5,r:4.15,n:4,yaw:Math.PI/4,big:true};
export const GAZEBO={x:56.2,z:-348.85,r:2.99,n:8,yaw:Math.PI/8,big:false};
export const MOON={x:111,z:-374,angle:Math.PI/2};
export const BENCHES=[[87.4,-359.7,.1],[104.1,-317.4,Math.PI],[178.7,-333,Math.PI/2],[202.25,-322.5,Math.PI*.20]];
export const STONES=[
 [88.7,-366.9,1.52,3.8,.56],[78,-367.7,1.24,2.50,-.22],[72,-365,1.56,2.96,1.7],
 [155,-347,1.4,2.15,1.14],[186.8,-357.1,1.13,2.42,.14],[184.8,-357.63,.93,1.87,.52],
 [43.5,-347.6,1.36,2.70,-.34],[123.9,-315.1,.95,1.50,.22]
];
const nearFeature=(x,z)=>[PAVILION,GAZEBO].some(g=>D(x,z,g.x,g.z)<g.r+1.15)||
 D(x,z,MOON.x,MOON.z)<3.6||BENCHES.some(([a,b])=>D(x,z,a,b)<2.10)||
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
];
function distanceSegment(x,z,a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));
 return D(x,z,a[0]+t*dx,a[1]+t*dz);
}
const segments=GARDEN_ROUTES.flatMap(({w,points:p})=>p.slice(1).map((b,j)=>[p[j],b,w]));
const awayFromRoute=(x,z,pad)=>segments.every(([a,b,w])=>distanceSegment(x,z,a,b)>w+pad);
const farFromTrees=(x,z,trees,pad)=>trees.every(t=>D(x,z,t[1],t[2])>pad);
export function canPlace(x,z,margin=0){
 return inImperialGarden(x,z)&&groundsAt(x,z,true,false)&&!waterNear(x,z,margin)&&
 !nearFeature(x,z)&&[PAVILION,GAZEBO].every(g=>D(x,z,g.x,g.z)>g.r+.8+margin);
}
const belts=[
 [33,95,-385,-357,['pine','cypress','ginkgo','pine','cypress'],9],
 [42,134,-357,-300,['sophora','magnolia','pine','crabapple','cypress'],7],
 [98,157,-383,-352,['ginkgo','magnolia','cypress','pine','ginkgo'],8],
 [171,215,-383,-342,['pine','ginkgo','cypress','crabapple','pine'],8],
 [172,218,-336,-297,['magnolia','crabapple','sophora','pine','magnolia'],7]
];
export function imperialPlantPlan(approved){
 const woody=approved.filter(([k])=>k!=='peony'&&k!=='bamboo');
 const stand=[...approved];
 const species=['pine','cypress','magnolia','crabapple','pine','ginkgo','cypress','sophora','pine','ginkgo'];
 for(const [i,t] of nativeGardenTrees.entries()){
  // Keep the native trunk position and collision shape.
  const k=species[i%species.length];
  const height=(k==='sophora'?4.8:k==='crabapple'?4.35:k==='magnolia'?4.65:5.21)*t.s;
  const item=[k,t.x,t.z,height,159+i,1,true];stand.push(item);woody.push(item);
 }
 for(const [i,[x0,x1,z0,z1,kinds,n]] of belts.entries()){
  let m=0;
  for(let j=0;j<320&&m<n;j++){
   const h=i*919+j*3+860,x=x0+(x1-x0)*hash(h),z=z0+(z1-z0)*hash(h+1);
   if(!canPlace(x,z,2.35)||!awayFromRoute(x,z,2.06)||
      !farFromTrees(x,z,woody,5.6)||grounds.rockeries.some(p=>D(x,z,p.x,p.z)<p.r+2.35))continue;
   const k=kinds[m%kinds.length],height=(k==='pine'?4.6:k==='crabapple'?3.74:k==='sophora'?4.55:4.7)+.82*hash(h+2);
   const item=[k,x,z,height,244+i*319+j,1,true];stand.push(item);woody.push(item);m++;
  }
 }
 const flowerBeds=[[52,-311,4.0,6],[76,-315,3.1,6],[81,-363.9,3.8,6],[100.8,-376.9,3.5,6],[119.5,-360,3,6],
   [134.5,-344.3,4,6],[174.1,-330.7,3.3,6],[183.8,-321.4,4.5,6],[202,-313.6,4.7,7],[205,-363,4.5,6]];
 const bambooSites=[[44,-337],[61,-365],[79,-378],[102,-358.2],[116,-315.7],[137,-356],[173,-365],[192,-349],[208,-332],[212,-302]];
 for(const [i,[x,z]] of bambooSites.entries())if(canPlace(x,z,.80)&&awayFromRoute(x,z,.57)&&farFromTrees(x,z,woody,1.07)){
  stand.push(['bamboo',x,z,3.22+hash(i+448)*1.12,701+i,1,true]);
 }
 for(const [i,[x,z,r,n]] of flowerBeds.entries())for(let j=0;j<n*3;j++){
  const h=i*149+j*3+971, a=hash(h)*Math.PI*2,d=(.25+.75*hash(h+1))*r;
  const u=x+Math.cos(a)*d,v=z+Math.sin(a)*d*.67;
  if(!canPlace(u,v,.30)||!awayFromRoute(u,v,.48)||!farFromTrees(u,v,stand,.66))continue;
  stand.push(['peony',u,v,.56+hash(h+2)*.49,971+i*24+j,1,true]);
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
 [125.6,-355.6,4.5,5.3,17],[199,-331,8.5,4.5,26],
 ];
 const cover=[];
 for(const [k,[x,z,rx,rz,n]] of patches.entries())for(let j=0;j<n*3;j++){
  const h=k*327+j*5+33857,a=hash(h)*Math.PI*2,r=Math.sqrt(hash(h+1)),u=x+rx*r*Math.cos(a),v=z+rz*r*Math.sin(a);
  const shrub=j%4===0||j%9===1,size=shrub?.62+hash(h+2)*.74:.23+hash(h+2)*.40;
  if(!canPlace(u,v,.33+size*.22)||!awayFromRoute(u,v,size*.72)||
    !farFromTrees(u,v,stand,shrub?.75:.27))continue;
  cover.push([u,v,size,a,shrub?'shrub':j%5===3?'flower':'grass',h]);
  if(cover.filter(p=>Math.floor((p[5]-33857)/327)===k).length>=n)break;
 }
 return cover;
}
