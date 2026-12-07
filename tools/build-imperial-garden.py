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
g=g.replace("const closedAt=index", "const configuredGardenTrees=['cining-garden','qianlong-garden','east-garden-court'].map(id=>courts.find(c=>c.id===id).b);\nconst closedAt=index",1)
g=g.replace("treeAt=index(trees.map(t=>", "treeAt=index(trees.filter(t=>!configuredGardenTrees.some(b=>contains(b,t.x,t.z))).map(t=>",1)
a='const closed=collisionWalls'
assert a in g
g=g.replace(a,"const studyGarden=(x,z)=>x>17&&x<227&&z> -388&&z< -289;\n"+a,1)
g=g.replace('rockeries.map(({x,z,r})=>rect(x-r*.65,z-r*.57,x+r*.65,z+r*.57))',
            'rockeries.filter(r=>!studyGarden(r.x,r.z)).map(({x,z,r})=>rect(x-r*.65,z-r*.57,x+r*.65,z+r*.57))')
g=g.replace('treeAt=index(trees.filter(t=>','treeAt=index(trees.filter(t=>!studyGarden(t.x,t.z)).filter(t=>')
(w/'grounds-garden-study.mjs').write_text(g)
geo=(w/'layout.mjs').read_text().replace("from './grounds-v1.mjs';","from './grounds-garden-study.mjs';")
(w/'layout-garden-study.mjs').write_text(geo)
r=(w/'grounds-render-v1.mjs').read_text()
r=r.replace("from './grounds-v1.mjs';","from './grounds-garden-study.mjs';")
r=r.replace('const sortedPaving=pavingRuns(paved,[...openHoles,...grounds.formal.paving]);',
            'const sortedPaving=pavingRuns(paved,[...openHoles,...grounds.formal.paving,grounds.courts.find(c=>c.id===\'imperial-garden\').b]);')
r=r.replace(" for(const [i,r] of grounds.rockeries.entries()){"," for(const [i,r] of grounds.rockeries.entries()){\n  if(r.x>17&&r.x<227&&r.z> -388&&r.z< -289)continue;")
r=r.replace(" for(const [i,t] of grounds.trees.entries()){"," for(const [i,t] of grounds.trees.entries()){\n  if(t.x>17&&t.x<227&&t.z> -388&&t.z< -289)continue;")
r=r.replace(" for(const [i,t] of grounds.trees.entries()){"," for(const [i,t] of grounds.trees.entries()){\n  if(revisedGardens.some(({b})=>t.x>b.x0&&t.x<b.x1&&t.z>b.z0&&t.z<b.z1))continue;")

r=r.replace(" tiles([sceneBox],[...grounds.reserves,...inWater],-.057,earth);",
 """ tiles([sceneBox],[...grounds.reserves,...inWater],-.057,earth);
 const revisedGardens=grounds.courts.filter(c=>['cining-garden','qianlong-garden','east-garden-court'].includes(c.id));
 tiles(revisedGardens.map(c=>c.b),[...inWater,...grounds.paths],-.012,grass);""",1)
a='const {x,z,a,b,w,pavilion,carved:etched,L,trimStart,trimEnd}=trimGallery(source,cornerKits);'
assert a in r
r=r.replace(a,a+"\n  if(pavilion&&Math.abs(z+338.5)<.01&&Math.abs(x-180)<.15)continue;")
a="   pondFx.push(addGardenPondLife(scene,{x,z,rx,rz,y:-.18,clusters:[[-rx*.65,-rz*.54,.76,0],[rx*.48,rz*.50,.69,1]],lanes:courtyardFish(rx,rz,id,!!a.span)},waterMap,{lit:false}));"
assert a in r
r="import {POND_WATER_Y,POND_FLOWERS,POND_FISH} from './imperial-pond-craft-v1.mjs';\nimport {pondBankFlowers} from './pond-fish-plan-v1.mjs';\n"+r
r=r.replace(a,"""   const decorated=id==='imperial-garden:pond';
   const clusters=decorated?POND_FLOWERS:pondBankFlowers(id,rx,rz);
   const lanes=decorated?POND_FISH:courtyardFish(rx,rz,id,!!a.span);
   pondFx.push(addGardenPondLife(scene,{x,z,rx,rz,y:decorated?POND_WATER_Y:-.18,clusters,lanes,decorated,bridgeGap:a.span&&[a.span.z0-z,a.span.z1-z]},waterMap,{lit:false}));""")
r=r.replace('   for(const [u,v,p,q] of [[b.x0,b.z0,b.x1,b.z0]', '   if(!decorated)for(const [u,v,p,q] of [[b.x0,b.z0,b.x1,b.z0]',1)
r=r.replace('  box(x,-.17,z,w,.36,d,foot);tiles([b],[],.023,paving);','  box(x,-.17,z,w,.36,d,foot);tiles([b],[],.023,paving);\n  if(id===\'imperial-garden:pond:bridge\')continue;',1)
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
sub(" const finishPhase=finishPreview&&['day','dawn','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):wantsEscort?'dusk':artDaylight(storySaved)??'day';"," const finishPhase=['day','dawn','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):wantsEscort?'dusk':artDaylight(storySaved)??'day';")
sub(" let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:0;"," const areaViews={entry:10,flowers:11,bridge:12,gazebo:13,rocks:14,moon:15,pavilion:16,north:17,maple:18,plum:19,summer:20,junction:21,stone:22,westwall:23,northwall:24,eastwall:25,southwall:26,slabs:27,setts:28,gravel:29,forms:30,hosta:33,iris:34};\n let botanyStation=entryView==='ginkgo'?3:entryView==='grove'?4:areaViews[entryView]??10;")
sub("  if(!botany.clear(x,z))return false;","  if(!botany.clear(x,z)||!gardenClear(x,z))return false;")
sub("  if(!onWall&&!botany.clear(u,v))return false;","  if(!onWall&&(!botany.clear(u,v)||!gardenClear(u,v)))return false;")
sub(" function tree(x,z,i,height=null,cypress=false){"," function tree(x,z,i,height=null,cypress=false){\n  if(inImperialGarden(x,z))return;")
sub(" main.dataset.planting=JSON.stringify(planting.mount());"," const gardenFinish=composeImperialGarden({scene,block,box,cyl,surface,stone,wood,finish,streetLamp,galleryLamp,litDesktop,stand:GARDEN_PLANTS,phase:finishPhase});\n main.dataset.gardenFinish=JSON.stringify(gardenFinish);\n main.dataset.planting=JSON.stringify(planting.mount());")
p.write_text(s)
