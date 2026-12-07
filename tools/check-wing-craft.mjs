import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {walkable} from '../corridor/layout.mjs';
import {doorAccess} from '../corridor/door-access-v1.mjs';
import {WING_TONES,wingId,wingFamily,wingCourtAt} from '../corridor/wing-craft-v1.mjs';
import {galleryRunRoof} from '../corridor/gallery-roof-v1.mjs';
import {LADY_HALL_VISTA,LADY_COURT_GATE} from '../corridor/hall-fronts-v1.mjs';

const all=new Map();
for(const g of grounds.gates){
 const family=wingFamily(wingId(g.id));
 if(!family)continue;
 assert(WING_TONES[family]);
 const n=all.get(family)??0;all.set(family,n+1);
 if(!g.connected)continue;
 assert.equal(doorAccess({...g,requires:g.requires||[]},{}),'open',g.id);
 assert(walkable(g.x,g.z,false),g.id);
}
assert.equal(all.size,4);
for(const id of [LADY_HALL_VISTA.court,LADY_COURT_GATE,'taihe-gate','inner-gate','outer-south'])assert.equal(wingFamily(wingId(id)),null);
const sessions=new Map();
for(const r of grounds.galleries){
 const L=Math.hypot(r.a-r.x,r.b-r.z);
 const id=wingCourtAt((r.x+r.a)*.5,(r.z+r.b)*.5,grounds.courts);
 if(!id)continue;
 const family=wingFamily(id);
 sessions.set(family,(sessions.get(family)??0)+1);
 const orig=galleryRunRoof({...r,L}),now=galleryRunRoof({...r,L,craft:true});
 for(const type of ['top','underside','fascia']){
  assert.deepEqual(now[type].v,orig[type].v);
  assert.deepEqual(now[type].idx,orig[type].idx);
 }
 assert.notDeepEqual(orig.top.uv,now.top.uv);assert(now.top.uv.every(Number.isFinite));
}
assert.deepEqual([...sessions.keys()].sort(),Object.keys(WING_TONES).sort());
console.log({roofedRuns:Object.fromEntries(sessions),existingDoors:Object.fromEntries(all)});
