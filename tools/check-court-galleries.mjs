import {strict as assert} from 'node:assert';
import {grounds} from '../corridor/grounds-v1.mjs';
import {galleryJunctions,trimGallery} from '../corridor/gallery-junction-v1.mjs';
import {courtGallerySections,courtGalleryTheme,makeCourtGallery} from '../corridor/court-gallery-v1.mjs';

const joins=galleryJunctions(grounds.galleries),used=new Set();
const mockCtx=new Proxy({}, {get(o,k){return o[k]??(()=>k==='createLinearGradient'?{addColorStop(){}}:null);}});
globalThis.document={createElement(){return {getContext(){return mockCtx;}};}};
const rows=[],renderer=makeCourtGallery({box:(...a)=>rows.push(a),block:(...a)=>rows.push(a),surface:(color,map)=>({color,map}),wood:{},finish:{register(){}}});
let total=0;
for(const r of grounds.galleries){
 if(r.carved)continue;
 const t=trimGallery(r,joins);if(t.L<.56)continue;
 const sections=courtGallerySections(t,grounds.courts);
 assert(Math.abs(sections.reduce((sum,o)=>sum+Math.hypot(o.a-o.x,o.b-o.z),0)-t.L)<1e-8);
 for(const [i,o] of sections.entries()){
  if(i)assert.deepEqual([o.x,o.z],[sections[i-1].a,sections[i-1].b]);
  used.add(o.id);rows.length=0;
  renderer.segment(o.x,o.z,o.a,o.b,t.w,3.349,o.id);
  assert(rows.length>0);
  assert(rows.every(([x,y,z,w,h,d])=>[x,y,z,w,h,d].every(Number.isFinite)&&y-h*.5>2.65));
 }
 total++;
}
assert(total>=60);
assert(used.size>=20);
assert.equal(courtGalleryTheme(291.5,-30,grounds.courts),'ancestral');
assert.equal(courtGalleryTheme(377.36,84,grounds.courts),'princes');
assert.equal(courtGalleryTheme(-149.51,170,grounds.courts),'kitchen');
assert.deepEqual(courtGallerySections({x:100,z:295,a:100,b:124},grounds.courts).map(q=>q.id),['grand-plaza','outer-south','outer-middle','outer-north']);
assert.equal(new Set([...used].map(id=>renderer.style(id).wood.color)).size,used.size);
console.log(total,'existing unpainted spans,',used.size,'outdoor finish profiles, safe headroom and exact trimmed joins');
