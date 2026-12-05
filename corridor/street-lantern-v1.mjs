import {BufferGeometry,Float32BufferAttribute} from 'three';
// One shared volumetric mesh set for every freestanding street lamp.
// The parts are separate material groups, batched by the walk renderer.
export function makeStreetLantern({block,surface,stone,wood}){
 const groups={base:[],metal:[],gold:[],glass:[]};
 const tri=(g,a,b,c)=>groups[g].push(...a,...b,...c);
 const quad=(g,a,b,c,d)=>{tri(g,a,b,c);tri(g,c,b,d);};
 const TAU=Math.PI*2;
 const polar=(r,a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
 function bands(g,rings,n=6,angle=Math.PI/6){
  for(let k=1;k<rings.length;k++)for(let j=0;j<n;j++){
   const a=j*TAU/n+angle,b=(j+1)*TAU/n+angle;
   const [y0,r0]=rings[k-1],[y1,r1]=rings[k];
   quad(g,polar(r0,a,y0),polar(r1,a,y1),polar(r0,b,y0),polar(r1,b,y1));
  }
  for(const [which,[y,r]] of rings.entries())if(which===0||which===rings.length-1)
   for(let j=0;j<n;j++){
    const a=polar(r,j*TAU/n+angle,y),b=polar(r,(j+1)*TAU/n+angle,y);
    if(which===0)tri(g,[0,y,0],a,b);else tri(g,[0,y,0],b,a);
   }
 }
 function beam(g,a,b,r,n=5){
  const u=b.map((v,i)=>v-a[i]),l=Math.hypot(...u);
  if(l<.0001)return;
  for(let i=0;i<3;i++)u[i]/=l;
  const h=Math.abs(u[1])<.9?[0,1,0]:[1,0,0];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const v=cross(u,h),len=Math.hypot(...v);for(let i=0;i<3;i++)v[i]/=len;
  const w=cross(u,v),p=(k,t)=>t.map((v0,i)=>v0+r*(v[i]*Math.cos(k*TAU/n)+w[i]*Math.sin(k*TAU/n)));
  for(let k=0;k<n;k++)quad(g,p(k,a),p(k+1,a),p(k,b),p(k+1,b));
 }
 bands('base',[[0,.274],[.07,.274],[.10,.245],[.224,.216],[.25,.182]],8);
 bands('metal',[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10);
 bands('gold',[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6);
 bands('metal',[[2.08,.385],[2.14,.430],[2.22,.393],[2.24,.381]],6);
 bands('glass',[[2.19,.373],[2.99,.406]],6);
 bands('metal',[[2.96,.405],[3.015,.452],[3.052,.458]],6);
 const R=.418;
 for(let j=0;j<6;j++){
  const a=j*TAU/6+Math.PI/6,b=(j+1)*TAU/6+Math.PI/6;
  beam('metal',polar(.385,a,2.18),polar(.432,a,3.027),.024);
  const p=(u,y)=>{
   const c=polar(R,a,y),d=polar(R,b,y);
   const v=c.map((k,i)=>k+(d[i]-k)*u);v[0]*=1.006;v[2]*=1.006;return v;
  };
  // Symmetric diamond tracery, kept to the upper and lower margins;
  // no hooked motifs or symbols are used.
  for(const [u,v] of [[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){
   const m=(u+v)/2;
   beam('metal',p(u,2.84),p(m,2.97),.009,4);
   beam('metal',p(m,2.97),p(v,2.84),.009,4);
   beam('metal',p(u,2.84),p(m,2.74),.009,4);
   beam('metal',p(m,2.74),p(v,2.84),.009,4);
  }
  for(const [u,v,h] of [[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]]){
   beam('metal',p(u,2.24),p(u,h),.009,4);beam('metal',p(u,h),p(v,2.24),.009,4);
  }
  for(const [y0,y1,r0,r1] of [[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]]){
   beam('gold',polar(r0,a,y0),polar(r1,a+.12,y1),.049);
   beam('metal',polar(r0-.014,a,y0+.022),polar(r1-.017,a+.12,y1+.015),.013);
  }
 }
 bands('gold',[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6);
 bands('gold',[[3.391,.099],[3.443,.101],[3.470,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);
 for(let j=0;j<6;j++){
  const a=j*TAU/6+Math.PI/6;
  const curve=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],
    [.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];
  for(let k=1;k<curve.length;k++){
   const [r,y]=curve[k], [p,h]=curve[k-1];
   beam('gold',polar(p,a,h),polar(r,a,y),k<4?.031:.034,6);
  }
 }
 const mats={
  base:surface('#817064',stone,.91),
  metal:surface('#302b26',wood,.66,.28,{emissive:'#20170f',emissiveIntensity:.21}),
  gold:surface('#b28b49',null,.61,.41,{emissive:'#7f5221',emissiveIntensity:.23}),
  glass:surface('#d6c6a6',null,.53,.06,{emissive:'#e4ae62',emissiveIntensity:.62})
 };
 const meshes=Object.entries(groups).map(([name,vertices])=>{
  const g=new BufferGeometry(),uv=[];
  for(let i=0;i<vertices.length;i+=3)uv.push(vertices[i]+vertices[i+2],vertices[i+1]);
  g.setAttribute('position',new Float32BufferAttribute(vertices,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.computeVertexNormals();
  return [g,mats[name]];
 });
 return (x,z,base=0)=>{for(const [g,m] of meshes)block(x,base,z,.86,.86,.86,m,0,g);};
}

// Hanging gallery model: chain, paired frosted panes, pierced bronze
// edges and fine vermilion tassels. Its origin is the ceiling hook.
export function makeGalleryLantern({block,surface,wood}){
 const parts={frame:[],gilt:[],pane:[],thread:[]};
 const q=(name,a,b,c,d)=>parts[name].push(...a,...b,...c,...c,...b,...d);
 const vec=(r,a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
 const T=Math.PI*2;
 function bands(name,rings,n=6,s=Math.PI/6){
  for(let k=1;k<rings.length;k++)for(let j=0;j<n;j++){
   const a=j*T/n+s,b=(j+1)*T/n+s,[u,v]=rings[k-1],[y,r]=rings[k];
   q(name,vec(v,a,u),vec(r,a,y),vec(v,b,u),vec(r,b,y));
  }
 }
 function beam(name,a,b,r,n=5){
  const u=b.map((v,i)=>v-a[i]),l=Math.hypot(...u);
  if(l<.0001)return;
  for(let i=0;i<3;i++)u[i]/=l;
  const h=Math.abs(u[1])<.9?[0,1,0]:[1,0,0];
  const cr=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  const v=cr(u,h),len=Math.hypot(...v);for(let i=0;i<3;i++)v[i]/=len;
  const w=cr(u,v),p=(k,t)=>t.map((v0,i)=>v0+r*(v[i]*Math.cos(k*T/n)+w[i]*Math.sin(k*T/n)));
  for(let k=0;k<n;k++)q(name,p(k,a),p(k+1,a),p(k,b),p(k+1,b));
 }
 // Chain links alternate direction; the hook does not touch the panels.
 for(let j=0;j<5;j++)for(let k=0;k<8;k++){
  const a=k*T/8,b=(k+1)*T/8;
  const p=t=>[j%2?0:Math.cos(t)*.018,-.028-j*.049+Math.sin(t)*.033,j%2?Math.cos(t)*.018:0];
  beam('frame',p(a),p(b),.006,4);
 }
 bands('frame',[[-1.010,.283],[-.989,.319],[-.953,.294]]);
 bands('pane',[[-.954,.278],[-.569,.283]]);
 bands('frame',[[-.572,.290],[-.542,.304],[-.528,.29]]);
 bands('pane',[[-.526,.284],[-.375,.306]]);
 bands('frame',[[-.377,.310],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);
 for(let j=0;j<6;j++){
  const a=j*T/6+Math.PI/6,b=(j+1)*T/6+Math.PI/6;
  beam('frame',vec(.289,a,-.967),vec(.324,a,-.353),.023);
  beam('gilt',vec(.313,a,-.940),vec(.345,a,-.389),.0085);
  const mid=(u,y,r=.324)=>{const a0=vec(r,a,y),a1=vec(r,b,y);return a0.map((v,i)=>v+(a1[i]-v)*u);};
  for(const [u,v] of [[.09,.29],[.29,.50],[.50,.71],[.71,.91]]){
   const m=(u+v)*.5;
   beam('gilt',mid(u,-.345),mid(m,-.306),.006,4);
   beam('gilt',mid(m,-.306),mid(v,-.345),.006,4);
   beam('gilt',mid(u,-.96),mid(m,-.919,.296),.006,4);
   beam('gilt',mid(m,-.919,.296),mid(v,-.96),.006,4);
  }
  // The lifted wing ends with a small curved tip, tied with red cord.
  const path=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.430,-.302]];
  for(let k=1;k<path.length;k++)beam('gilt',vec(path[k-1][0],a,path[k-1][1]),vec(path[k][0],a,path[k][1]),.015,5);
  const [x,y,z]=vec(.423,a,-.383),p=h=>[x,h,z];
  beam('thread',p(y),p(-1.04),.007,5);
  beam('gilt',p(-.735),p(-.695),.015,6);
  beam('thread',p(-.891),p(-.73),.022,6);
  beam('gilt',p(-1.022),p(-.985),.015,6);
  beam('thread',p(-1.283),p(-1.015),.023,8);
  for(let k=0;k<5;k++)beam('thread',[x+Math.cos(k*T/5)*.021,-1.272,z+Math.sin(k*T/5)*.021],[x+Math.cos(k*T/5)*.024,-1.309,z+Math.sin(k*T/5)*.024],.005,4);
 }
 beam('thread',[0,-1.02,0],[0,-1.13,0],.009,5);
 beam('gilt',[0,-1.15,0],[0,-1.12,0],.019,7);
 beam('thread',[0,-1.34,0],[0,-1.14,0],.029,8);
 const mats={
  frame:surface('#704539',wood,.71,.18,{emissive:'#361b12',emissiveIntensity:.24}),
  gilt:surface('#bc9970',null,.63,.36,{emissive:'#7f552e',emissiveIntensity:.24}),
  pane:surface('#e0d2b6',null,.67,.06,{emissive:'#dfab68',emissiveIntensity:.65}),
  thread:surface('#a34836',null,.94,0,{emissive:'#632318',emissiveIntensity:.23})
 };
 const meshes=Object.entries(parts).map(([name,v])=>{
  const g=new BufferGeometry(),uv=[];
  for(let i=0;i<v.length;i+=3)uv.push(v[i]+v[i+2],v[i+1]);
  g.setAttribute('position',new Float32BufferAttribute(v,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.computeVertexNormals();
  return [g,mats[name]];
 });
 return (x,z,ceiling=3.98)=>{for(const [g,m] of meshes)block(x,ceiling,z,.89,.89,.89,m,0,g);};
}
