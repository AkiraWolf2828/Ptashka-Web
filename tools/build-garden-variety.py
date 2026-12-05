"""Generate the standalone native-courtyard garden preview entry points."""
from pathlib import Path
w=Path('corridor')
basis=(w/'planting-v1.mjs').read_text()
trial=(Path('tools')/'build-layered-pine.py').read_text()
a=trial.index('export function pineStudyScaffold')
b=trial.index('\n"""',a)
scaffold=trial[a:b].replace('root,finish,x,z,height,index){','root,finish,x,z,height,index,spread=1,formProfile=null){')
scaffold=scaffold.replace('const form=Math.abs(index|0)%4','const form=(Math.abs(index|0)+(formProfile?.[10]??0))%4')
scaffold=scaffold.replace('scale*(.88+.20*hash(key+18)),scale,scale*(.86+.21*hash(key+61))',
                          'spread*scale*(.88+.20*hash(key+18))*(formProfile?.[1]??1),scale*(formProfile?.[3]??1),spread*scale*(.86+.21*hash(key+61))*(formProfile?.[2]??1)')
(w/'planting-study-core.mjs').write_text(basis+'\n'+scaffold+'\n'+Path('tools/garden-structure.txt').read_text())
s=(w/'walk.mjs').read_text()
def sub(a,b):
 global s
 assert a in s,a[:96]
 s=s.replace(a,b,1)
sub("import {makePalacePlanting} from './planting-v1.mjs';","import {makePalacePlanting} from './planting-study-core.mjs';\nimport {makeGardenVariety,GARDEN_STATIONS} from './garden-variety-v1.mjs';")
sub(" const items=[];const independent=[],planting=makePalacePlanting(scene,finish,litDesktop);",""" const items=[];const independent=[],planting=makePalacePlanting(scene,finish,litDesktop);
 const botany=makeGardenVariety(scene,finish,main),nextBotany=$('garden-next'),botanyLabel=$('garden-plant');
 const entryView=new URLSearchParams(location.search).get('view');
 let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:0;
 botany.ready.then(ok=>{ $('garden-status').textContent=ok?GARDEN_STATIONS[botanyStation].label:'Рисованная зелень не загрузилась'; });""")
sub(" function travelClear(x,z){"," function travelClear(x,z){\n  if(!botany.clear(x,z))return false;")
sub(" const cleanLanding=(u,v,onWall)=>{"," const cleanLanding=(u,v,onWall)=>{\n  if(!onWall&&!botany.clear(u,v))return false;")
sub(" const patioPreview=plantingPreview||finishPreview||guardPreview||query.get('preview')==='patrol'||query.get('preview')==='ring'||query.get('preview')==='umen'||query.get('preview')==='ladies'||query.get('preview')==='service'||query.get('preview')==='carving'||query.get('preview')==='formal'||query.get('preview')==='palace';"," const patioPreview=true;")
a=' if(finishPreview){\n  const starts={'
assert a in s
# Assign the trial's own start after existing prototype cases and before save handling.
a=" if(!patioPreview&&query.get('start')==='umen'){x=162;z=514;yaw=0;}"
b=""" function gardenView(i){
  const q=GARDEN_STATIONS[i];x=q.x;z=q.z;yaw=q.yaw;pitch=q.pitch;upper=false;
  main.dataset.gardenStation=String(i);
  $('garden-status').textContent=q.label;
 }
 gardenView(botanyStation);
 nextBotany.onclick=()=>{
  hideInput();botanyStation=(botanyStation+1)%GARDEN_STATIONS.length;
  gardenView(botanyStation);tickRouteDoors(x,z,0,true);ui();
 };"""
sub(a,b)
sub("  planting.tick(x,z,camera.far);","  planting.tick(x,z,camera.far);botany.tick(camera);")
sub("  main.dataset.routeDoors=JSON.stringify(routeDoors.map(d=>[d.gate.id,+d.open.toFixed(3),d.guards.length,d.access]));","  main.dataset.routeDoors=JSON.stringify(routeDoors.map(d=>[d.gate.id,+d.open.toFixed(3),d.guards.length,d.access]));\n  const plant=botany.nearLabel(x,z);botanyLabel.textContent=plant||'';botanyLabel.hidden=!plant;")
(w/'walk-garden-variety.mjs').write_text(s)
