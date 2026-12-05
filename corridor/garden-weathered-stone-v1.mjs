const TAU=Math.PI*2;
const rows=22,sides=48;
const clamp=(x)=>Math.max(0,Math.min(1,x));
const phase=(seed,n)=>((Math.sin(seed*13.7+n*24.71)*43758.5453)%1+1)%1;
const angular=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const profile=[.58,.81,.945,.98,.96,.93,.87,.79,.72,.63,.53,.26];
export const stoneMargin=.19;
export function stoneModel(spec,seed){
 const [x,z,r,oldH,a]=spec,h=oldH*.82;
 const main=phase(seed,4)*TAU,swirl=phase(seed,5)*TAU,dx=.18*Math.cos(swirl),dz=.18*Math.sin(swirl);
 const pits=[
  [main,.55,.31,.14,.245],
  [main+2.17,.71,.39,.11,.235],
  [main+4.05,.385,.24,.135,.17],
 ];
 const vertices=[],positions=[],colors=[],uv=[],indices=[];
 const ca=Math.cos(a),sa=Math.sin(a);
 function push(px,py,pz,weather,t,ridge){
  positions.push(px,py,pz);
  uv.push(.51+(px-x)*.39/Math.max(1,r)+(pz-z)*.15/Math.max(1,r),.13+(py+.08)*.71/h+(pz-z)*.11/Math.max(1,r));
  // Crevices and the contact with soil are toned down, not cut through.
  const tone=.95+.043*ridge-.23*weather-.17*(1-clamp(t*5));
  const moss=(1-clamp(t*3.1))*(.36+.22*ridge);
  colors.push(tone*(1-.105*moss),tone*(.99+.025*moss),tone*(.94-.116*moss));
 }
 for(let j=0;j<rows;j++){
  const t=j/rows,k=t*(profile.length-1),i=Math.floor(k),f=k-i,R=profile[i]*(1-f)+profile[i+1]*f;
  for(let i=0;i<sides;i++){
   const q=i/sides*TAU,wave1=Math.cos(q*3-.60+swirl),wave2=Math.sin(q*5+t*2.9+main),fine=Math.sin(q*11+t*19.72+main)*Math.sin(t*24.1+q*7);
   let hollows=0;
   for(const [b,y,sq,sy,depth] of pits)hollows+=depth*Math.exp(-((angular(q,b)/sq)**2+((t-y)/sy)**2));
   const tail=Math.sin(t*Math.PI)**.62;
   const lobes=1+.088*wave1+.046*wave2+.021*fine;
   const w=Math.min(1.055,R*lobes-hollows);
   const u=r*(w*Math.cos(q)+dx*tail*.70*t),v=r*(w*Math.sin(q)*.77+dz*tail*.64*t);
   const uplift=h*((.039*wave1+.022*wave2+.009*fine)*tail+.082*Math.cos(q-swirl)*t**1.8);
   const py=-.077+(h+.077)*(t+.078*Math.sin(t*Math.PI))+uplift;
   push(x+u*ca-v*sa,py,z+u*sa+v*ca,hollows*2.9,t,wave1*.61+wave2*.39);
   if(py>=.09&&py<=1.72)vertices.push([x+u*ca-v*sa,z+u*sa+v*ca]);
  }
 }
 const bottom=positions.length/3,top=bottom+1;
 push(x,-.084,z,0,0,0);
 push(x+r*.075*Math.cos(swirl),h*.988,z+r*.075*Math.sin(swirl),0,1,.1);
 for(let i=0;i<sides;i++){
  const k=(i+1)%sides;
  indices.push(bottom,i,k);
  for(let j=0;j<rows-1;j++){
   const a=j*sides+i,b=j*sides+k,c=(j+1)*sides+i,d=(j+1)*sides+k;
   indices.push(a,c,b,b,c,d);
  }
  indices.push(top,(rows-1)*sides+k,(rows-1)*sides+i);
 }
 return {positions,colors,uv,indices,h,foot:convex(vertices)};
}
function convex(points){
 const p=[...points].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const path=[];
 for(const a of p){while(path.length>=2&&cross(path.at(-2),path.at(-1),a)<=1e-8)path.pop();path.push(a);}
 path.pop();
 const down=[];
 for(let i=p.length-1;i>=0;i--){const a=p[i];while(down.length>=2&&cross(down.at(-2),down.at(-1),a)<=1e-8)down.pop();down.push(a);}
 down.pop();
 return path.concat(down);
}
export function footprintDistance(x,z,polygon){
 let inside=true,d=Infinity;
 for(let i=0;i<polygon.length;i++){
  const [a,b]=polygon[i],[u,v]=polygon[(i+1)%polygon.length];
  const dx=u-a,dz=v-b;inside&&=(dx*(z-b)-dz*(x-a))>=0;
  const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1));
  d=Math.min(d,Math.hypot(x-a-dx*t,z-b-dz*t));
 }
 return inside?-d:d;
}
