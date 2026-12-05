"""Build source variants for the complete, save-safe Imperial Garden walk."""
from pathlib import Path
from runpy import run_path
run_path('tools/build-garden-variety.py')
w=Path('corridor')
r=(w/'grounds-render-v1.mjs').read_text()
a='const {x,z,a,b,w,pavilion,carved:etched,L,trimStart,trimEnd}=trimGallery(source,cornerKits);'
assert a in r
r=r.replace(a,a+"\n  if(pavilion&&Math.abs(z+338.5)<.01&&Math.abs(x-180)<.15)continue;")
a="   pondFx.push(addGardenPondLife(scene,{x,z,rx,rz,y:-.18,clusters:[[-rx*.65,-rz*.54,.76,0],[rx*.48,rz*.50,.69,1]],lanes:[[0,0,rx*.57,rz*.58,.68,0,.00063]]},waterMap,{lit:false}));"
assert a in r
r=r.replace(a,"""   const garden=id==='imperial-garden:pond';
   const clusters=garden?
     [[-25,12.9,1.22,'#cd809b'],[-22,13.8,1.40,'#d491aa'],[-21,12.3,1.33,'#f1ddb1'],
      [-6.4,14.4,1.28,'#cc8298'],[8.3,13.65,1.33,'#d497aa'],[12.4,13.9,1.18,'#e1aeae'],
      [25,10,1.18,'#d48797'],[25.9,12.4,1.38,'#efd2c0'],[-26,-8,1.30,'#d28ba5'],
      [-22.4,-12.1,1.44,'#e0adae'],[-9.8,-13.6,1.29,'#c77396'],
      [7.6,-14,1.48,'#dea4ac'],[21.2,-11.8,1.33,'#ebdcb1'],[26,-9.6,1.42,'#d98a9e']]:
     [[-rx*.65,-rz*.54,.76,0],[rx*.48,rz*.50,.69,1]];
   const lanes=garden?
      [[-19,10.6,7.8,2.0,1.36,0,.00062],[-17,10,6.6,2.5,1.2,1.9,.00068],
       [15,-10,8.0,3.8,1.48,.5,.00059],[22,9.3,4.6,3.1,1.30,1.2,.00052]]:[[0,0,rx*.57,rz*.58,.68,0,.00063]];
   pondFx.push(addGardenPondLife(scene,{x,z,rx,rz,y:-.18,clusters,lanes},waterMap,{lit:false}));""")
(w/'grounds-render-garden-study.mjs').write_text(r)
p=w/'walk-garden-variety.mjs'
s=p.read_text()
def sub(a,b):
 global s
 assert a in s,a[:96]
 s=s.replace(a,b,1)
sub("import {makeGardenVariety,GARDEN_STATIONS} from './garden-variety-v1.mjs';","import {makeGardenVariety,GARDEN_STATIONS,GARDEN_PLANTS} from './garden-variety-v1.mjs';")
sub("import {renderGrounds} from './grounds-render-v1.mjs';", "import {renderGrounds} from './grounds-render-garden-study.mjs';\nimport {composeImperialGarden,gardenClear} from './imperial-garden-finish-v1.mjs';\nimport {inImperialGarden} from './imperial-garden-plan-v1.mjs';")
sub(" const finishPhase=finishPreview&&['day','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):'day';"," const finishPhase=['day','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):'day';")
sub(" let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:0;"," const areaViews={entry:10,flowers:11,bridge:12,gazebo:13,rocks:14,moon:15,pavilion:16,north:17};\n let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:areaViews[entryView]??10;")
sub("  if(!botany.clear(x,z))return false;","  if(!botany.clear(x,z)||!gardenClear(x,z))return false;")
sub("  if(!onWall&&!botany.clear(u,v))return false;","  if(!onWall&&(!botany.clear(u,v)||!gardenClear(u,v)))return false;")
sub(" function tree(x,z,i,height=null,cypress=false){"," function tree(x,z,i,height=null,cypress=false){\n  if(inImperialGarden(x,z))return;")
sub(" main.dataset.planting=JSON.stringify(planting.mount());"," const gardenFinish=composeImperialGarden({scene,block,box,cyl,surface,stone,wood,finish,streetLamp,galleryLamp,litDesktop,stand:GARDEN_PLANTS});\n main.dataset.gardenFinish=JSON.stringify(gardenFinish);\n main.dataset.planting=JSON.stringify(planting.mount());")
p.write_text(s)
