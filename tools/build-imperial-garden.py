"""Build source variants for the complete, save-safe Imperial Garden walk."""
from pathlib import Path
from runpy import run_path
run_path('tools/build-garden-variety.py')
w=Path('corridor')
f=(w/'palace-finish-v1.mjs').read_text()
a="day:{sky:['#8e9db0','#b1b8bd','#d3c5ae','#a19588','#686878'],fog:'#adb0b3'"
assert a in f
f=f.replace(a,"day:{sky:['#6b9db6','#94b6c8','#c5d3d5','#acb4a9','#77828a'],fog:'#aab9bd'",1)
(w/'palace-finish-garden-study.mjs').write_text(f)
g=(w/'grounds-v1.mjs').read_text()
a='const closed=collisionWalls'
assert a in g
g=g.replace(a,"const studyGarden=(x,z)=>x>17&&x<227&&z> -388&&z< -289;\n"+a,1)
g=g.replace('rockeries.map(({x,z,r})=>rect(x-r*.65,z-r*.57,x+r*.65,z+r*.57))',
            'rockeries.filter(r=>!studyGarden(r.x,r.z)).map(({x,z,r})=>rect(x-r*.65,z-r*.57,x+r*.65,z+r*.57))')
g=g.replace('treeAt=index(trees.map(t=>','treeAt=index(trees.filter(t=>!studyGarden(t.x,t.z)).map(t=>')
(w/'grounds-garden-study.mjs').write_text(g)
geo=(w/'layout.mjs').read_text().replace("from './grounds-v1.mjs';","from './grounds-garden-study.mjs';")
(w/'layout-garden-study.mjs').write_text(geo)
r=(w/'grounds-render-v1.mjs').read_text()
r=r.replace("from './grounds-v1.mjs';","from './grounds-garden-study.mjs';")
r=r.replace('const sortedPaving=pavingRuns(paved,[...openHoles,...grounds.formal.paving]);',
            'const sortedPaving=pavingRuns(paved,[...openHoles,...grounds.formal.paving,grounds.courts.find(c=>c.id===\'imperial-garden\').b]);')
r=r.replace(" for(const [i,r] of grounds.rockeries.entries()){"," for(const [i,r] of grounds.rockeries.entries()){\n  if(r.x>17&&r.x<227&&r.z> -388&&r.z< -289)continue;")
r=r.replace(" for(const [i,t] of grounds.trees.entries()){"," for(const [i,t] of grounds.trees.entries()){\n  if(t.x>17&&t.x<227&&t.z> -388&&t.z< -289)continue;")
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
sub("from './layout.mjs';","from './layout-garden-study.mjs';")
sub("from './palace-finish-v1.mjs';","from './palace-finish-garden-study.mjs';")
sub("import {grounds,groundsAt,sceneBox} from './grounds-v1.mjs';","import {grounds,groundsAt,sceneBox} from './grounds-garden-study.mjs';")
sub("   planting.record('grass',x,z,.60+.61*seed(h+386),h);","   if(!inImperialGarden(x,z))planting.record('grass',x,z,.60+.61*seed(h+386),h);")
sub("  if(i%3===0&&w>2.65&&d>3.1)","  if(i%3===0&&w>2.65&&d>3.1&&!inImperialGarden(r.x0+w*.17,r.z0+d*.75))")
sub("import {makeGardenVariety,GARDEN_STATIONS} from './garden-variety-v1.mjs';","import {makeGardenVariety,GARDEN_STATIONS,GARDEN_PLANTS} from './garden-variety-v1.mjs';")
sub("import {renderGrounds} from './grounds-render-v1.mjs';", "import {renderGrounds} from './grounds-render-garden-study.mjs';\nimport {composeImperialGarden,gardenClear} from './imperial-garden-finish-v1.mjs';\nimport {inImperialGarden} from './imperial-garden-plan-v1.mjs';")
sub(" const finishPhase=finishPreview&&['day','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):'day';"," const finishPhase=['day','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):'day';")
sub(" let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:0;"," const areaViews={entry:10,flowers:11,bridge:12,gazebo:13,rocks:14,moon:15,pavilion:16,north:17,maple:18,plum:19,summer:20,junction:21,stone:22,westwall:23,northwall:24,eastwall:25,southwall:26,slabs:27,setts:28,gravel:29,forms:30,hosta:33,iris:34};\n let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:areaViews[entryView]??10;")
sub("  if(!botany.clear(x,z))return false;","  if(!botany.clear(x,z)||!gardenClear(x,z))return false;")
sub("  if(!onWall&&!botany.clear(u,v))return false;","  if(!onWall&&(!botany.clear(u,v)||!gardenClear(u,v)))return false;")
sub(" function tree(x,z,i,height=null,cypress=false){"," function tree(x,z,i,height=null,cypress=false){\n  if(inImperialGarden(x,z))return;")
sub(" main.dataset.planting=JSON.stringify(planting.mount());"," const gardenFinish=composeImperialGarden({scene,block,box,cyl,surface,stone,wood,finish,streetLamp,galleryLamp,litDesktop,stand:GARDEN_PLANTS,phase:finishPhase});\n main.dataset.gardenFinish=JSON.stringify(gardenFinish);\n main.dataset.planting=JSON.stringify(planting.mount());")
p.write_text(s)
