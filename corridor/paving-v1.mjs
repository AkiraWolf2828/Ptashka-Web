// Merge walkable floor rectangles without stacked tops; leave lawn and basin holes.
// Sweep the exact same edge grid using interval counters instead of testing every
// rectangle at every grid cell. Keep row order and horizontal runs unchanged.
export function pavingRuns(areas,cutouts=[]){
 const all=areas.concat(cutouts);
 const cuts=axis=>[...new Set(all.flatMap(a=>[a[axis+'0'],a[axis+'1']]))].sort((a,b)=>a-b);
 const xs=cuts('x'),zs=cuts('z'),out=[];
 if(xs.length<2||zs.length<2)return out;
 const xi=new Map(xs.map((x,i)=>[x,i])),zi=new Map(zs.map((z,i)=>[z,i]));
 const enter=Array.from(zs,()=>[]),fill=new Int32Array(xs.length),hole=new Int32Array(xs.length);
 function add(rects,counts){
  for(const a of rects){
   if(!(a.x0<a.x1&&a.z0<a.z1))continue;
   const lo=xi.get(a.x0),hi=xi.get(a.x1);
   enter[zi.get(a.z0)].push([counts,lo,hi,1]);
   enter[zi.get(a.z1)].push([counts,lo,hi,-1]);
  }
 }
 add(areas,fill);add(cutouts,hole);
 for(let j=0;j<zs.length-1;j++){
  for(const [counts,lo,hi,d] of enter[j]){counts[lo]+=d;counts[hi]-=d;}
  let edge=-1,inside=0,blocked=0;
  for(let i=0;i<xs.length;i++){
   inside+=fill[i];blocked+=hole[i];
   // Keep the original open midpoint semantics for coincident and adjacent
   // representable floats, where the computed midpoint can equal an edge.
   const middle=(xs[i]+xs[i+1])/2,z=(zs[j]+zs[j+1])/2;
   let hit=i<xs.length-1&&inside>0&&blocked===0;
   if(i<xs.length-1&&(!(middle>xs[i]&&middle<xs[i+1])||!(z>zs[j]&&z<zs[j+1])))
    hit=areas.some(a=>a.x0<middle&&middle<a.x1&&a.z0<z&&z<a.z1)&&!cutouts.some(a=>a.x0<middle&&middle<a.x1&&a.z0<z&&z<a.z1);
   if(hit&&edge===-1)edge=i;
   if(!hit&&edge!==-1){out.push({x0:xs[edge],x1:xs[i],z0:zs[j],z1:zs[j+1]});edge=-1;}
  }
 }
 return out;
}
