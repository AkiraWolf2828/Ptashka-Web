import assert from 'node:assert/strict';
import {DOOR_FRAME as f,LEAF_SEAL as l} from '../corridor/door-seal-v1.mjs';
import {shinWing,gateMotion,approachGate} from '../corridor/shin-wing-v1.mjs';
const offset=f.hinge-l.pivotOffset,leaves=[-offset,offset].map(x=>[x-l.width/2,x+l.width/2]);
const astragal=f.hinge-l.astragalOffset,a=[astragal-l.astragalWidth/2,astragal+l.astragalWidth/2];
const within=(u,[lo,hi])=>u>=lo-1e-8&&u<=hi+1e-8;
const inner=f.jamb.lateral-f.jamb.width/2,outer=f.jamb.lateral+f.jamb.width/2;
assert(f.wallReturn<outer&&f.wallReturn>inner);
assert(leaves[0][0]<-inner&&leaves[1][1]>inner);
assert(leaves[0][1]>a[0]&&leaves[1][0]<a[1]);
assert(l.bottom<f.sill.top&&l.top>f.head.bottom);
for(let y=f.sill.top;y<=f.head.bottom;y+=.017)for(let x=-inner;x<=inner;x+=.011)
 assert(leaves.some(b=>within(x,b))||within(x,a));
for (const g of shinWing.gates.filter(g=>!g.portal)) {
 let t=0;
 for(let i=0;i<60;i++)t=gateMotion(t,approachGate(g.x,g.z,g,t>.5).near,1/60);
 assert.equal(t,1);
 for(let i=0;i<60;i++)t=gateMotion(t,false,1/60);
 assert.equal(t,0);
}
// Both boards point along the passage at 90 degrees, so their thickness,
// not their width, occupies the original opening from the hinge.
assert(f.hinge-Math.max(l.depth,l.astragalDepth)/2>1.18);
console.log('Closed center/jamb/header/threshold tested; wall returns overlap, both opening directions retain clear passage.');
