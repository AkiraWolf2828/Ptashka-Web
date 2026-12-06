import assert from 'node:assert/strict';
import vm from 'node:vm';
import {STREET_LAMP_MOVES,streetLampPosition,movedStreetLampClear} from '../corridor/street-lantern-placement-v1.mjs';
import fs from 'node:fs';
import {grounds,groundsAt} from '../corridor/grounds-v1.mjs';
import {gardenPlan,gardenAt,distanceToRun} from '../corridor/garden-v1.mjs';
import {eastGardenPlan} from '../corridor/east-garden-v1.mjs';
import {innerYard} from '../corridor/courtyard-v1.mjs';
import {residencePlan} from '../corridor/residence-v1.mjs';
import {northResidence} from '../corridor/north-residence-v1.mjs';
import {imperialWing} from '../corridor/imperial-wing-v1.mjs';
import {shinWing,waitingCourt} from '../corridor/shin-wing-v1.mjs';
import {GARDEN_ROUTES,pathClearance,inImperialGarden} from '../corridor/imperial-garden-plan-v1.mjs';
import {STONE_NOOK,courtyardGreenClear} from '../corridor/side-garden-botany-v1.mjs';
import {walkable,terrainElevation} from '../corridor/layout-garden-study.mjs';
import {patrolHeight,patrolSite} from '../corridor/patrol-v1.mjs';
import {galleryCover} from '../corridor/gallery-cover-v1.mjs';
import {destinations} from '../corridor/fast-travel-stream.mjs';
const m=(x,a,b)=>x>=a&&x<=b, R=(x,z,b,d=0)=>b&&m(x,b.x0-d,b.x1+d)&&m(z,b.z0-d,b.z1+d);
const contains=(x,z,p)=>R(x,z,p);
const pathR=(x,z,p)=>{const ex=p.x1-p.x0,ez=p.z1-p.z0,w=Math.min(ex,ez);
 if(Math.max(ex,ez)<1.25)return false;
 const a=w<3.25?w*.5:Math.min(1.7,w*.34),f=.32;
 const c=ex>=ez?Math.abs(z-(p.z0+p.z1)/2):Math.abs(x-(p.x0+p.x1)/2);
 return R(x,z,p,.04)&&c<a+f;
};
const pathStart=(x,z,a)=>a?.some(p=>pathR(x,z,p));
const G=galleryCover(grounds.galleries);
const places=[['yard',innerYard,innerYard.posts],['res',residencePlan,residencePlan.posts],['north',northResidence,northResidence.posts],['rooms',gardenPlan,gardenPlan.lamps],['east',eastGardenPlan,eastGardenPlan.lamps],
 ...imperialWing.courts.map(c=>[c.id,c,c.lamps]),['shin',shinWing,shinWing.posts],['waiting',waitingCourt,waitingCourt.lamps]];
const nearGate=(x,z,a)=>grounds.gates.some(g=>{
  const u=Math.abs(g.x-x),v=Math.abs(g.z-z);
  return g.axis==='x'?u<2.1+a&&v<1.10+a:v<2.1+a&&u<1.10+a;
});
function lane(x,z,h){
 if(h>=3){const p=patrolSite(x,z),q=grounds.patrol;
  if(q.stairs.some(o=>R(x,z,o.run,.26)||R(x,z,o.landing,.26)))return 'stairs';
  const lane=q.segments.some(w=>R(x,z,w.b)&&((w.axis==='x'?Math.abs(z-w.wall):Math.abs(x-w.wall))<1.05));
  return lane?'wall-centre':'';
 }
 for(const [id,p] of places){
  if(!(R(x,z,p.bounds)||id==='shin'&&R(x,z,p.court)))continue;
  if(id==='rooms'||id==='east'){
   if(p.paths.some(run=>distanceToRun(x,z,run)<p.pathHalfWidth+.28))return id+'-ribbon';
   if(id==='rooms'&&distanceToRun(x,z,STONE_NOOK.steps)<.60)return 'nook';
   if(id==='east'&&R(x,z,p.bridge,.22))return 'east-bridge';
  } else if(id==='yard'){
   if(p.paths.some(a=>R(x,z,a,.23)))return 'yard-path';
  } else {
   const axes=[...(p.paths??[]),...(p.walks??[]),...(p.arms??[]),...(p.approach??[])].filter(b=>b&&'x0' in b);
   if(pathStart(x,z,axes))return id+'-path';
  }
  if(id==='rooms'||id==='east'||id==='yard')return '';
 }
 if(inImperialGarden(x,z))return pathClearance(x,z)<.31?'imperial-garden':'';
 if(nearGate(x,z,.27))return 'gate';
 if(grounds.bridges.some(b=>R(x,z,b.b,.22)))return 'bridge';
 const y=grounds.paths.filter(p=>pathR(x,z,p));
 if(y.length)return 'ground-road';
 return '';
}
const rows=JSON.parse(fs.readFileSync('tools/palace-street-lamp-inventory.json','utf8'));
const context={window:{}};vm.runInNewContext(fs.readFileSync('palace/data-v1.js','utf8'),context);
const keys=new Set(rows.map(([x,z,y])=>[x,z,y].map(a=>a.toFixed(2)).join(',')));
let n=0;
for(const [x,z,h] of rows){
 const [u,v]=streetLampPosition(x,z,h),changed=u!==x||v!==z;
 assert.equal(lane(u,v,h),'',JSON.stringify([x,z,h,u,v,lane(u,v,h)]));
 if(!changed)continue;
 n++;
 assert((u-x)**2+(v-z)**2>0.04);
 assert(!movedStreetLampClear(u,v,h>=3));
 assert(movedStreetLampClear(u+.12,v,h>=3,u,v));
 assert(h>=3||walkable(u,v,false)||places.some(([,,pots])=>pots?.some(([a,b])=>Math.hypot(u-a,v-b)<.008)));
}
assert.equal(n,STREET_LAMP_MOVES.length);
assert.equal(n,84);
const travel=destinations(context.window.PT_PALACE_PLAN.zones,(x,z,upper)=>movedStreetLampClear(x,z,upper)&&courtyardGreenClear(x,z));
assert.equal(travel.length,74);
for (const [x0,z0] of [[56.42,-64.35],[51.54,-55.89]]){
 const [x,z]=streetLampPosition(x0,z0);
 assert(gardenPlan.lamps.some(([u,v])=>Math.hypot(x-u,z-v)<.008));
 assert(gardenPlan.paths.every(line=>distanceToRun(x,z,line)>gardenPlan.pathHalfWidth+.27));
 assert(gardenAt(x0,z0)&&walkable(x0,z0,false));
}
console.log(rows.length,'street lights surveyed;',n,'moved outside protected lanes; six gardens/yard branches and 74 map destinations preserved');
