import {InstancedBufferAttribute,InstancedMesh,Object3D,DynamicDrawUsage,Color} from 'three';

// All branch cards in an atlas share one draw per material and depth layer.
// The phase frame and coloring are per card, never baked into the shared map.
export function makeGardenCrownBatches(owner,makeGeometry,makeMaterial){
 const batches=new Map(),obj=new Object3D(),color=new Color();
 function begin(){for(const b of batches.values())b.rows.length=0;}
 function add(kind,q,texture,c,sky,n,a0,p,lower=false){
  const key=kind+':'+q.page+(lower?':lower':':upper');
  if(!batches.has(key))batches.set(key,{kind,texture,lower,m:null,rows:[],cap:0});
  batches.get(key).rows.push({q,c,sky,n,a0,p});
 }
 function fill(){
  let count=0,calls=0;
  for(const b of batches.values()){
   const len=b.rows.length;
   if(!len){if(b.m)b.m.visible=false;continue;}
   if(len>b.cap){
    if(b.m){b.m.removeFromParent();b.m.dispose();b.m.geometry.dispose();}
    b.cap=2**Math.ceil(Math.log2(Math.max(24,len)));
    const g=makeGeometry(b.lower);g.setAttribute('gardenUv',new InstancedBufferAttribute(new Float32Array(b.cap*4),4).setUsage(DynamicDrawUsage));
    const m=makeMaterial(b.kind);m.map=b.texture;
    const old=m.onBeforeCompile,oldKey=m.customProgramCacheKey?.();
    m.onBeforeCompile=(shader,host)=>{
     old.call(m,shader,host);
     shader.vertexShader='attribute vec4 gardenUv;\n'+shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
     #ifdef USE_MAP
      vMapUv=gardenUv.xy+vMapUv*gardenUv.zw;
     #endif
     `);
    };
    m.customProgramCacheKey=()=> 'branch-atlas:'+oldKey;
    if(b.material)b.material.dispose();
    b.material=m;b.m=new InstancedMesh(g,m,b.cap);b.m.frustumCulled=false;
    b.m.instanceMatrix.setUsage(DynamicDrawUsage);owner.add(b.m);
   }
   const mesh=b.m,uv=mesh.geometry.attributes.gardenUv;
   mesh.count=len;mesh.visible=true;calls++;count+=len;
   for(let i=0;i<len;i++){
    const {q,c,sky,n,a0,p}=b.rows[i];
    obj.position.copy(n.p);obj.rotation.order='YXZ';
    if(b.lower){
     obj.position.y-=n.h*.22;
     obj.rotation.set(-1.06,((n.i*3+n.seed)%19)*.36,.06*Math.sin(n.i));
     obj.scale.set(n.w*.74,n.h*.85,n.h*.85);
    }else{
     obj.rotation.set(-Math.max(-.42,Math.min(.42,p)),a0,.08*Math.sin(n.phase));
     obj.scale.set(n.w,n.h,n.h);
    }
    obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);
    color.setRGB(c.r*sky[0],c.g*sky[1],c.b*sky[2]);mesh.setColorAt(i,color);
    uv.setXYZW(i,q.x,q.y,q.w,q.h);
   }
   mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;uv.needsUpdate=true;
  }
  return {count,calls};
 }
 function hide(){for(const b of batches.values())if(b.m)b.m.visible=false;}
 return {begin,add,fill,hide};
}
