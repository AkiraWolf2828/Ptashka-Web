"""Generate untracked source entry points for the isolated courtyard test."""
from pathlib import Path
w=Path('corridor')
p=(w/'planting-v1.mjs').read_text()
p+="""
export function pineStudyScaffold(root,finish,x,z,height,index){
 const form=Math.abs(index|0)%4,seed=form*127+13;
 const key=index*733+Math.round(x*23+z*43),scale=height/4.27;
 const color=new MeshStandardMaterial({map:barkTexture(),vertexColors:true,roughness:.96});
 finish.register('plain',[color]);
 const [g]=pineMesh(seed,true),stem=new InstancedMesh(g,color,1),t=new Object3D();
 t.position.set(x,-.055,z);t.rotation.set(0,hash(key)*TAU,0);
 t.scale.set(scale*(.88+.20*hash(key+18)),scale,scale*(.86+.21*hash(key+61)));t.updateMatrix();
 stem.setMatrixAt(0,t.matrix);stem.instanceMatrix.needsUpdate=true;stem.computeBoundingSphere();
 stem.castShadow=true;stem.receiveShadow=true;root.add(stem);
 const design=planPine(seed);
 // Retain the original crowns at their anchors and fill every structural
 // branch tip. This includes the secondary forks that the old odd-only
 // sampling skipped. Nothing is added at the trunk and root shoulders.
 const crowns=design.caps.filter((a,i)=>i%4===1||i%4===3||i===36)
   .map(a=>({...a,p:a.p.clone(),terminal:false}));
 const tips=design.arms.map(a=>{
   const main=a.pts.length===4,p=a.pts.at(-1),direction=p.clone().sub(a.pts.at(-2)).normalize();
   return {p:p.clone().addScaledVector(direction,.035).add(V(0,.044,0)),
    tip:p.clone(),rx:main?.48:.35,ry:main?.25:.19,rz:main?.42:.31,terminal:true};
 });
 const clusters=[...crowns,...tips].map(a=>({...a,p:a.p.applyMatrix4(t.matrix),tip:a.tip?.applyMatrix4(t.matrix)}));
 return {clusters,scale,terminals:tips.length};
}
"""
(w/'planting-study-core.mjs').write_text(p)
s=(w/'walk.mjs').read_text()
def sub(a,b):
 global s
 assert a in s,a[:96]
 s=s.replace(a,b,1)
sub("import {makePalacePlanting} from './planting-v1.mjs';","import {makePalacePlanting} from './planting-study-core.mjs';\nimport {makeLayeredPine,STUDY} from './pine-trial-layer-v1.mjs';")
sub(" BoxGeometry,CylinderGeometry"," BoxGeometry,CylinderGeometry") # required Three build shape
a=" const items=[];const independent=[],planting=makePalacePlanting(scene,finish,litDesktop);"
b=a+"""
 const priorPine=new Group();scene.add(priorPine);
 const priorPlant=makePalacePlanting(priorPine,finish,litDesktop);
 priorPlant.record('pine',STUDY.x,STUDY.z,STUDY.height,STUDY.index);priorPlant.mount();
 const pineStudy=makeLayeredPine(scene,finish,main);
 const orbitButton=$('pine-orbit'),compareButton=$('pine-compare'),studyHelp=$('pine-status');
 let newPine=false,orbit=null;
 function switchPine(newMode){
  newPine=newMode;pineStudy.group.visible=newMode;priorPine.visible=!newMode;
  main.dataset.pineMode=newMode?'layered':'spatial';
  compareButton.textContent=newMode?'Сравнить со старой':'Вернуть рисованную';
  compareButton.setAttribute('aria-pressed',String(newMode));
  if(litDesktop)renderer.shadowMap.needsUpdate=true;
 }
 pineStudy.ready.then(ok=>{
  main.dataset.pineTrial=ok?'ready':'fallback';
  main.dataset.pineLayers=String(pineStudy.layers);
  main.dataset.pineTips=String(pineStudy.terminals);
  if(ok){compareButton.disabled=false;switchPine(true);studyHelp.hidden=true;}
  else studyHelp.textContent='Рисованные слои не загрузились. Оставлена прежняя сосна.';
 });"""
sub(a,b)
sub("  plantedTreeKeys.add(key);planting.record(cypress?'cypress':'pine',x,z,height??3.72+(i%3)*.22,i);","  plantedTreeKeys.add(key);if(Math.hypot(x-STUDY.x,z-STUDY.z)>.03)planting.record(cypress?'cypress':'pine',x,z,height??3.72+(i%3)*.22,i);")
sub(" const patioPreview=plantingPreview||finishPreview||guardPreview||query.get('preview')==='patrol'||query.get('preview')==='ring'||query.get('preview')==='umen'||query.get('preview')==='ladies'||query.get('preview')==='service'||query.get('preview')==='carving'||query.get('preview')==='formal'||query.get('preview')==='palace';"," const patioPreview=true;")
a=" if(plantingPreview){x=247.34;z=-94.89;yaw=.819;pitch=.11;}"
sub(a,a+"""
 x=247.34;z=-94.89;yaw=.819;pitch=.11;upper=false;
 const endOrbit=()=>{
  orbit=null;camera.fov=main.clientWidth<main.clientHeight?74:61;camera.updateProjectionMatrix();
  orbitButton.textContent='Обойти сосну';orbitButton.setAttribute('aria-pressed','false');
 };
 orbitButton.onclick=()=>{
  hideInput();
  if(orbit){endOrbit();return;}
  if(Math.hypot(x-STUDY.x,z-STUDY.z)>12){x=247.34;z=-94.89;}
  orbit={start:performance.now(),angle:Math.atan2(x-STUDY.x,z-STUDY.z)};
  camera.fov=82;camera.updateProjectionMatrix();
  orbitButton.textContent='Остановить обзор';orbitButton.setAttribute('aria-pressed','true');
 };
 compareButton.onclick=()=>switchPine(!newPine);
 addEventListener('keydown',e=>{if(orbit&&(e.code==='Escape'||/^(Key[WASD]|Arrow)/.test(e.code)))endOrbit();});""")
sub("  if(!guide.open&&!traveling&&!window.PTPalaceMap?.isOpen){","""  if(orbit&&window.PTPalaceMap?.isOpen)endOrbit();
  if(orbit){
   const f=Math.min(1,(t-orbit.start)/11200),a=orbit.angle+f*2*Math.PI;
   let r=2.83;
   while(r>1.67&&!walkable(STUDY.x+Math.sin(a)*r,STUDY.z+Math.cos(a)*r,false))r-=.10;
   x=STUDY.x+Math.sin(a)*r;z=STUDY.z+Math.cos(a)*r;
   yaw=a;pitch=.16;upper=false;
   camera.position.set(x,SHIN_HE_EYE_HEIGHT+terrainElevation(x,z,false),z);
   camera.rotation.set(pitch,yaw,0,'YXZ');
   if(t>hintTime){hintTime=t+90;ui();markPosition();}
   if(f>=1)endOrbit();
  }else if(!guide.open&&!traveling&&!window.PTPalaceMap?.isOpen){""")
sub("  planting.tick(x,z,camera.far);","  planting.tick(x,z,camera.far);\n  if(priorPine.visible)priorPlant.tick(x,z,camera.far);")
sub("  palaceGuards.tick(finish.tone);","  palaceGuards.tick(finish.tone);pineStudy.tick(camera);")
(w/'walk-layered-trial.mjs').write_text(s)
