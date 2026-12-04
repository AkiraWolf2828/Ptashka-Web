import {SRGBColorSpace,CanvasTexture,LinearMipmapLinearFilter,MeshBasicMaterial,BufferGeometry,Float32BufferAttribute,Group,Mesh,MeshStandardMaterial,PlaneGeometry,SphereGeometry,Color,DoubleSide} from 'three';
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
function koi(){
 const fish=new Group(),profile=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]];
 const v=[],idx=[],col=[],N=36,white=new Color('#f4dec2'),orange=new Color('#e57432'),dark=new Color('#7f301d');
 const spots=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];
 for(let i=0;i<profile.length;i++)for(let j=0;j<N;j++){
  const [x,h,w]=profile[i],a=j/N*Math.PI*2;
  v.push(x,Math.cos(a)*h,Math.sin(a)*w);
  let edge=4;for(const [cx,b,sx,sa] of spots){
   const delta=Math.atan2(Math.sin(a-b),Math.cos(a-b));
   edge=Math.min(edge,Math.hypot((x-cx)/sx,delta/sa)+Math.sin(a*7+x*51)*.066+Math.cos(a*4-x*28)*.06);
  }
  const tone=white.clone().lerp(orange,Math.max(0,Math.min(1,(1.05-edge)*8)));
  const scaleTone=Math.sin(x*193+Math.sin(a*7)*.49)*Math.sin(a*51+x*66);tone.multiplyScalar(.98+.053*scaleTone);
  if(x>.19&&x<.25&&Math.cos(a)>.94)tone.lerp(dark,.20);
  col.push(tone.r,tone.g,tone.b);
  if(i){const p=(i-1)*N+j,q=(i-1)*N+(j+1)%N;idx.push(p,p+N,q,q,p+N,q+N);}
 }
 const body=mesh(v,idx,mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.55,emissive:'#583722',emissiveIntensity:.23}),col);fish.add(body);
 const fin=mat('#d6a177',{side:DoubleSide,transparent:false,emissive:'#533826',emissiveIntensity:.13});
 const tail=new Group();tail.position.x=-.37;
 tail.add(mesh([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.020,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],fin));
 fish.add(tail);
 for(const side of [-1,1]){
  const flipper=mesh([.14,-.024,side*.075,-.04,-.055,side*.11,-.16,-.042,side*.235,-.01,-.029,side*.191],[0,1,2,0,2,3],fin);
  fish.add(flipper);
  const eye=new Mesh(new SphereGeometry(.016,10,7),mat('#31211d',{roughness:.57}));
  eye.position.set(.248,.038,side*.081);fish.add(eye);
 }
 fish.add(mesh([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],fin));
 return {fish,tail};
}
function leaf(radius,angle,i){
 const group=new Group(),v=[],idx=[],c=[],a0=.21,N=60,R=10;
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
function waterLily(){
 const group=new Group(),flower=new Group();
 const petals=mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.65,emissive:'#624144',emissiveIntensity:.18});
 const seedMat=mat('#c5a75f',{emissive:'#775026',emissiveIntensity:.13});
 const foot=new Mesh(new SphereGeometry(.032,17,10),seedMat);foot.scale.y=.48;foot.position.y=.053;flower.add(foot);
 for(let i=0;i<21;i++){
  const a=i*2.39996,r=.018+.009*(i%3),node=new Mesh(new SphereGeometry(.0037,7,5),seedMat);
  node.scale.y=1.38;node.position.set(Math.sin(a)*r,.067+.004*(i%3),Math.cos(a)*r);flower.add(node);
 }
 const pale=new Color('#f6e5cb'),rose=new Color('#d68698'),inner=new Color('#e9b69f');
 for(const [count,length,width,rise,angle] of [[11,.200,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){
  const v=[],idx=[],c=[],ROWS=12,ACROSS=6;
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
     const tone=pale.clone().lerp(inner,(1-u)**3*.52).lerp(rose,.06+.40*Math.pow(u,2.1)+Math.abs(side)**3*.25+mid);
     c.push(tone.r,tone.g,tone.b);
     if(j&&i){const q=base+j*(ACROSS+1)+i,w=q-(ACROSS+1);idx.push(w-1,w,q-1,w,q,q-1);}
    }
   }
  }
  flower.add(mesh(v,idx,petals,c));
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
export function addFirstPondLife(scene,b,waterMap,{lit=false}={}){
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5,y=-.095;
 const skin=new Mesh(new PlaneGeometry(b.x1-b.x0,b.z1-b.z0),mat('#83aab2',{map:waterMap,transparent:true,opacity:.55,depthWrite:false,roughness:.45,metalness:.04,emissive:'#224148',emissiveIntensity:.34}));
 // Fresnel-tinted water: clear looking down, more reflective at a grazing angle.
 skin.material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `);
 };
 skin.position.set(x,y,z);skin.rotation.x=-Math.PI*.5;skin.renderOrder=1;scene.add(skin);
 const bed=new Mesh(new PlaneGeometry(b.x1-b.x0,b.z1-b.z0),mat('#263b3b',{emissive:'#142c2c',emissiveIntensity:.26}));
 bed.position.set(x,-.57,z);bed.rotation.x=-Math.PI*.5;bed.receiveShadow=lit;scene.add(bed);
 const glints=pondGlints(scene,b,y);
 const offsets=[[20.1,-10.51,.246,.30],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]];
 const plants=offsets.map(([x,z,r,a],i)=>{
  const p=leaf(r,a,i);p.position.set(x,y+.012,z);scene.add(p);return p;
 });
 const flower=waterLily();flower.position.set(20.24,y+.025,-10.14);scene.add(flower);
 const {fish,tail}=koi();scene.add(fish);
 return t=>{
  const reduced=t===null,t0=t??0,p=koiPose(t0,reduced);
  fish.position.set(p.x,p.y,p.z);fish.rotation.y=p.yaw;
  tail.rotation.y=reduced?.09:Math.sin(t0*.0072)*.34;
  glints(t0,reduced);
  for(let i=0;i<plants.length;i++)plants[i].position.y=y+.013+(reduced?0:Math.sin(t0*.0012+i)*.005);
  flower.position.y=y+.026+(reduced?0:Math.sin(t0*.00135+.7)*.006);
 };
}
