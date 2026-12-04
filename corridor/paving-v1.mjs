// Merge walkable floor rectangles without stacked tops; leave lawn and basin holes.
export function pavingRuns(areas,cutouts=[]){
 const all=areas.concat(cutouts);
 const cuts=axis=>[...new Set(all.flatMap(a=>[a[axis+'0'],a[axis+'1']]))].sort((a,b)=>a-b);
 const xs=cuts('x'),zs=cuts('z'),out=[];
 const inRect=(x,z,a)=>a.x0<x&&x<a.x1&&a.z0<z&&z<a.z1;
 for(let j=1;j<zs.length;j++){
  const z0=zs[j-1],z1=zs[j],z=(z0+z1)/2;
  let start=null;
  for(let i=1;i<=xs.length;i++){
   const x=(xs[i-1]+xs[i])/2;
   const hit=i<xs.length&&areas.some(a=>inRect(x,z,a))&&!cutouts.some(a=>inRect(x,z,a));
   if(hit&&start===null)start=xs[i-1];
   if(!hit&&start!==null){out.push({x0:start,x1:xs[i-1],z0,z1});start=null;}
  }
 }
 return out;
}
