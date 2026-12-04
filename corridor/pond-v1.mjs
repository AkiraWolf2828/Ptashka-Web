import {BufferGeometry,Float32BufferAttribute,Group,Mesh,MeshStandardMaterial,PlaneGeometry,SphereGeometry,Color,DoubleSide} from 'three';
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
 const v=[],idx=[],col=[],N=28,white=new Color('#e7d4a9'),orange=new Color('#e8883d'),dark=new Color('#702c21');
 const spots=[[-.22,.21,.115,1.08],[.027,-.47,.146,1.37],[.22,.32,.135,1.12],[.08,1.37,.10,.55]];
 for(let i=0;i<profile.length;i++)for(let j=0;j<N;j++){
  const [x,h,w]=profile[i],a=j/N*Math.PI*2;
  v.push(x,Math.cos(a)*h,Math.sin(a)*w);
  let edge=4;for(const [cx,b,sx,sa] of spots){
   const delta=Math.atan2(Math.sin(a-b),Math.cos(a-b));
   edge=Math.min(edge,Math.hypot((x-cx)/sx,delta/sa));
  }
  const tone=white.clone().lerp(orange,Math.max(0,Math.min(1,(1.06-edge)*6)));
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
 const v=[0,.004,0],idx=[],c=[],a0=.21,N=32,shade=new Color(i%2?'#3c6437':'#56763e'),rim=new Color('#416c51');
 c.push(shade.r,shade.g,shade.b);
 for(let j=0;j<=N;j++){
  const a=angle+a0+(Math.PI*2-a0*2)*j/N,r=radius*(.98+Math.sin(j*1.3)*.035);
  v.push(Math.cos(a)*r,-.002+Math.cos(j*.53)*.004,Math.sin(a)*r);
  const tone=shade.clone().lerp(rim,.20+.25*Math.sin(j*.73)**2);c.push(tone.r,tone.g,tone.b);
  if(j)idx.push(0,j+1,j);
 }
 return mesh(v,idx,mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.77,emissive:'#30452a',emissiveIntensity:.16}),c);
}
function waterLily(){
 const group=new Group(),flower=new Group();
 const petals=mat('#fff',{vertexColors:true,side:DoubleSide,roughness:.83,emissive:'#594245',emissiveIntensity:.22});
 const foot=new Mesh(new SphereGeometry(.047,12,8),mat('#977e46',{emissive:'#855b2f',emissiveIntensity:.18}));foot.scale.y=.39;foot.position.y=.045;flower.add(foot);
 const pale=new Color('#f1dab9'),rose=new Color('#e7a6a4');
 for(const [count,length,width,rise,angle] of [[12,.197,.052,.059,0],[10,.146,.039,.079,.23],[8,.103,.028,.098,.40]]){
  const v=[],idx=[],c=[];
  for(let k=0;k<count;k++){
   const a=angle+k/count*Math.PI*2,base=v.length/3,cs=Math.cos(a),sn=Math.sin(a);
   for(let j=0;j<=6;j++){
    const u=j/6,L=.026+length*u,W=width*(.03+.97*Math.sin(Math.PI*u)**.83);
    for(const side of [-1,0,1]){
     const y=.014+rise*u**1.4+Math.abs(side)*.012*Math.sin(u*Math.PI);
     v.push(cs*L-sn*W*side,y,sn*L+cs*W*side);
     const tone=pale.clone().lerp(rose,.16+.52*Math.pow(u,1.34)+Math.abs(side)*.12);c.push(tone.r,tone.g,tone.b);
    }
    if(j){const q=base+j*3;idx.push(q-3,q,q-2,q,q+1,q-2,q-2,q+1,q-1,q+1,q+2,q-1);}
   }
  }
  flower.add(mesh(v,idx,petals,c));
 }
 group.add(flower);return group;
}
export function addFirstPondLife(scene,b,waterMap,{lit=false}={}){
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5,y=-.095;
 const skin=new Mesh(new PlaneGeometry(b.x1-b.x0,b.z1-b.z0),mat('#749ba1',{map:waterMap,transparent:true,opacity:.43,depthWrite:false,roughness:.47,metalness:.04,emissive:'#214040',emissiveIntensity:.27}));
 skin.position.set(x,y,z);skin.rotation.x=-Math.PI*.5;skin.renderOrder=1;scene.add(skin);
 const bed=new Mesh(new PlaneGeometry(b.x1-b.x0,b.z1-b.z0),mat('#263b3b',{emissive:'#142c2c',emissiveIntensity:.26}));
 bed.position.set(x,-.57,z);bed.rotation.x=-Math.PI*.5;bed.receiveShadow=lit;scene.add(bed);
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
  for(let i=0;i<plants.length;i++)plants[i].position.y=y+.013+(reduced?0:Math.sin(t0*.0012+i)*.005);
  flower.position.y=y+.026+(reduced?0:Math.sin(t0*.00135+.7)*.006);
 };
}
