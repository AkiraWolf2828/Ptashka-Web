import {BufferGeometry,Float32BufferAttribute,Color,Mesh} from 'three';
import {GARDEN_BOUNDS,PAVING_SPANS,gardenPavingField,gardenTrailStyle} from './imperial-garden-plan-v1.mjs';
import {attachGardenTrailTextures} from './garden-paving-material-v1.mjs';

const STEP=.37,TILE=48;
const x0=GARDEN_BOUNDS.x0-.45,z0=GARDEN_BOUNDS.z0-.45;
const tx=(x)=>x0+x*STEP,tz=(z)=>z0+z*STEP;
const hash=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
const base=new Color('#e0d9c6'),rim=new Color('#b6ac8b');
const clamp=(v)=>Math.max(0,Math.min(1,v));
export function makeGardenPaving(scene,material,lit,stream=null){
 attachGardenTrailTextures(material);
 const grids=new Map();
 for(const a of PAVING_SPANS){
  for(let z=Math.floor((a.z0-z0)/STEP)-2;z<=Math.ceil((a.z1-z0)/STEP)+2;z++){
   const L=Math.floor((a.x0-x0)/STEP)-2,R=Math.ceil((a.x1-x0)/STEP)+2;
   let row=grids.get(z);if(!row)grids.set(z,row=new Set());
   for(let x=L;x<=R;x++)row.add(x);
  }
 }
 const tiles=new Map();
 for(const [z,row] of grids)for(const x of row){
  const u=Math.floor(x/TILE),v=Math.floor(z/TILE),key=u+':'+v;
  if(!tiles.has(key))tiles.set(key,{u,v,cells:[]});
  tiles.get(key).cells.push([x,z]);
 }
 const report={tiles:0,triangles:0,surfaces:['slabs','setts','gravel']};
 for(const {u,v,cells} of tiles.values()){
  let compiled=null;
  function compile(){
 const samples=new Map(),styles=new Map(),r={v:[],c:[],s:[]};
 function field(x,z){
  const k=x+':'+z;
  if(!samples.has(k))samples.set(k,gardenPavingField(tx(x),tz(z)));
  return samples.get(k);
 }
 function edge(a,b){
  const t=a[2]/(a[2]-b[2]);
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,0];
 }
 function clip(tri,r){
  const poly=[];
  for(let i=0;i<tri.length;i++){
   const a=tri[i],b=tri[(i+1)%tri.length];
   if(a[2]<=0)poly.push(a);
   if((a[2]<0&&b[2]>0)||(a[2]>0&&b[2]<0))poly.push(edge(a,b));
  }
  if(poly.length<3)return;
  for(let i=1;i<poly.length-1;i++){
   const t=[poly[0],poly[i],poly[i+1]];
   const area=(t[1][1]-t[0][1])*(t[2][0]-t[0][0])-(t[1][0]-t[0][0])*(t[2][1]-t[0][1]);
   if(area<1e-8)continue;
   for(const [x,z,d] of t){
    // One world-space color field and one elevation across junctions.
    const texture=.98+.026*Math.sin(x*2.35+z*.83)*Math.cos(z*1.67-x*.77)+.013*(hash(Math.round(x*57+z*43))-.5);
    const c=rim.clone().lerp(base,clamp(-d/.46)).multiplyScalar(texture);
    r.v.push(x,.0115,z);r.c.push(c.r,c.g,c.b);
    const k=x.toFixed(5)+':'+z.toFixed(5);
    if(!styles.has(k))styles.set(k,gardenTrailStyle(x,z));
    r.s.push(...styles.get(k));
   }
  }
 }
 for(const [x,z] of cells){
  const p=[[tx(x),tz(z),field(x,z)],[tx(x),tz(z+1),field(x,z+1)],
    [tx(x+1),tz(z+1),field(x+1,z+1)],[tx(x+1),tz(z),field(x+1,z)]];
  const center=[tx(x+.5),tz(z+.5),field(x+.5,z+.5)];
  if(p.every(t=>t[2]>0)&&center[2]>0)continue;
  // A center sample resolves ambiguous cells without a diagonal crack.
  if(center[2]<=0&&p.every(q=>q[2]<=0)){
   clip([p[0],p[1],p[2]],r);clip([p[0],p[2],p[3]],r);
  }else for(let i=0;i<4;i++)clip([p[i],p[(i+1)%4],center],r);
 }
 const {v,c,s}=r;
 if(!v.length)return false;
 const g=new BufferGeometry(),n=new Float32Array(v.length);
 for(let i=1;i<n.length;i+=3)n[i]=1;
 g.setAttribute('position',new Float32BufferAttribute(v,3));
 g.setAttribute('color',new Float32BufferAttribute(c,3));
 g.setAttribute('normal',new Float32BufferAttribute(n,3));
 g.setAttribute('gardenTrailMix',new Float32BufferAttribute(s,3));
 g.computeBoundingSphere();
 const m=new Mesh(g,material);m.receiveShadow=lit;
 report.tiles++;report.triangles+=v.length/9;
 return m;
  }
  function show(){
   if(compiled===null)compiled=compile();
   if(compiled){scene.add(compiled);return ()=>compiled.removeFromParent();}
  }
  if(stream)stream.add({x0:tx(u*TILE)-.38,x1:tx((u+1)*TILE)+.38,z0:tz(v*TILE)-.38,z1:tz((v+1)*TILE)+.38},show);
  else show();
 }
 return report;
}
