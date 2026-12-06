import assert from 'node:assert/strict';
import {makeSectorStream} from '../corridor/sector-stream-v1.mjs';
let time=0;
const main={dataset:{}},mounted=new Set(),stream=makeSectorStream(main,{clock:()=>time++});
for(let i=0;i<100;i++){
 const x=i*25;
 stream.add({x0:x-2,x1:x+2,z0:0,z1:4},()=>{
  assert(!mounted.has(i));mounted.add(i);
  return ()=>{assert(mounted.delete(i));};
 });
}
const apply=(x,prime)=>{for(let i=0;i<30;i++)stream.update(x,0,57,prime&&i===0?prime:0);};
apply(0,43);
assert.deepEqual([...mounted].sort((a,b)=>a-b),[0,1,2]);
apply(25);
assert(mounted.has(3));
apply(2475,43);assert.deepEqual([...mounted].sort((a,b)=>a-b),[97,98,99]);
assert.equal(main.dataset.streamTotal,'100');
apply(0,43);assert.deepEqual([...mounted].sort((a,b)=>a-b),[0,1,2]);
stream.add({x0:-1,x1:4,z0:0,z1:4},()=>{mounted.add('garden');return ()=>mounted.delete('garden');},18);
apply(0);assert(mounted.has('garden'));
apply(250);assert(!mounted.has('garden'));
console.log('collar, prefetch, return, late garden registration, and release PASS');

// A distant skyline must not interrupt the synchronous arrival band.
const order=[],s2=makeSectorStream({dataset:{}},{clock:()=>0});
const job=(x,name,p=0)=>s2.add({x0:x,x1:x+1,z0:0,z1:1},()=>{order.push(name)},120,p);
job(28,'arrival');job(5,'underfoot');job(40,'ordinary');job(88,'canopy',105);
s2.update(0,0,120,40);
if(order.join(',')!=='underfoot,arrival,canopy,ordinary')throw Error('skyline arrival ordering '+order);
console.log('skyline scheduling keeps actual arrival/near-ground first PASS');
