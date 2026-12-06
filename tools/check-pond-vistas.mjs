import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {gardenPlan} from '../corridor/garden-v1.mjs';
import {eastGardenPlan} from '../corridor/east-garden-v1.mjs';
import {innerYard} from '../corridor/courtyard-v1.mjs';
import {pondBankFlowers} from '../corridor/pond-fish-plan-v1.mjs';
import {POND_FLOWERS,pondFishPose} from '../corridor/imperial-pond-craft-v1.mjs';
import {pondViewingStock,pondFlowerPockets} from '../corridor/pond-vistas-v1.mjs';
function box(b,a){
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
 return {x,z,rx:(b.x1-b.x0)*.5,rz:(b.z1-b.z0)*.5,bridgeGap:a&&[a.z0-z,a.z1-z]};
}
const configs=[
 ['Inner Court',box(innerYard.pool,innerYard.bridges[0])],
 ['By Chambers',{...gardenPlan.pond,oval:true}],
 ['East Garden',box(eastGardenPlan.water,eastGardenPlan.bridge)],
 ...grounds.water.filter(x=>x.id.endsWith(':pond')).map(x=>[x.id,box(x.b,x.span)])
];
let fish=0,flowers=0;
for(const [id,b] of configs){
 const {x,z,rx,rz,bridgeGap}=b,
   old=id==='imperial-garden:pond'?POND_FLOWERS:pondBankFlowers(id,rx,rz),
   rows=pondViewingStock(b).lanes,pockets=pondFlowerPockets(b,old);
 const inside=(x,z,r)=>b.oval?((Math.abs(x)+r)/rx)**2+((Math.abs(z)+r)/rz)**2<1:Math.abs(x)+r<rx&&Math.abs(z)+r<rz;
 const bridge=(z,r)=>!bridgeGap||z+r<bridgeGap[0]||z-r>bridgeGap[1];
 assert(new Set(rows.map(a=>a[8])).size===3&&rows.length>=8,[id,rows.length]);
 if(bridgeGap){
  for(const s of [-1,1])assert(rows.some(a=>s<0?a[1]<bridgeGap[0]:a[1]>bridgeGap[1]),[id,s]);
 }
 for(const [i,l] of rows.entries()){
  const species=l[8],size=l[4],r=(species==='koi'?.60:species==='goldfish'?.49:.39)*size;
  for(let n=0;n<100;n++){
   const [u,h,v]=pondFishPose(x,z,-.18,l,n/100*Math.PI*2/l[6],i);
   assert(inside(u-x,v-z,r)&&bridge(v-z,r)&&h<-.19,[id,l,u,v]);
  }
 }
 for(const p of pockets)for(const [dx,dz,size] of p.blooms){
  assert(inside(p.x+dx,p.z+dz,size*.27)&&bridge(p.z+dz,size*.27),[id,p,dx,dz,size]);
 }
 const blooms=pockets.reduce((n,p)=>n+p.blooms.length,0);
 assert(blooms>=4,[id,blooms,pockets.length]);
 fish+=rows.length;flowers+=blooms;
 console.log(id,rows.length,pockets.length,blooms);
}
console.log(fish,'additional fish;',flowers,'additional blossoms at viewing pockets');
