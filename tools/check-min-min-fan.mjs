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
assert.equal(b.a,b.b);assert.equal(b.t,0);
const end=minMinFanView(0,a*.48);
assert.equal(end.a,0);assert.equal(end.b,0);
const {cols,rows}=FAN_LAYOUT;assert.equal(cols*rows,MIN_MIN_FAN_COUNT);
console.log(MIN_MIN_FAN_COUNT,'directional views, stable wrapping, no frame blending');

const {FAN_DETAIL_LAYOUT,minMinDetailIndex}=await import('../corridor/escort-fan-v1.mjs');
const {STORY_CHARACTER_DETAIL,storyCharacterDetail}=await import('../corridor/character-art-v1.mjs');
assert.equal((FAN_DETAIL_LAYOUT.w-2*FAN_DETAIL_LAYOUT.pad)/(FAN_DETAIL_LAYOUT.h-2*FAN_DETAIL_LAYOUT.pad),
 (FAN_LAYOUT.w-2*FAN_LAYOUT.pad)/(FAN_LAYOUT.h-2*FAN_LAYOUT.pad));
for(let f=0;f<32;f++){const {sheet,cell}=minMinDetailIndex(f);assert.equal(sheet*8+cell,f);assert(cell<8);}
assert.equal(storyCharacterDetail(6.7),false);
assert.equal(storyCharacterDetail(6.7,true),true);
assert.equal(storyCharacterDetail(7.5,true),false);
assert(STORY_CHARACTER_DETAIL.prefetch>STORY_CHARACTER_DETAIL.exit);
console.log('32 close views, constant proportions, district load limit and distance hysteresis verified');
