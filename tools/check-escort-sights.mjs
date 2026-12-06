import assert from 'node:assert/strict';
import {ESCORT_SIGHTS,escortVista,wrapEscortAngle} from '../corridor/escort-sights-v1.mjs';
import {escortPoint,escortHeading,escortLength,readEscort,spawnEscort} from '../corridor/escort-route-v1.mjs';
assert.equal(new Set(ESCORT_SIGHTS.map(v=>v.id)).size,4);
for(const v of ESCORT_SIGHTS){
 assert(v.s>2&&v.s<escortLength-2);
 const pivot=escortPoint(v.s+3);
 const full=escortVista(v.s+3,pivot.x,pivot.z,escortHeading(v.s+3));
 assert(full.id===v.id&&full.weight>.98);
 let prior=null;
 for(let s=v.s-3.5;s<v.s+14.2;s+=.12){
  const p=escortPoint(s),lead=escortHeading(s),shot=escortVista(s,p.x,p.z,lead);
  const delta=wrapEscortAngle((shot?.focus??lead)-lead);
  assert(Math.abs(delta)<.361);
  if(prior!==null)assert(Math.abs(delta-prior)<.18,[v.id,delta,prior]);
  prior=delta;
 }
 assert.equal(escortVista(v.s+20,pivot.x,pivot.z,0),null);
}
const saved={...spawnEscort(),vistas:ESCORT_SIGHTS.slice(0,2).map(v=>v.id)};
assert.deepEqual(readEscort(JSON.parse(JSON.stringify(saved))).vistas,saved.vistas);
console.log('four on-the-move sights; smooth eye movement without losing the guide; optional save data');
