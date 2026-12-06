import assert from 'node:assert/strict';
import {Group} from 'three';
import {GARDEN_PLANTS,GARDEN_HIGH_CANOPY,highCanopyReport,gardenTreeClear} from '../corridor/garden-specimens-v1.mjs';
import {GARDEN_BOUNDS,GARDEN_ROUTES,pathClearance,pool} from '../corridor/imperial-garden-plan-v1.mjs';
import {gardenCurve} from '../corridor/imperial-garden-finish-v1.mjs';
import {grounds} from '../corridor/grounds-v1.mjs';
import {pineStudyScaffold,buildVarietyWood} from '../corridor/planting-study-core.mjs';
import {initTreeForms,treeFormKey} from '../corridor/garden-tree-forms-v1.mjs';
globalThis.document={createElement(){const ctx={fillRect(){},beginPath(){},moveTo(){},lineTo(){},bezierCurveTo(){},stroke(){},createLinearGradient(){return {addColorStop(){}}}};return {width:64,height:64,getContext:()=>ctx}}};
const rpt=highCanopyReport();
const forms=initTreeForms(GARDEN_PLANTS);
const coast=grounds.walls.filter(r=>Math.max(r.x,r.a)>GARDEN_BOUNDS.x0-9&&Math.min(r.x,r.a)<GARDEN_BOUNDS.x1+9&&Math.max(r.z,r.b)>GARDEN_BOUNDS.z0-9&&Math.min(r.z,r.b)<GARDEN_BOUNDS.z1+9);
const tops=[];let broad=0;
for(const [row,m] of GARDEN_HIGH_CANOPY){
 const [kind,x,z,h,seed,spread=1]=row, form=forms.get(treeFormKey(kind,x,z,seed)), root=new Group();
 if(kind==='pine'){
  // Pine wood instancing is duplicated from approved art; nominal heights use the original crown scaffold.
  const t=pineStudyScaffold(root,{register(){}},x,z,h,seed,spread,form);tops.push(Math.max(...t.clusters.map(a=>a.p.y*m.stretch+a.ry*t.scale*m.crownLift*.52)));
 }else{
  const nodes=buildVarietyWood(root,{register(){}},kind,x,z,h,seed,spread,form);
  assert(nodes.length>=20);
  const canopyTop=Math.max(...nodes.map(n=>n.p.y*m.stretch+n.h*m.crownLift*.49));
  const size=Math.max(...nodes.map(n=>Math.hypot(n.p.x-x,n.p.z-z)*m.width+n.w*m.width*.5));
  tops.push(canopyTop);
  if(size>2.75)broad++;
 }
 assert(!gardenTreeClear(x,z));assert(pathClearance(x,z)>m.stemRadius+.6);
 assert(!(x>pool.b.x0&&x<pool.b.x1&&z>pool.b.z0&&z<pool.b.z1));
}
assert(rpt.count>=38&&rpt.count<75&&rpt.max>=13&&rpt.min>7);
assert(Object.values(rpt.zones).every(n=>n>=5));
assert(broad>=12);
const wallTop=Math.max(...coast.map(r=>r.h));
const above=tops.filter(y=>y>wallTop+.7).length;
assert(above>=Math.ceil(rpt.count*.62));
let samples=0;
for(const p of GARDEN_ROUTES){
 const c=gardenCurve(p.points),n=Math.ceil(c.getLength()/.22);
 for(let i=0;i<=n;i++) {const p=c.getPointAt(i/n);assert(gardenTreeClear(p.x,p.z));samples++;}
}
console.log(rpt,{wallTop,above,broad,samples});
