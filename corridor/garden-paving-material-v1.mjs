import {CanvasTexture,SRGBColorSpace,RepeatWrapping,LinearMipmapLinearFilter} from 'three';
const W=384,TAU=Math.PI*2;
const rand=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
const cap=n=>Math.min(255,Math.max(0,Math.round(n)));
function canvas(){
 const c=document.createElement('canvas');c.width=c.height=W;
 return [c,c.getContext('2d')];
}
function repeat(c){
 const m=new CanvasTexture(c);m.colorSpace=SRGBColorSpace;
 m.wrapS=m.wrapT=RepeatWrapping;m.minFilter=LinearMipmapLinearFilter;m.anisotropy=4;return m;
}
function ellipseAt(g,x,y,w,h,t){
 for(const [u,v] of [[x,y],...[0,1,2].filter(i=>i===0?x-w<0:i===1?x+w>W:false).map(i=>[x+(i===0?W:-W),y]),
   ...(y-h<0?[[x,y+W]]:y+h>W?[[x,y-W]]:[])]){
  g.beginPath();g.ellipse(u,v,w,h,t,0,TAU);g.fill();
 }
}
function mottled(g,n,amp,k=0){
 for(let i=0;i<n;i++){
  const h=i*7+k,u=rand(h)*W,v=rand(h+1)*W,c=rand(h+2);
  g.fillStyle=c>.53?'rgba(246,239,222,'+(amp*rand(h+3))+')':'rgba(53,50,45,'+(amp*rand(h+3))+')';
  ellipseAt(g,u,v,.23+1.6*rand(h+4),.24+.95*rand(h+5),rand(h+6)*TAU);
 }
}
function gravel(){
 const [c,g]=canvas();
 g.fillStyle='#b9ad91';g.fillRect(0,0,W,W);
 for(let i=0;i<6200;i++){
  const h=i*7+21,x=rand(h)*W,y=rand(h+1)*W,w=.53+rand(h+2)*2.12,l=.30+rand(h+3)*1.31,t=rand(h+4)*TAU;
  const j=(i*17)%6;g.fillStyle=['#a69b83','#c3b9a2','#9c947f','#c9bea6','#b0aa96','#d1c5ad'][j];
  ellipseAt(g,x,y,w,l,t);
  if(i%4===0){
   g.fillStyle=i%8?'rgba(247,237,214,.34)':'rgba(94,87,74,.42)';
   ellipseAt(g,x-.31,y-.46,w*.59,l*.32,t);
  }
 }
 mottled(g,1800,.13,41);return repeat(c);
}
const drawPolygon=(g,p)=>{g.beginPath();for(const [i,[x,y]] of p.entries())i?g.lineTo(x,y):g.moveTo(x,y);g.closePath();};
function grown(p,d){
 let x=0,y=0;for(const [a,b] of p){x+=a/p.length;y+=b/p.length;}
 return p.map(([a,b])=>{const s=Math.hypot(a-x,b-y)||1;return [a+(a-x)*d/s,b+(b-y)*d/s];});
}
function stoneFace(g,p,i,style){
 const light=style==='slab'?179:167,v=light+(rand(i*13+311)-.5)*(style==='slab'?21:33);
 drawPolygon(g,p);g.fillStyle='rgb('+cap(v+10)+','+cap(v+7)+','+cap(v-2)+')';g.fill();
 drawPolygon(g,grown(p,-1.9));g.fillStyle='rgb('+cap(v+15)+','+cap(v+12)+','+cap(v+4)+')';g.fill();
 drawPolygon(g,grown(p,-3.3));g.fillStyle='rgb('+cap(v+9)+','+cap(v+6)+','+cap(v-2)+')';g.fill();
}
function slabs(){
 const [c,g]=canvas();
 g.fillStyle='#918975';g.fillRect(0,0,W,W);
 const rows=[0,68,146,224,301,384];
 for(let j=0;j<rows.length-1;j++){
  const y=rows[j],z=rows[j+1],lane=j*61;
  const edge=[8+lane,103+lane,200+lane,296+lane,392+lane];
  for(let i=0;i<4;i++)for(const shift of [-W,0,W]){
   const x=edge[i]+shift,a=edge[i+1]+shift;
   const pot=(rand(j*17+i+882)-.5)*7.0;
   stoneFace(g,[[x+2.35,y+2.4],[a-2.0,y+2.25],[a-2+pot,z-2.1],[x+2+pot,z-2.2]],j*19+i,'slab');
  }
 }
 mottled(g,3700,.16,158);return repeat(c);
}
function clip(poly,nx,ny,w){
 const r=[];for(let i=0;i<poly.length;i++){
  const a=poly[i],b=poly[(i+1)%poly.length],u=a[0]*nx+a[1]*ny-w,v=b[0]*nx+b[1]*ny-w;
  if(u<=0)r.push(a);
  if((u<0&&v>0)||(u>0&&v<0)){const t=u/(u-v);r.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}
 }return r;
}
function roundedStones(){
 const [c,g]=canvas();
 g.fillStyle='#8c8a77';g.fillRect(0,0,W,W);
 const points=[];
 for(let j=-1;j<=6;j++)for(let i=-1;i<=6;i++){
  const u=(i+6)%6,v=(j+6)%6,h=u*7+v+225;
  points.push([i*64+13+rand(h)*37,j*64+13+rand(h+124)*37,h]);
 }
 for(const [x,y,h] of points){
  let p=[[x-130,y-130],[x+130,y-130],[x+130,y+130],[x-130,y+130]];
  for(const [u,v] of points){
   if(Math.hypot(x-u,y-v)>135||(x===u&&y===v))continue;
   p=clip(p,u-x,v-y,(u*u+v*v-x*x-y*y)*.5);
  }
  if(p.length>2)stoneFace(g,grown(p,-2.55),h,'setts');
 }
 mottled(g,3200,.17,899);return repeat(c);
}
export function attachGardenTrailTextures(m){
 const maps=[slabs(),roundedStones(),gravel()];
 const previous=m.onBeforeCompile;
 m.onBeforeCompile=function(shader,renderer){
  previous.call(this,shader,renderer);
  [shader.uniforms.gardenSlabs,shader.uniforms.gardenSetts,shader.uniforms.gardenGravel]=maps.map(value=>({value}));
  shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>
   attribute vec3 gardenTrailMix;
   varying vec3 vGardenTrailMix;
   varying vec2 vGardenTrailUV;`).replace('#include <begin_vertex>',`#include <begin_vertex>
   vGardenTrailMix=gardenTrailMix;
   vGardenTrailUV=position.xz;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vGardenTrailMix;
   varying vec2 vGardenTrailUV;
   uniform sampler2D gardenSlabs;
   uniform sampler2D gardenSetts;
   uniform sampler2D gardenGravel;`).replace('#include <map_fragment>',`#include <map_fragment>
   vec2 worldTrail=vGardenTrailUV;
   vec2 settsUV=mat2(0.94,-0.342,0.342,0.94)*worldTrail;
   vec3 slabColor=texture2D(gardenSlabs,worldTrail*0.244).rgb;
   vec3 settColor=texture2D(gardenSetts,settsUV*0.365).rgb;
   vec3 gravelColor=texture2D(gardenGravel,worldTrail*0.91).rgb;
   vec3 trailBase=(slabColor*vGardenTrailMix.x+settColor*vGardenTrailMix.y+gravelColor*vGardenTrailMix.z);
   diffuseColor.rgb*=mix(vec3(1.0),trailBase*1.52,0.78);
  `);
 };
 const key=m.customProgramCacheKey?.()??'';
 m.customProgramCacheKey=()=>key+'-garden-treads-1';
 m.needsUpdate=true;
}
