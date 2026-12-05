import {Color,DoubleSide,Group,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace,TextureLoader,Vector3} from 'three';
import {pineStudyScaffold} from './planting-study-core.mjs';
export const STUDY=Object.freeze({x:243.38,z:-98.59,height:3.94,index:1,views:16});
const STEP=Math.PI/8,wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
export function pineView(angle,last=-1){
 if(last>=0&&Math.abs(wrap(angle-last*STEP))<=STEP*.5+.013)return last;
 return ((Math.round(angle/STEP)%16)+16)%16;
}
function surface(w,h){
 const g=new PlaneGeometry(w,h,4,3),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),u=x/w*2,v=y/h*2;
  p.setZ(i,h*(.17*(1-u*u)-.079*v*v));p.setY(i,y+h*.055*Math.sin(u*2.88));
 }
 g.computeVertexNormals();return g;
}
export function makeLayeredPine(scene,finish,root){
 const group=new Group(),loader=new TextureLoader(),points=[],tex=[];
 scene.add(group);group.visible=false;
 const layout=new Map(),sw=384,sh=224;
 function coord(f){
  if(layout.has(f))return layout.get(f);
  const k=f%8,eps=.75/(sw*4),pad=.75/(sh*2),x=k%4*.25,y=(1-Math.floor(k/4))*.5;
  const r={x:x+eps,y:y+pad,w:.25-2*eps,h:.50-2*pad};layout.set(f,r);return r;
 }
 const trunk=pineStudyScaffold(group,finish,STUDY.x,STUDY.z,STUDY.height,STUDY.index);
 // Drawings are anchored as individual boughs, offset in world depth.
 // The lower plane on each major bough is fixed and prevents paper-thin
 // overhead views. Both the largest pads and the small terminal sprays
 // follow the original scaffold footprint.
 for(const node of trunk.clusters){
  const n=points.length,pigment=new Color(n%3===0?'#e4e6d3':n%3===1?'#f4efd6':'#efeedc');
  const mat=new MeshBasicMaterial({color:pigment.clone(),toneMapped:false,alphaTest:.29,side:DoubleSide});
  const under=mat.clone();
  const w=(node.terminal?node.rx*1.74+node.rz*.37:node.rx*2.88+node.rz*.54)*trunk.scale;
  const h=(node.terminal?node.ry*.73+.37:node.ry*1.01+.72)*trunk.scale;
  const front=new Mesh(surface(w,h),mat);front.position.copy(node.p);front.receiveShadow=true;group.add(front);
  const bottom=new Mesh(surface(w*.88,h*.94),under);bottom.position.copy(node.p).add(new Vector3(0,-h*.19,0));
  bottom.rotation.order='YXZ';bottom.rotation.set(-1.25,n*.26,-.10*Math.sin(n));bottom.receiveShadow=true;group.add(bottom);
  points.push({front,bottom,mat,under,pigment,n,uvFront:front.geometry.attributes.uv.array.slice(),uvBottom:bottom.geometry.attributes.uv.array.slice(),frame:-1});
 }
 const ready=Promise.all([0,1].map(n=>loader.loadAsync('./textures/pine-trial-v1/needles-'+n+'.webp').then(t=>{
  t.colorSpace=SRGBColorSpace;t.anisotropy=4;tex[n]=t;
 }))).then(()=>true).catch(()=>false);
 function paint(mesh,stored,r){
  const a=mesh.geometry.attributes.uv;
  for(let i=0;i<a.count;i++)a.setXY(i,r.x+stored[i*2]*r.w,r.y+stored[i*2+1]*r.h);
  a.needsUpdate=true;
 }
 let last=-1;
 function tick(camera){
  if(!group.visible||!tex[1]||!tex[0])return;
  const x=camera.position.x,z=camera.position.z,az=Math.atan2(x-STUDY.x,z-STUDY.z);
  const direction=pineView(az,last);last=direction;root.dataset.pineAngle=String(direction);
  for(const a of points){
   const b=a.front.position,dx=x-b.x,dz=z-b.z,r=Math.hypot(dx,dz);
   const p=Math.atan2(camera.position.y-b.y,Math.max(.7,r));
   a.front.rotation.order='YXZ';
   a.front.rotation.set(-Math.max(-.49,Math.min(.49,p))+.05*Math.sin(a.n),Math.atan2(dx,dz),.07*Math.sin(a.n*1.83));
   // Match the guard illustrations: courtyard colour and lamp/shade come
   // from the same world field, without lighting the painted needles twice.
   const k=finish.tone(b.x,b.z);
   a.mat.color.setRGB(a.pigment.r*k[0],a.pigment.g*k[1],a.pigment.b*k[2]);
   a.under.color.copy(a.mat.color).multiplyScalar(.82);
   const f=(direction+(a.n%5)*3)%16;
   if(a.frame===f)continue;
   if(!a.mat.map){a.mat.needsUpdate=true;a.under.needsUpdate=true;}
   a.mat.map=a.under.map=tex[f>>3];const r0=coord(f);
   paint(a.front,a.uvFront,r0);paint(a.bottom,a.uvBottom,r0);
   a.frame=f;
  }
 }
 return {group,ready,tick,layers:points.length,terminals:trunk.terminals};
}
