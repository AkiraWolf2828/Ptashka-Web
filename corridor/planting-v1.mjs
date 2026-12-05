import {BufferGeometry,CanvasTexture,Color,DoubleSide,Float32BufferAttribute,InstancedMesh,MeshStandardMaterial,Object3D,RepeatWrapping,SRGBColorSpace,TextureLoader,Vector3} from 'three';
const TAU=Math.PI*2,GOLD=2.399963;
const bark=[new Color('#736451'),new Color('#7e6a56'),new Color('#6d5f50'),new Color('#80705f')];
const needles=[new Color('#364c34'),new Color('#516645'),new Color('#627250'),new Color('#455940'),new Color('#344632'),new Color('#757c52')];
const cypress=[new Color('#374f46'),new Color('#4c6250'),new Color('#536c56'),new Color('#3c5647'),new Color('#30473d')];
const shrub=[new Color('#4b6141'),new Color('#697b48'),new Color('#566a44'),new Color('#768455')];
const petal=[new Color('#a96375'),new Color('#c78191'),new Color('#e0b0af'),new Color('#c77b8b')];
const grass=[new Color('#606c50'),new Color('#738258'),new Color('#57684c'),new Color('#8c8d60')];
const V=(x,y,z)=>new Vector3(x,y,z);
const lerp=(a,b,t)=>a+(b-a)*t;
const mix=(p,q,t)=>p.clone().lerp(q,t);
function hash(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;}
function random(seed){let n=seed|0;return ()=>hash(++n);}
const UV0=[0,0],UV1=[0,1],UV2=[1,0],UV3=[1,1];
class Build{
 constructor(){this.p=[];this.c=[];this.uv=[];}
 tri(a,b,c,k=needles[0],h=1,u=UV0,v=UV1,w=UV2){
  this.p.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);this.uv.push(...u,...v,...w);
  for(let i=0;i<3;i++)this.c.push(k.r*h,k.g*h,k.b*h);
 }
 quad(a,b,c,d,k,h=1,u=UV0,v=UV1,w=UV2,t=UV3){this.tri(a,b,c,k,h,u,v,w);this.tri(c,b,d,k,h,w,v,t);}
 geom(smooth=false){
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(this.p,3));
  g.setAttribute('color',new Float32BufferAttribute(this.c,3));g.setAttribute('uv',new Float32BufferAttribute(this.uv,2));
  g.computeVertexNormals();
  if(smooth){
   const n=g.getAttribute('normal'),totals=new Map(),tags=[];
   for(let i=0;i<n.count;i++){
    const k=this.p.slice(3*i,3*i+3).map(v=>Math.round(v*100000)).join(',');
    if(!totals.has(k))totals.set(k,V(0,0,0));
    totals.get(k).add(V(n.getX(i),n.getY(i),n.getZ(i)));tags.push(k);
   }
   for(let i=0;i<n.count;i++){
    const v=totals.get(tags[i]).clone().normalize().multiplyScalar(.82);
    v.addScaledVector(V(n.getX(i),n.getY(i),n.getZ(i)),.18).normalize();n.setXYZ(i,v.x,v.y,v.z);
   }
   n.needsUpdate=true;
  }
  g.computeBoundingBox();g.computeBoundingSphere();return g;
 }
}
function needleTexture(){
 const c=document.createElement('canvas');c.width=128;c.height=256;
 const g=c.getContext('2d'),rng=random(321);
 g.lineCap='round';
 for(let j=0;j<39;j++){
  const t=(j+.6)/40,y=229-193*t,phase=(j%3)*.74;
  for(const s of [-1,1]){
   const len=(29+25*Math.sin(t*Math.PI)-t*18)*(.68+.44*rng());
   const xx=64+s*(7+rng()*len),yy=y-6-rng()*(22+22*t);
   const v=Math.floor(192+60*rng());
   g.strokeStyle=`rgba(${v},${v},${Math.round(v*.94)},${.42+rng()*.56})`;
   g.lineWidth=1.36+rng()*1.50;
   g.beginPath();g.moveTo(64+s*rng()*4,y+phase);g.quadraticCurveTo(64+s*len*.62,y-4,xx,yy);g.stroke();
  }
 }
 g.strokeStyle='rgba(151,141,108,.94)';g.lineWidth=1.6;g.beginPath();g.moveTo(64,239);g.quadraticCurveTo(67,132,64,27);g.stroke();
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t;
}
function barkTexture(){
 const c=document.createElement('canvas');c.width=128;c.height=256;
 const g=c.getContext('2d'),rng=random(333);g.fillStyle='#eee6d4';g.fillRect(0,0,c.width,c.height);
 for(let i=0;i<360;i++){
  const x=rng()*128,y=rng()*256,h=8+rng()*46;
  g.strokeStyle=i%4?'#5e4d3852':'#fff9e88a';g.lineWidth=.25+rng()*1.55;
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+(rng()-.5)*5,y+h*.32,x+(rng()-.5)*5,y+h*.73,x+(rng()-.5)*4,y+h);g.stroke();
 }
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;return t;
}
function tube(dst,pts,rs,n,seed,palette=bark){
 const dir=pts.at(-1).clone().sub(pts[0]).normalize(),reference=Math.abs(dir.y)>.80?V(0,0,1):V(0,1,0);
 const points=[];
 for(let i=0;i<pts.length;i++){
  const t=pts[Math.min(pts.length-1,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize();
  const u=t.clone().cross(reference).normalize(),v=t.clone().cross(u).normalize();
  points.push(Array.from({length:n},(_,j)=>{
   const a=j*TAU/n,k=rs[i]*(.86+.25*hash(seed*17+j*11+(i?seed:0)));
   return pts[i].clone().addScaledVector(u,k*Math.cos(a)).addScaledVector(v,k*Math.sin(a));
  }));
 }
 for(let i=0;i<points.length-1;i++)for(let j=0;j<n;j++){
  const k=(j+1)%n,col=palette[(seed+j*3)%palette.length],f=.83+.24*hash(seed+j*5);
  const u=j/n,v=(j+1)/n,y=pts[i].y*.53,z=pts[i+1].y*.53;
  dst.quad(points[i][j],points[i][k],points[i+1][j],points[i+1][k],col,.96+.10*(f-.85),[u,y],[v,y],[u,z],[v,z]);
 }
 for(let j=0;j<n;j++)dst.tri(points.at(-1)[j],points.at(-1)[(j+1)%n],pts.at(-1),palette[0],.78);
}
function twigNeedles(dst,p,r,a,palette,shade,rng,detail,textured=false){
 // Small tapered sprays overlap around a real branch; they don't share a front.
 const n=detail?6:3;
 for(let j=0;j<n;j++){
  const a2=a+j*GOLD+.41*rng(),nx=Math.cos(a2),nz=Math.sin(a2),len=r*(.48+rng()*.68),width=len*(.12+rng()*.18);
  const x=p.x+(rng()-.5)*r*.35,y=p.y+(rng()-.56)*r*.30,z=p.z+(rng()-.5)*r*.35;
  const h=len*(.13+rng()*.29),col=palette[Math.floor(rng()*palette.length)];
  const tail=V(x-nx*len*.21,y-h*.28,z-nz*len*.21);
  const mid=V(x+nx*len*.38,y+h*.32,z+nz*len*.38);
  const e=V(x+nx*len,y+h,z+nz*len);
  if(textured){
   // A tuft is composed of tiny fixed, bent botanical ribbons. Each shows
   // individual needles, never a camera-facing image of a whole branch/tree.
   const wing=width*1.46,tilt=(rng()-.5)*wing*.93;
   const a0=V(tail.x-nz*wing*.44,tail.y+tilt*.3,tail.z+nx*wing*.44);
   const b0=V(tail.x+nz*wing*.44,tail.y-tilt*.3,tail.z-nx*wing*.44);
   const l=V(mid.x-nz*wing,mid.y+tilt,mid.z+nx*wing),r2=V(mid.x+nz*wing,mid.y-tilt,mid.z-nx*wing);
   const a1=V(e.x-nz*wing*.63,e.y+tilt*.4,e.z+nx*wing*.63);
   const b1=V(e.x+nz*wing*.63,e.y-tilt*.4,e.z-nx*wing*.63);
   dst.quad(a0,b0,l,r2,col,shade,[0,0],[1,0],[0,.49],[1,.49]);
   dst.quad(l,r2,a1,b1,col,shade,[0,.49],[1,.49],[0,1],[1,1]);
  }else{
   dst.quad(tail,V(mid.x-nz*width,mid.y-.032,mid.z+nx*width),V(mid.x+nz*width,mid.y+.018,mid.z-nx*width),e,col,shade);
   if(detail)dst.tri(tail,V(mid.x-nz*width*.16,mid.y+width*.93,mid.z+nx*width*.16),e,col,shade*1.10);
  }
 }
}
function bush(dst,p,rx,ry,rz,palette,seed,detail,textured=false){
 const rng=random(seed),n=detail?(textured?28:25):(textured?11:10);
 for(let i=0;i<n;i++){
  const a=i*GOLD+rng()*.70,v=2*rng()-1,t=Math.pow(rng(),.33),f=Math.sqrt(1-v*v)*t;
  const spot=V(p.x+rx*Math.cos(a)*f,p.y+ry*v*t,p.z+rz*Math.sin(a)*f);
  const r=(.155+.25*rng())*Math.sqrt(rx*rz)*1.5;
  twigNeedles(dst,spot,r,a,palette,.82+.31*((v+1)*.5),rng,detail,textured);
 }
}
function crownSprays(dst,p,rx,ry,rz,seed,detail,isCypress=false){
 // Multiple curved needle surfaces are fixed to each bough in different
 // orientations. Depth and parallax come from their real separate positions.
 const R=random(seed),n=detail?8:5;
 const tint0=new Color(isCypress?'#c3d6c6':'#d7dbc5'),tint1=new Color('#e5dfc9');
 for(let i=0;i<n;i++){
  const a=i*GOLD+R()*.8,dx=Math.cos(a),dz=Math.sin(a),l=i===0?0:Math.sqrt(i/n)*(.69+R()*.24);
  const x=p.x+rx*dx*l,y=p.y+(R()-.53)*ry*1.14,z=p.z+rz*dz*l;
  const rX=rx*(.51+R()*.32),rZ=(isCypress?.74:.61)*rz*(.52+R()*.51);
  const dip=.40+R()*.49,tx=-dz,tz=dx,curve=ry*(.23+R()*.28),cols=4,rows=3;
  const tint=tint0.clone().lerp(tint1,.15+.46*R()),pts=[];
  for(let j=0;j<=rows;j++){
   const v=j/rows,w=(v*2-1);
   for(let k=0;k<=cols;k++){
    const u=k/cols,e=(u*2-1);
    const bend=(1-e*e)*curve+Math.sin(k*1.77+i*3.1)*.025;
    pts.push([V(x+dx*rX*e+tx*rZ*w*Math.cos(dip),y+rZ*w*Math.sin(dip)+bend,z+dz*rX*e+tz*rZ*w*Math.cos(dip)),[i%2?u:1-u,v]]);
   }
  }
  for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
   const m=j*(cols+1)+k,[a0,u]=pts[m],[b0,v]=pts[m+1],[a1,w]=pts[m+cols+1],[b1,t]=pts[m+cols+2];
   dst.quad(a0,b0,a1,b1,tint,.85+.14*Math.sin(i+seed),u,v,w,t);
  }
 }
}
function planPine(seed){
 const rng=random(seed),lean=(rng()<.5?-1:1)*(.35+rng()*.43),sway=(rng()-.5)*.51;
 const pts=[V(0,-.074,0),V(.07*lean,.37,.025),V(.25*lean,1.10,.18*sway),V(-.22*lean,1.83,-.27*sway),V(.42*lean,2.50,sway*.56),V(.91*lean,3.10,sway*.90),V(.65*lean,3.62,sway),V(.58*lean,3.84,sway*.76)];
 const arms=[];
 const caps=[];
 for(let j=0;j<9;j++){
  const i=2+Math.min(4,Math.floor(j*.62)),s=pts[i].clone();
  const a=j*GOLD+seed*.061+(rng()-.5)*.55,dx=Math.cos(a),dz=Math.sin(a);
  const reach=lerp(2.07,.75,j/8)*(.74+rng()*.36),rise=.29+rng()*.54;
  const p1=V(s.x+dx*reach*.33,s.y+.13,s.z+dz*reach*.26),p2=V(s.x+dx*reach*.75,s.y+rise*.54,s.z+dz*reach*.68);
  const end=V(s.x+dx*reach,s.y+rise,s.z+dz*reach);
  arms.push({pts:[s,p1,p2,end],r:[.105-j*.0075,.074-j*.005,.037,.009]});
  for(let k=0;k<4;k++){
   const h=mix(p1,end,.30+k*.17),ang=a+(k%2?1:-1)*(.42+rng()*.98),w=.27+rng()*.54;
   const tip=V(h.x+Math.cos(ang)*w,h.y+.14+rng()*.25,h.z+Math.sin(ang)*w);
   if(k%2===0)arms.push({pts:[h,mix(h,tip,.56),tip],r:[.031,.02,.005]});
   caps.push({p:tip,rx:.41+rng()*.31,ry:.15+rng()*.19,rz:.35+rng()*.26});
  }
 }
 caps.push({p:V(.56*lean,3.94,sway),rx:.63,ry:.27,rz:.60});
 return {pts,arms,caps};
}
function pineMesh(seed,detail){
 const stem=new Build(),leaf=new Build(),plan=planPine(seed);
 tube(stem,plan.pts,[.255,.204,.167,.136,.111,.075,.042,.016],detail?9:5,seed);
 for(let j=0;j<5;j++){
  const a=j*TAU/5+hash(seed)*TAU,r=.43+hash(j+seed)*.35,p=V(Math.cos(a)*r,-.025,Math.sin(a)*r);
  tube(stem,[V(0,.27,0),mix(V(0,.28,0),p,.58),p],[.14,.074,.012],detail?6:3,seed+j);
 }
 for(const [j,a] of plan.arms.entries())if(detail||j%3===0)tube(stem,a.pts,a.r,detail?6:4,seed+j);
 for(const [j,k] of plan.caps.entries()){
  crownSprays(leaf,k.p,k.rx,k.ry,k.rz,seed*81+j*19,detail);
 }
 return [stem.geom(detail),leaf.geom()];
}
function cypressMesh(seed,detail){
 const stem=new Build(),leaf=new Build(),rng=random(seed),lean=(rng()-.5)*.49;
 const pts=[V(0,-.055,0),V(.045,.76,0),V(lean*.53,1.80,.09),V(lean*.97,3.14,-.07),V(lean,4.35,-.10)];
 tube(stem,pts,[.20,.16,.115,.07,.009],detail?8:5,seed);
 for(let j=0;j<9;j++){
  const y=1.05+j*.36,k=Math.pow(1-j/9,.69),n=j<6?4:3;
  for(let i=0;i<n;i++){
   const a=j*GOLD+i*TAU/n+seed*.06,rad=(.26+rng()*.27)*k,dx=Math.cos(a),dz=Math.sin(a);
   const p=V(lean*(.30+j*.08)+rad*dx,y+(rng()-.5)*.22,rad*dz);
   tube(stem,[V(lean*(.30+j*.08),y-.22,0),p],[.045*k+.014,.008],4,seed+i+j);
   crownSprays(leaf,p,.32+.44*k,.37+.17*k,.27+.36*k,seed*92+j*77+i*23,detail,true);
  }
 }
 crownSprays(leaf,V(lean,4.23,-.10),.28,.34,.28,seed*65,detail,true);
 return [stem.geom(detail),leaf.geom()];
}
function groundMesh(kind,seed){
 const b=new Build(),rng=random(seed);
 if(kind==='shrub'){
  for(let j=0;j<7;j++){
   const a=j*GOLD,r=j*.058;
   bush(b,V(Math.cos(a)*r,.23+rng()*.22,Math.sin(a)*r),.22,.19,.24,shrub,j*98+seed,true);
  }
 }else{
  const flowers=kind==='flower';
  for(let j=0;j<(flowers?7:11);j++){
   const a=j*GOLD,r=.055+.20*rng(),x=Math.cos(a)*r,z=Math.sin(a)*r,h=(flowers?.32:.126)+rng()*(flowers?.32:.16);
   const dx=Math.cos(a),dz=Math.sin(a),w=.012+rng()*.013;
   const p=V(x,0,z),m=V(x+dx*h*.26,h*.56,z+dz*h*.26),e=V(x+dx*h*.48,h,z+dz*h*.48);
   b.quad(p,V(m.x-dz*w,m.y,m.z+dx*w),V(m.x+dz*w,m.y,m.z-dx*w),e,grass[j%4]);
   if(flowers){
    twigNeedles(b,m,.14,a,shrub,.91,rng,false);
    for(let k=0;k<6;k++){
     const q=k*TAU/6+a,l=.035+rng()*.025,a1=q-.44,a2=q+.44;
     const c=V(e.x+Math.cos(a1)*l,e.y+.022,e.z+Math.sin(a1)*l);
     const d=V(e.x+Math.cos(a2)*l,e.y+.021,e.z+Math.sin(a2)*l);
     const tip=V(e.x+Math.cos(q)*l*1.15,e.y+.031,e.z+Math.sin(q)*l*1.15);
     b.quad(e,c,d,tip,petal[(seed+j+k)%4]);
    }
   }
  }
 }
 return b.geom();
}
export function makePalacePlanting(scene,finish,desktop,stream=null){
 const plant=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.93});
 const leaves=new MeshStandardMaterial({map:needleTexture(),alphaTest:.27,vertexColors:true,side:DoubleSide,roughness:.96});
 const ready=new TextureLoader().loadAsync('./textures/planting-v1/pine-spray.webp').then(t=>{
  t.colorSpace=SRGBColorSpace;t.anisotropy=4;leaves.map.dispose();leaves.map=t;leaves.needsUpdate=true;return true;
 }).catch(()=>false);
 const wood=new MeshStandardMaterial({map:barkTexture(),vertexColors:true,roughness:.96});
 finish.register('plain',[plant,leaves,wood]);
 const groups=new Map(),assets=new Map(),cells=[];
 const limit=desktop?25:19,near2=limit*limit,far2=(limit+6)**2;
 function record(kind,x,z,height,index){
  const n=kind==='pine'?4:kind==='cypress'?3:3,form=(Math.abs(index|0)%n);
  const key=kind+'|'+form+'|'+Math.floor(x/24)+','+Math.floor(z/24);
  if(!groups.has(key))groups.set(key,{kind,form,spots:[]});
  groups.get(key).spots.push({x,z,height,index});
 }
 function mount(){
  const o=new Object3D(),counts={pine:0,cypress:0,grass:0,shrub:0,flower:0};
  for(const {kind,form,spots} of groups.values()){
   const key=kind+'|'+form,tree=kind==='pine'||kind==='cypress';
   if(!assets.has(key)){
    const gen=kind==='pine'?pineMesh:cypressMesh;
    assets.set(key,tree?[gen(form*127+13,true),gen(form*127+13,false)]:[[groundMesh(kind,form*127+11)]]);
   }
   counts[kind]+=spots.length;
   const x0=Math.min(...spots.map(s=>s.x)),x1=Math.max(...spots.map(s=>s.x));
   const z0=Math.min(...spots.map(s=>s.z)),z1=Math.max(...spots.map(s=>s.z));
   function mountCell(){
   const set=assets.get(key),list=[];
   for(const [tier,geoms] of set.entries()){
    const out=[];
    for(const [i,g] of geoms.entries()){
     const m=new InstancedMesh(g,tree?(i===0?wood:i===1?leaves:plant):plant,spots.length);
     for(const [j,s] of spots.entries()){
      const seed=s.index*733+Math.round(s.x*23+s.z*43),scale=tree?s.height/(kind==='pine'?4.27:4.49):s.height;
      o.position.set(s.x,tree?-.055:.014,s.z);o.rotation.set(0,hash(seed)*TAU,0);
      o.scale.set(scale*(.88+.20*hash(seed+18)),scale,scale*(.86+.21*hash(seed+61)));
      o.updateMatrix();m.setMatrixAt(j,o.matrix);
     }
     m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();
     m.castShadow=desktop&&tree&&(i===0||tier===0);m.receiveShadow=desktop;m.visible=!tree||tier===1;
     scene.add(m);out.push(m);
    }
    list.push(out);
   }
   const cell={x0,x1,z0,z1,list,tree,near:false};
   cells.push(cell);
   return ()=>{for(const m of list.flat()){m.removeFromParent();m.dispose();}cells.splice(cells.indexOf(cell),1);};
   }
   if(stream)stream.add({x0:x0-6,x1:x1+6,z0:z0-6,z1:z1+6},mountCell,tree?Infinity:(desktop?55:39));
   else mountCell();
  }
  return counts;
 }
 function tick(x,z,viewFar){
  for(const c of cells){
   const u=Math.max(c.x0-x,0,x-c.x1),v=Math.max(c.z0-z,0,z-c.z1),dd=u*u+v*v;
   if(c.tree){
    const high=dd<(c.near?far2:near2);c.near=high;
    for(const a of c.list[0])a.visible=high;
    for(const a of c.list[1])a.visible=!high&&dd<(viewFar+13)**2;
   }else{
    const visible=dd<(desktop?53:37)**2;for(const m of c.list[0])m.visible=visible;
   }
  }
 }
 return {record,mount,tick,ready};
}
