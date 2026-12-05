import {BufferGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial,DoubleSide,Color,
 IcosahedronGeometry,Vector3,CatmullRomCurve3,InstancedMesh,Object3D,CylinderGeometry,CanvasTexture,SRGBColorSpace,RepeatWrapping} from 'three';
import {GARDEN_ROUTES,GAZEBO,PAVILION,MOON,BENCHES,STONES,pool,groundcoverPlan,inImperialGarden,ROCK_PIECES,rockBlocks} from './imperial-garden-plan-v1.mjs';

const TAU=Math.PI*2;
const rand=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
const xyz=(x,z)=>new Vector3(x,0,z);
export function gardenCurve(points){
 return new CatmullRomCurve3(points.map(([x,z])=>xyz(x,z)),false,'centripetal');
}
export function gardenClear(x,z){
 if(!inImperialGarden(x,z))return true;
 if(BENCHES.some(([a,b,r])=>{const c=Math.cos(r),s=Math.sin(r),u=x-a,v=z-b;return Math.abs(u*c-v*s)<1.30&&Math.abs(u*s+v*c)<.43;}))return false;
 if(rockBlocks(x,z))return false;
 for(const {x:a,z:b,n,r,yaw,big} of [PAVILION,GAZEBO]){
  if(Math.hypot(x-a,z-b)>r+.35)continue;
  const rad=r*(big?.73:.76);
  for(let i=0;i<n;i++){const t=yaw+i*TAU/n;if(Math.hypot(x-a-rad*Math.cos(t),z-b-rad*Math.sin(t))<.31)return false;}
 }
 const u=(x-MOON.x)*Math.cos(MOON.angle)+(z-MOON.z)*Math.sin(MOON.angle);
 const v=-(x-MOON.x)*Math.sin(MOON.angle)+(z-MOON.z)*Math.cos(MOON.angle);
 if(Math.abs(v)<.39&&Math.abs(u)>.77&&Math.abs(u)<3.05)return false;
 return true;
}
export function composeImperialGarden({scene,block,box,cyl,surface,stone,wood,finish,streetLamp,galleryLamp,litDesktop,stand}){
 const mat=(c,extra={})=>new MeshStandardMaterial({color:c,roughness:.89,side:DoubleSide,...extra});
 const chalk=surface('#c4b8a0',stone,.95),sculpt=surface('#959281',stone,.99),sand=surface('#a3967e',stone,.92);
 const copper=surface('#96855f',stone,.76),red=surface('#784044',wood,.87),paint=surface('#345c51',wood,.83);
 const timber=surface('#624331',wood,.89),nightJade=mat('#3f7d71',{emissive:'#398575',emissiveIntensity:.39});
 const jadeBright=mat('#8acbb1',{emissive:'#5cbdac',emissiveIntensity:.48}),paper=mat('#db9b62',{emissive:'#d87932',emissiveIntensity:.69});
 const tiles=[mat('#596c65',{emissive:'#293f36',emissiveIntensity:.31}),mat('#617269'),mat('#4b5c53')],pebble=mat('#9c9888',{vertexColors:true});
 for(const [t,a] of Object.entries({stone:[chalk,sculpt,sand],lacquer:[red],coolWood:[paint],timber:[timber],slate:tiles,plain:[copper,pebble,nightJade,jadeBright,paper]}))finish.register(t,a);
 const geo=(v,idx,color=null)=>{
  const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v,3));
  if(idx)g.setIndex(idx);if(color)g.setAttribute('color',new Float32BufferAttribute(color,3));
  g.computeVertexNormals();return g;
 };
 const place=(g,m)=>{const a=new Mesh(g,m);a.receiveShadow=litDesktop;scene.add(a);return a;};
 const slat=(x,z,a,b,y,h,w,m)=>{
  const d=Math.hypot(a-x,b-z);if(d>.002)box((x+a)/2,y,(z+b)/2,d,h,w,m,Math.atan2(z-b,a-x));
 };
 const spun=(x,z,u,v,a)=>[x+Math.cos(a)*u-Math.sin(a)*v,z+Math.sin(a)*u+Math.cos(a)*v];
 for(const [i,{points,w}] of GARDEN_ROUTES.entries()){
  const curve=gardenCurve(points),num=Math.ceil(curve.getLength()/1.10),v=[],ix=[],colors=[];
  for(let n=0;n<=num;n++){
   const k=n/num,p=curve.getPointAt(k),d=curve.getTangentAt(k);
   for(let j=0;j<=4;j++){
    const u=j/2-1,off=u*w*(1+.05*Math.sin(n*.49+i)),edge=Math.abs(u),y=.013+i*.00013+(.006*(1-edge));
    v.push(p.x-d.z*off,y,p.z+d.x*off);
    const c=new Color(j%4===0?'#ada38b':'#c3b9a2').multiplyScalar(.92+.17*rand(i*541+n*7+j));
    colors.push(c.r,c.g,c.b);
    if(n&&j){const q=n*5+j,b=q-5;ix.push(b-1,b,q-1,b,q,q-1);}
   }
  }
  place(geo(v,ix,colors),pebble);
 }
 // View rails are broken at the existing bridge entrance; no new crossing.
 const {b,span}=pool;
 for(const q of [[b.x0,b.z0,b.x1,b.z0],[b.x0,b.z1,b.x1,b.z1],
  [b.x0,b.z0,b.x0,span.z0-.23],[b.x0,span.z1+.23,b.x0,b.z1],
  [b.x1,b.z0,b.x1,span.z0-.23],[b.x1,span.z1+.23,b.x1,b.z1]]){
  const [x,z,a,c]=q,L=Math.hypot(a-x,c-z),n=Math.ceil(L/3.2);
  slat(x,z,a,c,.17,.13,.24,chalk);slat(x,z,a,c,.68,.105,.17,paint);
  slat(x,z,a,c,.64,.027,.118,nightJade);
  for(let i=0;i<=n;i++){
   const t=i/n,u=x+(a-x)*t,v=z+(c-z)*t;
   box(u,.316,v,.19,.63,.19,chalk);box(u,.64,v,.235,.12,.235,sand);
   if(i===n)continue;
   for(const k of [.25,.5,.75]){
    const s=(i+k)/n,xp=x+(a-x)*s,zp=z+(c-z)*s;
    box(xp,.418,zp,.074,.42,.074,paint);
    const dx=(a-x)/L*.145,dz=(c-z)/L*.145;
    slat(xp-dx,zp-dz,xp+dx,zp+dz,.422,.037,.054,nightJade);
   }
  }
 }
 // The bridge is the native single crossing. Keep its deck and add simple,
 // readable posts at its approaches without narrowing the walking lane.
 for(const x of [span.x0+.24,span.x1-.24])for(const z of [span.z0+.13,span.z1-.13]){
  box(x,.365,z,.35,.72,.35,chalk);box(x,.755,z,.43,.105,.43,sand);
  cyl(x,.856,z,.135,.15,copper);
 }
 const stoneGeo=new IcosahedronGeometry(1,2),attr=stoneGeo.attributes.position;
 for(let i=0;i<attr.count;i++){
  const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i),k=1+.10*Math.sin(x*11+y*8)*Math.cos(z*10)+.06*Math.sin(z*12+x*9);
  attr.setXYZ(i,x*k,y*k,z*k);
 }
 stoneGeo.computeVertexNormals();stoneGeo.computeBoundingBox();
 const ymin=stoneGeo.boundingBox.min.y,yspan=stoneGeo.boundingBox.max.y-ymin;
 for(const [i,r] of ROCK_PIECES.entries()){
  const scaleY=(r.h+.08)/yspan;
  // Sink the lowest vertex into the soil rather than balancing a tilted mesh.
  block(r.x,-.075-ymin*scaleY,r.z,r.a,scaleY,r.b,i%6===0?chalk:sculpt,-r.yaw,stoneGeo);
 }
 for(const [n,[x,z,r,h,angle]] of STONES.entries()){
  // A lopsided stone arch with open, real depth; no texture painted as a hole.
  const v=[],ix=[],N=28,K=10,ca=Math.cos(angle),sa=Math.sin(angle);
  for(let i=0;i<=N;i++){
   const t=(i/N)*TAU,dx=Math.cos(t)*r*.58,dy=Math.sin(t)*h*.34,d=r*(.19+.07*Math.sin(t*5+n)+.032*Math.cos(t*9)),twist=.12*r*Math.sin(t*3);
   for(let j=0;j<=K;j++){
    const s=j/K*TAU,tube=d*(1+.11*Math.cos(i*3+j*2));
    const u=dx+tube*Math.cos(s)*Math.cos(t)+twist,
          vv=tube*Math.sin(s)*.86+.13*r*Math.cos(t*2.7),
          y=h*.53+dy+tube*Math.cos(s)*Math.sin(t);
    v.push(x+u*ca-vv*sa,y,z+u*sa+vv*ca);
    if(i&&j){let q=i*(K+1)+j,k=q-K-1;ix.push(k-1,k,q-1,k,q,q-1);}
   }
  }
  place(geo(v,ix),sculpt);

 }
 // An architectural frame on the wooded path; the bottom opening remains
 // broad at foot height. Build both faces and the curved inner reveal.
 const {x:mx,z:mz,angle:ma}=MOON;
 const wallFace=chalk.clone(),reveal=sand.clone();wallFace.side=DoubleSide;reveal.side=DoubleSide;
 finish.register('stone',[wallFace,reveal]);
 const arcY=1.28,R=1.53,wallHalf=2.89,top=3.12;
 for(const sign of [-1,1]){
  const v=[],ind=[],vv=[],idx=[],rows=28,inner=[];
  for(let i=0;i<=rows;i++){
   const y=top*i/rows,r=Math.sqrt(Math.max(0,R*R-(y-arcY)**2)),u=sign*r;
   inner.push([u,y]);
   for(const t of [-1,1])for(const u0 of [u,sign*wallHalf]){
    const [x,z]=spun(mx,mz,u0,t*.225,ma);v.push(x,y,z);
   }
   if(i){const n=i*4;for(const k of [0,2])ind.push(n-4+k,n-3+k,n+k,n-3+k,n+1+k,n+k);}
  }
  for(const [j,[u,y]] of inner.entries()){
   for(const t of [-1,1]){const [x,z]=spun(mx,mz,u,t*.226,ma);vv.push(x,y,z);}
   if(j){const n=j*2;idx.push(n-2,n-1,n,n-1,n+1,n);}
  }
  place(geo(v,ind),wallFace);
  place(geo(vv,idx),reveal);
  for(const t of [-1,1]){
   const trim=[],ix=[],start=Math.asin(-arcY/(R+.08));
   for(let i=0;i<=42;i++){
    const a=start+(Math.PI/2-start)*i/42;
    for(const r of [R-.028,R+.082]){
     const [x,z]=spun(mx,mz,sign*r*Math.cos(a),t*.232,ma);
     trim.push(x,Math.max(0,arcY+r*Math.sin(a)),z);
    }
    if(i){const n=i*2;ix.push(n-2,n-1,n,n-1,n+1,n);}
   }
   place(geo(trim,ix),nightJade);
  }
 }
 const [ax,az]=spun(mx,mz,-3.04,0,ma),[bx,bz]=spun(mx,mz,3.04,0,ma);
 slat(ax,az,bx,bz,3.17,.16,.75,tiles[0]);slat(ax,az,bx,bz,3.29,.12,.49,tiles[1]);
 for(const [x,z,a] of BENCHES){
  box(x,.44,z,2.14,.135,.53,timber,-a);box(x,.517,z,2.28,.046,.64,paint,-a);
  for(const k of [-.78,.78]){
   const [u,v]=spun(x,z,k,0,a);
   box(u,.233,v,.14,.42,.49,red,-a);
  }
 }
 function eaveRoof(x,z,n,yaw,r,start,peak,flare){
  const N=n*12,Q=12,v=[],idx=[],cs=[];
  const point=(i,j)=>{
   const a=yaw+Math.floor(i/12)%n*TAU/n,b=a+TAU/n,t=(i%12)/12,
         u=Math.cos(a)*(1-t)+Math.cos(b)*t,k=Math.sin(a)*(1-t)+Math.sin(b)*t;
   const q=j/Q,r1=r*(.056+.944*q),corner=Math.pow(Math.abs(2*t-1),3);
   return [x+u*r1,start+(peak-start)*(1-q)**1.11 + flare*q**4*(corner*.9+q*.17),z+k*r1];
  };
  for(let j=0;j<=Q;j++)for(let i=0;i<=N;i++){
   const p=point(i,j);if(i%2!==0)p[1]+=.024*(j/Q+.4);
   v.push(...p);const c=new Color(i%4===0?'#adb5a6':i%3===0?'#d1c7a6':'#b8c2b1');cs.push(c.r,c.g,c.b);
   if(i&&j){const k=j*(N+1)+i,a=k-(N+1);idx.push(a-1,a,k-1,a,k,k-1);}
  }
  const m=tiles[0].clone();m.vertexColors=true;finish.register('slate',[m]);
  const roof=place(geo(v,idx,cs),m);roof.castShadow=litDesktop;
  for(let i=0;i<N;i++){
   const a=point(i,Q),b=point(i+1,Q);
   slat(a[0],a[2],b[0],b[2],(a[1]+b[1])/2-.028,.068,.074,i%2?paint:copper);
  }
  cyl(x,peak+.05,z,.23,.23,copper);cyl(x,peak+.23,z,.12,.21,nightJade);
 }
 for(const o of [PAVILION,GAZEBO]){
  const {x,z,n,yaw,r,big}=o,rad=r*(big?.73:.76),e=big?3.14:2.61;
  const ng=new CylinderGeometry(r*.87,r*.90,.17,n,1);ng.rotateY(Math.PI/2-yaw);
  const pl=place(ng,chalk);pl.position.set(x,-.074,z);
  for(let i=0;i<n;i++){
   const a=yaw+i*TAU/n,b=a+TAU/n,px=x+rad*Math.cos(a),pz=z+rad*Math.sin(a),
         u=x+rad*Math.cos(b),v=z+rad*Math.sin(b);
   cyl(px,.17,pz,.235,.29,chalk);cyl(px,(e+.13)*.5,pz,.125,e-.16,red);
   cyl(px,e-.15,pz,.146,.11,nightJade);
   slat(px,pz,u,v,e-.18,.21,.23,red);slat(px,pz,u,v,e-.06,.085,.29,paint);
   slat(px,pz,u,v,e-.31,.053,.18,copper);
   for(const s of [.14,.27,.39,.61,.73,.86]){
    const fx=px+(u-px)*s,fz=pz+(v-pz)*s;
    box(fx,e-.42,fz,.069,.285,.07,paint,0);
   }
   if(i%2===0){
    const fx=(px+u)/2,fz=(pz+v)/2;
    galleryLamp(fx,fz,e-.17);
   }
  }
  eaveRoof(x,z,n,yaw,r,e, big?4.20:3.64,big?.34:.32);
  if(big)eaveRoof(x,z,n,yaw,r*.62,4.12,5.25,.25);
 }
 for(const [x,z] of [[137,-348],[106.5,-370.9],[55,-338],[174,-337],[198,-333],[177,-373],[207,-315]])streetLamp(x,z);
 // Instanced foliage and flowers keep rich planting across the whole
 // scene without loading more images or placing a plane over an entire bush.
 const hedge=new IcosahedronGeometry(1,3),hedgePos=hedge.attributes.position,hc=[],hn=[];
 for(let i=0;i<hedgePos.count;i++){
  const x=hedgePos.getX(i),y=hedgePos.getY(i),z=hedgePos.getZ(i),a=1+.07*Math.sin(x*23+y*17)*Math.sin(z*19)+.043*Math.cos(z*15+x*13);
  hedgePos.setXYZ(i,x*a,y*a,z*a);hn.push(x,y,z);
  const g=.71+.23*(y+1)*.5+.09*rand(Math.floor(x*6569+y*837+z*98));
  hc.push(g*.91,g,g*.87);
 }
 hedge.setAttribute('color',new Float32BufferAttribute(hc,3));hedge.setAttribute('normal',new Float32BufferAttribute(hn,3));
 const leafCanvas=document.createElement('canvas');leafCanvas.width=leafCanvas.height=256;
 const brush=leafCanvas.getContext('2d');brush.fillStyle='#9f9e89';brush.fillRect(0,0,256,256);
 for(let i=0;i<2000;i++){
  const x=rand(i*5+19)*256,y=rand(i*5+20)*256,t=rand(i*5+21)*TAU,w=1.05+rand(i*5+22)*1.6,l=2.4+rand(i*5+23)*2.9;
  for(const [u,v] of [[x,y],...(x<7?[[x+256,y]]:x>249?[[x-256,y]]:[]),...(y<7?[[x,y+256]]:y>249?[[x,y-256]]:[])]){
   brush.fillStyle=['#7a8066','#c4c6a9','#a4aa90','#b8bca0','#91947c','#d2d2b6'][i%6];
   brush.beginPath();brush.ellipse(u,v,l,w,t,0,TAU);brush.fill();
  }
 }
 const leafMap=new CanvasTexture(leafCanvas);leafMap.colorSpace=SRGBColorSpace;
 leafMap.wrapS=leafMap.wrapT=RepeatWrapping;leafMap.repeat.set(2,1.3);leafMap.anisotropy=4;
 const lush=mat('#ffffff',{map:leafMap,vertexColors:true}),low=mat('#ffffff'),flora=mat('#ffffff',{roughness:.77});
 finish.register('plain',[lush,low,flora]);
 const blades=[];
 for(let i=0;i<8;i++){
  const a=i*2.39,l=.33+.22*rand(i+8),dx=Math.cos(a),dz=Math.sin(a),w=.059;
  blades.push(-dz*w,0,dx*w,dz*w,0,-dx*w,dx*.32,l,dz*.32);
 }
 const patchMat=['#407147','#526f39','#587b40','#416746','#6e854a','#5b713c'].map(s=>new Color(s));
 const patches=groundcoverPlan(stand),shrub=[],grass=[],flower=[],fern=[],blossoming=[],spire=[];
 const shrubColors=['#356047','#406449','#68783d','#345849','#586d42','#426a45'].map(x=>new Color(x));
 const blossomColors=['#b76677','#d5959e','#bc846f','#9d6278','#d7aea2'].map(x=>new Color(x));
 for(const [x,z,size,a,k,j] of patches){
  const c=patchMat[j%patchMat.length],p=(n)=>rand(n+j);
  if(k==='shrub'||k==='heath'||k==='spire'){
   const tall=k==='spire',bloom=k==='heath',colors=shrubColors[j%shrubColors.length],N=tall?4:3;
   for(let i=0;i<N;i++){
    const t=i*2.39+a,d=size*(tall?.17:.31), px=x+d*Math.cos(t), pz=z+d*Math.sin(t);
    const height=size*(tall?.44+.10*i:bloom?.22+.10*p(i):.40+.12*p(i));
    const w=size*(tall?.53-.057*i:bloom?.61:.65)+p(i+3)*.10;
    const h=size*(tall?.61+i*.035:bloom?.38:.56);
    const target=tall?spire:bloom?blossoming:shrub;
    target.push([px,height,pz,w,h,w*(tall?.84:bloom?1.06:.83),t,colors]);
    if(bloom)for(let f=0;f<7;f++){
     const a2=t+f*2.39,l=w*Math.sqrt(p(f+97))*.78,ss=.045+.039*p(f+41);
     flower.push([px+Math.cos(a2)*l,height+h*Math.sqrt(1-(l/w)**2)*.94,pz+Math.sin(a2)*l,
                  ss,ss*.59,ss,a2,blossomColors[(f+j)%5]]);
    }
   }
  }else if(k==='fern'){
   fern.push([x,.012,z,size*1.40,size*1.21,size*1.40,a,c]);
  }else{
   grass.push([x,.015,z,size, size*(.83+.28*p(7)),size,a,c]);
   if(k==='flower')for(let i=0;i<4;i++){
    const t=i*2.39+a,d=size*.33,sz=.042+.031*p(i+34),tone=['#ce7c87','#c78f6c','#dbb471','#b87d91','#daccac'][j%5];
    flower.push([x+d*Math.cos(t),size*(.39+.20*p(i+17)),z+d*Math.sin(t),sz,sz*.42,sz,t,new Color(tone)]);
   }
  }
 }
 function bucketsFor(list,g,m){
  const buckets=new Map();
  for(const i of list){const key=Math.floor(i[0]/21)+':'+Math.floor(i[2]/21);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(i);}
  const o=new Object3D();
  for(const rows of buckets.values()){
   const inst=new InstancedMesh(g,m,rows.length);
   for(let j=0;j<rows.length;j++){
    const [x,y,z,s,t,u,a,c]=rows[j];o.position.set(x,y,z);o.scale.set(s,t,u);o.rotation.y=a;o.updateMatrix();
    inst.setMatrixAt(j,o.matrix);inst.setColorAt(j,c);
   }
   inst.computeBoundingSphere();inst.receiveShadow=litDesktop;scene.add(inst);
  }
 }
 const leaflets=[];
 for(let i=0;i<43;i++){
  const t=(i+.5)/43,a=i*2.399963,r=Math.sqrt(1-t*t),cx=Math.cos(a)*r,cz=Math.sin(a)*r,s=.065+rand(i+101)*.105;
  const x=cx*(1+.07*rand(i+73)),z=cz*(1+.07*rand(i+39)),y=t+.03;
  const dx=Math.cos(a+1.55)*s,dz=Math.sin(a+1.55)*s;
  leaflets.push(x-dx,y-.025,z-dz,x,y+s*.42,z,x+cx*.11,y+.105,z+cz*.11,
    x,y+s*.42,z,x+dx,y-.016,z+dz,x+cx*.11,y+.105,z+cz*.11);
 }
 const fernV=[];
 for(let i=0;i<8;i++){
  const t=i*2.399963,dx=Math.cos(t),dz=Math.sin(t),r=.56+rand(i+491)*.32,l=.86+rand(i+492)*.32;
  const f=(u,v)=>[dx*r*u-dz*v,Math.sin(u*2.25)*l*.51+u*.16,dz*r*u+dx*v];
  for(let j=1;j<=9;j++){
   const u=j/9,w=.14*Math.sin(Math.PI*u)**.66;
   fernV.push(...f(u-.096,0),...f(u+.075,0),...f(u+.08,w),
       ...f(u-.096,0),...f(u+.064,-w),...f(u+.075,0));
  }
 }
 const leavesGeo=geo(leaflets,null);
 for(const rows of [shrub,blossoming,spire]){bucketsFor(rows,hedge,lush);bucketsFor(rows,leavesGeo,low);}
 bucketsFor(fern,geo(fernV,null),low);bucketsFor(grass,geo(blades,null),low);bucketsFor(flower,new IcosahedronGeometry(1,1),flora);
 return {paths:GARDEN_ROUTES.length,shrubs:patches.filter(row=>['shrub','heath','spire'].includes(row[4])).length,
  grass:grass.length,ferns:fern.length,flowers:flower.length,stones:ROCK_PIECES.length,features:8};
}
