import {BufferGeometry,Float32BufferAttribute,Color} from 'three';
const PI=Math.PI,TAU=PI*2;
const rand=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
function blank(){return {p:[],c:[],i:[]};}
function vertex(g,x,y,z,c){g.p.push(x,y,z);g.c.push(c.r,c.g,c.b);}
function shape(g){
 const r=new BufferGeometry();
 r.setAttribute('position',new Float32BufferAttribute(g.p,3));
 r.setAttribute('color',new Float32BufferAttribute(g.c,3));r.setIndex(g.i);
 r.computeVertexNormals();return r;
}
function sheet(g,n,m,f){
 const o=g.p.length/3;
 for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
  vertex(g,...f(j/n,i/m*2-1,i,j));
  if(j&&i){const c=o+j*(m+1)+i,a=c-(m+1);g.i.push(a-1,a,c-1,a,c,c-1);}
 }
}
function hosta(){
 const g=blank(),a=new Color('#789759'),rim=new Color('#d0d5a5'),inner=new Color('#567d52');
 for(let i=0;i<11;i++){
  const t=i*2.399963,dx=Math.cos(t),dz=Math.sin(t),len=.46+rand(i+8)*.29,high=.30+rand(i+27)*.26;
  sheet(g,13,12,(v,u,j,k)=>{
   const w=len*(v<.18?.06+.32*(v/.18)*.47:.34*Math.max(0,Math.sin((v-.14)/.86*Math.PI))**.72);
   const p=len*v+.04,y=.021+Math.sin(v*Math.PI*.82)*high-v*.12+w*.6*(1-u*u)+Math.sin(k*1.35+u)*.011;
   const crease=(j%3===0?.054:0)*Math.sin(v*Math.PI),color=inner.clone().lerp(a,.38+.32*(1-u*u)+crease);
   if(i%4===0)color.lerp(rim,Math.abs(u)**10*.63);
   return [dx*p-dz*w*u,y,dz*p+dx*w*u,color];
  });
 }
 return shape(g);
}
function irisLeaves(){
 const g=blank(),green=new Color('#698e59'),shade=new Color('#476b53'),vein=new Color('#aeb882');
 for(let i=0;i<10;i++){
  const t=(i%2?PI:0)+(i-5)*.165,dx=Math.cos(t),dz=Math.sin(t),h=.39+rand(i+6)*.52,w=.031+rand(i+9)*.026;
  sheet(g,9,4,(v,u)=>{
   const w1=w*Math.sin(Math.PI*(.17+.83*v))**.61;
   const p=.043+(i%5*.034+.025)*v+(.13+(i%3)*.035)*v**2;
   const col=shade.clone().lerp(green,v*.46+.29);
   if(Math.abs(u)<.1)col.lerp(vein,.26);
   return [dx*p-dz*u*w1,h*v,dz*p+dx*u*w1,col];
  });
 }
 for(let i=0;i<3;i++){
  const t=i*2.40,x=Math.cos(t)*.12,z=Math.sin(t)*.12,h=[.79,.61,.89][i],d=.014;
  const n=g.p.length/3;for(const [a,b,c] of [[x-d,0,z],[x+d,0,z],[x-d,h,z],[x+d,h,z],[x,0,z-d],[x,0,z+d],[x,h,z-d],[x,h,z+d]])vertex(g,a,b,c,green);
  g.i.push(n,n+1,n+2,n+1,n+3,n+2,n+4,n+6,n+5,n+5,n+6,n+7);
 }
 return shape(g);
}
function irisFlowers(){
 const g=blank(),light=new Color('#a9a0d4'),indigo=new Color('#70669e'),gold=new Color('#edce70');
 for(let k=0;k<3;k++){
  const r=k*2.40,cx=Math.cos(r)*.12,cz=Math.sin(r)*.12,y=[.79,.61,.89][k],len=.16+.03*(k===1);
  for(let i=0;i<6;i++){
   const a=i/6*TAU+k*.43,dx=Math.cos(a),dz=Math.sin(a),lower=i%2===0;
   sheet(g,8,7,(v,u)=>{
    const l=v*len*(lower?1.13:.64),w=(.026+.052*Math.sin(Math.PI*v))*u;
    const h=lower?-.205*v*v+.085*Math.sin(v*Math.PI*.84):.145*Math.sin(v*Math.PI*.83);
    const color=indigo.clone().lerp(light,.35+v*.48+.11*Math.cos(u*6));
    if(lower&&v>.14&&v<.62&&Math.abs(u)<.30)color.lerp(gold,.84*(1-Math.abs(u)*2.1));
    return [cx+dx*l-dz*w,y+h+Math.abs(u)*.031,cz+dz*l+dx*w,color];
   });
  }
 }
 return shape(g);
}
export function gardenHerbs(){return {hosta:hosta(),irisLeaves:irisLeaves(),irisFlowers:irisFlowers()};}
