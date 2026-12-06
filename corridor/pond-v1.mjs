import {SRGBColorSpace,CanvasTexture,LinearMipmapLinearFilter,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute,Group,Mesh,MeshStandardMaterial,PlaneGeometry,CircleGeometry,RingGeometry,SphereGeometry,Color,DoubleSide} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {pondFlowerPockets,pondViewingStock} from './pond-vistas-v1.mjs';
import {pondFishPose} from './imperial-pond-craft-v1.mjs';
import {KOI_VARIETIES,koiPattern} from './koi-varieties-v1.mjs';
import {FIRST_POND_FISH,FISH_PROFILES} from './pond-fish-plan-v1.mjs';
export const retiredBridge={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};
export function pondSaveFallback(x,z,pool){
 if(x<=pool.x0-.021||x>=pool.x1+.021||z<retiredBridge.z0||z>retiredBridge.z1)return null;
 return {x:x<=(pool.x0+pool.x1)/2?pool.x0-.55:pool.x1+.55,z};
}
export function koiPose(t,reduced=false){
 const a=reduced?.28:(.28+t*.000232)%(Math.PI*2);
 return {x:21.48+Math.cos(a)*1.12,y:-.227+Math.sin(a*2)*.012,z:-9.69+Math.sin(a)*1.27,yaw:Math.atan2(-1.27*Math.cos(a),-1.12*Math.sin(a))};
}
const mat=(color,extra={})=>new MeshStandardMaterial({color,roughness:.84,...extra});
function mesh(v,indices,material,colors){
 const g=new BufferGeometry();
 g.setIndex(indices);g.setAttribute('position',new Float32BufferAttribute(v,3));
 if(colors)g.setAttribute('color',new Float32BufferAttribute(colors,3));
 g.computeVertexNormals();return new Mesh(g,material);
}
const palettes={
 ...KOI_VARIETIES,
 vermilion:{base:'#ef8638',back:'#bb4526',belly:'#efbc6a',fin:'#ce672c',finEdge:'#f1ae57'},
 apricot:{base:'#e6ab57',back:'#be6730',belly:'#f2ce90',fin:'#d88a3d',finEdge:'#f7c879'},
 silver:{base:'#b4c4ae',back:'#586f68',belly:'#dbdbbf',stripe:'#3d5761',fin:'#7e9281',finEdge:'#c3cdb3'},
 reed:{base:'#9fad96',back:'#465c52',belly:'#cad0b6',stripe:'#425c55',fin:'#718779',finEdge:'#b2c1a8'},
 bronze:{base:'#b59e73',back:'#6a624d',belly:'#c2ad7f',fin:'#857055'}
};
const bodyArt={};let fishMaterial;
function fishModel(species,paletteKey){
 const key=species+':'+paletteKey;
 let art=bodyArt[key];
 if(!art){
  const k=species==='koi',g=species==='goldfish',source=FISH_PROFILES[species],tone=palettes[paletteKey]??palettes.kohaku;
  // Extra sub-rings render painterly outlines without separate texture downloads.
  const profile=k?[...source.slice(0,-1).flatMap((a,i)=>[0,.25,.5,.75].map(t=>a.map((v,j)=>v+(source[i+1][j]-v)*t))),source.at(-1)]:source;
  const N=k?32:16,v=[],idx=[],col=[],parts=[];
  const base=new Color(tone.base),back=new Color(tone.back??tone.base),belly=new Color(tone.belly??tone.base),
   accent=new Color(tone.accent??tone.base),ink=tone.ink&&new Color(tone.ink),stripe=tone.stripe&&new Color(tone.stripe),light=new Color(tone.light??tone.base),sheen=new Color('#fff0cb');
  const finColor=new Color(tone.fin),finEdge=new Color(tone.finEdge??tone.fin);
  fishMaterial??=mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.48,emissive:'#5c4a32',emissiveIntensity:.19});
  for(let i=0;i<profile.length;i++)for(let j=0;j<N;j++){
   const [x,h,w]=profile[i],a=j/N*Math.PI*2,C=Math.cos(a),S=Math.sin(a);
   v.push(x,C*h,S*w);
   const c=base.clone().lerp(back,Math.max(0,C)**2*.56).lerp(belly,Math.max(0,-C)**1.4*.85);
   if(k){
    const p=koiPattern(tone.mark,x,a);
    if(p.light)c.lerp(light,p.light);
    if(p.accent)c.lerp(accent,p.accent);
    if(ink&&p.ink)c.lerp(ink,p.ink);
    if(p.glint)c.lerp(sheen,p.glint*.37);
   }
   if(stripe)c.lerp(stripe,Math.exp(-((C-.16)**2)*33)*.84);
   c.multiplyScalar(.99+.053*Math.sin(x*193+Math.sin(a*7)*.49)*Math.sin(a*51+x*66));
   col.push(c.r,c.g,c.b);
   if(i){const p=(i-1)*N+j,q=(i-1)*N+(j+1)%N;idx.push(p,p+N,q,q,p+N,q+N);}
  }
  const part=(p,f)=>mesh(p,f,fishMaterial,Array.from({length:p.length/3},(_,i)=>{
   const c=i===0?finColor:finColor.clone().lerp(finEdge,(i%3+1)*.24);return [c.r,c.g,c.b];
  }).flat());
  parts.push(mesh(v,idx,fishMaterial,col));
  const eyeX=k?.248:g?.156:.156,eyeZ=k?.080:g?.078:.037,eyeY=k?.038:g?.058:.028;
  const eyeMaterial=new MeshBasicMaterial({color:'#312621'});
  for(const side of [-1,1]){
   const pp=k?[.14,-.024,side*.075,-.04,-.055,side*.11,-.16,-.042,side*.235,-.01,-.029,side*.191]:
    g?[.09,-.026,side*.083,-.04,-.057,side*.098,-.14,-.061,side*.19,-.01,-.029,side*.15]:
      [.06,-.013,side*.035,-.03,-.034,side*.048,-.08,-.028,side*.083,-.024,-.017,side*.069];
   parts.push(part(pp,[0,1,2,0,2,3]));
   const eye=new Mesh(new SphereGeometry(k?.016:g?.016:.011,7,5),eyeMaterial);
   eye.position.set(eyeX,eyeY,side*eyeZ);parts.push(eye);
  }
  parts.push(part(k?[.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005]:
   g?[.021,.13,0,-.067,.184,0,-.15,.152,.003,-.20,.050,.003]:
     [.015,.048,0,-.037,.091,0,-.105,.050,0,-.132,.034,0],[0,1,2,0,2,3]));
  const body=packPondParts(parts,fishMaterial).geometry;
  for(const p of parts)p.geometry.dispose();
  eyeMaterial.dispose();
  const finParts=[];
  if(g){
   // A broad, translucent-looking double fan, not the carp's narrow fork.
   for(const side of [-1,1])finParts.push(part([0,0,0,-.133,.06,side*.064,-.239,.074,side*.15,-.219,.022,side*.109,-.246,-.036,side*.14,-.166,-.054,side*.071,-.081,-.027,side*.022],[0,1,2,0,2,3,0,3,4,0,4,5,0,5,6]));
  }else if(k)finParts.push(part([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.020,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5]));
  else finParts.push(part([0,0,0,-.104,.044,0,-.168,.059,.002,-.115,.003,0,-.164,-.055,-.002,-.095,-.042,0],[0,1,2,0,2,3,0,3,4,0,4,5]));
  const tail=packPondParts(finParts,fishMaterial).geometry;
  for(const p of finParts)p.geometry.dispose();
  art=bodyArt[key]={body,tail,x:k?-.37:g?-.238:-.227};
 }
 const fish=new Group(),tail=new Mesh(art.tail,fishMaterial);
 fish.add(new Mesh(art.body,fishMaterial),tail);tail.position.x=art.x;
 fish.userData.species=species;
 return {fish,tail,species};
}
function fishGroup(scene,b,lanes,{ripples=true,decorated=false}={}){
 const {x,z,y}=b,group=new Group();
 group.name='pond fish';
 const ringGeo=ripples?new RingGeometry(.91,1,28):null;
 const rows=lanes.map((lane,i)=>{
  const d=fishModel(lane[8]??'koi',lane[7]??'kohaku');
  d.fish.scale.setScalar(lane[4]);
  if(d.species==='koi')Object.assign(d.fish.userData,{variety:lane[7],lengthCm:lane[10]});
  group.add(d.fish);
  const wake=(ripples&&i%3===0&&d.species!=='gudgeon')
   ?new Mesh(ringGeo,new MeshBasicMaterial({color:'#b8d1c5',transparent:true,opacity:.08,depthWrite:false,side:DoubleSide})):null;
  if(wake){wake.rotation.x=-Math.PI*.5;wake.position.y=y+.005;wake.renderOrder=2;group.add(wake);}
  return {...d,wake,lane};
 });
 scene.add(group);
 return (time,cx=x,cz=z)=>{
  const active=Math.hypot(cx-x,cz-z)<(decorated?50:34);group.visible=active;
  if(!active)return;
  const reduced=time===null,t=time??0;
  for(const [i,{fish:model,tail,wake,lane,species}] of rows.entries()){
   const [u,v,w,a]=pondFishPose(x,z,y,lane,t,i,decorated),s=species==='gudgeon',g=species==='goldfish';
   const cameraNear=Math.hypot(cx-u,cz-w)<(b.fishOnly?26:decorated?27:24);
   model.visible=cameraNear;if(wake)wake.visible=cameraNear;
   if(!cameraNear)continue;
   model.position.set(u,v,w);model.rotation.y=a;
   model.rotation.z=reduced?0:Math.sin(t*.002+i)*.047;
   tail.rotation.y=reduced?.08:Math.sin(t*(s?.015:g?.0093:.0069)+i*1.1)*(s?.37:g?.24:.29);
   if(wake){const wave=(t*.0007+i*.37)%1;wake.position.x=u;wake.position.z=w;
    wake.scale.setScalar((.12+.22*wave)*lane[4]);
    wake.material.opacity=(1-wave)*(g?.052:decorated?(i%3===0?.12:.025):.145);}
  }
 };
}
function leaf(radius,angle,i,detail=true){
 const group=new Group(),v=[],idx=[],c=[],a0=.21,N=detail?60:34,R=detail?10:4;
 const shade=new Color(i%2?'#3e623d':'#557747'),vein=new Color('#87a36e'),rim=new Color('#7d7250');
 const maxA=Math.PI*2-a0*2;
 for(let r=0;r<=R;r++)for(let j=0;j<=N;j++){
  const t=r/R,a=angle+a0+maxA*j/N;
  const len=radius*t*(.973+Math.cos(j*.39)*.032+Math.sin(j*.110)*.020);
  const height=.004+.012*t*t*Math.sin(j*.25)-.004*t;
  v.push(Math.cos(a)*len,height,Math.sin(a)*len);
  const light=shade.clone().lerp(rim,t**8*.27);
  const radial=Math.pow(Math.max(0,Math.cos(j*Math.PI/6+t*.47)),30)*(.4+t*.6);
  light.lerp(vein,radial*.27+Math.sin(j*.30+t*7)**2*.093);c.push(light.r,light.g,light.b);
  if(r&&j){
   const q=r*(N+1)+j,s=(r-1)*(N+1)+j;
   idx.push(s-1,s,q-1,s,q,q-1);
  }
 }
 group.add(mesh(v,idx,mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.69,emissive:'#182a20',emissiveIntensity:.14}),c));
 return group;
}
// Combine all petals and the seed head, or all pads in one cluster,
 // without changing their shapes or producing one draw per tiny piece.
function packPondParts(parts,material){
 const prepared=parts.map(part=>{
  const g=part.geometry.clone();
  for(const key of Object.keys(g.attributes))if(!['position','normal','color'].includes(key))g.deleteAttribute(key);
  if(!g.getAttribute('color')){
   const colors=[],c=part.material.color;
   for(let j=0;j<g.attributes.position.count;j++)colors.push(c.r,c.g,c.b);
   g.setAttribute('color',new Float32BufferAttribute(colors,3));
  }
  part.updateMatrix();g.applyMatrix4(part.matrix);
  return g;
 });
 const joined=mergeGeometries(prepared);
 for(const g of prepared)g.dispose();
 return new Mesh(joined,material);
}
function waterLily(tint='#d68698',detail=true){
 const pocket=detail===0;
 const group=new Group(),flower=new Group();
 const petals=mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.65,emissive:'#624144',emissiveIntensity:.18});
 const seedMat=mat('#c5a75f',{emissive:'#775026',emissiveIntensity:.13});
 const foot=new Mesh(new SphereGeometry(.032,17,10),seedMat);foot.scale.y=.48;foot.position.y=.053;flower.add(foot);
 for(let i=0;i<(pocket?3:detail?21:6);i++){
  const a=i*2.39996,r=.018+.009*(i%3),node=new Mesh(new SphereGeometry(.0037,7,5),seedMat);
  node.scale.y=1.38;node.position.set(Math.sin(a)*r,.067+.004*(i%3),Math.cos(a)*r);flower.add(node);
 }
 const pale=new Color('#f6e5cb'),rose=new Color(tint),inner=new Color('#e9b69f');
 for(const [count,length,width,rise,angle] of [[pocket?9:11,.200,.049,.061,0],[pocket?7:10,.149,.046,.078,.23],[pocket?5:8,.103,.029,.108,.41]]){
  const v=[],idx=[],c=[],ROWS=pocket?5:detail?12:8,ACROSS=pocket?4:detail?6:5;
  for(let k=0;k<count;k++){
   const a=angle+k/count*Math.PI*2+.046*Math.sin(k*2.3),base=v.length/3,cs=Math.cos(a),sn=Math.sin(a);
   const variation=1+.088*Math.sin(k*2.41);
   for(let j=0;j<=ROWS;j++){
    const u=j/ROWS,L=.025+length*u*variation,W=width*(.036+.964*Math.sin(Math.PI*u)**.73);
    for(let i=0;i<=ACROSS;i++){
     const side=i/ACROSS*2-1;
     const y=.017+rise*u**1.18+side*side*.021*Math.sin(u*Math.PI)-.017*Math.pow(u,6);
     v.push(cs*L-sn*W*side,y,sn*L+cs*W*side);
     const mid=Math.exp(-side*side*62)*.07;
     const tone=pale.clone().lerp(inner,(1-u)**3*.52).lerp(rose,.06+(pocket?.61:.40)*Math.pow(u,2.1)+Math.abs(side)**3*.25+mid);
     c.push(tone.r,tone.g,tone.b);
     if(j&&i){const q=base+j*(ACROSS+1)+i,w=q-(ACROSS+1);idx.push(w-1,w,q-1,w,q,q-1);}
    }
   }
  }
  flower.add(mesh(v,idx,petals,c));
 }
 if(!detail){
  const joined=packPondParts(flower.children,petals);
  for(const part of flower.children)part.geometry.dispose();
  seedMat.dispose();
  return joined;
 }
 group.add(flower);return group;
}
function pondGlints(scene,b,y){
 const c=document.createElement('canvas');c.width=128;c.height=256;
 const g=c.getContext('2d');const rad=g.createRadialGradient(64,128,0,64,128,60);
 rad.addColorStop(0,'#ffb35a9b');rad.addColorStop(.28,'#faa15565');rad.addColorStop(.57,'#e49c4642');rad.addColorStop(1,'#d58b1600');
 g.save();g.translate(0,-128);g.scale(1,2);g.fillStyle=rad;g.fillRect(0,0,128,256);g.restore();
 g.globalCompositeOperation='source-atop';
 for(let j=0;j<68;j++){
  const v=.145*Math.sin(j*2.9)**2;
  g.fillStyle='rgba(0,0,0,'+v+')';g.fillRect(0,j*4,128,4);
 }
 const tex=new CanvasTexture(c);tex.colorSpace=SRGBColorSpace;tex.minFilter=LinearMipmapLinearFilter;
 const coords=[[19.85,-14.9,.37,1.7],[23.20,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]];
 const lit=coords.map(([x,z,w,d],i)=>{
  const layer=new Mesh(new PlaneGeometry(w,d),new MeshBasicMaterial({map:tex,color:i%2?'#ffc487':'#ffb762',transparent:true,opacity:.31,depthWrite:false}));
  layer.position.set(x,y+.002,z);layer.rotation.x=-Math.PI*.5;layer.rotation.z=.13*(i-1.42);layer.renderOrder=3;scene.add(layer);return layer;
 });
 return (time,reduced)=>{for(let i=0;i<lit.length;i++)lit[i].material.opacity=.26+(reduced?0:Math.sin(time*.00115+i*.79)*.022);};
}
function pondSurface(scene,shape,x,z,y,waterMap,lit,decorated=false){
 const skin=new Mesh(shape(),mat('#83aab2',{map:waterMap,transparent:true,opacity:.55,depthWrite:false,roughness:.45,metalness:.04,emissive:'#224148',emissiveIntensity:.34}));
 // Fresnel-tinted water: clear looking down, more reflective at a grazing angle.
 const waterClock={value:0};
 skin.material.onBeforeCompile=shader=>{
  if(decorated){
   shader.uniforms.ptWaterClock=waterClock;
   shader.vertexShader='varying vec3 ptWaterWorld;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n ptWaterWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
   shader.fragmentShader='varying vec3 ptWaterWorld; uniform float ptWaterClock;\n'+shader.fragmentShader;
  }
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.62);
   diffuseColor.a = mix(${decorated?'0.17,0.50':'0.17,0.57'},skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   ${decorated?`
    vec2 p=ptWaterWorld.xz;
    float f=sin(p.x*1.21+p.y*2.7+sin(p.x*.87-p.y*.57)*1.02-ptWaterClock*.85);
    float g=sin(p.x*2.36-p.y*1.57+ptWaterClock*.54+sin(p.y*.89)*.83);
    float ridge=pow(max(0.0,f*.62+g*.38),4.0);
    float distanceFade=1.0-smoothstep(12.0,53.0,length(vViewPosition));
    outgoingLight+=vec3(.135,.190,.174)*ridge*(.28+skim*.52)*distanceFade;
    outgoingLight+=vec3(.028,.052,.045)*(.45+.55*sin(p.x*.24-p.y*.13))*distanceFade;
   `:''}
   #include <opaque_fragment>
  `);
 };
 if(decorated){skin.material.customProgramCacheKey=()=> 'imperial-pond-clear-depth-v3';skin.material.color.set('#84b0aa');}
 skin.position.set(x,y,z);skin.rotation.x=-Math.PI*.5;skin.renderOrder=1;scene.add(skin);
 const bed=new Mesh(shape(),mat('#263b3b',{emissive:'#142c2c',emissiveIntensity:.26}));
 bed.position.set(x,y-.475,z);bed.rotation.x=-Math.PI*.5;bed.receiveShadow=lit;scene.add(bed);
 return t=>{if(decorated)waterClock.value=(t??0)*.001;};
}
export function addFirstPondLife(scene,b,waterMap,{lit=false}={}){
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5,y=-.095;
 const life=addGardenPondLife(scene,{x,z,y,rx:(b.x1-b.x0)*.5,rz:(b.z1-b.z0)*.5,
  bridgeGap:[-14.17-z,-11.73-z],clusters:[[-1.24,3.35,.93,'#dc9ea4'],[1.16,-3.69,.92,'#ead2a4']],
  lanes:FIRST_POND_FISH.map(l=>[l[0]+21.50-x,l[1]-13.23-z,...l.slice(2)])},waterMap,{lit});
 const glints=pondGlints(scene,b,y);
 return (t,cx=x,cz=z)=>{
  life(t,cx,cz);
  if(Math.hypot(cx-x,cz-z)<34)glints(t??0,t===null);
 };
}

const pocketPads=new Map(),pocketBlossoms=new Map();
let pocketMaterial;
function addBloomPockets(scene,b,existing=[]){
 const pockets=pondFlowerPockets(b,existing);
 if(!pockets.length)return [];
 pocketMaterial??=mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.72,emissive:'#5c4836',emissiveIntensity:.18});
 const pushed=[];
 for(const [i,{x,z,blooms,pads}] of pockets.entries()){
  const parts=[];
  for(const [j,[u,v,r,a]] of pads.entries()){
   const key=(i+j)%6;let g=pocketPads.get(key);
   if(!g){const src=leaf(1,0,key,false).children[0];g=src.geometry;src.material.dispose();pocketPads.set(key,g);}
   const p=new Mesh(g,pocketMaterial);p.scale.set(r,1,r);p.rotation.y=a;p.position.set(u,0,v);parts.push(p);
  }
  for(const [j,[u,v,scale,tint,raise]] of blooms.entries()){
   let g=pocketBlossoms.get(tint);
   if(!g){const src=waterLily(tint,0);g=src.geometry;src.material.dispose();pocketBlossoms.set(tint,g);}
   const p=new Mesh(g,pocketMaterial);p.scale.setScalar(scale);p.rotation.y=-j*.887;p.position.set(u,raise,v);parts.push(p);
  }
  const raft=packPondParts(parts,pocketMaterial);raft.name='pond bloom pocket';raft.userData.flowers=blooms.length;
  raft.position.set(b.x+x,b.y+.019,b.z+z);scene.add(raft);pushed.push(raft);
 }
 return pushed;
}

// Shared botanical and fish models, composed differently for each basin.
// Distances use world metres. Flowers stay off bridge decks and their approaches.
export function addGardenPondLife(scene,b,waterMap,{lit=false}={}){
 const {x,z,rx,rz,y,oval=false,clusters,lanes,decorated=false}=b;
 if(b.fishOnly){
  const run=fishGroup(scene,b,lanes,{ripples:false});
  if(b.waterFlowers)addBloomPockets(scene,b,[]);
  return run;
 }
 const shape=()=>{
  const geometry=oval?new CircleGeometry(1,72):new PlaneGeometry(2,2);
  geometry.scale(rx,rz,1);return geometry;
 };
 const waterMotion=pondSurface(scene,shape,x,z,y,waterMap,lit,decorated);
 // Submerged walls seal the bowl at oblique viewing angles so the
 // translucent surface cannot pick up a bright strip of sky at the edge.
 const perimeter=oval?Array.from({length:72},(_,i)=>[rx*Math.cos(i*Math.PI/36),rz*Math.sin(i*Math.PI/36)])
                     :[[-rx,-rz],[rx,-rz],[rx,rz],[-rx,rz]];
 const bankV=[],bankI=[];
 for(const [u,v] of perimeter)bankV.push(x+u,y+.012,z+v,x+u,y-.477,z+v);
 for(let i=0;i<perimeter.length;i++){
  const a=2*i,k=2*((i+1)%perimeter.length);bankI.push(a,a+1,k,k,a+1,k+1);
 }
 const wetBank=mesh(bankV,bankI,mat('#3c4642',{side:DoubleSide,emissive:'#122326',emissiveIntensity:.31}));
 scene.add(wetBank);

 const plants=[],flowers=[];
 const greenMat=mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.72,emissive:'#182a20',emissiveIntensity:.13});
 if(decorated){
  // Selected pockets of shore grasses catch the light; leave open water around the bridge.
  const v=[],idx=[],col=[],bladeColors=['#48614a','#748354','#9b9d65','#566e42','#8a8e55'].map(c=>new Color(c));
  for(const [i,[u,w,k]] of clusters.entries()){
   if(i%3===0)continue;
   const nearX=Math.abs(u)>rx-4,nearZ=Math.abs(w)>rz-4;
   if(!nearX&&!nearZ)continue;
   const nx=nearX?Math.sign(u):0,nz=nearZ?Math.sign(w):0;
   for(let j=0;j<21;j++){
    const angle=j*2.39996+i*.37,q=.12+(j%8)*.098,
          X=x+u+nx*.83+Math.cos(angle)*q,Z=z+w+nz*.82+Math.sin(angle)*q;
    if(Math.abs(X-x)>rx-.21||Math.abs(Z-z)>rz-.21)continue;
    const h=(.19+.44*((j*19+i)%17)/17)*k,fx=.17*Math.cos(angle)*k,fz=.17*Math.sin(angle)*k;
    const d=.023+(j%3)*.008,dx=d*Math.cos(angle),dz=d*Math.sin(angle),n=v.length/3,shade=bladeColors[(j+i)%bladeColors.length];
    v.push(X-dx,y-.025,Z-dz,X+dx,y-.025,Z+dz,X+fx*.44+dx*.7,y+h*.63,Z+fz*.44+dz*.7,X+fx*.44-dx*.7,y+h*.63,Z+fz*.44-dz*.7,X+fx,y+h,Z+fz);
    for(const light of [.62,.80,1.08,.91,1.17])col.push(shade.r*light,shade.g*light,shade.b*light);
    idx.push(n,n+1,n+2,n,n+2,n+3,n+3,n+2,n+4);
   }
  }
  if(idx.length)scene.add(mesh(v,idx,greenMat,col));
 }
 const leafArt=new Map();
 function art(radius,a,i){
  const variant=i%6;let g=leafArt.get(variant);
  if(!g){g=leaf(1,0,variant,false).children[0].geometry;leafArt.set(variant,g);}
  const p=new Mesh(g,greenMat);p.scale.set(radius,1,radius);p.rotation.y=-a;return p;
 }
 for(const [index,c] of clusters.entries()){
  const [dx,dz,size,tint]=c;
  const padRows=[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]];
  if(decorated)padRows.push([4,[.48,.10,.225]],[5,[-.45,.2,.187]]);
  const mats=[];
  for(const [j,[u,v,r]] of padRows){
   const p=art(r*size,1.3*(index+j),index+j);
   p.position.set(u*size,0,v*size);mats.push(p);
  }
  const raft=packPondParts(mats,greenMat);raft.position.set(x+dx,y+.012,z+dz);scene.add(raft);plants.push(raft);
  const blossom=waterLily(tint,false);blossom.scale.setScalar(size);
  const raise=decorated&&index%6===1?.17:0;
  if(raise){
   const X=x+dx,Z=z+dz;
   const color=new Color('#6d8657'),a=[color.r,color.g,color.b];
   scene.add(mesh([X-.018,y-.03,Z,X+.018,y-.03,Z,X+.015,y+raise+.043,Z,X-.004,y+raise+.043,Z],[0,1,2,0,2,3],greenMat,[...a,...a,...a,...a]));
  }
  blossom.position.set(x+dx,y+.035+raise,z+dz);scene.add(blossom);flowers.push([blossom,raise]);
 }
 if(decorated){
  const islands=[[-22,5.1,1.64],[-10,9.3,1.3],[-16,-9.6,1.45],[-24,-4.8,1.25],[-2.2,-11.6,1.19],[8.8,-11.8,1.46],[16.4,10.6,1.75],[22,-8.6,1.37],[25.4,3.8,1.30]];
  for(const [i,[dx,dz,size]] of islands.entries()){
   const mats=[];
   for(let j=0;j<10;j++){
    const a=j*2.39+i,r=Math.sqrt(j/10)*size, pad=art((.18+(j%4)*.038)*size,a,i+j);
    pad.position.set(Math.cos(a)*r,-.002,Math.sin(a)*r*.66);mats.push(pad);
   }
   const raft=packPondParts(mats,greenMat);raft.position.set(x+dx,y+.012,z+dz);scene.add(raft);plants.push(raft);
  }
 }
 const nearFlowers=addBloomPockets(scene,b,clusters);
 const moreFish=pondViewingStock(b);
 const fishMotion=fishGroup(scene,b,[...lanes,...moreFish.lanes],{decorated});
 let initialized=false;
 return (t,cx=x,cz=z)=>{
  fishMotion(t,cx,cz);
  if(initialized&&Math.hypot(cx-x,cz-z)>(decorated?46:34))return;
  initialized=true;
  const reduced=t===null,t0=t??0;waterMotion(t0);
  for(const [i,v] of plants.entries())v.position.y=y+.013+(reduced?0:Math.sin(t0*.0012+i)*.005);
  for(const [i,v] of nearFlowers.entries()){
   v.visible=Math.hypot(cx-v.position.x,cz-v.position.z)<(decorated?48:36);
   if(v.visible)v.position.y=y+.019+(reduced?0:Math.sin(t0*.0012+i)*.006);
  }
  for(const [i,[v,raise]] of flowers.entries())v.position.y=y+.035+raise+(reduced?0:Math.sin(t0*.00135+i*.7)*.006);
 };
}
