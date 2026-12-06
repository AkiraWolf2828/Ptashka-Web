import {BufferGeometry,CanvasTexture,Color,DoubleSide,Float32BufferAttribute,Mesh,MeshStandardMaterial,SRGBColorSpace,RepeatWrapping} from 'three';
import {COURTYARD_GARDENS,GARDEN_DRAW_CAP,random as R,nearbyCourtyardGarden} from './side-garden-botany-v1.mjs';
const A=Math.PI*2,G=2.399963;
const pool={
 jade:['#345940','#456b43','#62825a','#769555'], moss:['#476544','#516f41','#718743','#869955'],
 fern:['#375c3e','#59794b','#78a060','#88a878'], hosta:['#3b654d','#55875a','#789957','#a5b886'],
 redleaf:['#51463d','#70444f','#85575c','#9e6d5f'], cream:['#385f41','#66824f','#809851','#f0d7a2','#eee2bf','#d3ac74'],
 peony:['#3c633f','#5b7d4d','#809a5a','#db8daa','#e9b5bd','#a85874'],
 rose:['#375b3e','#55744b','#739353','#cd7696','#e29eb3','#ad597d'],
 eastAzalea:['#30593c','#557a4d','#75974f','#e484a7','#f2a9bf','#b84072'],
 eastCamellia:['#315947','#487758','#71905b','#c1486d','#e57d97','#ad305d'],
 eastIvory:['#375e47','#648454','#84a260','#f5d992','#fff0bd','#cf9b64'],
 azalea:['#456844','#62854b','#89a367','#d28aa3','#edb4bf','#a75b75'],
 ground:['#577942','#71924d','#4d7447','#7f965a'],sedges:['#667952','#8a9b5d','#b2ac75','#536e46'],
 violet:['#4d764b','#6f9259','#566c46','#a389b5','#c1a8ca','#8d629e'],
 pine:['#304e39','#426344','#59784f','#6c8553'],cypress:['#315745','#3c6a51','#567a58','#739271'],
 ginkgo:['#4c6942','#698754','#84a75e','#a6b468'],magnolia:['#335a47','#4f7754','#688b5a','#e4d1ad','#f1dfca','#c9a992'],
 willow:['#3d6244','#5b8154','#729566','#8ea874'],
 bamboo:['#58814d','#729355','#92ad60','#456747'],wood:['#65543f','#766148','#957b58','#504837']
};
const palettes=Object.fromEntries(Object.entries(pool).map(([k,v])=>[k,v.map(c=>new Color(c))]));
const pick=(p,n)=>p[Math.min(p.length-1,Math.floor(R(n)*p.length))];
export function makeGardenAtlas(){
 const c=document.createElement('canvas');c.width=c.height=256;
 const g=c.getContext('2d');g.fillStyle='#b9bca6';g.fillRect(0,0,256,256);
 for(let i=0;i<1950;i++){
  const n=i*36.79,x=R(n)*256,y=R(n+9)*256,r=1.2+R(n+5)*3.25;
  for(const [a,b] of [[x,y],...(x<7?[[x+256,y]]:x>249?[[x-256,y]]:[]),...(y<7?[[x,y+256]]:y>249?[[x,y-256]]:[])]){
   g.save();g.translate(a,b);g.rotate(R(n+3)*A);
   g.fillStyle=['#7b816d','#e3e3ce','#bac4a7','#a1a78c','#d0d6b7'][i%5];
   g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*1.12,r*1.3,0);g.quadraticCurveTo(0,r*.85,-r,0);g.fill();g.restore();
  }
 }
 g.fillStyle='#eeeeeb';g.fillRect(0,0,12,12);
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;return t;
}
export function courtyardTileGeometry(contents){
 const v=[],c=[],uv=[],ix=[];
 function at(x,y,z,color,detail=true){
  const n=v.length/3;v.push(x,y,z);c.push(color.r,color.g,color.b);uv.push(detail?x*.85+y*.9:.024,detail?z*.85+y*.33:.024);return n;
 }
 const tri=(a,b,c)=>ix.push(a,b,c);
 function leaf(x,y,z,a,l,w,lift,tone){
  const u=Math.cos(a),e=Math.sin(a),s=at(x,y,z,tone,false);
  const a1=at(x+l*.45*u-w*e,y+lift*.52,z+l*.45*e+w*u,tone,false);
  const h=at(x+l*.57*u,y+lift,z+l*.57*e,tone.clone().multiplyScalar(1.11),false);
  const b1=at(x+l*.46*u+w*e,y+lift*.68,z+l*.46*e-w*u,tone,false);
  const t=at(x+l*u,y+lift*.71,z+l*e,tone,false);
  tri(s,a1,h);tri(s,h,b1);tri(a1,t,h);tri(h,t,b1);
 }
 function mound(x,y,z,rx,ry,rz,p,seed){
  const N=13,K=7,n=v.length/3;
  for(let i=0;i<=K;i++){
   const h=i*Math.PI/K;
   for(let j=0;j<=N;j++){
    const jj=j%N,a=jj/N*A,d=Math.sin(h)*(1+.12*Math.sin(a*3+seed)+.10*R(seed+i*35+jj*7));
    const col=pick(p,seed+i*7+jj*11).clone().multiplyScalar(.80+.21*Math.cos(h)+.20*R(seed+jj*17+i*74));
    at(x+Math.cos(a)*d*rx,y+Math.cos(h)*ry,z+Math.sin(a)*d*rz,col);
    if(i&&j){const q=n+i*(N+1)+j,s=q-(N+1);tri(s-1,q-1,s);tri(s,q-1,q);}
   }
  }
 }
 function stem(points,radii,p,seed){
  const N=6,n=v.length/3;
  for(let i=0;i<points.length;i++){
   const [x,y,z]=points[i],r=radii[i];
   for(let j=0;j<N;j++){
    const a=j/N*A;at(x+Math.cos(a)*r,y,z+Math.sin(a)*r,p[(j+i)%p.length].clone().multiplyScalar(.89+.22*R(seed+j)),false);
    if(i){const p=n+(i-1)*N+j,q=n+(i-1)*N+(j+1)%N;tri(p,q,p+N);tri(q,q+N,p+N);}
   }
  }
 }
 function flower(x,y,z,r,p,seed,large){
  const p0=pick(p,seed),heart=at(x,y+.019,z,new Color('#d2b37d'),false);
  const count=large?8:5;
  for(let k=0;k<(large?3:2);k++)for(let j=0;j<count;j++){
   const a=j/count*A+k*.31+seed,cs=Math.cos(a),sn=Math.sin(a),w=r*(1-.23*k),s=w*(large?.42:.43),h=y+k*.019;
   const C=p0.clone().lerp(p[1],k*.12).multiplyScalar(.84+.30*R(seed+j*31));
   const b=at(x+cs*w*.18,h,z+sn*w*.18,C,false),l=at(x+cs*w*.58-sn*s,h+w*.39,z+sn*w*.58+cs*s,C,false),
         m=at(x+cs*w,h+w*.53,z+sn*w,C.clone().multiplyScalar(1.12),false),rr=at(x+cs*w*.60+sn*s,h+w*.34,z+sn*w*.60-cs*s,C,false);
   tri(b,l,m);tri(b,m,rr);if(k===(large?2:1))tri(heart,b,rr);
  }
 }
 function crown(x,y,z,r,h,p,q){
  mound(x,y,z,r,h,r*(.83+.24*R(q+6)),p.slice(0,3),q);
  for(let i=0;i<26;i++){
   const a=G*i+q,d=r*Math.sqrt(R(q+i*73))*.88,l=.08+.21*R(q+i*77);
   leaf(x+Math.cos(a)*d,y+h*Math.sqrt(1-(d/r)**2)*.96,z+Math.sin(a)*d,a,l,l*.28,.062+.075*R(q+i*17),pick(p.slice(0,3),q+i*83));
  }
 }
 for(const s of contents){
  const {kind:k,x,z,r,h,seed:q}=s,p=palettes[k==='sedge'?'sedges':k];
  if(k==='bamboo'){
   for(let i=0;i<9;i++){
    const a=i*G+q,d=r*(.3+.44*R(q+i*7)),u=x+Math.cos(a)*d,w=z+Math.sin(a)*d,t=h*(.68+.31*R(q+i*13)),vx=Math.cos(a),vz=Math.sin(a);
    const pts=[[u,-.042,w],[u+vx*.065,t*.48,w+vz*.065],[u+vx*.28,t*.80,w+vz*.28],[u+vx*.49,t,w+vz*.49]];
    stem(pts,[.046,.043,.028,.011],p,q+i);
    for(let j=2;j<=9;j++){
     const a0=j/10,ox=u+vx*.49*a0*a0,oz=w+vz*.49*a0*a0;
     for(let l=0;l<4;l++){
      const len=.21+.28*R(q+i*13+j*31+l),a1=l*G+j*1.11+i*.84;
      leaf(ox,t*a0,oz,a1,len,.027+len*.038,.06+.09*R(q+l*j*i),pick(p,q+i*34+j*73+l));
     }
    }
   }
  }else if(k==='willow'){
   // An open crown with layered, hanging sprays. All the silhouettes are 3-D,
   // so the tree does not turn with the camera.
   const W=palettes.wood,tr=.20+h*.015,bend=.46*(R(q+46)-.18);
   stem([[x,-.06,z],[x+bend,h*.25,z+.10],[x+bend*1.8,h*.51,z-.22],[x+bend*1.47,h*.81,z-.30]],[tr,tr*.79,tr*.51,.053],W,q);
   for(let j=0;j<13;j++){
    const a=G*j+q*.17,cs=Math.cos(a),sn=Math.sin(a),s=.54+.42*R(q+j*13),l=h*(.12+R(q+j*51)*.17),Y=h*(.69+.20*R(q+j*7));
    const X=x+cs*l+bend,Z=z+sn*l;
    stem([[x+bend*.8,h*s*.63,z],[x+bend+cs*l*.55,Y-.34,z+sn*l*.60],[X,Y,Z],[X+cs*l*.3,Y-.83,Z+sn*l*.29]],[tr*.44,tr*.22,.032,.011],W,q+j*17);
    crown(X,Y-.07,Z,.66+l*.20,.52+l*.10,p,q+j*43);
    for(let i=0;i<8;i++){
     const a2=G*i+j*.7,rad=.24+R(q+i*73+j*41)*(.63+l*.27),
           U=X+Math.cos(a2)*rad,V=Z+Math.sin(a2)*rad,drop=.71+R(q+i*91+j*19)*h*.29;
     for(let k=0;k<8;k++){
      const n=k/8,phase=a2+n*.92,dx=Math.cos(phase)*.36*n,dz=Math.sin(phase)*.34*n,
            l0=.19+R(q+k*17+i*29)*.29;
      leaf(U+dx,Y-drop*n,V+dz,phase+(k%2?1.12:-.94),l0,.047+l0*.10,-.18-l0*.24,pick(p,q+k*73+i*12+j));
     }
    }
   }
  }else if(['pine','cypress','ginkgo','magnolia'].includes(k)){
   const trunk=.14+h*.012, bend=(R(q+10)-.5)*.8,lean=(R(q+11)-.5)*.95,W=palettes.wood;
   stem([[x,-.06,z],[x+bend*.2,h*.33,z+lean*.24],[x+bend*.64,h*.72,z+lean*.57],[x+bend,h*.97,z+lean]],[trunk,trunk*.78,trunk*.48,.023],W,q);
   const branches=k==='cypress'?10:k==='pine'?12:9;
   for(let j=0;j<branches;j++){
    const a=G*j+q*.14,u=Math.cos(a),w=Math.sin(a),tier=j/(branches-1);
    const base=h*((k==='cypress'?.36:.42)+tier*.54),l=(k==='cypress'?.67:k==='magnolia'?1.18:1.04)*(1.12-.72*tier)*(.81+.46*R(q+j*13));
    const end=[x+bend*.65+u*l,base+.24+h*.062*R(q+j*19),z+lean*.62+w*l];
    stem([[x+bend*tier*.64,base-.25,z+lean*tier*.61],[x+bend*.43+u*l*.48,base-.06,z+lean*.49+w*l*.48],end],[trunk*.66*(1-tier*.69),trunk*.33,.019],W,q+j*41);
    for(let i=0;i<3;i++){
     const a1=a+i*G+q*.1,d=(i===0?0:l*.37),rx=(k==='cypress'?.53:k==='pine'?.85:.78)*(.88+.43*R(q+j*53+i))*(1-tier*.39);
     const U=end[0]+Math.cos(a1)*d,Z=end[2]+Math.sin(a1)*d,Y=end[1]+(i===0?.12:.17*R(q+j*97+i));
     crown(U,Y,Z,rx,rx*(k==='pine'?.48:k==='cypress'?1.04:.75),p,q+i+j*173);
     if(k==='magnolia'&&i<2)for(let f=0;f<3;f++){
      const a2=f*G,q2=rx*.46;flower(U+Math.cos(a2)*q2,Y+rx*.43,Z+Math.sin(a2)*q2,.103,p.slice(3),q+j*31+i+f,false);
     }
    }
   }
  }else if(k==='hosta'||k==='fern'||k==='sedge'||k==='ground'||k==='violet'){
   const n=k==='fern'?10:k==='hosta'?11:k==='sedge'?10:7;
   for(let i=0;i<n;i++){
    const a=G*i+q,u=.21+.75*R(q+i*43),l=r*u,w=k==='hosta'?l*.30:k==='fern'?l*.14:l*.095,H=h*(.39+.61*R(q+i*94));
    leaf(x,.017,z,a,l,w,H,p[i%3].clone().multiplyScalar(.88+.25*R(q+i*33)));
    if(k==='fern'&&i%2===0)for(let f=2;f<5;f++){
     const d=l*f/6.6;leaf(x+Math.cos(a)*d,.03+H*f/6,z+Math.sin(a)*d,a+(f%2?1:-1)*.86,r*.26,r*.039,H*.17,p[2]);
    }
   }
   if(k==='violet')for(let j=0;j<3;j++){
    const t=j*G;flower(x+Math.cos(t)*r*.34,h*.84,z+Math.sin(t)*r*.34,.047,p.slice(3),j+q,false);
   }
  }else{
   const colors=p.slice(0,3),bloom=p.length===6,show=s.showcase===true;
   for(let i=0;i<4;i++){
    const a=i*G+q,l=i===0?0:r*(.29+.17*R(q+i)),s=r*(i===0?.66:.43+.19*R(q+i*31)),H=h*(i===0?.53:.37+.17*R(q+i*17));
    const u=x+Math.cos(a)*l,z0=z+Math.sin(a)*l,Y=i===0?h*.47:h*.35;
    crown(u,Y,z0,s,H,colors,q+i*71);
    if(bloom)for(let j=0;j<(show?13:k==='peony'?4:6);j++){
     const n=q+i*237+j*39,a0=j*G+n,d=s*(.22+(show?.64:.46)*R(n)),Y0=Y+H*Math.sqrt(1-(d/s)**2);
     flower(u+Math.cos(a0)*d,Y0,z0+Math.sin(a0)*d,(show?.091:k==='peony'?.078:.058)+.046*R(n+7),p.slice(3),n,k==='peony'||k==='eastCamellia');
    }
   }
  }
 }
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v,3));
 g.setAttribute('color',new Float32BufferAttribute(c,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));
 g.setIndex(ix);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;
}
export function addCourtyardGardens(scene,finish,desktop,stream,main){
 const reports={},cells=[];
 let mat;
 for(const plan of COURTYARD_GARDENS){
  const all=[...plan.trees,...plan.shrubs,...plan.ground],tiles=new Map();
  for(const q of all){
   const key=Math.floor(q.x/5.5)+':'+Math.floor(q.z/5.5);
   if(!tiles.has(key))tiles.set(key,[]);
   tiles.get(key).push(q);
  }
  reports[plan.id]={trees:plan.trees.length,shrubs:plan.shrubs.length,ground:plan.ground.length,wallBloomCount:plan.wallBloomCount,showcase:plan.showcase,tiles:tiles.size};
  for(const rows of tiles.values()){
   const bounds={x0:Math.min(...rows.map(q=>q.x-q.r)),x1:Math.max(...rows.map(q=>q.x+q.r)),z0:Math.min(...rows.map(q=>q.z-q.r)),z1:Math.max(...rows.map(q=>q.z+q.r))};
   let mesh=null;
   const a={plan:plan.id,bounds,mesh:null};cells.push(a);
   stream.add(bounds,()=>{
    if(!mat){
     mat=new MeshStandardMaterial({map:makeGardenAtlas(),vertexColors:true,side:DoubleSide,roughness:.89});
     finish.register('plain',[mat]);finish.refresh();
    }
    if(!mesh){mesh=new Mesh(courtyardTileGeometry(rows),mat);mesh.receiveShadow=desktop;}
    scene.add(mesh);a.mesh=mesh;return()=>{mesh.removeFromParent();a.mesh=null;};
   },GARDEN_DRAW_CAP.tiles,rows.some(q=>q.showcase)?61:42);
  }
 }
 main.dataset.courtyardBotany=JSON.stringify(reports);
 main.dataset.outdoorDrawMetres=String(desktop?GARDEN_DRAW_CAP.desktop:GARDEN_DRAW_CAP.phone);
 let last='',prior=0;
 return function tick(x,z,time){
  if(time<prior+300)return;
  prior=time;
  const counts={east:0,rooms:0},visible=nearbyCourtyardGarden(x,z,GARDEN_DRAW_CAP.tiles+.75);
  for(const {plan,bounds,mesh} of cells)if(mesh){
   mesh.visible=visible&&Math.hypot(Math.max(bounds.x0-x,0,x-bounds.x1),Math.max(bounds.z0-z,0,z-bounds.z1))<GARDEN_DRAW_CAP.tiles;
   if(mesh.visible)counts[plan]++;
  }
  const key=JSON.stringify(counts);
  if(last!==key){main.dataset.courtyardGreenActive=key;last=key;}
 };
}
