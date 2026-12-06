import assert from 'node:assert/strict';
import {Scene} from 'three';
import {PALACE_GARDEN_BLOOMS as beds,canPlaceGardenBloom,gardenBloomGeometry,addPalaceGardenBlooms} from '../corridor/palace-garden-bloom-v1.mjs';
import {walkable} from '../corridor/layout-garden-study.mjs';
const coverage={},expect=['imperial-garden','rooms','east','cining-garden','qianlong-garden','east-garden-court'];
assert.deepEqual([...beds.map(a=>a.id)].sort(),[...expect].sort());
for(const {id,rows,b} of beds){
 assert(rows.length>=55,id+' lacks visible flower patches');
 assert(new Set(rows.map(a=>a.style)).size===5,id+' lacks planting variety');
 assert(rows.filter(a=>a.at==='wall').length>=18,id+' lacks flowering wall patches');
 assert(rows.filter(a=>a.at==='arrival').length>=5,id+' lacks entry accents');
 assert(rows.filter(a=>a.at==='trail').length>=18,id+' lacks trail accents');
 for(const a of rows){
  assert(canPlaceGardenBloom(id,a.x,a.z,a.r));
  assert(a.x-a.r>b.x0&&a.x+a.r<b.x1&&a.z-a.r>b.z0&&a.z+a.r<b.z1);
  assert(walkable(a.x,a.z,false));
 }
 const desktop=gardenBloomGeometry(rows.slice(0,5),true),mobile=gardenBloomGeometry(rows.slice(0,5),false);
 assert(mobile.index.count<desktop.index.count);
 for(const a of [desktop,mobile]){
  assert(a.getAttribute('position').count===a.getAttribute('normal').count);
  assert(a.getAttribute('position').count===a.getAttribute('color').count);
  assert(a.getAttribute('position').array.every(Number.isFinite));
  a.dispose();
 }
 coverage[id]=rows.length;
}
// Verify actual geometry fits its plan footprint and streamed tiles release.
for(const a of beds.flatMap(a=>a.rows.filter((_,i)=>i%23===0))){
 const g=gardenBloomGeometry([a]);
 const xyz=g.getAttribute('position');
 for(let i=0;i<xyz.count;i++)assert(Math.hypot(xyz.getX(i)-a.x,xyz.getZ(i)-a.z)<a.r+.012);
 g.dispose();
}
const mounted=[],jobs=[],scene=new Scene(),main={dataset:{}};
const tick=addPalaceGardenBlooms(scene,{register(){},refresh(){}},false,{add(b,f,r){jobs.push([b,f,r]);}},main);
assert.equal(scene.children.length,0);
for(const [b,f,range] of jobs)if(mounted.length<7){
 assert(range===60);mounted.push(f());
}
assert.equal(scene.children.length,7);
tick(3333,3333,1000);assert(scene.children.every(a=>a.visible===false));
for(const f of mounted)f();
assert.equal(scene.children.length,0);
assert.deepEqual(Object.keys(JSON.parse(main.dataset.gardenBlooms)).sort(),expect.sort());
console.log('Six land gardens; tile clearance, visual variation and lazy disposal checked:',coverage);
