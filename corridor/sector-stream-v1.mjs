// Keep a light list of placements, not a fully mounted scene. Nearby tiles are
// ready first. Far ones wait; recently visited tiles survive a small overlap
// so turns and backtracking don't make roofs, floors or foliage flicker.
export function makeSectorStream(main,{clock=()=>performance.now()}={}){
 const jobs=[],active=new Set();
 let x0=NaN,z0=NaN,r0=-1,dirty=true,queue=[],index=0;
 const distance=({x0,x1,z0,z1},x,z)=>Math.hypot(Math.max(x0-x,0,x-x1),Math.max(z0-z,0,z-z1));
 function add(bounds,mount,limit=Infinity,priority=0){
  jobs.push({bounds,mount,limit,priority,release:null});dirty=true;
 }
 function enter(job){
  job.release=job.mount()||(()=>{});active.add(job);
 }
 function select(x,z,r,prime){
  const next=[];
  for(const job of jobs){
   const d=distance(job.bounds,x,z),limit=Math.min(job.limit,r);
   if(active.has(job)&&d>limit+36){job.release();job.release=null;active.delete(job);}
   if(!active.has(job)&&d<=limit+12)next.push({job,d});
  }
  // Actual arrival jobs stay first. The skyline then fills ahead of
  // similarly distant ground details, still under the regular frame budget.
  next.sort((a,b)=>{
   const front=Math.max(prime,7),ap=a.d<front,bp=b.d<front;
   return ap!==bp?ap?-1:1:ap?a.d-b.d:
    (a.d-a.job.priority)-(b.d-b.job.priority)||a.d-b.d;
  });queue=next;index=0;x0=x;z0=z;r0=r;dirty=false;
 }
 function update(x,z,r,prime=0){
  if(dirty||prime||r0!==r||Math.hypot(x-x0,z-z0)>4)select(x,z,r,prime);
  const end=clock()+4;
  let n=0;
  while(index<queue.length&&(queue[index].d<prime||(n<16&&(n===0||clock()<end)))){
   const {job}=queue[index++];if(!active.has(job))enter(job);n++;
  }
  main.dataset.streamTiles=String(active.size);
  main.dataset.streamTotal=String(jobs.length);
  main.dataset.streamPending=String(queue.length-index);
 }
 return {add,update};
}
