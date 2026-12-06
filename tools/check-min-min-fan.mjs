import assert from 'node:assert/strict';
import {minMinFanView,minMinFanUV,FAN_LAYOUT,MIN_MIN_FAN_COUNT} from '../corridor/escort-fan-v1.mjs';
const a=Math.PI*2/MIN_MIN_FAN_COUNT;
const frames=new Set();
for(let i=0;i<MIN_MIN_FAN_COUNT;i++){
 const view=minMinFanView(0,-i*a);
 assert.equal(view.frame,i);assert.strictEqual(view.a,view.b);
 const center=minMinFanUV(view.frame);
 for(const x of center)assert(x>0&&x<1);
 frames.add(center.join(':'));
}
assert.equal(frames.size,MIN_MIN_FAN_COUNT);
assert.equal(minMinFanView(1.2,1.2+Math.PI).frame,MIN_MIN_FAN_COUNT/2);
const b=minMinFanView(0,-a*.5);
assert.equal(b.a,0);assert.equal(b.b,1);assert(Math.abs(b.t-.5)<1e-8);
const end=minMinFanView(0,a*.48);
assert.equal(end.a,MIN_MIN_FAN_COUNT-1);assert.equal(end.b,0);
const {cols,rows}=FAN_LAYOUT;assert.equal(cols*rows,MIN_MIN_FAN_COUNT);
console.log(MIN_MIN_FAN_COUNT,'directional views, stable wrapping and blending');
