import {Color,DoubleSide,Group,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace,TextureLoader,Vector3} from 'three';
import {pineStudyScaffold,buildVarietyWood} from './planting-study-core.mjs';
import {GARDEN_PLANTS,gardenTreeClear,GARDEN_HIGH_CANOPY,highCanopyReport} from './garden-specimens-v1.mjs';
export {GARDEN_PLANTS};
import {attachGardenOrnament} from './garden-botanical-detail-v1.mjs';
import {initTreeForms,treeFormKey} from './garden-tree-forms-v1.mjs';
import {makeGardenCrownBatches} from './garden-crown-batches-v1.mjs';

export const GARDEN_STATIONS=Object.freeze([
 {label:'Сосна и китайская туя',x:84.65,z:-309.40,yaw:-.018,pitch:.085},
 {label:'Магнолии и цветущие яблони',x:96.35,z:-306.90,yaw:-.018,pitch:.070},
 {label:'Плакучая софора и бамбук',x:114.00,z:-308.32,yaw:.38,pitch:.092},
 {label:'Гинкго и цветущая яблоня',x:105.40,z:-305.15,yaw:-.016,pitch:.086},
 {label:'Новые посадки • сосна',x:153.8,z:-307.0,yaw:.883,pitch:.095},
 {label:'Новые посадки • китайская туя',x:155.5,z:-298.0,yaw:1.555,pitch:.115},
 {label:'Новые посадки • плакучая софора',x:176.8,z:-303.6,yaw:0,pitch:.105},
 {label:'Новые посадки • магнолия',x:198.0,z:-305.45,yaw:0,pitch:.092},
 {label:'Новые посадки • цветущая яблоня',x:192.3,z:-308.4,yaw:3.261,pitch:.092},
 {label:'Новые посадки • гинкго',x:202.5,z:-314.1,yaw:3.288,pitch:.12},
 {label:'Южный вход • аллея',x:162,z:-296.8,yaw:-.018,pitch:.031},
 {label:'Цветочный берег',x:97.4,z:-310.3,yaw:.03,pitch:.026},
 {label:'У воды • каменный мост',x:61.3,z:-338.5,yaw:-1.55,pitch:.017},
 {label:'Западный берег • беседка',x:53.0,z:-355.4,yaw:-2.68,pitch:.072},
 {label:'Каменный сад',x:94.5,z:-361.4,yaw:.812,pitch:.067},
 {label:'Открытая тропа в северной роще',x:119.2,z:-373.9,yaw:1.560,pitch:.038},
 {label:'Восточная аллея • павильон',x:174.1,z:-338.5,yaw:-1.55,pitch:.093},
 {label:'Северная роща',x:172,z:-382,yaw:-2.41,pitch:.062},
 {label:'Красный клён у дальней аллеи',x:180.8,z:-326.4,yaw:-1.55,pitch:.071},
 {label:'Цветущая слива в южном саду',x:191.95,z:-311.85,yaw:0,pitch:.068},
 {label:'Западные ворота • летняя беседка',x:52.55,z:-300.9,yaw:1.606,pitch:.057},
 {label:'Развилка у цветочного берега',x:97.22,z:-313.6,yaw:.006,pitch:-.140},
 {label:'Садовый камень у бамбука',x:126.06,z:-312.52,yaw:.695,pitch:-.245},
 {label:'Цветочная полянка у западной стены',x:31.6,z:-309.3,yaw:.908,pitch:-.155},
 {label:'Зелёный уголок у северной стены',x:126.3,z:-380.8,yaw:1.256,pitch:-.147},
 {label:'Клёны у восточной стены',x:217.9,z:-354.4,yaw:-.356,pitch:-.145},
 {label:'Полянка у южной стены',x:85.2,z:-297.05,yaw:1.765,pitch:-.16},
 {label:'Плиты у павильона',x:174.1,z:-338.5,yaw:-1.55,pitch:-.32},
 {label:'Каменная тропа у воды',x:97.22,z:-313.6,yaw:.006,pitch:-.34},
 {label:'Гравийная тропинка к беседке',x:44.75,z:-300.79,yaw:1.612,pitch:-.22},
 {label:'Сосна • ярусная крона',x:192.46,z:-353.8,yaw:0.000,pitch:.10},
 {label:'Сосна • высокая крона',x:178.87,z:-357.64,yaw:0.000,pitch:.115},
 {label:'Сосна • изогнутая крона',x:215.96,z:-340.54,yaw:0.000,pitch:.112},
 {label:'Хосты в тени западной рощи',x:32.0,z:-333.8,yaw:.77,pitch:-.41},
 {label:'Ирисы у западного берега',x:61.0,z:-349.0,yaw:.355,pitch:-.31}
]);
const names={pine:'Сосна',cypress:'Китайская туя',sophora:'Плакучая софора',magnolia:'Магнолия',crabapple:'Декоративная яблоня',ginkgo:'Гинкго',bamboo:'Бамбук',peony:'Пион',maple:'Красный веерный клён',plum:'Цветущая слива'};
const maps={cypress:['evergreen',0],sophora:['evergreen',1],crabapple:['flowers',0],magnolia:['flowers',1],ginkgo:['ginkgo',0],peony:['ginkgo',1]};
const TAU=Math.PI*2,GOLD=2.399963;
const crownTone={
 pine:['#c4d2ad','#a6b993','#b9cc9e'],cypress:['#adc0a1','#9aae91','#b5c29b'],
 ginkgo:['#e1cc91','#c9bc73','#dacf8f'],magnolia:['#dddcc3','#c5cbb4','#ddd9c8'],
 crabapple:['#dfc5cc','#c5b2b1','#dbc8c5'],peony:['#ead7dd','#d4c3ce','#e6d3db']
};
const matureTone={
 pine:['#b8c68c','#9bb679','#aec487'],cypress:['#a4bd90','#91aa83','#aab87f'],
 ginkgo:['#e4c15f','#cfad58','#e8c473'],magnolia:['#dfdbc3','#c1ccac','#ddd8be'],
 crabapple:['#edb9c9','#c9a1ab','#deb4bb'],sophora:['#809874','#5d7967','#6d866f']
};
function bowed(w,h,deep=.07){
 const g=new PlaneGeometry(w,h,3,2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)/w*2,v=p.getY(i)/h*2;
  p.setZ(i,h*(deep*(1-u*u)-.062*v*v));p.setY(i,p.getY(i)+h*.055*Math.sin(u*2.7));
 }
 g.computeVertexNormals();return g;
}
function slot(kind,angle,last=-1,phase=0){
 const count=kind==='pine'?16:4,dt=TAU/count,d=angle+phase;
 const wrap=Math.atan2(Math.sin(d-last*dt),Math.cos(d-last*dt));
 if(last>=0&&Math.abs(wrap)<=dt*.5+.02)return last;
 return ((Math.round(d/dt)%count)+count)%count;
}
function rect(kind,f){
 const pine=kind==='pine',page=pine?'pine'+(f>>3):maps[kind][0];
 const k=pine?f%8:f,col=k%4,row=pine?Math.floor(k/4):maps[kind][1];
 const ux=.75/1536,vy=.75/(pine?448:552);
 return {page,x:col/4+ux,y:(1-row)/2+vy,w:.25-2*ux,h:.5-2*vy};
}
function paint(u,raw,q){
 for(let i=0;i<u.count;i++)u.setXY(i,q.x+raw[i*2]*q.w,q.y+raw[i*2+1]*q.h);
 u.needsUpdate=true;
}
// The peony plates share an atlas with ginkgo. Reject the remaining
// pale matte at render time only on peonies, leaving the opaque petals
// and the ginkgo artwork untouched. Keep a softer edge for real pigment.
function cleanPeonyMatte(m){
 m.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #ifdef USE_MAP
    vec4 leafSample=texture2D(map,vMapUv);
    float hi=max(max(leafSample.r,leafSample.g),leafSample.b);
    float lo=min(min(leafSample.r,leafSample.g),leafSample.b);
    float pale=(1.0-smoothstep(0.055,0.175,hi-lo))*smoothstep(0.30,0.58,hi);
    float fringe=pale*(1.0-smoothstep(0.83,0.97,leafSample.a));
    leafSample.a*=1.0-0.31*fringe;
    leafSample.rgb*=mix(vec3(1.0),vec3(0.68,0.76,0.65),fringe);
    diffuseColor*=leafSample;
   #endif
  `);
 };
 m.customProgramCacheKey=()=> 'peony-matte-v1';
}
// Pale backing is visible through overlapping ginkgo cards when the
// cream-colored antialias fringe survives the cutout. Treat this
// separately from peonies, preserving the opaque golden leaf pigments.
function cleanGinkgoMatte(m){
 m.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #ifdef USE_MAP
    vec4 leafSample=texture2D(map,vMapUv);
    float yellowPeak=max(leafSample.r,leafSample.g);
    float blueRatio=leafSample.b/max(yellowPeak,0.001);
    float paper=smoothstep(0.48,0.72,blueRatio)*smoothstep(0.43,0.73,yellowPeak);
    float cutout=paper*(1.0-smoothstep(0.87,0.99,leafSample.a));
    leafSample.a*=1.0-0.44*cutout;
    leafSample.rgb*=mix(vec3(1.0),vec3(0.75,0.79,0.52),cutout);
    diffuseColor*=leafSample;
   #endif
  `);
 };
 m.customProgramCacheKey=()=> 'ginkgo-matte-v1';
}
export function makeGardenVariety(scene,finish,root,stream=null){
 const garden=new Group(),loader=new TextureLoader(),drawings=[],packs={};scene.add(garden);
 function card(kind,color=new Color(1,1,1)){
  const m=new MeshBasicMaterial({color,alphaTest:kind==='peony'?.57:kind==='ginkgo'?.55:kind==='sophora'?.23:.27,toneMapped:false,side:DoubleSide});
  if(kind==='peony')cleanPeonyMatte(m);
  if(kind==='ginkgo')cleanGinkgoMatte(m);
  return m;
 }
 const batches=stream?makeGardenCrownBatches(garden,lower=>bowed(1,1,lower?.04:.07),card):null;
 let crownDirty=true,lastX=Infinity,lastZ=Infinity,lastY=Infinity,lastLight=null;
 const vegetation={},mature={},canopies=[],forms=initTreeForms(GARDEN_PLANTS),formCounts={};
 for(const row of GARDEN_PLANTS){
  const [kind,x,z,height,s,spread=1,landscape=false]=row;
  const high=GARDEN_HIGH_CANOPY.get(row);
  const broad=spread>1,form=forms.get(treeFormKey(kind,x,z,s));if(broad)mature[kind]=(mature[kind]||0)+1;
  if(form){const q=formCounts[kind]??(formCounts[kind]=[0,0,0]);q[form[10]]++;}
  vegetation[kind]=(vegetation[kind]||0)+1;
  let state=null;
  function build(){
  if(state){garden.add(state.treeRoot);canopies.push(state);return;}
  const local=[],treeRoot=new Group();garden.add(treeRoot);
  state={x,z,local,landscape,treeRoot,live:true,high};canopies.push(state);
  const woodRoot=high?new Group():treeRoot;
  if(high){
   woodRoot.scale.set(high.width,high.stretch,high.width);
   woodRoot.position.set(x*(1-high.width),0,z*(1-high.width));
   treeRoot.add(woodRoot);
  }
  let nodes=[];
  if(kind==='pine'){
   const t=pineStudyScaffold(woodRoot,finish,x,z,height,s,spread,form);
   nodes=t.clusters.map((a,i)=>({p:a.p,w:(a.rx*(a.terminal?1.85:2.66)+a.rz*.48)*t.scale*(form?.[5]??1),
                    h:(a.ry*.72+(a.terminal?.44:.75))*t.scale*(form?.[6]??1),phase:.71*i,lower:!a.terminal}));
  }else if(kind==='peony'){
   for(let i=0;i<(landscape?3:5);i++){
    const a=GOLD*i+s*.32,r=.11+.29*Math.sqrt(i/5);
    nodes.push({p:new Vector3(x+Math.cos(a)*r,height*(.25+.065*i),z+Math.sin(a)*r),w:height*.78,h:height*.67,phase:a,lower:false});
   }
  }else{
   nodes=buildVarietyWood(woodRoot,finish,kind,x,z,height,s,spread,form);
  }
  if(kind==='maple'||kind==='plum'){attachGardenOrnament(woodRoot,finish,kind,nodes,s,form);return;}
  if(broad){
   // Compact supporting layers between main branch pads. These stay
   // inside the broad silhouette and reuse the existing species atlases.
   const anchors=[...nodes],density=kind==='sophora'?4:kind==='pine'?4:3;
   for(let j=2;j<anchors.length;j+=density){
    const n=anchors[j],a=Math.atan2(n.p.z-z,n.p.x-x),t=j*GOLD;
    nodes.push({p:new Vector3(x+(n.p.x-x)*.78-Math.sin(a)*.23*Math.sin(t),
      n.p.y+.07+.14*Math.sin(t),z+(n.p.z-z)*.78+Math.cos(a)*.23*Math.sin(t)),
      w:n.w*.84,h:n.h*.86,phase:n.phase+t,lower:false});
   }
   for(const n of nodes){n.w*=1.125;n.h*=1.062;}
  }
  if(high){
   for(const n of nodes){
    n.p.set(x+(n.p.x-x)*high.width,n.p.y*high.stretch,z+(n.p.z-z)*high.width);
    n.w*=high.width*1.07;n.h*=high.crownLift*.98;
   }
  }
  for(const [i,n] of nodes.entries()){
   const c=new Color(broad?matureTone[kind][(i+s)%3]:kind==='sophora'?(i%4===0?'#889d7a':i%4===1?'#6c836c':'#789077'):crownTone[kind][(i+s)%3]);
   if(form)c.offsetHSL(form[7],form[8],form[9]);
   if(high)c.multiplyScalar(.94+(i%5)*.021);
   if(batches){local.push({kind,...n,c,k:-1,i,seed:s});continue;}
   const m=card(kind,c.clone());
   const mesh=new Mesh(bowed(n.w,n.h),m);mesh.position.copy(n.p);mesh.rotation.order='YXZ';mesh.visible=false;
   treeRoot.add(mesh);
   let underneath=null,uv2=null;
   if(n.lower){
    underneath=new Mesh(bowed(n.w*.74,n.h*.85,.04),m);underneath.position.copy(n.p);underneath.position.y-=n.h*.22;
    underneath.rotation.order='YXZ';underneath.rotation.set(-1.06,((i*3+s)%19)*.36,.06*Math.sin(i));underneath.visible=false;treeRoot.add(underneath);
    uv2=underneath.geometry.attributes.uv.array.slice();
   }
   const record={kind,...n,mesh,m,c,underneath,uv2,raw:mesh.geometry.attributes.uv.array.slice(),k:-1,i};
   if(!stream)drawings.push(record);
   local.push(record);
  }
  }
  const radius=high?8:5;
  if(stream)stream.add({x0:x-radius,x1:x+radius,z0:z-radius,z1:z+radius},()=>{
   build();crownDirty=true;return ()=>{state.treeRoot.removeFromParent();canopies.splice(canopies.indexOf(state),1);crownDirty=true;};
  },high?.range??69,high?105:0);
  else build();
 }
 const ready=Promise.all([
  ['pine0','../pine-trial-v1/needles-0.webp'],['pine1','../pine-trial-v1/needles-1.webp'],
  ...['evergreen','flowers','ginkgo'].map(x=>[x,x+'.webp'])
 ].map(([k,url])=>loader.loadAsync('./textures/garden-variety-v1/'+url).then(t=>{t.colorSpace=SRGBColorSpace;t.anisotropy=4;packs[k]=t;})))
 .then(()=>{root.dataset.highCanopy=JSON.stringify(highCanopyReport());root.dataset.gardenVariety='ready';root.dataset.gardenPlants=JSON.stringify(vegetation);root.dataset.gardenMatureTrees=JSON.stringify(mature);root.dataset.gardenTreeForms=JSON.stringify(formCounts);root.dataset.gardenCrownLayers=JSON.stringify(drawings.reduce((m,a)=>(m[a.kind]=(m[a.kind]||0)+1,m),{}));return true;},()=>{root.dataset.gardenVariety='missing';return false;});
 function tick(camera){
  if(!packs.pine0||!packs.pine1||!packs.flowers||!packs.evergreen||!packs.ginkgo)return;
  const x=camera.position.x,z=camera.position.z,y=camera.position.y;
  if(batches){
   const light=finish.isActive();
   if(!crownDirty&&Math.hypot(x-lastX,z-lastZ,y-lastY)<.025&&lastLight===light)return;
   lastX=x;lastZ=z;lastY=y;lastLight=light;crownDirty=false;batches.begin();
  }
  let upperVisible=0,upperFar=0;
  for(const tree of canopies){
   const d=(x-tree.x)**2+(z-tree.z)**2,full=d<(tree.high?46:28)**2||!tree.landscape;
   const range=tree.high?.range??69;
   if(d>range**2){
    if(!batches&&tree.live)for(const a of tree.local){a.mesh.visible=false;if(a.underneath)a.underneath.visible=false;}
    tree.live=false;tree.treeRoot.visible=false;continue;
   }
   tree.live=true;tree.treeRoot.visible=true;
   if(tree.high){upperVisible++;if(d>69**2)upperFar++;}
   for(const a of tree.local){
   const b=a.p,dx=x-b.x,dz=z-b.z,r2=dx*dx+dz*dz;
   const canopyLite=tree.high?(d>82**2?a.i%3===0:d>58**2?a.i%4!==1:true):(d>48**2?a.i%3===0:a.i%3!==1);
   const visible=r2<(range+6)**2&&(full||canopyLite);
   if(!batches){a.mesh.visible=visible;if(a.underneath)a.underneath.visible=visible&&full;}
   if(!visible)continue;
   const a0=Math.atan2(dx,dz),p=Math.atan2(camera.position.y-b.y,Math.max(.7,Math.sqrt(r2)));
   if(batches){
    const sky=finish.tone(b.x,b.z),f=slot(a.kind,a0,a.k,a.phase),q=rect(a.kind,f);a.k=f;
    batches.add(a.kind,q,packs[q.page],a.c,sky,a,a0,p);
    if(a.lower&&full)batches.add(a.kind,q,packs[q.page],a.c,sky,a,a0,p,true);
    continue;
   }
   a.mesh.rotation.set(-Math.max(-.42,Math.min(.42,p)),a0,.08*Math.sin(a.phase));
   const sky=finish.tone(b.x,b.z);
   a.m.color.setRGB(a.c.r*sky[0],a.c.g*sky[1],a.c.b*sky[2]);
   const f=slot(a.kind,a0,a.k,a.phase);
   if(a.k===f)continue;
   const q=rect(a.kind,f);
   if(!a.m.map)a.m.needsUpdate=true;a.m.map=packs[q.page];
   paint(a.mesh.geometry.attributes.uv,a.raw,q);
   if(a.underneath)paint(a.underneath.geometry.attributes.uv,a.uv2,q);a.k=f;
   }
  }
  root.dataset.highCanopyVisible=String(upperVisible);root.dataset.highCanopyFar=String(upperFar);
  if(batches){const report=batches.fill();root.dataset.crownCards=String(report.count);root.dataset.crownDraws=String(report.calls);}
 }
 function pause(){if(batches){batches.hide();crownDirty=true;}}
 const clear=gardenTreeClear;
 function nearLabel(x,z){
  let best=3.10,name=null;
  for(const [kind,a,b,,seed] of GARDEN_PLANTS){const d=Math.hypot(a-x,b-z);if(d<best){best=d;const f=forms.get(treeFormKey(kind,a,b,seed));name=names[kind]+(f?' · '+f[0]:'');}}
  return name;
 }
 return {ready,tick,pause,clear,nearLabel};
}
