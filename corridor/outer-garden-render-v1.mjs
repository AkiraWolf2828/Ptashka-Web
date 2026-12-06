import {BufferGeometry,Color,DoubleSide,Float32BufferAttribute,Group,IcosahedronGeometry,Mesh,MeshStandardMaterial} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {OUTER_GARDENS} from './outer-gardens-v1.mjs';
import {courtyardTileGeometry,makeGardenAtlas} from './side-garden-render-v1.mjs';
import {random as R} from './side-garden-botany-v1.mjs';
const colors={
 cining:{path:['#94826c','#a8977f','#9e8d77','#b09f85','#8d816e'],moss:'#516849'},
 ningshou:{path:['#7c807c','#92958b','#85897d','#a09e8c','#797e76'],moss:'#536449'},
 eastern:{path:['#a99581','#b29d89','#baaa92','#9b8d7e','#c3b39d'],moss:'#546446'}
};
const swatches=Object.fromEntries(Object.entries(colors).map(([k,v])=>[k,v.path.map(x=>new Color(x))]));
const circle=(b,x,z)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1));
const geom=(v,c,uv,ix)=>{
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(v,3));
 g.setAttribute('color',new Float32BufferAttribute(c,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));
 g.setIndex(ix);g.computeVertexNormals();return g;
};
function pathGeo(p){
 const v=[],c=[],u=[],ix=[],paint=swatches[p.theme];
 const dot=(x,y,z,shade)=>{
  const n=v.length/3;v.push(x,y,z);c.push(shade.r,shade.g,shade.b);u.push(x*.36,z*.36);return n;
 };
 const bar=(xc,zc,wx,wz,l,n)=>{
  const dx=l*wx,dz=l*wz,rx=p.wide*(.91+.14*R(n+84)),vx=-wz*rx,vz=wx*rx,
   t=paint[n%paint.length],dark=t.clone().multiplyScalar(.62);
  const corners=[[-dx-vx,-dz-vz],[dx-vx,dz-vz],[dx+vx,dz+vz],[-dx+vx,-dz+vz]];
  const bumps=corners.map((_,i)=>.87+R(n+i*51)*.16);
  const base=corners.map(([a,b],i)=>dot(xc+a*bumps[i],.006,zc+b*bumps[i],dark));
  const top=corners.map(([a,b],i)=>dot(xc+a*bumps[i]*.955,.020,zc+b*bumps[i]*.955,t.clone().multiplyScalar(.91+.14*R(n+i*9))));
  ix.push(top[0],top[2],top[1],top[0],top[3],top[2]);
  for(let i=0;i<4;i++){const j=(i+1)%4;ix.push(base[i],base[j],top[i],top[i],base[j],top[j]);}
 };
 for(const [k,path] of p.trails.entries())for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[a,b]=path[j],d=Math.hypot(a-x,b-z),wx=(a-x)/d,wz=(b-z)/d,V=p.wide;
  const n=v.length/3,y=.003+k*.00011,t=new Color(colors[p.theme].moss).multiplyScalar(.79);
  dot(x+wz*V,y,z-wx*V,t);dot(x-wz*V,y,z+wx*V,t);dot(a-wz*V,y,b+wx*V,t);dot(a+wz*V,y,b-wx*V,t);
  ix.push(n,n+2,n+1,n,n+3,n+2);
  const count=Math.ceil(d/(p.theme==='eastern'?.75:p.theme==='ningshou'?.91:1.04)),len=d/count;
  for(let i=0;i<count;i++){
   const h=(i+.5)*len,n=p.seed+k*661+j*91+i*23;
   bar(x+h*wx+(R(n+19)-.5)*.11,z+h*wz+(R(n+77)-.5)*.10,wx,wz,len*.47,n);
  }
  // Round off junctions without overlapping stone faces or creating hard steps.
  const ed=v.length/3;dot(a,y+.00015,b,t);
  for(let i=0;i<=10;i++){
   const q=i*Math.PI/5;dot(a+Math.cos(q)*V*.99,y+.00015,b+Math.sin(q)*V*.99,t);
   if(i)ix.push(ed,ed+i+1,ed+i);
  }
 }
 return geom(v,c,u,ix);
}
function erodedRock(){
 const g=new IcosahedronGeometry(1,2),p=g.getAttribute('position'),c=[];
 const dark=new Color('#4d5858'),warm=new Color('#888879'),edge=new Color('#a6a392'),green=new Color('#526047');
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=.86+Math.sin(x*13+y*7-z*2)*.10+Math.cos(z*17+x*7+y*12)*.08;
  p.setXYZ(i,x*w+.14*Math.sin(y*5+z*2),y*w,z*w+.075*Math.sin(y*9+x*3));
  const v=.5+.5*Math.sin(y*11+x*5+z*.6);
  const a=dark.clone().lerp(warm,.32+.43*v+.15*Math.max(0,y)).lerp(edge,Math.max(0,Math.sin(y*21-x*7+z*5))**8*.33);
  a.lerp(green,Math.max(0,.27-y)*.57);
  c.push(a.r,a.g,a.b);
 }
 g.setAttribute('color',new Float32BufferAttribute(c,3));g.computeVertexNormals();return g;
}
function rockGroups(owner,rows,geometry,mat){
 const parts=[];
 for(const o of rows){
  const n=o.seed;
  for(let j=0;j<7;j++){
   const angle=n*.25+j*2.39,d=j===0?0:o.r*(.32+.25*R(n+j)),r=o.r*(j===0?.85:.30+.23*R(n+j*23)),
    h=o.h*(j===0?1:.40+.37*R(n+j*41)),m=new Mesh(geometry,mat);
   m.position.set(o.x+d*Math.cos(angle),h*.37-.02,o.z+d*Math.sin(angle));
   m.scale.set(r,h*.67,r*(.66+.22*R(n+j*27)));m.rotation.set(.15*Math.cos(angle),angle,(R(n+j*17)-.5)*.37);
   m.updateMatrix();parts.push(geometry.clone().applyMatrix4(m.matrix));
  }
 }
 if(parts.length){owner.add(new Mesh(mergeGeometries(parts),mat));for(const g of parts)g.dispose();}
}
// One mesh for all fixed bench elements in a park; the seat is furniture,
// not a new character state. The original pavilions remain open.
function benchGeo(benches){
 const v=[],c=[],uv=[],ix=[],stone=['#87857b','#b0aa99','#a29b8c','#726f66'].map(c=>new Color(c));
 const corners=[[-1,-1,-1],[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]];
 const faces=[[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
 for(const o of benches){
  const cs=Math.cos(o.a),sn=Math.sin(o.a);
  for(const [x,y,z,w,h,d,m] of [[0,.045,0,1.82,.095,.64,3],[-.56,.247,0,.26,.38,.43,0],[.56,.247,0,.26,.38,.43,0],[0,.488,0,1.82,.15,.55,2],[0,.574,0,1.87,.05,.59,1]]){
   for(const f of faces){
    const base=v.length/3;
    for(const i of f){
     const [a,b,g]=corners[i],u=x+a*w/2,r=z+g*d/2,col=stone[m].clone().multiplyScalar(.91+R(o.seed+i)*.13);
     v.push(o.x+cs*u-sn*r,y+b*h/2,o.z+sn*u+cs*r);c.push(col.r,col.g,col.b);uv.push((a+1)*.52,(b+1)*.52);
    }
    ix.push(base,base+1,base+2,base,base+2,base+3);
   }
  }
 }
 return geom(v,c,uv,ix);
}
// The narrow east basin looks straight onto a retaining wall. Train leaves
// against the masonry, leaving its full west-bank footpath free.
function wallGardenGeo(){
 const v=[],c=[],u=[],ix=[],greens=['#2d4d37','#466847','#6f925b','#809855','#567844'].map(x=>new Color(x)),
  blossoms=['#e3bfbb','#c98e9a','#efd4bd','#af687e'].map(x=>new Color(x)),heart=new Color('#e7c084');
 const dot=(x,y,z,t)=>{const a=v.length/3;v.push(x,y,z);c.push(t.r,t.g,t.b);u.push(.024,.024);return a;};
 for(let i=0;i<38;i++){
  const n=1231+i*33.9,z=-193.2+i*.55+R(n+9)*.26,H=1.05+R(n+2)*1.58;
  for(let j=0;j<13;j++){
   const k=j/13,Y=.18+k*H, Z=z+.15*Math.sin(j*.50+i*.68)+.17*R(n+j*33),x=349.41+.13*R(n+j*13);
   for(let q=0;q<5;q++){
    const a=2.39996*q+j*.89+i*.31,l=.086+R(n+j*149+q*71)*.14,d=.061+.040*R(n+31*q),
          y=Y+Math.sin(a)*.09,w=Z+Math.cos(a)*.10,cs=Math.cos(a),sn=Math.sin(a);
    const t=greens[(i+j+q)%greens.length],a0=dot(x,y,w,t),a1=dot(x+.024,y+sn*l*.60+cs*d,w+cs*l*.60-sn*d,t);
    const a2=dot(x+.055,y+sn*l,w+cs*l,t.clone().multiplyScalar(1.16));
    const a3=dot(x+.027,y+sn*l*.60-cs*d,w+cs*l*.60+sn*d,t);
    ix.push(a0,a1,a2,a0,a2,a3);
   }
   if((i*3+j*5)%8===0){
    const t=blossoms[(i+j)%blossoms.length],mid=dot(x+.062,Y,Z,heart);
    for(let k=0;k<6;k++){
     const a=k*Math.PI/3,q=dot(x+.14,Y+.059*Math.sin(a),Z+.059*Math.cos(a),t),
      q1=dot(x+.106,Y+.042*Math.sin(a+.55),Z+.042*Math.cos(a+.55),t);
     ix.push(mid,q,q1);
    }
   }
  }
 }
 return geom(v,c,u,ix);
}
export function addOuterGardens(scene,finish,desktop,stream,main,stone){
 const reports={},cells=[],decor=[],reach=desktop?106:92;
 let plantMat,stoneMat,rocks,rocksMat,climberMat;
 for(const p of OUTER_GARDENS){
  const tiles=new Map();
  for(const q of [...p.trees,...p.shrubs,...p.ground]){
   const k=Math.floor(q.x/10)+':'+Math.floor(q.z/10);
   if(!tiles.has(k))tiles.set(k,[]);
   tiles.get(k).push(q);
  }
  reports[p.id]={trees:p.trees.length,shrubs:p.shrubs.length,ground:p.ground.length,rocks:p.rocks.length,benches:p.benches.length,trails:p.trails.length,tiles:tiles.size};
  const d={plan:p.id,b:p.b,live:null};decor.push(d);
  stream.add(p.b,()=>{
   if(!stoneMat){
    stoneMat=new MeshStandardMaterial({map:stone,vertexColors:true,side:DoubleSide,roughness:.94});
    rocksMat=new MeshStandardMaterial({vertexColors:true,roughness:.95});
    rocks=erodedRock();finish.register('stone',[stoneMat,rocksMat]);finish.refresh();
   }
   const root=new Group(),path=new Mesh(pathGeo(p),stoneMat);
   path.receiveShadow=desktop;root.add(path);
   if(p.benches.length){
    const stool=new Mesh(benchGeo(p.benches),stoneMat);stool.receiveShadow=desktop;root.add(stool);
   }
   rockGroups(root,p.rocks,rocks,rocksMat);
   if(p.theme==='eastern'){
    if(!climberMat){
     climberMat=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.90});
     finish.register('plain',[climberMat]);finish.refresh();
    }
    const leaves=new Mesh(wallGardenGeo(),climberMat);leaves.receiveShadow=desktop;root.add(leaves);
   }
   scene.add(root);d.live=root;
   return()=>{root.removeFromParent();root.traverse(m=>{if(m.isMesh&&m.geometry!==rocks)m.geometry.dispose();});d.live=null;};
  },reach,43);
  for(const rows of tiles.values()){
   const b={x0:Math.min(...rows.map(q=>q.x-q.r)),x1:Math.max(...rows.map(q=>q.x+q.r)),z0:Math.min(...rows.map(q=>q.z-q.r)),z1:Math.max(...rows.map(q=>q.z+q.r))};
   const nearTall=rows.some(q=>q.h>4),f={plan:p.id,b,mesh:null,max:nearTall?reach:desktop?75:65};cells.push(f);
   stream.add(b,()=>{
    if(!plantMat){
     plantMat=new MeshStandardMaterial({map:makeGardenAtlas(),vertexColors:true,side:DoubleSide,roughness:.89});
     finish.register('plain',[plantMat]);finish.refresh();
    }
    const mesh=new Mesh(courtyardTileGeometry(rows),plantMat);mesh.receiveShadow=desktop;scene.add(mesh);f.mesh=mesh;
    return()=>{mesh.removeFromParent();mesh.geometry.dispose();f.mesh=null;};
   },f.max,nearTall?43:23);
  }
 }
 main.dataset.outerGardenPlans=JSON.stringify(reports);
 let last=-Infinity,previous='';
 return (x,z,t)=>{
  if(t-last<180)return;last=t;
  const live=Object.fromEntries(OUTER_GARDENS.map(p=>[p.id,0]));
  for(const c of cells)if(c.mesh){c.mesh.visible=circle(c.b,x,z)<c.max;if(c.mesh.visible)live[c.plan]++;}
  for(const v of decor)if(v.live)v.live.visible=circle(v.b,x,z)<reach;
  const k=JSON.stringify(live);if(k!==previous){main.dataset.outerGardenActive=k;previous=k;}
 };
}
