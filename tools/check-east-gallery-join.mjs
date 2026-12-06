import assert from 'node:assert/strict';
import {grounds} from '../corridor/grounds-v1.mjs';
import {grounds as liveGrounds} from '../corridor/grounds-garden-study.mjs';
import {shinWing,shinEastScreen} from '../corridor/shin-wing-v1.mjs';
import {galleryJunctions,trimGallery} from '../corridor/gallery-junction-v1.mjs';
import {galleryCover} from '../corridor/gallery-cover-v1.mjs';
import {galleryRunRoof} from '../corridor/gallery-roof-v1.mjs';
for(const world of [grounds,liveGrounds]){
 const end=world.galleries.find(r=>r.x===292&&r.z===-75&&r.b===-75&&r.a<290);
 assert(end);
 const joint=galleryJunctions(world.galleries),span=trimGallery(end,joint);
 const roof=galleryRunRoof(span),v=Object.values(roof).flatMap(f=>f.v.filter((_,i)=>i%3===0));
 const edge=Math.min(...v);
 assert(edge>=shinEastScreen.x+shinEastScreen.d/2+.03);
 assert(edge<shinEastScreen.x+shinEastScreen.d/2+.13);
 assert(Object.values(roof).every(a=>a.idx.length>0),'end remains capped');
 assert(joint.has('292.000,-75.000'),'other end is still joined to the south arm');
 const a=shinWing.arms.at(-1);
 assert(!galleryCover(world.galleries)(a.x1,-75,.22),'no building from outside under ornate ceiling');
 assert(world.paths.some(b=>b.x0<=245&&b.x1>=292&&-75>b.z0&&-75<b.z1),'walk parameters and map are preserved');
}
console.log('branch ends flush outside screen wall, roof joint and regional walk unchanged');
