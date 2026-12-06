"""Generate the live district walk from the canonical walk and approved garden."""
from pathlib import Path
from runpy import run_path
run_path('tools/build-imperial-garden.py')
w=Path('corridor')
s=(w/'walk.mjs').read_text()
def sub(a,b):
 global s
 assert a in s,a[:96]
 s=s.replace(a,b,1)
sub("from './layout.mjs';","from './layout-garden-study.mjs';")
sub("import {grounds,groundsAt,sceneBox} from './grounds-v1.mjs';","import {grounds,groundsAt,sceneBox} from './grounds-garden-study.mjs';")
sub("import {renderGrounds} from './grounds-render-v1.mjs';","""import {renderGrounds} from './grounds-render-garden-study.mjs';
import {GARDEN_BOUNDS,inImperialGarden} from './imperial-garden-plan-v1.mjs';
import {gardenTreeClear} from './garden-specimens-v1.mjs';
import {gardenClear} from './garden-clear-v1.mjs';
import {makeSectorStream} from './sector-stream-v1.mjs';
import {GARDEN_DRAW_CAP,courtyardGreenClear,inCourtyardGarden} from './side-garden-botany-v1.mjs';
import {addCourtyardGardens} from './side-garden-render-v1.mjs';
import {addStoneNook} from './side-garden-stone-nook-v1.mjs';
import {outerGardenClear,onOuterGardenWalk} from './outer-gardens-v1.mjs';
import {addOuterGardens} from './outer-garden-render-v1.mjs';
import {addPalaceGardenBlooms} from './palace-garden-bloom-v1.mjs';
import {addCourtIslands} from './court-islands-render-v1.mjs';
import {ladyHallSightClear} from './hall-fronts-v1.mjs';
import {courtIslandClear} from './court-islands-v1.mjs';
import {makePalaceStaff} from './palace-staff-v1.mjs';
const streamGardenClear=(x,z)=>gardenTreeClear(x,z)&&gardenClear(x,z)&&courtyardGreenClear(x,z)&&outerGardenClear(x,z)&&courtIslandClear(x,z)&&ladyHallSightClear(x,z);""")
sub("import {destinations,walkingSpeed} from './fast-travel-v1.mjs';","import {destinations,walkingSpeed} from './fast-travel-stream.mjs';")
for k,v in [('grounds-v1','grounds-garden-study'),('layout','layout-garden-study')]:
 f=(w/'fast-travel-v1.mjs').read_text() if k=='grounds-v1' else f
 f=f.replace(f"from './{k}.mjs';",f"from './{v}.mjs';")
f=f.replace(" 'north-gate':[162,-414,0]", " 'imperial-garden':[162,-296.8,-.018],\n 'north-gate':[162,-414,0]",1)
(w/'fast-travel-stream.mjs').write_text(f)
sub(" const items=[];const independent=[],planting=makePalacePlanting(scene,finish,litDesktop);"," const stream=makeSectorStream(main);\n const items=[];const independent=[],planting=makePalacePlanting(scene,finish,litDesktop,stream);")
sub(" function travelClear(x,z){"," function travelClear(x,z){\n  if(!streamGardenClear(x,z))return false;")
sub(" palaceGuards.mount();",""" palaceGuards.mount();
 const palaceStaff=makePalaceStaff(scene,camera,main,{walkable,guardClear,groundClear:(x,z)=>streamGardenClear(x,z)&&movedStreetLampClear(x,z,false),
  terrain:terrainElevation,doors:()=>routeDoors.map(d=>d.gate),reduced});
 palaceStaff.mount();""")
sub(" const fit=()=>{",""" let renderScale=1,frames=0,totalFrameTime=0,nextScaleCheck=0;
 const fit=()=>{""")
sub("Math.min(devicePixelRatio,w<h?1.50:1.55)","Math.min(devicePixelRatio,w<h?1.50:1.55)*renderScale")
sub("  const dt=last?Math.min((t-last)/1000,.12):0;last=t;","""  const frameTime=last?t-last:0,dt=last?Math.min(frameTime/1000,.12):0;last=t;
  if(frameTime>0&&frameTime<500&&!traveling&&gardenDistance(x,z)<74){frames++;totalFrameTime+=frameTime;}
  if(t>nextScaleCheck){
   if(frames>=3){
    const avg=totalFrameTime/frames;
    const target=avg>29?Math.max(.69,renderScale*.90):avg<18.5?Math.min(1,renderScale+.05):renderScale;
    if(Math.abs(target-renderScale)>.015){renderScale=target;fit();}
   }
   main.dataset.renderScale=renderScale.toFixed(2);frames=0;totalFrameTime=0;nextScaleCheck=t+1800;
  }""")

sub("""   const mesh=new InstancedMesh(boxG,batch.mat,batch.parts.length);
   for(const p of batch.parts)mesh.setMatrixAt(p.i,p.node.matrixWorld);
   mesh.receiveShadow=litDesktop;mesh.instanceMatrix.needsUpdate=true;
   mesh.computeBoundingSphere();mesh.boundingSphere.radius+=1.55;
   batch.mesh=mesh;scene.add(mesh);""","""   const b={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity};
   for(const p of batch.parts){const e=p.node.matrixWorld.elements;b.x0=Math.min(e[12]-2,b.x0);b.x1=Math.max(e[12]+2,b.x1);b.z0=Math.min(e[14]-2,b.z0);b.z1=Math.max(e[14]+2,b.z1);}
   stream.add(b,()=>{
    const mesh=new InstancedMesh(boxG,batch.mat,batch.parts.length);
    for(const p of batch.parts)mesh.setMatrixAt(p.i,p.node.matrixWorld);
    mesh.receiveShadow=litDesktop;mesh.instanceMatrix.needsUpdate=true;
    mesh.computeBoundingSphere();mesh.boundingSphere.radius+=1.55;
    batch.mesh=mesh;scene.add(mesh);
    return ()=>{mesh.removeFromParent();mesh.dispose();batch.mesh=null;};
   });""")
sub("of d.parts){batch.mesh.setMatrixAt","of d.parts){if(!batch.mesh)continue;batch.mesh.setMatrixAt")

sub(" const fullPondLife=renderGrounds({",""" // Keep water decoration tied to the district instead of creating every
 // koi and lily cluster at the south entrance on a cold start.
 function streamPond(owner,b,waterMap,options){
  let group=null,animate=null;
  stream.add({x0:b.x-b.rx,x1:b.x+b.rx,z0:b.z-b.rz,z1:b.z+b.rz},()=>{
   if(!group){group=new Group();animate=addGardenPondLife(group,b,waterMap,options);}
   owner.add(group);animate(null,b.x,b.z);
   return ()=>group.removeFromParent();
  });
  return (time,x,z)=>{if(group?.parent)animate(time,x,z);};
 }
 const fullPondLife=renderGrounds({""")
sub("scene,addGardenPondLife,fullTrees,rockShape,finish,planting});","scene,addGardenPondLife:streamPond,fullTrees,rockShape,finish,planting,stream});")

# Existing water art, fish and lily animation use the same local scheduler.
sub(" const gardenPondLife=addGardenPondLife(scene,{"," const gardenPondLife=streamPond(scene,{")
sub(" const eastPondLife=addGardenPondLife(scene,{"," const eastPondLife=streamPond(scene,{")
sub(" if(fullArea&&camera.far!==170){camera.far=170;"," const outdoorDraw=litDesktop?GARDEN_DRAW_CAP.desktop:GARDEN_DRAW_CAP.phone;\n  if(fullArea&&camera.far!==outdoorDraw){camera.far=outdoorDraw;")
sub(" main.dataset.treeMode='fixed-3d';"," main.dataset.treeMode='fixed-3d';\n const courtyardBotany=addCourtyardGardens(scene,finish,litDesktop,stream,main);\n addStoneNook(scene,finish,litDesktop,stream,surface,stone,main);\n const outerGardens=addOuterGardens(scene,finish,litDesktop,stream,main,stone);\n const landBlooms=addPalaceGardenBlooms(scene,finish,litDesktop,stream,main);\n const courtIslands=addCourtIslands(scene,finish,litDesktop,stream,main);")

sub(" function tree(x,z,i,height=null,cypress=false){"," function tree(x,z,i,height=null,cypress=false){\n  if(inImperialGarden(x,z))return;")
sub("   planting.record('grass',x,z,.60+.61*seed(h+386),h);","   if(!inImperialGarden(x,z)&&!inCourtyardGarden(x,z)&&!onOuterGardenWalk(x,z))planting.record('grass',x,z,.60+.61*seed(h+386),h);")
sub("  if(i%3===0&&w>2.65&&d>3.1)","  if(i%3===0&&w>2.65&&d>3.1&&!inImperialGarden(r.x0+w*.17,r.z0+d*.75)&&!inCourtyardGarden(r.x0+w*.17,r.z0+d*.75))")
sub(" const buckets=new Map();\n for(let j=0;j<items.length;j++){\n  const it=items[j];\n  it.newGround=j>=legacyItemCount;",""" function streamBlocks(rows,legacy=0){
 const buckets=new Map();
 for(let j=0;j<rows.length;j++){
  const it=rows[j];
  it.newGround=j>=legacy;""")
sub("""  const m=new InstancedMesh(bucket[0].g,bucket[0].m,bucket.length);
  bucket.forEach((v,i)=>{temp.position.set(v.x,v.y,v.z);temp.rotation.set(v.rx,v.rot,v.rz,bucket[0].newGround?'YXZ':'XYZ');temp.scale.set(v.w,v.h,v.d);temp.updateMatrix();m.setMatrixAt(i,temp.matrix);});
  m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();scene.add(m);
  if(litDesktop){m.castShadow=m.material!==courtFloor&&m.material!==under&&m.material!==pavingMat;m.receiveShadow=true;}
 }
 mountDoorBatches();""","""  const b={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity};
  for(const v of bucket){
   const e=Math.hypot(v.w,v.h,v.d)*.72;
   b.x0=Math.min(b.x0,v.x-e);b.x1=Math.max(b.x1,v.x+e);
   b.z0=Math.min(b.z0,v.z-e);b.z1=Math.max(b.z1,v.z+e);
  }
  stream.add(b,()=>{
   const m=new InstancedMesh(bucket[0].g,bucket[0].m,bucket.length);
   bucket.forEach((v,i)=>{temp.position.set(v.x,v.y,v.z);temp.rotation.set(v.rx,v.rot,v.rz,bucket[0].newGround?'YXZ':'XYZ');temp.scale.set(v.w,v.h,v.d);temp.updateMatrix();m.setMatrixAt(i,temp.matrix);});
   m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();scene.add(m);
   if(litDesktop){m.castShadow=m.material!==courtFloor&&m.material!==under&&m.material!==pavingMat;m.receiveShadow=true;renderer.shadowMap.needsUpdate=true;}
   return ()=>{m.removeFromParent();m.dispose();};
  });
 }
 }
 streamBlocks(items.splice(0),legacyItemCount);
 mountDoorBatches();
 let gardenTask=null,liveGarden=null,gardenAttempted=false;
 const gardenDistance=(u,v)=>Math.hypot(Math.max(GARDEN_BOUNDS.x0-u,0,u-GARDEN_BOUNDS.x1),Math.max(GARDEN_BOUNDS.z0-v,0,v-GARDEN_BOUNDS.z1));
 function approachGarden(u,v){
  if(gardenDistance(u,v)>113)return null;
  if(gardenAttempted)return gardenTask;
  gardenAttempted=true;
  main.dataset.gardenStream='loading';
  gardenTask=import('./garden-live-v1.mjs').then(({mountLiveGarden})=>{
   liveGarden=mountLiveGarden(scene,finish,main,{block,box,cyl,surface,stone,wood,streetLamp,galleryLamp,litDesktop,phase:finishPhase,stream});
   streamBlocks(items.splice(0));
   finish.refresh();
   main.dataset.gardenStream='mounted';
   return liveGarden.ready;
  }).then(ok=>{main.dataset.gardenStream=ok?'ready':'fallback';return ok;},err=>{
   main.dataset.gardenStream='fallback';console.warn('Сад: детали не загрузились.',err);return false;
  });
  return gardenTask;
 }""")
sub(" if(!patioPreview&&query.get('start')==='umen'){x=162;z=514;yaw=0;}"," if(!patioPreview&&query.get('start')==='umen'){x=162;z=514;yaw=0;}")
sub(" let walkClaimed=false,nextSave=0,snapshot='';",""" // A previously saved spot can be occupied by one of the new rocks or trunks.
 if((!upper&&!streamGardenClear(x,z))||!movedStreetLampClear(x,z,upper)){
  outer:for(const d of [.35,.6,1,1.5,2.4,3.8,5.8,8.5])for(let i=0;i<24;i++){
   const a=i*Math.PI/12,u=x+d*Math.cos(a),v=z+d*Math.sin(a);
   if(walkable(u,v,upper)&&(!upper?streamGardenClear(u,v):true)&&guardClear(u,v,upper)&&movedStreetLampClear(u,v,upper)){x=u;z=v;break outer;}
  }
 }
 let walkClaimed=false,nextSave=0,snapshot='';""")
sub("  if(!guardClear(u,v,onWall))return false;","  if(!guardClear(u,v,onWall)||(!onWall&&!streamGardenClear(u,v))||!movedStreetLampClear(u,v,onWall))return false;")
sub("    if(!reduced)await new Promise(r=>setTimeout(r,150));","""    const prep=approachGarden(jump.x,jump.z);
    const fade=reduced?Promise.resolve():new Promise(r=>setTimeout(r,150));
    if(prep)await Promise.all([fade,Promise.race([prep,new Promise(r=>setTimeout(r,1600))])]);else await fade;""")
sub("    tickRouteDoors(x,z,0,true);ui();markPosition();storeWalk(true);","    tickRouteDoors(x,z,0,true);ui();stream.update(x,z,camera.far,47);markPosition();storeWalk(true);")
sub("travelClear,upper,guardClear);","travelClear,upper,(u,v,onWall,fromX,fromZ,fromLayer)=>guardClear(u,v,onWall,fromX,fromZ,fromLayer)&&palaceStaff.clear(u,v,onWall,fromX,fromZ)&&movedStreetLampClear(u,v,onWall,fromX,fromZ));")
sub("  planting.tick(x,z,camera.far);","""  approachGarden(x,z);
  stream.update(x,z,camera.far);
  planting.tick(x,z,camera.far);
  courtyardBotany(x,z,t);
  outerGardens(x,z,t);
  landBlooms(x,z,t);
  courtIslands(x,z,t);
  palaceStaff.tick(x,z,dt,t,finish.tone);
  if(liveGarden){if(gardenDistance(x,z)<74)liveGarden.tick(camera);else liveGarden.pause();}""")
sub("  for(const [mesh,phase,halo] of independent){","  for(const [mesh,phase,halo] of independent){\n   if(Math.hypot(mesh.position.x-x,mesh.position.z-z)>26)continue;")
sub("  renderer.render(scene,camera);","""  renderer.render(scene,camera);
  if(t>=nextMeter){nextMeter=t+1000;main.dataset.renderCalls=String(renderer.info.render.calls);}""")
sub(" // Stable coordinates are available"," let nextMeter=0;\n // Stable coordinates are available")
sub(" ui();requestAnimationFrame(frame);"," ui();approachGarden(x,z);stream.update(x,z,camera.far,43);requestAnimationFrame(frame);")
(w/'walk-stream.mjs').write_text(s)
