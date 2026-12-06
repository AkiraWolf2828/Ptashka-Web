import {DoubleSide,InstancedMesh,MeshStandardMaterial,Object3D} from 'three';
import {COURT_ISLANDS} from './court-islands-v1.mjs';
import {courtyardTileGeometry,makeGardenAtlas} from './side-garden-render-v1.mjs';

export function addCourtIslands(scene,finish,desktop,stream,main){
 const cells=new Map(),assets=new Map(),active=new Set(),mover=new Object3D(),summary={islands:0,areas:0,trees:0,plants:0};
 let material;
 const report=new Set();
 for(const {id,rows} of COURT_ISLANDS){
  if(rows.length){summary.islands++;report.add(id);}
  for(const a of rows){
   const key=Math.floor(a.x/28)+':'+Math.floor(a.z/28)+':'+Number(a.tree);
   if(!cells.has(key))cells.set(key,[]);
   cells.get(key).push(a);summary.plants++;if(a.tree)summary.trees++;
  }
 }
 summary.areas=report.size;
 function asset(type,variant,tree){
  const key=type+':'+variant;
  if(assets.has(key))return assets.get(key);
  const g=courtyardTileGeometry([{x:0,z:0,r:.78,h:tree?3.46:.75,kind:type,seed:1741+variant*713,showcase:type==='eastCamellia'&&desktop}]);
  const p=g.attributes.position;let radius=0;
  for(let i=0;i<p.count;i++)radius=Math.max(radius,Math.hypot(p.getX(i),p.getZ(i)));
  const base=g.boundingBox.min.y,height=g.boundingBox.max.y-base;
  g.scale(1/radius,1/height,1/radius);
  g.translate(0,-base/height,0);
  assets.set(key,g);return g;
 }
 for(const rows of cells.values()){
  const b={x0:Math.min(...rows.map(o=>o.x-o.r)),x1:Math.max(...rows.map(o=>o.x+o.r)),z0:Math.min(...rows.map(o=>o.z-o.r)),z1:Math.max(...rows.map(o=>o.z+o.r))};
  const trees=rows[0].tree,range=trees?(desktop?115:94):(desktop?66:53);
  stream.add(b,()=>{
   if(!material){
    material=new MeshStandardMaterial({map:makeGardenAtlas(),vertexColors:true,side:DoubleSide,roughness:.88,emissive:'#435237',emissiveIntensity:.095});
    finish.register('plain',[material]);finish.refresh();
   }
   const groups=new Map();
   for(const a of rows){
    const variant=Math.abs(Math.floor(a.seed))%(desktop?2:1),key=a.kind+':'+variant;
    if(!groups.has(key))groups.set(key,{type:a.kind,variant,rows:[]});
    groups.get(key).rows.push(a);
   }
   const set=[];
   for(const {type,variant,rows} of groups.values()){
    const mesh=new InstancedMesh(asset(type,variant,trees),material,rows.length);
    mesh.name='court-island planting';
    for(const [i,o] of rows.entries()){
     mover.position.set(o.x,.008,o.z);
     mover.rotation.y=o.seed*2.399963;
     mover.scale.set(o.r,o.h,o.r);
     mover.updateMatrix();mesh.setMatrixAt(i,mover.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.receiveShadow=desktop;
    scene.add(mesh);set.push(mesh);
   }
   const visible={b,range,set,count:rows.length};active.add(visible);
   return ()=>{active.delete(visible);for(const mesh of set){mesh.removeFromParent();mesh.dispose();}};
  },range,trees?21:15);
 }
 main.dataset.courtIslands=JSON.stringify(summary);
 let prior=-Infinity;
 return (x,z,t)=>{
  if(t-prior<234)return;prior=t;
  let count=0;
  for(const {b,range,set,count:n} of active){
   const visible=Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1))<range;
   for(const m of set)m.visible=visible;
   if(visible)count+=n;
  }
  main.dataset.courtIslandsActive=String(count);
 };
}
