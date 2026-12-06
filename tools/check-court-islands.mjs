import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {COURT_ISLANDS,courtIslandClear,courtIslandPermit} from '../corridor/court-islands-v1.mjs';
import {escortLength,escortPoint} from '../corridor/escort-route-v1.mjs';
import {destinations} from '../corridor/fast-travel-v1.mjs';
const selected=COURT_ISLANDS.filter(o=>o.rows.length),rows=selected.flatMap(o=>o.rows),trees=rows.filter(o=>o.tree);
assert(selected.length>=100);
assert(rows.length>=2400);
assert(new Set(selected.map(o=>o.id)).size>=30);
assert(new Set(rows.map(o=>o.kind)).size>=12);
assert(trees.length>=18);
for(const {b,rows} of selected)for(const o of rows){
 assert(courtIslandPermit(b,o.x,o.z,o.r,o.tree));
 if(o.tree)assert(!courtIslandClear(o.x,o.z));
}
for(let s=0;s<escortLength;s+=.07){
 const {x,z}=escortPoint(s);
 for(const d of [0,.38,-.38])assert(courtIslandClear(x+d,z));
}
const context={window:{}};vm.runInNewContext(readFileSync(new URL('../palace/data-v1.js',import.meta.url),'utf8'),context);
const jumps=destinations(context.window.PT_PALACE_PLAN.zones);
assert(jumps.length>=74);
for(const {x,z,wall} of jumps)assert(wall||courtIslandClear(x,z));
console.log(selected.length,'lawn areas,',new Set(selected.map(o=>o.id)).size,'palace locations,',rows.length,'placements incl.',trees.length,'trees. Escort, gates, paths, water and destinations checked.');
