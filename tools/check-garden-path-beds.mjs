import assert from 'node:assert/strict';
import {planPathBeds,buildBedGeometry} from '../corridor/garden-path-beds-v1.mjs';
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
let n=0,total=0,tris=0,margin=9;const errs=[];
for(const b of out.beds){
 const g=buildBedGeometry(b),p=g.attributes.position;total+=p.count;tris+=g.index.count/3;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),d=pathClearance(x,z);
  margin=Math.min(margin,d);
  if(d<.079||clearingCore(x,z)||x>pool.b.x0&&x<pool.b.x1&&z>pool.b.z0&&z<pool.b.z1){n++;if(errs.length<8)errs.push([b.id,x,z,d]);}
 }
 assert(g.boundingBox.max.y>.5&&g.boundingBox.max.y<1.6);
 g.dispose();
}
console.log(out.beds.map(b=>[b.id,b.samples.length,b.samples.flat().length]),{total,tris,replaced:out.replaced,beds:out.beds.length,margin,n,errs});
assert(out.beds.length>=25&&new Set(out.beds.map(b=>b.theme)).size===6&&tris<155000);
assert.equal(n,0);
