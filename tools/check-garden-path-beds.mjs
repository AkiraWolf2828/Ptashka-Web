import assert from 'node:assert/strict';
import {planPathBeds,buildBedGeometry,SHRUB_TIP_LIMIT} from '../corridor/garden-path-beds-v1.mjs';
import {GARDEN_PLANTS} from '../corridor/garden-specimens-v1.mjs';
import {groundcoverPlan,pathClearance,clearingCore,pool} from '../corridor/imperial-garden-plan-v1.mjs';
import {planWallVistas} from '../corridor/garden-wall-vistas-v1.mjs';
const plants=groundcoverPlan(GARDEN_PLANTS),wall=planWallVistas(GARDEN_PLANTS,plants);
const out=planPathBeds(GARDEN_PLANTS,wall.rest);
const byName=new Map(out.beds.map(b=>[b.id,b]));
for(const id of ['bridge-east-rose','bridge-east-peony','bridge-east-pink','bridge-west-rose','pavilion-north-rose']){
 assert(byName.has(id),id);
 assert(byName.get(id).samples.flat().length>=5,id);
}
let n=0,total=0,tris=0,margin=9,overhang=0,ground=9;const errs=[],proj=new Map();
for(const b of out.beds){
 const g=buildBedGeometry(b),p=g.attributes.position;total+=p.count;tris+=g.index.count/3;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),d=pathClearance(x,z);
  if(d<-.022){overhang++;proj.set(b.id,Math.min(proj.get(b.id)??0,d));}
  if(y<.08)ground=Math.min(ground,d);
  margin=Math.min(margin,d);
  if((d<-SHRUB_TIP_LIMIT-.013||y<.08&&d<.018)||clearingCore(x,z)||x>pool.b.x0&&x<pool.b.x1&&z>pool.b.z0&&z<pool.b.z1){n++;if(errs.length<8)errs.push([b.id,x,z,d]);}
 }
 assert(g.boundingBox.max.y>.5&&g.boundingBox.max.y<1.6);
 g.dispose();
}
console.log(out.beds.map(b=>[b.id,b.samples.length,b.samples.flat().length]),{total,tris,replaced:out.replaced,beds:out.beds.length,margin,ground,overhang,projectingBeds:proj.size,edges:[...proj],n,errs});
assert(out.beds.length>=25&&new Set(out.beds.map(b=>b.theme)).size===6&&tris<204000);
assert.equal(n,0);
assert(overhang>300&&proj.size>=12&&proj.get('bridge-east-rose')<-.065&&proj.get('bridge-east-peony')<-.065);
