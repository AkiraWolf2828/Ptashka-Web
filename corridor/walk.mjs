import {destinations,walkingSpeed} from './fast-travel-v1.mjs';
import {makePalaceGuards} from './palace-guards-v1.mjs';
import {SHIN_HE_EYE_HEIGHT} from './character-scale-v1.mjs';
import {postKit} from './guard-roster-v1.mjs';
import {guardPostPosition} from './guard-post-position-v1.mjs';
import {makeGuardClearance} from './guard-distance-v1.mjs';
import {galleryCover,legacyCovered} from './gallery-cover-v1.mjs';
import {recoverResidential} from './residential-blocks-v1.mjs';
import {safeRitualPoint} from './formal-v1.mjs';
import {artDaylight} from './imperial-axis-art-v1.mjs';
import {artCourtRoof,createArtCourtMaterials} from './art-court-materials-v1.mjs';
import {makeCourtGallery} from './court-gallery-v1.mjs';
import {makeLadiesGalleryStyle} from './ladies-gallery-v1.mjs';
import {makeStreetLantern,makeGalleryLantern} from './street-lantern-v1.mjs';
import {streetLampPosition,movedStreetLampClear} from './street-lantern-placement-v1.mjs';
import {legacyPatrol,patrolHeight} from './patrol-v1.mjs';
import {recoverLadiesPoint} from './ladies-v1.mjs';
import {recoverServicePoint} from './service-v1.mjs';
import {grounds,groundsAt,sceneBox} from './grounds-v1.mjs';
import {makePalaceFinish} from './palace-finish-v1.mjs';
import {makePalacePlanting} from './planting-v1.mjs';
import {renderGrounds} from './grounds-render-v1.mjs';
import {
 WebGLRenderer,Scene,PerspectiveCamera,FogExp2,Color,Vector2,Vector3,Group,Mesh,InstancedMesh,Object3D,
 BoxGeometry,CylinderGeometry,SphereGeometry,IcosahedronGeometry,PlaneGeometry,TorusGeometry,CircleGeometry,BufferGeometry,Float32BufferAttribute,Shape,Path,ShapeGeometry,CanvasTexture,TextureLoader,RepeatWrapping,EquirectangularReflectionMapping,
 SRGBColorSpace,ACESFilmicToneMapping,MeshStandardMaterial,MeshBasicMaterial,AmbientLight,HemisphereLight,
 DirectionalLight,PointLight,AdditiveBlending,DoubleSide,PCFSoftShadowMap
} from 'three';
import {palace,walkable,step,courtyardAt,courtyardElevation,residenceAt,northResidenceAt,gardenAt,eastGardenAt,sideGalleryAt,imperialAt,shinWingAt,terrainElevation} from './layout.mjs';
import {imperialWing,imperialLabels} from './imperial-wing-v1.mjs';
import {shinWing,waitingCourt,shinEastScreen,juniorSaveFallback,approachGate,gateMotion} from './shin-wing-v1.mjs';
import {doorSpec,doorAccess} from './door-access-v1.mjs';
import {DOOR_FRAME,LEAF_SEAL} from './door-seal-v1.mjs';
import {sideGalleryPlan} from './side-gallery-v1.mjs';
import {eastGardenPlan,eastGardenElevation} from './east-garden-v1.mjs';
import {gardenPlan,chamberBridge,chamberBridgeHeight,pondArcade,arcadePosts,arcadeLength,arcadePoint} from './garden-v1.mjs';
import {northResidence} from './north-residence-v1.mjs';
import {residencePlan} from './residence-v1.mjs';
import {innerYard,inRect} from './courtyard-v1.mjs';
import {pavingRuns} from './paving-v1.mjs';
import {school} from './pond-fish-plan-v1.mjs';
import {koiLane} from './koi-varieties-v1.mjs';
import {addFirstPondLife,addGardenPondLife,pondSaveFallback} from './pond-v1.mjs';
import {attachEscort} from './escort-scene-v1.mjs';
import {readEscort,approachEscortCamera} from './escort-route-v1.mjs';
import {ladyHallGate,LADY_HALL_PORTAL} from './hall-fronts-v1.mjs';
import {morningEscort,morningLook,morningPath,restoreMorningEscort,MORNING_ROUTE_REVISION} from './morning-escort-v1.mjs';

const $=id=>document.getElementById(id);
const view=$('view'), main=$('walk'), guide=$('guide'), stick=$('stick'), label=$('portal'), enter=$('enter');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;
try{
 renderer=new WebGLRenderer({canvas:view,antialias:true,alpha:false,powerPreference:'low-power'});
}catch{
 $('unsupported').hidden=false;$('controls').hidden=true;$('help').hidden=true;stick.style.display='none';
}
if(renderer)try{start();}catch(e){$('unsupported').hidden=false;$('controls').hidden=true;$('help').hidden=true;stick.style.display='none';console.error(e);}

function start(){
 const scene=new Scene();scene.background=new Color('#425064');scene.fog=new FogExp2('#425064',.0265);
 const finishQuery=new URLSearchParams(location.search),finishPreview=finishQuery.get('preview')==='finish';
 const storySaved=window.PTASHKA_PROGRESS?.read(),escortPreview=finishQuery.get('escort')==='preview',
   carryEscort=readEscort(storySaved?.walk?.escort),
   pastAudience=storySaved?.cabinet?.state?.audience?.phase==='released'||storySaved?.cabinet?.state?.ended===true,
   wantsEscort=escortPreview||(finishQuery.get('from')==='cabinet'&&pastAudience&&!storySaved?.quarters&&!carryEscort?.done)||
     (finishQuery.get('from')!=='cabinet'&&finishQuery.get('start')!=='umen'&&storySaved?.active==='walk'&&carryEscort&&!carryEscort.done);
 const finishPhase=finishPreview&&['day','dawn','dusk','night'].includes(finishQuery.get('light'))?finishQuery.get('light'):wantsEscort?'dusk':artDaylight(storySaved)??'day';
 const camera=new PerspectiveCamera(65,1,.065,70);camera.rotation.order='YXZ';
 renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.31;
 const litDesktop=!matchMedia('(any-pointer:coarse)').matches;
 if(litDesktop){
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=PCFSoftShadowMap;
 }
 const fit=()=>{const w=main.clientWidth,h=main.clientHeight;if(!w||!h)return;camera.aspect=w/h;
  camera.fov=w<h?74:61;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,w<h?1.50:1.55));renderer.setSize(w,h,false);};
 addEventListener('resize',fit);fit();
 const seed=n=>Math.sin(n*113.8+3.1)*9123.891%1*.5+.5;
 function texture(kind){
  const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d');
  if(kind==='wood'){
   ctx.fillStyle='#98644d';ctx.fillRect(0,0,256,256);
   for(let i=0;i<520;i++){
    const x=seed(i)*256,y=seed(i+100)*256;
    ctx.strokeStyle=i%3?'rgba(42,14,9,.07)':'rgba(248,208,156,.10)';ctx.lineWidth=.25+seed(i+65)*1.25;
    ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x-3,y+50,x+4,y+125,x-1,y+210);ctx.stroke();
   }
   for(let i=0;i<3800;i++){ctx.fillStyle=i%2?'#25140b0d':'#fff0c20c';ctx.fillRect(seed(i+1000)*256,seed(i+1943)*256,seed(i+19)*5+1,seed(i+83)*2+1);}
  }else if(kind==='stone'){
   ctx.fillStyle='#8c8a83';ctx.fillRect(0,0,256,256);
   for(let i=0;i<7000;i++){const a=seed(i+583)*.1;ctx.fillStyle=i%2?'rgba(25,27,34,'+a+')':'rgba(255,235,204,'+a+')';const sz=1+seed(i+443)*5;ctx.fillRect(seed(i+1000)*256,seed(i+1943)*256,sz,sz*.77);}
   for(let i=0;i<14;i++){const g=ctx.createRadialGradient(seed(i+14)*256,seed(i+21)*256,0,seed(i+14)*256,seed(i+21)*256,45);g.addColorStop(0,i%2?'#f7dab821':'#181f2a2a');g.addColorStop(1,'#71666f00');ctx.fillStyle=g;ctx.fillRect(0,0,256,256);}
  }else{
   const grad=ctx.createRadialGradient(128,128,0,128,128,128);
   grad.addColorStop(0,kind==='glow'?'#ffb65cba':'#05090dc9');grad.addColorStop(.33,kind==='glow'?'#ed89363f':'#08060a80');grad.addColorStop(1,kind==='glow'?'#ce610600':'#00000000');ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
  }
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=Math.min(5,renderer.capabilities.getMaxAnisotropy());return t;
 }
 const wood=texture('wood'),stone=texture('stone'),glow=texture('glow'),shadow=texture('shadow');
 const textureLoader=new TextureLoader();
 const finish=makePalaceFinish(renderer,scene,main,textureLoader,{phase:finishPhase,enabled:!finishPreview||finishQuery.get('coat')!=='before'});
 const finishLamps=[];
 const lampSurface=(...args)=>{
  const m=surface(...args);
  if(args[4]?.emissiveIntensity>=.5)finish.fixture(m);
  return m;
 };
 let loaded=0;main.dataset.artCount='0';
 function finishTex(){
  if(litDesktop)renderer.shadowMap.needsUpdate=true;
  main.dataset.artCount=String(++loaded);
 }
 function loadTex(file,materials,{bump=0,repeatX=1,repeatY=1}={}){
  return textureLoader.load('textures/'+file,tex=>{
   tex.colorSpace=SRGBColorSpace;tex.wrapS=tex.wrapT=RepeatWrapping;
   tex.repeat.set(repeatX,repeatY);tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
   for(const mat of materials){
    mat.map=tex;if(bump>0){mat.bumpMap=tex;mat.bumpScale=bump;}
    mat.needsUpdate=true;
   }
   finishTex();
  },undefined,()=>{});
 }
 function fiber(){
   const c=document.createElement('canvas');c.width=128;c.height=256;
   const pen=c.getContext('2d'),g=pen.createRadialGradient(63,132,5,63,132,132);
   g.addColorStop(0,'#fff2cb');g.addColorStop(.44,'#eec18b');g.addColorStop(.78,'#b27650');g.addColorStop(1,'#754027');
   pen.fillStyle=g;pen.fillRect(0,0,128,256);
   for(let j=0;j<3900;j++){pen.fillStyle=j%3?'#5e3a221d':'#fff4d818';pen.fillRect(seed(j+700)*128,seed(j+21)*256,.6+seed(j+38)*1.3,1+seed(j+447)*5);}
   const out=new CanvasTexture(c);out.colorSpace=SRGBColorSpace;out.wrapS=RepeatWrapping;return out;
 }
 const skymap=document.createElement('canvas');skymap.width=1024;skymap.height=512;
 const sk=skymap.getContext('2d'),sky=sk.createLinearGradient(0,0,0,512);
 for(const [a,b] of [[0,'#1c2a43'],[.21,'#303d57'],[.44,'#526079'],[.52,'#7d7783'],[.62,'#505363'],[1,'#343842']])sky.addColorStop(a,b);
 sk.fillStyle=sky;sk.fillRect(0,0,1024,512);
 for(let i=0;i<330;i++){
   const x=seed(i+518)*1024,y=165+seed(i+701)*100,rx=12+seed(i+629)*84;
   const cloud=sk.createRadialGradient(0,0,0,0,0,1);cloud.addColorStop(0,i%3?'#aab0be0b':'#161f360c');cloud.addColorStop(1,'#51596400');
   sk.save();sk.translate(x,y);sk.scale(rx,3+seed(i+859)*7);sk.fillStyle=cloud;sk.fillRect(-1,-1,2,2);sk.restore();
 }
 const skTex=new CanvasTexture(skymap);skTex.colorSpace=SRGBColorSpace;skTex.mapping=EquirectangularReflectionMapping;scene.background=skTex;
 const surface=(color,map=null,roughness=.76,metalness=0,extra={})=>new MeshStandardMaterial({color,map,roughness,metalness,...extra});
 const artCourt=createArtCourtMaterials(surface);
 const red=surface('#d6b3ab',wood,.47), redLit=surface('#e0b7a0',wood,.54), mahogany=surface('#66504a',wood,.57);
 const carved=surface('#d7b092',wood,.49), beam=surface('#58483b',wood,.61), timber=surface('#91735b',wood,.59);
 const teal=surface('#427575',wood,.73), blue=surface('#3d515e',wood), verdigris=surface('#748d6a',wood,.75);
 const gold=surface('#cf9849',null,.51,.32), iron=surface('#5d513d',null,.44,.49);
 const white=surface('#c4bcb0',stone,.73), plinth=surface('#9f9690',stone,.74), plaster=surface('#8e7770',stone,.89);
 // Broad, quietly jointed stone. One world-aligned mipmapped map; no relief flicker.
 const pavingCanvas=document.createElement('canvas');pavingCanvas.width=pavingCanvas.height=512;
 const pc=pavingCanvas.getContext('2d');pc.fillStyle='#a5a29a';pc.fillRect(0,0,512,512);
 pc.globalAlpha=.34;pc.drawImage(stone.image,0,0,512,512);pc.globalAlpha=1;
 // Soft unequal wear stays in the filtered texture, never as an extra plane.
 for(let i=0;i<24;i++){
  const x=seed(i+307)*512,y=seed(i+408)*512,r=22+seed(i+587)*65;
  const grad=pc.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,i%3?'#ece0bd1f':'#6d6c641b');grad.addColorStop(1,'#00000000');
  pc.fillStyle=grad;pc.fillRect(x-r,y-r,r*2,r*2);
 }
 for(let r=0;r<4;r++){
  const y=r*128,shift=r%2?128:0;
  for(let q=-1;q<2;q++){
   const x=q*256+shift,k=(r*2+((q+2)%2))+2000;
   pc.fillStyle=seed(k)>.5?'#d9d3c712':'#635f5816';pc.fillRect(x,y,256,128);
   pc.fillStyle='#46423b34';pc.fillRect(x,y,256,2);pc.fillRect(x,y,2,128);
   pc.fillStyle='#e7ded124';pc.fillRect(x,y+2,256,1);pc.fillRect(x+2,y,1,128);
  }
 }
 const pavingMap=new CanvasTexture(pavingCanvas);pavingMap.colorSpace=SRGBColorSpace;
 pavingMap.wrapS=pavingMap.wrapT=RepeatWrapping;pavingMap.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const pavingMat=surface('#c6c1b6',pavingMap,.94);
 const bridgeMat=surface('#bcb7aa',pavingMap,.92);
 const groundPaving=[],pavingHoles=[];
 function meshPaving(v,idx,mat=pavingMat,customUV=null,cast=false){
  const g=new BufferGeometry(),uv=customUV||[];
  if(!customUV)for(let i=0;i<v.length;i+=3)uv.push(v[i]/4.24,-v[i+2]/4.24);
  g.setIndex(idx);g.setAttribute('position',new Float32BufferAttribute(v,3));
  g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.computeVertexNormals();
  const mesh=new Mesh(g,mat);mesh.receiveShadow=litDesktop;mesh.castShadow=litDesktop&&cast;scene.add(mesh);
 }
 function flushPaving(){
  const v=[],idx=[];
  for(const a of pavingRuns(groundPaving,pavingHoles)){
   const i=v.length/3, y=.004;
   v.push(a.x0,y,a.z0,a.x0,y,a.z1,a.x1,y,a.z0,a.x1,y,a.z1);
   idx.push(i,i+1,i+2,i+1,i+3,i+2);
  }
  meshPaving(v,idx);
 }
 function bridgePaving(a,elevation){
  const v=[],idx=[],count=32;
  for(let i=0;i<=count;i++){
   const x=a.x0+(a.x1-a.x0)*i/count,z=(a.z0+a.z1)/2,y=elevation(x,z)+.032;
   v.push(x,y,a.z0,x,y,a.z1);
   if(i){const n=i*2;idx.push(n-2,n-1,n,n-1,n+1,n);}
  }
  meshPaving(v,idx,bridgeMat);
 }
 const under=surface('#777878',stone,.84), floorEdge=surface('#777d80',stone,.86);
 const mintCanvas=document.createElement('canvas');mintCanvas.width=mintCanvas.height=256;
 const greens=mintCanvas.getContext('2d');greens.fillStyle='#46533b';greens.fillRect(0,0,256,256);
 for(let i=0;i<26;i++){
  const x=seed(i+871)*256,z=seed(i+187)*256,r=21+seed(i+31)*26;
  const g=greens.createRadialGradient(x,z,0,x,z,r);
  g.addColorStop(0,['#766f454c','#2c352a54','#7e8d5644','#78604c3b'][i%4]);g.addColorStop(1,'#0000');
  greens.fillStyle=g;greens.fillRect(x-r,z-r,r*2,r*2);
 }
 for(let i=0;i<3600;i++){
   const x=seed(i+100)*256,z=seed(i+1387)*256;
   greens.strokeStyle=['#7b845750','#26382857','#59673964','#a59a6033'][i%4];
   greens.lineWidth=.6+seed(i+57)*.8;greens.beginPath();greens.moveTo(x,z);greens.lineTo(x+seed(i+11)*3-1.6,z+seed(i+576)*3.9);greens.stroke();
 }
 const meadowMap=new CanvasTexture(mintCanvas);meadowMap.colorSpace=SRGBColorSpace;meadowMap.wrapS=meadowMap.wrapT=RepeatWrapping;
 meadowMap.repeat.set(3.1,2.4);meadowMap.anisotropy=Math.min(5,renderer.capabilities.getMaxAnisotropy());
 const lawnMaterial=surface('#aab78e',meadowMap,1);
 const paperMap=fiber();
 const paper=surface('#b9a184',paperMap,.77,0,{emissive:'#e6ab60',emissiveIntensity:.43,emissiveMap:paperMap});
 const lanternPaper=surface('#e9c78e',paperMap,.72,0,{emissive:'#edab61',emissiveIntensity:1.75,emissiveMap:paperMap});
 const ornament=surface('#f3d9b8',null,.52,.09),pondGateArt=surface('#f4d0a6',null,.62,.08);
 const beamTrim=surface('#e5b97c',null,.53,.13);
 loadTex('lacquer.webp',[red,redLit,carved],{bump:.020});
 loadTex('stone.webp',[white,plinth],{bump:.019});
 loadTex('plaster.webp',[plaster],{bump:.014});
 loadTex('filigree.webp',[ornament,beamTrim,pondGateArt],{bump:.010});
 const silk=surface('#843a2b',null,.88),coverSilk=surface('#813d42',wood,.88),agedBrass=surface('#af8852',null,.62,.18);const darkRoof=surface('#343e46',null,.83), edgeRoof=surface('#6e6445',null,.79);
 const boxG=new BoxGeometry(1,1,1),cylG=new CylinderGeometry(1,1,1,16),sphere=new SphereGeometry(1,16,10),plane=new PlaneGeometry(1,1);
 const hexTop=new CylinderGeometry(.226,.315,1,6),hexBase=new CylinderGeometry(.245,.224,1,6),hexPaper=new CylinderGeometry(.208,.177,.455,6);
 const items=[];const independent=[],planting=makePalacePlanting(scene,finish,litDesktop);
 function block(x,y,z,w,h,d,m,rot=0,g=boxG,rx=0,rz=0){
  items.push({x,y,z,w,h,d,m,rot,g,rx,rz});
 }
 function box(...a){block(...a);}
 function cyl(x,y,z,r,h,m,axis='y'){block(x,y,z,r,h,r,m,0,cylG,axis==='z'?Math.PI/2:0,axis==='x'?Math.PI/2:0);}
 function rotateLocal(anchor,lx,lz){const [x,z,r]=anchor;return [x+Math.cos(r)*lx+Math.sin(r)*lz,z-Math.sin(r)*lx+Math.cos(r)*lz];}
 function local(anchor,lx,y,lz,w,h,d,m,r=0){const [x,z]=rotateLocal(anchor,lx,lz);box(x,y,z,w,h,d,m,anchor[2]+r);}
 function torus(x,y,z,r,t,m,rot=0){
  const o=new Mesh(new TorusGeometry(r,t,5,20),m);o.position.set(x,y,z);o.rotation.y=rot;scene.add(o);return o;
 }
 function overlay(x,y,z,size,map,bright=false,aspect=1,angle=0){
  const m=new MeshBasicMaterial({map,transparent:true,opacity:bright?.37:.56,color:bright?'#feaf66':'#14151d',depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,...(bright?{blending:AdditiveBlending}:{})});
  const p=new Mesh(plane,m);p.position.set(x,y,z);p.rotation.x=-Math.PI/2;p.rotation.z=angle;p.scale.set(size*aspect,size,1);p.renderOrder=bright?2:1;scene.add(p);
 }
 function column(x,z,h=4.03){
  box(x,.119,z,.66,.23,.66,plinth);box(x,.255,z,.57,.10,.57,white);
  cyl(x,.385,z,.268,.17,iron);cyl(x,2.1,z,.223,3.54,red);
  cyl(x,3.78,z,.238,.14,carved);box(x,3.98,z,.67,.26,.67,redLit);
  for(const [w,y,m] of [[.78,4.12,teal],[.63,4.23,verdigris],[.87,4.32,mahogany]])box(x,y,z,w,.12,w,m);
  overlay(x,.014,z,1.42,shadow);
  cyl(x,.422,z,.252,.040,gold);cyl(x,3.719,z,.253,.034,gold);
  for(const yy of [.552,3.64]){
   const ban=new Mesh(new CylinderGeometry(.226,.226,.143,23,1,true),ornament);
   ban.position.set(x,yy,z);scene.add(ban);
  }
 }
 function lattice(anchor,w,h,baseY,backed=true){
  // Symmetric straight battens, with no freestanding hooked or stepped motifs.
  const frame=Math.min(.072,w*.092,h*.095), rail=frame*.72;
  if(backed)local(anchor,0,baseY+h/2,.055,w,h,.050,paper);
  for(const yy of [baseY,baseY+h]){
   local(anchor,0,yy,0,w+frame,.072,.097,mahogany);
   local(anchor,0,yy,-.054,w-frame,.012,.014,beamTrim);
  }
  for(const side of [-1,1]){
   local(anchor,side*w*.5,baseY+h*.5,0,frame,h,.096,carved);
   local(anchor,side*w*.5,baseY+h*.5,-.053,frame*.19,h-.07,.014,beamTrim);
  }
  const spans=w>1.75?7:w>1.04?5:3;
  for(let i=1;i<=spans;i++){
   const x=w*(i/(spans+1)-.5);
   local(anchor,x,baseY+h*.50,0,rail*.58,h-.066,.059,carved);
  }
  for(const y of [.205,.795])local(anchor,0,baseY+h*y,-.013,w-frame,rail*.7,.091,mahogany);
 }
 const galleryModel=makeGalleryLantern({block,surface:lampSurface,wood});
 function galleryLamp(x,z,height){finishLamps.push([x,z,3.8,.87]);galleryModel(x,z,height);}
 const ladiesStyle=makeLadiesGalleryStyle({box,block,cyl,surface,wood,stone,boxG});
 const courtGallery=makeCourtGallery({box,block,surface,wood,finish});
 function lantern(x,z,j){
  galleryLamp(x,z,3.98);
  overlay(x-.12,.022,z,3.52,glow,true,.86);
 }
 function interiorLantern(x,z,j){
  const y=3.14;const phase=j*.77;cyl(x,3.88,z,.015,.55,iron);
  block(x,y+.30,z,1,.125,1,mahogany,.26,hexTop);
  block(x,y-.265,z,.91,.086,.91,mahogany,.26,hexBase);
  const l=new Mesh(hexPaper,lanternPaper.clone());l.position.set(x,y,z);l.rotation.y=.26;scene.add(l);independent.push([l,phase]);
  finishLamps.push([x,z,3.5,.76]);
  block(x,y+.215,z,1.02,.049,1.02,agedBrass,.26,hexBase);
  block(x,y-.224,z,.87,.037,.87,agedBrass,.26,hexBase);
  for(let k=0;k<6;k++){
   const a=k*Math.PI/3+.26;
   cyl(x+Math.sin(a)*.214,y,z+Math.cos(a)*.214,.014,.47,carved);
  }
  cyl(x,y+.39,z,.065,.09,agedBrass);
  cyl(x,y-.34,z,.052,.09,agedBrass);cyl(x,y-.43,z,.034,.14,silk);
  cyl(x,y-.545,z,.031,.13,coverSilk);cyl(x,y-.625,z,.023,.079,agedBrass);
  const halo=new Mesh(new PlaneGeometry(1.09,1.09),new MeshBasicMaterial({map:glow,transparent:true,opacity:.27,blending:AdditiveBlending,depthWrite:false}));
  halo.position.set(x,y,z);scene.add(halo);independent.push([halo,phase,true]);
  overlay(x-.12,.022,z,3.72,glow,true,.86);
 }
 function carvedBeam(x,z,length,east=false){
  for(const [h,w,m] of [[3.89,.13,gold],[4.01,.26,mahogany],[4.17,.102,teal],[4.26,.085,verdigris],[4.39,.20,red]]){
   box(x,h,z,east?length:w,.10,east?w:length,m);
  }
  for(const side of [-1,1]){
   const v=side*.137;
   box(x+(east?0:v),4.082,z+(east?v:0),east?length-.16:.035,.194,east?.035:length-.16,ornament);
   box(x+(east?0:v*1.12),4.225,z+(east?v*1.12:0),east?length-.16:.022,.048,east?.022:length-.16,beamTrim);
  }
 }
 function door(anchor,options={}){
  const {outer=false}=options;
  const previous=grounds.thresholds.find(g=>Math.hypot(anchor[0]-g.x,anchor[1]-g.z)<.09);
  if(previous)options={...options,open:true};
  const gate=doorSpec(anchor,options,gateAtAnchor(anchor[0],anchor[1]));
  const m=outer?red:carved;
  const {jamb,head,sill}=DOOR_FRAME;
  for(const s of [-1,1]){
   local(anchor,s*jamb.lateral,(jamb.top+jamb.bottom)*.5,0,jamb.width,jamb.top-jamb.bottom,jamb.depth,m);
   local(anchor,s*jamb.lateral,.2,0,.37,.31,.39,plinth);
  }
  local(anchor,0,(head.top+head.bottom)*.5,0,head.halfWidth*2,head.top-head.bottom,head.depth,m);
  local(anchor,0,3.54,0,3.26,.145,.49,gold);
  local(anchor,0,3.71,0,3.30,.155,.48,teal);
  local(anchor,0,(sill.top+sill.bottom)*.5,0,sill.halfWidth*2,sill.top-sill.bottom,sill.depth,timber);
  installDoor(anchor,gate);
 }
 // Main galley, then a literal right turn. The same coordinates also
 // define collision, threshold triggers and the next stage's entrance.
 box(0,-.17,-2.61,4.52,.27,24.76,under);
 box(5.22,-.171,-12.95,10.48,.27,4.57,under);
 groundPaving.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},
 {x0:2.27,x1:10.46,z0:-15.24,z1:-10.67});
 box(-2.27,.005,-2.64,.13,.025,24.5,floorEdge);
 box(2.27,.005,-.59,.13,.025,20.56,floorEdge);
 box(4.10,.005,-15.19,12.76,.025,.13,floorEdge);
 box(6.34,.005,-10.71,8.2,.025,.13,floorEdge);
 const nodes=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];
 for(const z of nodes){column(-2.20,z);if(z>=-9.08)column(2.20,z);}
 column(2.2,-10.75);
 for(const x of [2.2,4.9,7.6,10.17]){column(x,-15.18);if(x>2.2)column(x,-10.73);}
 for(let i=0;i<nodes.length-1;i++){
  const z=(nodes[i]+nodes[i+1])/2,len=nodes[i]-nodes[i+1];
  box(-2.32,1.88,z,.19,3.70,len,plaster);
  box(-2.31,4.082,z,.20,.727,len,mahogany);
  box(-2.19,.47,z,.11,.73,len-.19,red);
  box(-2.15,.85,z,.13,.10,len-.28,carved);
  lattice([-2.16,z,-Math.PI/2],len-.62,1.88,1.04,true);
  box(-2.086,3.112,z,.077,.32,len-.37,ornament);
  box(-2.082,3.289,z,.067,.039,len-.34,gold);
  overlay(-.65,.018,z+.035,3.1,glow,true,1.06,.08);
  carvedBeam(-2.16,z,len);
  if(z>-10.4){
   carvedBeam(2.16,z,len);
   box(2.21,.50,z,.22,.11,len-.30,carved);
   box(2.21,.14,z,.22,.12,len-.28,plinth);
   for(let k=-2;k<=2;k++)box(2.21,.34,z+k*.44,.078,.34,.085,mahogany);
  }
 }
 for(const zz of [ -15.21,-10.73 ]){
  const start=zz<-14?2.16:2.28,end=10.14;
  for(let i=0;i<3;i++){
   const x0=start+(end-start)*i/3,x1=start+(end-start)*(i+1)/3,x=(x0+x1)/2,d=x1-x0;
   carvedBeam(x,zz,d,true);
   if(zz<-14){
    box(x,1.90,zz,d,3.72,.17,plaster);box(x,.44,zz,d-.2,.72,.15,red);lattice([x,zz+.17,Math.PI],d-.58,1.78,1.04,true);
   }else{
    box(x,.51,zz,d-.24,.12,.24,carved);box(x,.12,zz,d-.27,.12,.22,plinth);
    for(let k=-2;k<=2;k++)box(x+k*.43,.33,zz,.083,.32,.083,mahogany);
   }
  }
 }
 box(0,1.84,-15.22,4.51,3.68,.22,plaster);lattice([0,-14.99,Math.PI],2.65,1.78,1.03,true);
 box(0,4.054,-15.16,4.51,.79,.18,mahogany);
 box(0,3.814,-15.03,4.22,.216,.104,ornament);
 box(0,3.971,-14.99,4.43,.040,.060,gold);
 // The old solid end-wall sat directly behind the new cabinet leaves,
 // so the leaves disappeared into it instead of revealing a doorway.
 for(const side of [-1,1]){
  box(side*1.80,1.67,9.47,.94,3.34,.20,red);
  box(side*1.43,1.65,10.10,.19,3.30,1.34,carved);
 }
 box(0,3.90,9.47,4.51,1.46,.20,mahogany);
 box(0,-.074,10.16,2.88,.15,1.52,under);
 box(0,3.33,10.16,2.88,.17,1.52,carved);
 box(0,1.64,10.94,2.89,3.31,.16,mahogany);
 lattice([0,10.79,0],2.42,1.78,1.03,true);
 // Lightweight, animated wooden leaves. The guards are ordinary scene props, not actors.
 const routeDoors=[],doorBatches=new Map();
 const installedDoors=new Set(),hallPortal=ladyHallGate(grounds.halls);
 const palaceGuards=makePalaceGuards(scene,camera,main);
 const postVolumes=[];
 const guardClear=makeGuardClearance(postVolumes,terrainElevation);
 function insidePrivateWing(x,z){
  const q=shinWing.court;
  return (x>q.x0+.10&&x<q.x1-.10&&z>q.z0+.10&&z<q.z1-.10)
   || grounds.ladies.some(({b})=>x>b.x0+.10&&x<b.x1-.10&&z>b.z0+.10&&z<b.z1-.10)
   || grounds.courts.some(({id,b})=>id==='queen-mother'&&x>b.x0+.10&&x<b.x1-.10&&z>b.z0+.10&&z<b.z1-.10);
 }
 function guardAt(x,y,z,heading,kit,key,side){
  if((y<3&&insidePrivateWing(x,z))||!palaceGuards.add(x,y,z,heading,kit,key,side))return null;
  postVolumes.push([x,y,z]);return [x,z];
 }
 function guardModel(anchor,side,g={}){
  const kit=postKit(g);
  if(!kit)return null;
  // At women's palaces, sentries are on the street face, not the residence face.
  const gateFace=kit==='boundary'&&/^(west-palaces-|east-palaces-|queen-mother)/.test(g.id||'')?-anchor[3]:anchor[3];
  const key=String(g.id||anchor.slice(0,2).join(','));
  const [u,v]=rotateLocal(anchor,side*(g.lateral??1.93),gateFace*(g.distance??(g.perimeter?3.15:.78)));
  const [x,z]=guardPostPosition(key,side,u,v);
  return guardAt(x,g.y??terrainElevation(x,z,false),z,anchor[2]+(gateFace<0?Math.PI:0),kit,key,side);
 }
 function installDoor(anchor,gate){
  if(installedDoors.has(gate.id))return;
  installedDoors.add(gate.id);
  const group=new Group(),hinges=[],guards=[],parts=[];
  group.position.set(gate.x,0,gate.z);group.rotation.y=anchor[2];
  const leaf=(parent,x,y,z,w,h,d,mat)=>{
   const node=new Object3D();node.position.set(x,y,z);node.scale.set(w,h,d);parent.add(node);
   const cell=grounds.gates.some(g=>g.id===gate.id)?Math.floor(gate.x/66)+','+Math.floor(gate.z/66):'legacy';
   const batchKey=mat.id+'|'+cell;
   let batch=doorBatches.get(batchKey);
   if(!batch){batch={mat,parts:[],mesh:null};doorBatches.set(batchKey,batch);}
   const part={node,batch,i:batch.parts.length};batch.parts.push(part);parts.push(part);
  };
  for(const side of [-1,1]){
   const pivot=new Group();pivot.position.x=side*DOOR_FRAME.hinge;group.add(pivot);hinges.push({pivot,side});
   const x=-side*.64,seal=LEAF_SEAL,mid=(seal.top+seal.bottom)*.5,height=seal.top-seal.bottom;
   leaf(pivot,-side*seal.pivotOffset,mid,0,seal.width,height,seal.depth,red);
   // An overlap strip closes the center seam without filling the open threshold.
   if(side===1)leaf(pivot,-seal.astragalOffset,mid,0,seal.astragalWidth,height,seal.astragalDepth,carved);
   for(const face of [-1,1]){
    const z=face*.068;
    leaf(pivot,x,1.0,z,1.046,1.015,.026,carved);
    leaf(pivot,x,2.43,z,1.046,1.007,.026,carved);
    for(const dy of [1.50,1.69,2.92])leaf(pivot,x,dy,z,1.206,.047,.081,mahogany);
    for(const q of [-1,1]){
     leaf(pivot,x+q*.503,2.43,z,.031,1.02,.051,beamTrim);
     leaf(pivot,x+q*.491,1.00,z,.025,.99,.047,timber);
    }
    for(const u of [-.31,0,.31]){
     leaf(pivot,x+u,2.43,z,.031,.896,.051,mahogany);
    }
    leaf(pivot,-side*1.03,1.387,z,.126,.163,.052,agedBrass);
    leaf(pivot,-side*1.036,1.347,face*.107,.059,.071,.047,iron);
   }
  }
  if(gate.guardSide&&gate.monument!=='umen')for(const side of gate.pair?[-1,1]:[1]){
   const guard=guardModel([...anchor,gate.guardSide],side,gate);if(guard)guards.push(guard);
  }
  group.updateMatrixWorld(true);
  routeDoors.push({gate,group,parts,angle:anchor[2],hinges,guards,open:0,waiting:false,swing:1,access:'unbuilt'});
 }
 function mountDoorBatches(){
  // All palace door parts share a handful of draw calls.
  for(const batch of doorBatches.values()){
   const mesh=new InstancedMesh(boxG,batch.mat,batch.parts.length);
   for(const p of batch.parts)mesh.setMatrixAt(p.i,p.node.matrixWorld);
   mesh.receiveShadow=litDesktop;mesh.instanceMatrix.needsUpdate=true;
   mesh.computeBoundingSphere();mesh.boundingSphere.radius+=1.55;
   batch.mesh=mesh;scene.add(mesh);
  }
 }
 function paintDoor(d){
  for(const {pivot,side} of d.hinges)pivot.rotation.y=side*d.swing*d.open*Math.PI*.5;
  d.group.updateMatrixWorld(true);
  for(const {node,batch,i} of d.parts){batch.mesh.setMatrixAt(i,node.matrixWorld);batch.mesh.instanceMatrix.needsUpdate=true;}
 }
 function gateAtAnchor(x,z){
  return (hallPortal&&Math.hypot(x-hallPortal.x,z-hallPortal.z)<.045?hallPortal:null)||shinWing.gates.find(g=>Math.hypot(x-g.x,z-g.z)<.15)||
   grounds.gates.find(g=>Math.hypot(x-g.x,z-g.z)<.10)||
   grounds.thresholds.filter(g=>Math.hypot(x-g.x,z-g.z)<.10).map(g=>({...g,label:g.name,guardSide:1,pair:true}))[0];
 }
 function tickRouteDoors(x,z,dt,initial=false){
  for(const d of routeDoors){
   if(!d.open&&!d.waiting&&Math.abs(d.gate.x-x)>4.4&&d.access!=='portal')continue;
   if(!d.open&&!d.waiting&&Math.abs(d.gate.z-z)>4.4&&d.access!=='portal')continue;
   const q=approachGate(x,z,d.gate,d.waiting);
   const target=d.portalOpening===true||d.access==='open'&&(q.near||(!q.clear&&d.open>.55));
   if(target&&!d.waiting&&d.open<.02){
    // Use the leaf group's real local orientation. Latch it until fully
    // shut, otherwise the two leaves would flip when crossing the threshold.
    const facing=(x-d.gate.x)*Math.sin(d.angle)+(z-d.gate.z)*Math.cos(d.angle);
    d.swing=d.gate.id==='cabinet'||facing<=0?1:-1;
   }
   d.waiting=target;
   const value=gateMotion(d.open,target,dt,reduced||initial);
   if(d.open!==value){d.open=value;paintDoor(d);}
  }
 }
 function travelClear(x,z){
  return routeDoors.every(d=>{
   const g=d.gate;if(Math.abs(g.x-x)>3.2||Math.abs(g.z-z)>3.2)return true;
   const q=approachGate(x,z,g),inner=g.id==='cross'||g.id==='screen';
   if(inner&&Math.abs(q.along)<.19&&Math.abs(q.cross)>1.23&&Math.abs(q.cross)<shinWing.w+.06)return false;
   return (d.access==='open'&&d.open>=.78)||q.clear;
  });
 }
 door([0,9.30,0]);
 door([10.15,-12.95,Math.PI/2],{open:true,outer:true});
 for(const z of [-2.4,-7.2,-12.4,4.25]){
  lantern(-.10,z,z+8);
 }
 lantern(4.30,-12.95,6);lantern(8.35,-12.95,7);
 // Quiet lacquered ceiling fields inset between longer runs of timber.
 const ceilingPanel=surface('#625e57',wood,.86), ceilingInlay=surface('#536a69',wood,.86);
 function ceilingTrim(x,z,y,length,span,east=false){
  if(length<.33||span<.44)return;
  const member=(u,v,h,w,d,m,dy=0)=>box(x+(east?v:u),y+dy,z+(east?u:v),east?d:w,h,east?w:d,m);
  member(0,0,.048,span*.64,length,ceilingPanel);
  for(const s of [-1,1]){
   member(s*span*.33,0,.071,.085,length,ceilingInlay,-.014);
   member(s*span*.371,0,.094,.035,length,beamTrim,-.022);
  }
  const n=Math.max(1,Math.floor(length/2.8));
  for(let i=0;i<n;i++){
   const u=(i+.5)*length/n-length*.5;
   member(0,u,.088,span*.71,.175,mahogany,-.017);
   member(0,u,.096,span*.59,.047,ceilingInlay,-.021);
  }
 }
 // Exposed coffers, painted edge bands and roof screens.
 box(0,4.56,-2.66,4.7,.26,24.8,mahogany);box(6.26,4.56,-12.95,8.1,.26,4.6,mahogany);
 courtGallery.segment(0,9.30,0,-12.94,2.095,4.427,'cabinet');
 courtGallery.segment(2.16,-12.95,10.22,-12.95,2.091,4.427,'cabinet');
 const courtFloor=surface('#737d81',stone);loadTex('stone.webp',[courtFloor],{bump:.012,repeatX:8,repeatY:8});
 box(6.8,-.52,3.6,8.9,.61,20.5,courtFloor);
 box(6.77,-.534,-8.70,8.91,.54,4.35,courtFloor);
 const borderStone=surface('#aeaa9b',stone,.61), bankRock=surface('#686c6c',stone,.8);
 const waterCanvas=document.createElement('canvas');waterCanvas.width=256;waterCanvas.height=128;
 const wc=waterCanvas.getContext('2d');const lake=wc.createLinearGradient(0,0,256,128);
 lake.addColorStop(0,'#1c3032');lake.addColorStop(.52,'#304448');lake.addColorStop(1,'#243c40');wc.fillStyle=lake;wc.fillRect(0,0,256,128);
 for(let i=0;i<320;i++){
   const x=seed(i+4)*256,y=seed(i+25)*128,l=6+seed(i+378)*26;
   wc.strokeStyle=i%4?'#99bbc115':'#e7d4a924';wc.lineWidth=.25+seed(i+51)*.65;wc.beginPath();wc.moveTo(x,y);wc.quadraticCurveTo(x+l*.6,y+1.6,x+l,y-.47);wc.stroke();
 }
 const waterMap=new CanvasTexture(waterCanvas);waterMap.colorSpace=SRGBColorSpace;waterMap.wrapS=waterMap.wrapT=RepeatWrapping;
 waterMap.repeat.set(2.2,1.8);
 const boxArea=(r,y,h,m)=>box((r.x0+r.x1)*.5,y,(r.z0+r.z1)*.5,r.x1-r.x0,h,r.z1-r.z0,m);
 const Y=innerYard.bounds,W=innerYard.pool;
 // The nearest pond is a single, shallow basin. The saved world grid and main crossing stay fixed.
 const pondOldFoundation={x0:6,x1:30,z0:-26.5,z1:4.5};
 for(const a of [
  {...pondOldFoundation,x1:W.x0},{...pondOldFoundation,x0:W.x1},
  {x0:W.x0,x1:W.x1,z0:pondOldFoundation.z0,z1:W.z0},
  {x0:W.x0,x1:W.x1,z0:W.z1,z1:pondOldFoundation.z1}
 ])boxArea(a,-.34,.34,courtFloor);
 groundPaving.push(Y);pavingHoles.push(W,...innerYard.lawns);
 for(const a of innerYard.lawns)boxArea(a,-.045,.106,lawnMaterial);
 const runPondLife=addFirstPondLife(scene,W,waterMap,{lit:litDesktop});
 const paleStone=surface('#c0b9ab',stone,.77),stoneBead=surface('#928773',stone,.83);
 const bridgeMedal=surface('#a1865f',stone,.71,.13),carvedStone=surface('#8b7c65',stone,.89);
 const medalShell=new CylinderGeometry(.093,.099,1,16),petalRelief=new SphereGeometry(1,8,6);
 function relief(x,y,z,side){
  block(x,y,z,.99,.029,.99,carvedStone,0,medalShell,Math.PI/2);
  block(x,y,z+side*.021,.027,.030,.023,bridgeMedal,0,sphere);
  for(let j=0;j<5;j++){
   const a=j*Math.PI*2/5;
   block(x+Math.cos(a)*.045,y+Math.sin(a)*.045,z+side*.022,.028,.015,.016,bridgeMedal,0,petalRelief,0,a);
  }
 }
 const pierFoot=new CylinderGeometry(.071,.109,1,6),pierNeck=new CylinderGeometry(.087,.054,1,8);
 // Beveled piers, low spindle rails, and openings at the bridge and at two viewing bays.
 function fenceRail(x,z0,x1,z1,{bridge=false,height=.43,finish=()=>0}={}){
  const dx=x1-x,dz=z1-z0,L=Math.hypot(dx,dz);if(L<.075)return;
  const angle=-Math.atan2(dz,dx),ux=dx/L,uz=dz/L;
  const span=bridge?.50:.65,n=Math.max(1,Math.round(L/span)),piece=L/n;
  const stretch=(height-.119)/.311,shaft=y=>.119+(y-.119)*stretch;
  for(let i=0;i<n;i++){
   const u=(i+.5)*piece,cx=x+u*ux,cz=z0+u*uz,cy=finish(cx,cz);
   const rz=bridge?Math.atan2(finish(cx+.015,cz)-finish(cx-.015,cz),.030):0;
   block(cx,cy+height,cz,piece+(bridge?.012:.003),.101,.129,paleStone,angle,boxG,0,rz);
   block(cx,cy+height-.067,cz,piece-.009,.035,.109,stoneBead,angle,boxG,0,rz);
   block(cx,cy+.119,cz,piece-.011,.059,.139,borderStone,angle,boxG,0,rz);
   for(const s of [-1,1]){
    const a=u+s*piece*.24,px=x+a*ux,pz=z0+a*uz,py=finish(px,pz);
    block(px,py+shaft(.204),pz,.98,.131*stretch,.98,paleStone,angle,pierFoot);
    block(px,py+shaft(.284),pz,1,.088*stretch,1,stoneBead,angle,pierNeck);
    box(px,py+shaft(.352),pz,.111,.075*stretch,.111,borderStone,angle);
   }
  }
  for(const u of [0,L]){
   const px=x+u*ux,pz=z0+u*uz,py=finish(px,pz);
   box(px,py+.096,pz,.24,.14,.24,borderStone,angle);
   box(px,py+height*.56,pz,.183,height*.76,.183,paleStone,angle);
   box(px,py+height+.032,pz,.235,.079,.235,stoneBead,angle);
   block(px,py+height+.113,pz,.106,.074,.106,paleStone,angle,sphere);
  }
 }
 const bridge=innerYard.bridges[0],bridgeZ=(bridge.z0+bridge.z1)/2,pondBridgeWidth=bridge.z1-bridge.z0;
 for(const x of [W.x0,W.x1]){
  const mid=(W.z0+W.z1)/2,zlen=W.z1-W.z0,c=(x===W.x0?.062:-.062);
  box(x,-.258,mid,.29,.61,zlen+.13,bankRock);
  box(x,.056,mid,.291,.113,zlen+.18,borderStone);
  box(x,.118,mid,.326,.047,zlen+.18,stoneBead);
  for(const [a,b] of [[W.z0+.2,bridge.z0-.43],[bridge.z1+.39,-10.51],[-9.21,W.z1-.21]]){
   fenceRail(x+c,a,x+c,b);
  }
 }
 for(const z of [W.z0,W.z1]){
  const x=(W.x0+W.x1)*.5,w=W.x1-W.x0,c=(z===W.z0?.073:-.073);
  box(x,-.258,z,w,.60,.24,bankRock);
  box(x,.057,z,w-.19,.112,.29,borderStone);
  box(x,.116,z,w-.23,.047,.31,stoneBead);
  fenceRail(W.x0+.24,z+c,W.x1-.24,z+c);
 }
 bridgePaving(bridge,courtyardElevation);
 const count=21,dx=(bridge.x1-bridge.x0)/count;
 for(let j=0;j<count;j++){
  const x=bridge.x0+(j+.5)*dx,y=courtyardElevation(x,bridgeZ);
  const a=Math.atan2(courtyardElevation(x+.01,bridgeZ)-courtyardElevation(x-.01,bridgeZ),.02);
  block(x,y-.209,bridgeZ,dx+.022,.362,pondBridgeWidth+.30,bankRock,0,boxG,0,a);
  for(const z of [bridge.z0-.155,bridge.z1+.155]){
   block(x,y-.062,z,dx-.013,.173,.129,j%4?borderStone:paleStone,0,boxG,0,a);
   block(x,y+.028,z,dx+.004,.044,.159,stoneBead,0,boxG,0,a);
   if(j%3===1)relief(x,y-.033,z+(z>bridgeZ?.071:-.071),z>bridgeZ?1:-1);
  }
 }
 for(const z of [bridge.z0-.106,bridge.z1+.106]){
  const xf=x=>courtyardElevation(x,bridgeZ);
  const sections=[bridge.x0+.05,bridge.x0+1.50,(bridge.x0+bridge.x1)*.5,bridge.x1-1.50,bridge.x1-.05];
  fenceRail(sections[0],z,sections.at(-1),z,{bridge:true,height:.69,finish:xf});
  for(const x of sections.slice(1,-1)){
   const h=xf(x);box(x,h+.379,z,.162,.757,.206,paleStone);
   box(x,h+.749,z,.224,.098,.253,stoneBead);
   block(x,h+.831,z,.122,.109,.122,paleStone,0,sphere);
  }
 }
 // A distant enclosure and roofs outside the playable footprint establish the
 // courtyard view without opening its navigation yet.
 function distantHall(x,z,w,d){
  box(x,-.05,z,w+.6,.42,d+.75,plinth);
  box(x,1.53,z,w,2.7,d,plaster);
  const face=z+d/2+.065;
  for(let j=-Math.floor(w/2);j<=Math.floor(w/2);j+=2){
    box(x+j,1.43,face,.15,2.63,.18,red);
    lattice([x+j+.82,face,Math.PI],1.28,1.71,.76,true);
  }
  const rad=Math.atan2(1.06,d/2);
  for(const s of [-1,1]){
    block(x,3.34,z+s*d*.26,w+.85,.16,Math.hypot(d/2,1.06)+.65,darkRoof,0,boxG,s*rad);
    box(x,2.83,z+s*(d/2+.35),w+.94,.16,.17,edgeRoof);
  }
  box(x,3.91,z,w+.46,.17,.15,edgeRoof);
 }

 // The court's edges are finished exterior facades and three clearly shut gates.
 // A continuous stone skirting face with metric UVs. No layered stone-on-stone faces.
 const skirtCanvas=document.createElement('canvas');skirtCanvas.width=512;skirtCanvas.height=128;
 const sc=skirtCanvas.getContext('2d');sc.fillStyle='#938e80';sc.fillRect(0,0,512,128);
 sc.globalAlpha=.38;sc.drawImage(stone.image,0,0,512,128);sc.globalAlpha=1;
 for(let row=0;row<2;row++){
  const y=row*64,offset=row*64;
  for(let j=-1;j<4;j++){
   const x=j*128+offset;
   sc.fillStyle=j%3?'#615b5015':'#e0d7b921';sc.fillRect(x,y,128,64);
   sc.fillStyle='#504b413e';sc.fillRect(x,y,128,2);sc.fillRect(x,y,2,64);
   sc.fillStyle='#d5cec01f';sc.fillRect(x+2,y,1,64);
  }
 }
 const skirtMap=new CanvasTexture(skirtCanvas);skirtMap.colorSpace=SRGBColorSpace;
 skirtMap.wrapS=skirtMap.wrapT=RepeatWrapping;skirtMap.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const skirtMat=surface('#ada99e',skirtMap,.94,0,{side:DoubleSide});
 const skirtXYZ=[],skirtUV=[],skirtIndex=[];
 function skirtSegment(x,z,len,alongX){
  for(const sign of [-1,1]){
   const d=sign*.218, lo=.035, hi=.375, hw=len*.5,n=skirtXYZ.length/3;
   const near=alongX?x-hw:z-hw,far=near+len;
   if(alongX)skirtXYZ.push(near,lo,z+d,far,lo,z+d,near,hi,z+d,far,hi,z+d);
   else skirtXYZ.push(x+d,lo,near,x+d,lo,far,x+d,hi,near,x+d,hi,far);
   skirtUV.push(near/2.86,0,far/2.86,0,near/2.86,1,far/2.86,1);
   skirtIndex.push(n,n+1,n+2,n+2,n+1,n+3);
  }
 }
 function flushWallSkirts(){
  const m=new BufferGeometry();
  m.setIndex(skirtIndex);m.setAttribute('position',new Float32BufferAttribute(skirtXYZ,3));
  m.setAttribute('uv',new Float32BufferAttribute(skirtUV,2));m.computeVertexNormals();
  const mesh=new Mesh(m,skirtMat);mesh.receiveShadow=litDesktop;scene.add(mesh);
 }
 function detailedWall(x,z,len,alongX){
  if(len<.08)return;
  const along=(at,y,w,h,d,m)=>box(x+(alongX?at:0),y,z+(alongX?0:at),alongX?w:d,h,alongX?d:w,m);
  along(0,.202,len,.40,.408,plinth);
  skirtSegment(x,z,len,alongX);
  along(0,.415,len,.087,.445,borderStone);
  along(0,2.38,len,.051,.365,carved);
  along(0,2.528,len+.035,.073,.485,timber);
  for(const side of [-1,1]){
   const wid=.14;
   box(x+(alongX?0:side*.255),2.581,z+(alongX?side*.255:0),alongX?len+.04:wid,.07,alongX?wid:len+.04,edgeRoof);
  }
  const count=Math.floor(len/3.25);
  for(let i=1;i<=count;i++)along((i/(count+1)-.5)*len,.21,.115,.38,.451,borderStone);
 } function wallX(x,z0,z1){
   const mid=(z0+z1)/2,len=z1-z0;
   box(x,1.18,mid,.29,2.52,len,plaster);
   detailedWall(x,mid,len,false);
   box(x,2.52,mid,.53,.17,len+.12,darkRoof);
   box(x-.13,2.43,mid,.17,.061,len+.10,edgeRoof);
 }
 function wallZ(z,x0,x1){
   const mid=(x0+x1)/2,len=x1-x0;
   box(mid,1.18,z,len,2.52,.29,plaster);
   detailedWall(mid,z,len,true);box(mid,2.52,z,len+.12,.17,.53,darkRoof);
   box(mid,2.42,z+.13,len+.10,.058,.17,edgeRoof);
 }
 const east=innerYard.exits.east,south=innerYard.exits.south,north=innerYard.exits.north;
 wallX(Y.x1+.3,Y.z0,east.z-1.42);wallX(Y.x1+.3,east.z+1.42,Y.z1);
 wallZ(Y.z1-.24,Y.x0,south.x-1.42);wallZ(Y.z1-.24,south.x+1.42,Y.x1+.34);
 wallZ(Y.z0-.23,Y.x0,north.x-1.42);wallZ(Y.z0-.23,north.x+1.42,Y.x1+.34);
 // The original gallery mouth was rimmed for an open arch; its nearly four
 // metre gap did not match the later door. Return the wall onto both jambs.
 const westYardDoor=shinWing.gates.find(g=>g.id==='yard');
 wallX(Y.x0+.225,Y.z0,westYardDoor.z-DOOR_FRAME.wallReturn);
 wallX(Y.x0+.225,westYardDoor.z+DOOR_FRAME.wallReturn,Y.z1);
 function shutGate(x,z,angle,open=false,details={}){
   const anchor=[x,z,angle];door(anchor,{outer:true,open,...details});
   const rotX=Math.cos(angle),rotZ=-Math.sin(angle);
   for(const side of [-1,1])column(x+side*1.76*rotX,z+side*1.76*rotZ,4.03);
   if(details.wingRoof)return;
   for(let j=-2;j<=2;j++){
    const far=j*.22;
    local(anchor,0,4.512-Math.abs(j)*.123,far,4.31+Math.abs(j)*.14,.122,.277,darkRoof);
   }
   local(anchor,0,4.67,0,4.48,.082,.15,edgeRoof);
   local(anchor,0,4.09,0,4.10,.15,.916,teal);
 }
 shutGate(Y.x1+.26,east.z,Math.PI/2,true);
 shutGate(south.x,Y.z1-.17,0,south.open,{id:"yardSouth",label:south.label});
 shutGate(north.x,Y.z0-.16,Math.PI,north.open,{id:"yardNorth",label:north.label});
 // Warm local light and a phoenix panel borrowed from the cabinet's palette;
 // the rest of the palace retains its current lighting.
 const pondGate=[Y.x1+.26,east.z,Math.PI/2];
 const pondBronze=surface('#a78350',null,.61,.29),darkLacquer=surface('#4e382c',wood,.69);
 local(pondGate,0,3.98,-.53,2.038,.78,.145,darkLacquer);
 local(pondGate,0,3.982,-.61,1.77,.753,.032,pondGateArt);
 for(const y of [3.59,4.37])local(pondGate,0,y,-.608,2.11,.039,.096,pondBronze);
 for(const side of [-1,1]){
  const i=side*1.196;
  local(pondGate,i,3.945,-.57,.246,.63,.089,red);
  local(pondGate,i,4.31,-.567,.332,.07,.155,pondBronze);
  local(pondGate,side*1.56,4.22,-.427,.294,.13,.28,teal);
  local(pondGate,side*1.56,4.13,-.431,.225,.06,.237,pondBronze);
  local(pondGate,side*1.57,3.65,-.396,.401,.12,.27,carved);
 }
 for(let j=0;j<12;j++){
  const u=(j-5.5)*.291;
  local(pondGate,u,4.315,-.654,.093,.083,.05,[teal,pondBronze,timber][j%3]);
 }
 const pools=[
  [16.29,-14.70,13.2],[16.29,-11.25,10.6],
  [25.39,-14.51,10.1],[25.39,-11.27,12.8]
 ];
 for(const [x,z,intensity] of (litDesktop?pools:[pools[0],pools[3]])){
  const light=new PointLight('#ffbb78',intensity,5.6,2);
  light.position.set(x,1.71,z);scene.add(light);
  overlay(x+.38,.012,z,1.24,shadow,false,.73,.11);
 }
 const pondRock=new IcosahedronGeometry(1,1),courtyardMoss=surface('#4e5441',stone,.99),blackRock=surface('#5c584c',stone,.96);
 for(const tree of innerYard.trees){
  for(let j=0;j<7;j++){
   const a=j*2.399+tree.variant*.58,r=.14+seed(j+tree.variant*27)*.11;
   const x=tree.x+Math.cos(a)*r,z=tree.z+Math.sin(a)*r;
   block(x,.038,z,.093+seed(j+19)*.043,.071+seed(j+10)*.055,.084,j%3?blackRock:courtyardMoss,a,pondRock,.16,.22);
  }
  overlay(tree.x,.019,tree.z,2.14,shadow,false,.67,.34);
 }

 const streetModel=makeStreetLantern({block,surface:lampSurface,stone,wood});
 const legacyCanopies=[],legacyStands=[],inGallery=galleryCover(grounds.galleries);
 function streetLamp(x,z,elevation=0){
  [x,z]=streetLampPosition(x,z,elevation);
  if(elevation<3&&(inGallery(x,z,.22)||legacyCovered(legacyCanopies,x,z)))return false;
  if(elevation<3)finishLamps.push([x,z,4.0,.76]);
  streetModel(x,z,elevation);return [x,z];
 }
 function lanternStand(x,z){legacyStands.push([x,z]);}
 for(const [x,z] of innerYard.posts)lanternStand(x,z);
 const R=residencePlan.bounds,rx=R.x1+.19,rn=R.z0-.18,rs=R.z1+.18;
 // Covered connection deliberately turns away from the public axis.
 // Wall openings and floors use the same metre grid as the movement bounds.
 function passageWall(x0,z0,x1,z1,blank=false){
  const alongX=z0===z1,w=alongX?x1-x0:z1-z0;
  const x=(x0+x1)*.5,z=(z0+z1)*.5;
  box(x,1.9,z,alongX?w:.185,3.8,alongX?.185:w,plaster);
  box(x,.49,z,alongX?w:.214,.78,alongX?.214:w,mahogany);
  box(x,.91,z,alongX?w:.227,.084,alongX?.227:w,carved);
  const panels=Math.max(1,Math.floor(w/1.13));
  if(w>.39)for(let q=0;q<panels;q++)for(const d of [-.118,.118]){
   const a=((q+.5)/panels-.5)*w,panel=w/panels-.091;
   box(x+(alongX?a:d),.47,z+(alongX?d:a),alongX?panel:.043,.47,alongX?.043:panel,carved);
   box(x+(alongX?a:d*1.22),.47,z+(alongX?d*1.22:a),alongX?panel-.068:.018,.36,alongX?.018:panel-.068,mahogany);
  }
  for(const yy of [3.51,3.65,3.87]){
   box(x,yy,z,alongX?w:.22,.075,alongX?.22:w,yy===3.65?ornament:carved);
  }
  if(blank)return;
  for(const [q,axis] of [[.23,1],[.77,-1]]){
   const f=alongX?x0+w*q:x0,g=alongX?z0:z0+w*q,L=Math.min(1.05,w*.36);
   box(f,2.035,g,alongX?L:.226,1.35,alongX?.226:L,mahogany);
   const a=alongX?[f,g+.173,Math.PI]:[f+.173,g,-Math.PI/2];
   const b=alongX?[f,g-.173,0]:[f-.173,g,Math.PI/2];
   lattice(a,L-.11,1.29,1.39,true);lattice(b,L-.11,1.29,1.39,true);
  }
 }
 for(const v of [
  [34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],
  [38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],
  [38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]
 ])passageWall(...v);
 // Draw the union once at each height, so adjoining legs of the passage do
 // not put coplanar floors or ceiling panels over each other at the turn.
 function layerUnion(areas,y,depth,mat){
  if(y>3)legacyCanopies.push(...areas);
  const cuts=axis=>Array.from(new Set(areas.flatMap(a=>[a[axis+'0'],a[axis+'1']]))).sort((a,b)=>a-b);
  const xs=cuts('x'),zs=cuts('z');
  for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
    const [x0,x1,z0,z1]=[xs[i-1],xs[i],zs[j-1],zs[j]],x=(x0+x1)*.5,z=(z0+z1)*.5;
    if(areas.some(a=>inRect(a,x,z)))boxArea({x0,x1,z0,z1},y,depth,mat);
  }
 }
 const covered=residencePlan.approach.slice(0,4);
 groundPaving.push(...residencePlan.approach);
 layerUnion(covered,4.14,.28,mahogany);
 courtGallery.segment(34.85,-12.95,39.19,-12.95,1.23,3.997,'first-court');
 courtGallery.segment(40.74,-11.72,40.74,-18.95,1.44,3.997,'first-court');
 courtGallery.segment(42.29,-17.45,44.45,-17.45,1.16,3.997,'first-court');
 for(const [x,z,i] of [[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])lantern(x,z,i);
 groundPaving.push(R);pavingHoles.push(...residencePlan.lawns);
 for(const a of residencePlan.lawns)boxArea(a,-.045,.106,lawnMaterial);
 wallX(R.x0-.16,R.z0,-18.80);wallX(R.x0-.16,-16.08,R.z1);
 shutGate(R.x0-.13,residencePlan.entries.toCourt.z,Math.PI/2,true);
 const re=residencePlan.exits.east,rnorth=residencePlan.exits.north,rsouth=residencePlan.exits.south;
 wallX(rx,R.z0,re.z-1.42);wallX(rx,re.z+1.42,R.z1);
 wallZ(rn,R.x0,rnorth.x-1.42);wallZ(rn,rnorth.x+1.42,R.x1+.19);
 wallZ(rs,R.x0,rsouth.x-1.42);wallZ(rs,rsouth.x+1.42,R.x1+.19);
 shutGate(rx,re.z,Math.PI/2,re.open);
 shutGate(rnorth.x,rn,Math.PI,rnorth.open,{id:"residenceNorth",label:rnorth.label});shutGate(rsouth.x,rs,0,rsouth.open,{id:"residenceSouth",label:rsouth.label});
 distantHall(47.22,-28.54,8.63,3.71);distantHall(60.35,-4.75,6.65,3.66);
 for(const [x,z] of residencePlan.posts)lanternStand(x,z);
 const N=northResidence.bounds, NG=northResidence.northGate, EG=northResidence.eastGate;
 const nz=N.z0-.18,sz=N.z1+.18,ex=N.x1+.18,wx=N.x0-.15;
 const narrowX=54.34, doorLeft=52.92, doorRight=55.76;
 // The north passage starts at precisely the old court's open gate.
 groundPaving.push(...northResidence.approach);
 layerUnion(northResidence.approach,4.18,.24,mahogany);
 courtGallery.segment(narrowX,-25.1,narrowX,-30.94,1.26,4.057,'north-court');
 for(const x of [doorLeft,doorRight])passageWall(x,-31.0,x,-24.83);
 lantern(narrowX,-28.16,18);
 groundPaving.push(N);pavingHoles.push(...northResidence.lawns);
 for(const a of northResidence.lawns)boxArea(a,-.045,.106,lawnMaterial);
 wallZ(sz,N.x0,doorLeft);wallZ(sz,doorRight,N.x1);
 shutGate(narrowX,sz,Math.PI,true,{id:"northCourtSouth",label:"Южные ворота северного двора"});
 wallZ(nz,N.x0,NG.x-1.42);wallZ(nz,NG.x+1.42,N.x1);
 wallX(ex,N.z0,EG.z-1.42);wallX(ex,EG.z+1.42,N.z1);
 shutGate(NG.x,nz,Math.PI,NG.open,{id:"northCourtNorth",label:NG.label});shutGate(ex,EG.z,Math.PI/2,EG.open,{id:"northCourtEast",label:EG.label});
 const nw=northResidence.westGate;wallX(wx,N.z0,nw.z-1.42);wallX(wx,nw.z+1.42,N.z1);shutGate(wx,nw.z,-Math.PI/2,nw.open,{id:"northCourtWest",label:nw.label});
 // Simple walkable west arcade; no furniture interactions in this pass.
 for(let i=0;i<northResidence.arcade.length;i++){
  const z=northResidence.arcade[i];
  column(46.10,z,3.81);column(47.24,z,3.81);
  if(northResidence.arcade[i+1]-z<2.1){
   const mid=z+.98;
   courtGallery.segment(46.64,z+.085,46.64,z+1.88,.84,4.21,'north-court');
   box(46.64,4.35,mid,1.73,.27,2.00,mahogany);
   box(46.64,4.52,mid,2.06,.17,2.05,darkRoof);
  }
 }
 distantHall(47.47,-47.33,8.95,3.92);distantHall(60.49,-48.16,8.48,3.89);
 for(const [x,z] of northResidence.posts)lanternStand(x,z);
 const G=gardenPlan.bounds,pond=gardenPlan.pond,gn=gardenPlan.northGate,ge=gardenPlan.eastGate;
 const gardenCenter=gardenPlan.entry.x,leftMouth=52.88,rightMouth=55.80;
 // Short passage keeps its floor, camera and route contiguous with the old gate.
 groundPaving.push(...gardenPlan.approach);
 layerUnion(gardenPlan.approach,4.23,.23,mahogany);
 courtGallery.segment(gardenCenter,-45.14,gardenCenter,-51.20,1.29,4.111,'chamber-garden');
 for(const x of [leftMouth,rightMouth])passageWall(x,-51.32,x,-44.5);
 lantern(gardenCenter,-48.23,21);
 wallZ(G.z1+.15,G.x0,leftMouth);wallZ(G.z1+.15,rightMouth,G.x1);
 shutGate(gardenCenter,G.z1+.114,Math.PI,true,{id:"gardenSouth",label:"Ворота сада"});
 wallZ(G.z0-.18,G.x0,gn.x-1.42);wallZ(G.z0-.18,gn.x+1.42,G.x1+.19);
 wallX(G.x1+.18,G.z0,ge.z-1.42);wallX(G.x1+.18,ge.z+1.42,G.z1);
 // Behind the pedestrian bridge, three barred view bays frame foliage;
 // the west garden wall is still a wall, not a new walkable shortcut.
 const vistaX=G.x0-.16,vistaA=-64.53,vistaB=-58.69,vistaLength=vistaB-vistaA;
 wallX(vistaX,G.z0,vistaA);wallX(vistaX,vistaB,G.z1);
 const vistaZ=(vistaA+vistaB)*.5;
 box(vistaX,.37,vistaZ,.29,.80,vistaLength,plaster);
 box(vistaX,.77,vistaZ,.35,.095,vistaLength,paleStone);
 box(vistaX,2.38,vistaZ,.31,.26,vistaLength,plaster);
 detailedWall(vistaX,vistaZ,vistaLength,false);
 box(vistaX,2.52,vistaZ,.53,.17,vistaLength+.12,darkRoof);
 for(let i=0;i<3;i++){
  const L=vistaLength/3,z=vistaA+(i+.50)*L;
  lattice([vistaX+.149,z,Math.PI/2],L-.31,1.34,.83,false);
 }
 for(let i=0;i<=3;i++){
  const z=vistaA+vistaLength*i/3;
  box(vistaX,1.53,z,.299,1.51,.287,mahogany);
 }
 // The far end is a layered garden view beyond the existing perimeter.
 // Reuse the streamed plant atlas; no new landscape image or collision.
 for(const [kind,x,z,h,index] of [
  ['pine',42.93,-59.2,6.35,282],['cypress',41.58,-64.7,7.15,139],
  ['pine',39.45,-66.1,7.1,287],['pine',39.8,-56.13,5.25,227],
  ['cypress',44.10,-66.7,6.08,284],['pine',43.43,-56.52,5.2,219]
 ])planting.record(kind,x,z,h,index);
 for(let i=0;i<20;i++)planting.record(i%3?'shrub':'flower',42.9+seed(i+756)*1.51,-56.4-seed(i+903)*10.25,.42+(i%6)*.17,359+i);
 for(const x of [38.32,42.85])for(const z of [-63.03,-60.25]){
  box(x,.15,z,.47,.29,.47,white);cyl(x,1.74,z,.14,3.2,red);
 }
 box(40.585,3.33,-61.64,4.91,.24,3.2,mahogany);
 artCourtRoof(meshPaving,box,cyl,artCourt,mahogany,40.585,-61.64,5.0,3.1,3.52,1.23);
 shutGate(gn.x,G.z0-.18,Math.PI,gn.open,{id:"gardenNorth",label:gn.label});shutGate(G.x1+.18,ge.z,Math.PI/2,ge.open,{id:"gardenEast",label:ge.label});
 // Cut an actual basin from the lawn plane. The edge follows gardenAt's ellipse.
 const cb=chamberBridge,bc=(cb.z0+cb.z1)*.5;
 const archHeight=x=>chamberBridgeHeight(x,bc);
 bridgePaving(cb,chamberBridgeHeight);
 for(let i=0;i<32;i++){
  const w=(cb.x1-cb.x0)/32,x=cb.x0+(i+.5)*w,y=archHeight(x);
  const tilt=Math.atan2(archHeight(x+.05)-archHeight(x-.05),.10);
  block(x,y-.103,bc,w+.007,.221,cb.z1-cb.z0+.045,plinth,0,boxG,0,tilt);
  if(i<4||i>27)box(x,-.157,bc,w+.004,.29,cb.z1-cb.z0+.10,bankRock);
 }
 for(const zz of [cb.z0+.011,cb.z1-.011])
  fenceRail(cb.x0+.08,zz,cb.x1-.08,zz,{bridge:true,height:.73,finish:archHeight});
 // Stone floral panels follow the bridge's real curve, inside the rail
 // posts. Reflection patches are a single batch over water, not lights.
 const bridgeCarving=courtGallery.style('chamber-garden').relief;
 for(const z of [cb.z0+.008,cb.z1-.008])for(let q=0;q<7;q++){
  const x=cb.x0+(q+1.12)*(cb.x1-cb.x0)/8.45,y=archHeight(x);
  block(x,y+.378,z,.66,.29,.47,paleStone,0,bridgeCarving);
 }
 if(finishPhase==='night'){
  const positions=[],uvs=[],tri=[];
  for(const [x,z,w,d] of [[48.20,-59.87,.30,.73],[50.97,-59.88,.37,1.10],[49.1,-63.72,.38,1.6],[51.1,-63.55,.27,.87],[48.34,-62.96,.28,.59]]){
   const t=positions.length/3,h=-.090;
   positions.push(x-w,h,z-d,x-w,h,z+d,x+w,h,z-d,x+w,h,z+d);
   uvs.push(0,0,0,1,1,0,1,1);tri.push(t,t+1,t+2,t+1,t+3,t+2);
  }
  const geo=new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uvs,2));geo.setIndex(tri);
  const gleam=new Mesh(geo,new MeshBasicMaterial({map:glow,color:'#ffb56f',opacity:.34,transparent:true,depthWrite:false,blending:AdditiveBlending}));
  gleam.renderOrder=3;scene.add(gleam);
 }
 const turf=new Shape();
 turf.moveTo(G.x0,-G.z0);turf.lineTo(G.x1,-G.z0);turf.lineTo(G.x1,-G.z1);turf.lineTo(G.x0,-G.z1);turf.closePath();
 const hole=new Path();hole.absellipse(pond.x,-pond.z,pond.rx+.08,pond.rz+.08,0,Math.PI*2,true);
 turf.holes.push(hole);
 const g=new ShapeGeometry(turf,42), uv=g.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.12,uv.getY(i)*.12);
 const turfMesh=new Mesh(g,lawnMaterial);turfMesh.rotation.x=-Math.PI*.5;turfMesh.position.y=.008;
 turfMesh.receiveShadow=litDesktop;scene.add(turfMesh);
 const gardenPondLife=addGardenPondLife(scene,{
  x:pond.x,z:pond.z,rx:pond.rx+.045,rz:pond.rz+.045,y:-.093,oval:true,
  clusters:[[-1.28,-.88,1.04,'#d58f96'],[.93,2.13,.91,'#eadac0'],[.63,-2.36,.74,'#c67580']],
  lanes:[koiLane('shiroUtsuri',5,0,0,1.30,2.20,.28,.00024),koiLane('yamabuki',4,-.26,.81,1.08,1.5,2.25,.00042,.115),[.12,.03,.83,1.64,.74,2.41,.00044,'vermilion','goldfish',.104],[.43,.37,1.07,1.53,.61,4.14,.00043,'apricot','goldfish',.113],...school(-.13,-1.04,.75,1.53,{scale:.34,phase:.3})]
 },waterMap,{lit:litDesktop});
 const bankOutcrop=new IcosahedronGeometry(1,1);
 for(const [a,r,h] of [[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.20],[4.51,.34,.36],[4.75,.28,.31]]){
  const px=pond.x+Math.cos(a)*(pond.rx-.22),pz=pond.z+Math.sin(a)*(pond.rz-.27);
  block(px,h*.27-.077,pz,r,h*.68,r*.81,a>2&&a<3?plinth:borderStone,a,bankOutcrop,.12,.34);
 }
 for(let i=0;i<56;i++){
  const a=i/56*Math.PI*2,b=(i+1)/56*Math.PI*2;
  const x1=pond.x+Math.cos(a)*(pond.rx+.105),x2=pond.x+Math.cos(b)*(pond.rx+.105);
  const z1=pond.z+Math.sin(a)*(pond.rz+.105),z2=pond.z+Math.sin(b)*(pond.rz+.105);
  const w=Math.hypot(x2-x1,z2-z1);
  const angle=-Math.atan2(z2-z1,x2-x1),x=(x1+x2)*.5,z=(z1+z2)*.5;
  box(x,-.163,z,w+.02,.25,.174,plinth,angle);
  box(x,-.029,z,w+.009,.132,.197,i%5===0?plinth:borderStone,angle);
  box(x,.043,z,w+.004,.031,.150,paleStone,angle);
 }
 // Continuous paved ribbons share the exact centre lines of the walking terrain.
 const gardenStone=surface('#c0bcab',pavingMap,.94,0,{side:DoubleSide});
 function gardenRibbons(plan){for(const line of plan.paths){
  const coords=[],uvs=[],idx=[];
  for(let i=0;i<line.length;i++){
    const [x,z]=line[i],[a,b]=line[Math.max(0,i-1)],[c,d]=line[Math.min(line.length-1,i+1)];
    const length=Math.hypot(c-a,d-b),r=plan.pathHalfWidth;
    for(const sign of [-1,1]){
      const px=x+(d-b)/length*r*sign,pz=z-(c-a)/length*r*sign;
      coords.push(px,.026,pz);uvs.push(px/4.24,-pz/4.24);
    }
    if(i>0){const j=i*2;idx.push(j-2,j-1,j,j,j-1,j+1);}
  }
  const geo=new BufferGeometry();geo.setIndex(idx);geo.setAttribute('position',new Float32BufferAttribute(coords,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uvs,2));geo.computeVertexNormals();
  const path=new Mesh(geo,gardenStone);path.receiveShadow=litDesktop;scene.add(path);
 }
 }
 gardenRibbons(gardenPlan);
 // Walkable painted arcade, using the same path and camera as the garden.
 // Low stone columns and continuous glazed eaves keep the silhouette readable.
 const ar=pondArcade,arL=arcadeLength,arYaw=Math.atan2(ar.z-ar.b,ar.a-ar.x);
 const arcadeStone=surface('#c1b19a',stone,.86),arcadeTile=surface('#3d5151',null,.72);
 const arcadeTileRidge=surface('#283837',null,.78),lacquerEbony=surface('#4c3025',wood,.61,.08);
 const gildedEdge=surface('#ac793e',wood,.61,.13);
 finish.register('stone',[arcadeStone]);finish.register('slate',[arcadeTile,arcadeTileRidge]);finish.register('timber',[lacquerEbony]);
 courtGallery.segment(ar.x,ar.z,ar.a,ar.b,ar.half+.06,3.54,'pond-arcade',{bay:2.55});
 const arcadeBox=(u,v,y,w,h,d,m,tilt=0)=>{
  const [x,z]=arcadePoint(u,v);block(x,y,z,w,h,d,m,arYaw,boxG,tilt);
 };
 legacyCanopies.push({x0:Math.min(ar.x,ar.a)-.9,x1:Math.max(ar.x,ar.a)+.9,z0:ar.b,z1:ar.z});
 for(const {x,z} of arcadePosts){
  box(x,.09,z,.51,.18,.51,plinth,arYaw);box(x,.226,z,.44,.10,.44,arcadeStone,arYaw);
  cyl(x,1.79,z,.184,3.05,arcadeStone);
  cyl(x,.31,z,.202,.083,stoneBead);cyl(x,3.275,z,.208,.09,arcadeStone);
  box(x,3.39,z,.51,.15,.51,lacquerEbony,arYaw);box(x,3.482,z,.62,.045,.58,gildedEdge,arYaw);
 }
 // Concave transverse profile with lifted eaves; seam spacing follows roof pitch.
 const roofH=v=>4.35-.89*(v/1.76)+.19*(v/1.76)**4;
 const roofVertices=[],roofIndex=[],roofUv=[];
 for(let i=0;i<17;i++){
  const v=(i-8)*.22,y=roofH(Math.abs(v));
  for(const u of [-.315,arL+.315]){
   const [x,z]=arcadePoint(u,v);roofVertices.push(x,y,z);roofUv.push(u*.52,v*.52);
  }
  if(i){const n=i*2;roofIndex.push(n-2,n,n-1,n-1,n,n+1);}
 }
 const arcadeRoof=new BufferGeometry();
 arcadeRoof.setAttribute('position',new Float32BufferAttribute(roofVertices,3));
 arcadeRoof.setAttribute('uv',new Float32BufferAttribute(roofUv,2));
 arcadeRoof.setIndex(roofIndex);arcadeRoof.computeVertexNormals();
 arcadeTile.side=DoubleSide;
 const arcadeRoofMesh=new Mesh(arcadeRoof,arcadeTile);
 arcadeRoofMesh.castShadow=litDesktop;arcadeRoofMesh.receiveShadow=litDesktop;scene.add(arcadeRoofMesh);
 arcadeBox(arL*.5,0,4.396,arL+.69,.105,.15,arcadeTileRidge);
 for(const side of [-1,1]){
  arcadeBox(arL*.5,side*1.76,roofH(1.76)-.015,arL+.67,.082,.084,lacquerEbony);
  for(let i=0;i<=Math.ceil((arL+.30)/.255);i++){
   const u=-.13+i*(arL+.26)/Math.ceil((arL+.30)/.255);
   const [x,z]=arcadePoint(u,side*1.782);block(x,roofH(1.76)+.018,z,.038,.058,.056,arcadeTileRidge,arYaw,sphere);
  }
  for(const u of [-.29,arL+.29])arcadeBox(u,side*1.69,roofH(1.69)+.072,.22,.12,.19,arcadeTileRidge);
 }
 for(const u of [arL*.25,arL*.75]){
  const [x,z]=arcadePoint(u,.0);galleryLamp(x,z,3.46);
 }
 const pav=gardenPlan.pavilion,pavX=pav.x,pavZ=pav.z;
 const ring=(y,top,bottom,h,mat)=>{
  const piece=new Mesh(new CylinderGeometry(top,bottom,h,6),mat);
  piece.rotation.y=Math.PI/6;piece.position.set(pavX,y,pavZ);piece.castShadow=litDesktop;piece.receiveShadow=litDesktop;scene.add(piece);
 };
 ring(-.04,2.38,2.41,.10,borderStone);
 ring(.01,2.35,2.39,.06,plinth);
 for(const [x,z] of pav.columns){column(x,z);}
 ring(4.24,2.61,2.62,.16,ornament);
 courtGallery.segment(pavX-1.42,pavZ,pavX+1.42,pavZ,1.46,4.154,'chamber-garden',{edges:false});
 ring(4.38,2.86,2.89,.12,edgeRoof);
 ring(4.55,2.98,3.12,.213,darkRoof);
 ring(4.89,2.35,2.98,.49,darkRoof);
 ring(5.34,1.08,2.36,.41,darkRoof);
 ring(5.62,.40,1.08,.22,edgeRoof);
 cyl(pavX,5.88,pavZ,.115,.39,gold);
 lantern(pavX,pavZ,26);
 for(const [x,z] of gardenPlan.lamps)lanternStand(x,z);
 const rockShape=new IcosahedronGeometry(1,1);
 for(const [i,t] of gardenPlan.rocks.entries()){
   block(t.x,t.h*.34,t.z,t.r,t.h*.67,t.r*.77,i%2?plinth:borderStone,i*.86,rockShape,.19,.28);
 }
 distantHall(48.05,-75.25,8.8,4.0);distantHall(60.16,-75.14,8.9,3.85);

 // East garden: flat approach, low stone arch and two dry routes around the water.
 const E=eastGardenPlan.bounds,ep=eastGardenPlan.approach,ew=eastGardenPlan.water,eb=eastGardenPlan.bridge;
 const westWall=E.x0-.16, eastWall=E.x1+.18, midZ=ge.z;
 groundPaving.push(ep);
 for(const z of [midZ-1.41,midZ+1.41])wallZ(z,ge.x,westWall);
 wallX(westWall,E.z0,midZ-1.42);wallX(westWall,midZ+1.42,E.z1);
 shutGate(westWall,midZ,Math.PI/2,true,{id:"eastGardenWest",label:"Ворота Восточного сада"});
 wallZ(E.z0-.16,westWall,eastWall);wallZ(E.z1+.16,westWall,eastWall);
 const ee=eastGardenPlan.eastGate;
 wallX(eastWall,E.z0,ee.z-1.42);wallX(eastWall,ee.z+1.42,E.z1);

 const grassRect=(x0,x1,z0,z1)=>box((x0+x1)/2,-.019,(z0+z1)/2,x1-x0,.052,z1-z0,lawnMaterial);
 grassRect(E.x0,ew.x0,E.z0,E.z1);grassRect(ew.x1,E.x1,E.z0,E.z1);
 grassRect(ew.x0,ew.x1,E.z0,ew.z0);grassRect(ew.x0,ew.x1,ew.z1,E.z1);
 const eastPondLife=addGardenPondLife(scene,{
  x:(ew.x0+ew.x1)*.5,z:(ew.z0+ew.z1)*.5,rx:(ew.x1-ew.x0)*.5,rz:(ew.z1-ew.z0)*.5,y:-.115,bridgeGap:[eb.z0-(ew.z0+ew.z1)*.5,eb.z1-(ew.z0+ew.z1)*.5],
  clusters:[[-.54,-4.75,.9,'#e1a1aa'],[.54,-2.9,.88,'#f1e2c6'],[-.48,2.61,.92,'#c97e92'],[.50,4.59,.78,'#e6b3ab']],
  lanes:[koiLane('asagi',6,0,-3.96,.62,1.93,1.32,.00025),koiLane('kohaku',4,-.24,-3.90,.57,1.39,3.9,.00044,.117),[0,3.54,.58,1.87,.81,3.14,.00042,'apricot','goldfish',.109],[.15,3.56,.54,1.58,.65,4.7,.00046,'vermilion','goldfish',.099],...school(.10,-3.61,.39,1.52,{scale:.36,phase:.83})]
 },waterMap,{lit:litDesktop});
 for(const x of [ew.x0,ew.x1])for(const [a,b] of [[ew.z0,eb.z0],[eb.z1,ew.z1]]){
  const n=Math.ceil((b-a)/.76),sz=(b-a)/n;
  const edge=x===ew.x0?1:-1;
  for(let i=0;i<n;i++){
   const z=a+(i+.5)*sz;
   box(x,-.137,z,.22,.21,sz+.005,plinth);
   box(x+edge*.025,-.030,z,.215,.164,sz-.013,i%4?borderStone:plinth);
   box(x+edge*.025,.060,z,.235,.034,sz-.006,paleStone);
  }
  // Inset the carved apron over the water, out of the walking lane.
  const railX=x+edge*.09;
  fenceRail(railX,a+.23,railX,a+Math.min(1.63,(b-a)*.41),{height:.38});
  fenceRail(railX,b-Math.min(1.74,(b-a)*.42),railX,b-.24,{height:.38});
 }
 for(const z of [ew.z0,ew.z1]){
  const mid=(ew.x0+ew.x1)*.5;
  box(mid,-.048,z,ew.x1-ew.x0,.22,.22,borderStone);
  box(mid,.064,z,ew.x1-ew.x0+.10,.035,.23,paleStone);
  fenceRail(ew.x0+.13,z,ew.x1-.13,z,{height:.38});
 }
 gardenRibbons(eastGardenPlan);
 bridgePaving(eb,eastGardenElevation);
 const bm=(eb.z0+eb.z1)/2,bs=eb.z1-eb.z0,bi=18,bw=(eb.x1-eb.x0)/bi;
 for(let i=0;i<bi;i++){
  const x=eb.x0+(i+.5)*bw,y=eastGardenElevation(x,bm);
  const angle=Math.atan2(eastGardenElevation(x+.01,bm)-eastGardenElevation(x-.01,bm),.02);
  box(x,y-.180,bm,bw+.016,.31,bs+.21,plinth,0,boxG,0,angle);
  for(const z of [eb.z0-.077,eb.z1+.077]){
   box(x,y+.27,z,bw+.012,.113,.126,borderStone,0,boxG,0,angle);
   if(i%4===0||i===bi-1)box(x,y+.143,z,.123,.36,.15,plinth);
  }
 }
 for(const [x,z] of eastGardenPlan.lamps)lanternStand(x,z);
 for(const [i,t] of eastGardenPlan.rocks.entries()){
  block(t.x,t.h*.39,t.z,t.r,t.h*.71,t.r*.85,i%2?plinth:borderStone,i*.86,rockShape,.19,.28);
 }
 // A covered L-shaped passage: the west balustrade overlooks a narrow planted strip.
 const S=sideGalleryPlan,F=S.frame;
 shutGate(eastWall,ee.z,Math.PI/2,ee.open,{id:"eastGardenEast",label:ee.label});
 groundPaving.push(...S.arms);
 const roofs=[
   {x0:ee.x-.14,x1:F.west+.02,z0:F.neckNorth-.18,z1:F.neckSouth+.20},
   {x0:F.west-.18,x1:F.east+.20,z0:F.north-.14,z1:F.south+.17}
 ];
 layerUnion(roofs,4.52,.23,mahogany);
 passageWall(ee.x,F.neckNorth,F.west,F.neckNorth);
 passageWall(ee.x,F.neckSouth,F.west,F.neckSouth);
 wallZ(F.south,F.west,F.east);
 wallX(F.east,F.north,F.south);
 const innerRun=F.south-F.north,innerMid=(F.north+F.south)/2;
 box(F.east,3.54,innerMid,.265,1.96,innerRun,plaster);
 box(F.east-.155,3.94,innerMid,.128,.21,innerRun,mahogany);
 box(F.east-.18,3.86,innerMid,.07,.042,innerRun,beamTrim);
 box(F.east-.16,2.77,innerMid,.08,.102,innerRun,carved);
 for(let i=0;i<S.bays.length;i++){
  const z=S.bays[i];
  column(F.west,z);
  if(i)carvedBeam(F.west,(z+S.bays[i-1])/2,z-S.bays[i-1]);
  const panel=[F.east-.14,z,Math.PI/2];
  local(panel,0,1.52,.143,1.72,1.79,.154,mahogany);
  lattice(panel,1.58,1.27,1.03,true);
 }
 const railAt=F.west+.03,runs=[[F.north,F.neckNorth],[F.neckSouth,F.south]];
 for(const [a,b] of runs){
  if(b-a<.25)continue;
  const z=(a+b)*.5,len=b-a;
  box(railAt,.143,z,.38,.28,len,plinth);
  box(railAt,.80,z,.225,.129,len,carved);
  box(railAt,.34,z,.19,.09,len,mahogany);
  const count=Math.floor(len/.47);
  for(let i=0;i<count;i++)box(railAt,.57,a+(i+.5)*len/count,.10,.46,.104,i%5===0?red:carved);
 }
 for(const [i,z] of S.lanterns.entries())lantern(F.center,z,31+i);
 lantern(91.37,ee.z,30);
 const rz=F.south-F.north+.52,cz=(F.north+F.south)/2;
 for(const sign of [-1,1]){
  const x=F.center+sign*1.03;
  block(x,4.91,cz,2.24,.19,rz,darkRoof,0,boxG,0,-sign*.345);
  box(F.center+sign*2.087,4.57,cz,.108,.13,rz+.07,edgeRoof);
  box(91.91,4.64,ee.z+sign*1.72,4.95,.15,.16,darkRoof);
 }
 box(F.center,5.25,cz,.198,.16,rz+.20,edgeRoof);
 courtGallery.segment(F.center,F.north+.16,F.center,F.south-.16,(F.east-F.west)*.5-.14,4.403,'side-gallery');
 courtGallery.segment(ee.x+.02,ee.z,F.west+.09,ee.z,(F.neckSouth-F.neckNorth)*.5-.12,4.403,'side-gallery');
 wallZ(F.north,F.west-.05,S.end.x-1.42);wallZ(F.north,S.end.x+1.42,F.east+.05);
 shutGate(S.end.x,S.end.z,Math.PI,S.end.open,{id:"sideGalleryNorth",label:S.end.label});
 // The foliage outside the railing is deliberately separate from the walking floor.
 box(92.1,-.07,-74.7,5.32,.14,14.95,lawnMaterial);
 wallX(eastWall,F.north,E.z0-.16);
 wallZ(F.north,eastWall,F.west-.04);
 distantHall(106.6,-86.86,7.4,4.1);
 // Complete the private enclosure using the same materials, metre grid and matte paving.
 function outlineRoom(b,gates,{room=false,id,label,openNorth=null}={}){
  for(const [side,fixed,lo,hi,axis] of [
   ['n',b.z0,b.x0,b.x1,'z'],['s',b.z1,b.x0,b.x1,'z'],['w',b.x0,b.z0,b.z1,'x'],['e',b.x1,b.z0,b.z1,'x']
  ]){
   const doors=gates.filter(g=>g.side===side).sort((a,b)=>a.axis-b.axis);
   const wall=(a,c)=>{
    if(c-a<.025)return;
    if(side==='n'&&openNorth){openNorth(a,c,fixed);return;}
    if(room){
     axis==='z'?passageWall(a,fixed,c,fixed):passageWall(fixed,a,fixed,c);
     const horizontal=axis==='z',mid=(a+c)*.5;
     box(horizontal?mid:fixed,3.98,horizontal?fixed:mid,horizontal?c-a:.204,.40,horizontal?.204:c-a,mahogany);
     box(horizontal?mid:fixed,4.11,horizontal?fixed:mid,horizontal?c-a:.234,.046,horizontal?.234:c-a,beamTrim);
    }else{
     axis==='z'?wallZ(fixed,a,c):wallX(fixed,a,c);
    }
   };
   let edge=lo;
   for(const g of doors){
    wall(edge,Math.max(lo,g.axis-1.42));edge=g.axis+1.42;
    const px=axis==='z'?g.axis:fixed,pz=axis==='z'?fixed:g.axis;
    const angle=side==='n'?Math.PI:side==='s'?0:side==='e'?Math.PI/2:-Math.PI/2;
    if(!g.skip)shutGate(px,pz,angle,g.open,{id:room?id:id&&`${id}:${side}:${g.axis}`,label:g.label||label,requires:g.requires});
   }
   wall(edge,hi);
  }
 }
 function paintLink(l,ladies=false){
  groundPaving.push(...l.arms);
  layerUnion(l.arms,4.32,.22,mahogany);
  const xs=[...new Set(l.arms.flatMap(a=>[a.x0,a.x1]))].sort((a,b)=>a-b),zs=[...new Set(l.arms.flatMap(a=>[a.z0,a.z1]))].sort((a,b)=>a-b);
  const occupied=(x,z)=>l.arms.some(a=>x>a.x0&&x<a.x1&&z>a.z0&&z<a.z1);
  const isMouth=(x,z,axis)=>[0,l.line.length-1].some(i=>{
   const [a,b]=l.line[i],[u,v]=l.line[i?i-1:1];
   return axis==='z'?u===a&&Math.abs(z-b)<.6&&Math.abs(x-a)<=l.w: v===b&&Math.abs(x-a)<.6&&Math.abs(z-b)<=l.w;
  });
  const zz=(z,a,b)=>{
   if(isMouth((a+b)/2,z,'z'))return;
   const n=Math.ceil((b-a)/4.3);
   for(let i=0;i<n;i++)passageWall(a+(b-a)*i/n,z,a+(b-a)*(i+1)/n,z);
  };
  const xx=(x,a,b)=>{
   if(isMouth(x,(a+b)/2,'x'))return;
   const n=Math.ceil((b-a)/4.3);
   for(let i=0;i<n;i++)passageWall(x,a+(b-a)*i/n,x,a+(b-a)*(i+1)/n);
  };
  for(const x of xs)for(let j=1;j<zs.length;j++){
   const a=zs[j-1],b=zs[j],mid=(a+b)/2;
   if(occupied(x-.008,mid)!==occupied(x+.008,mid))xx(x,a,b);
  }
  for(const z of zs)for(let j=1;j<xs.length;j++){
   const a=xs[j-1],b=xs[j],mid=(a+b)/2;
   if(occupied(mid,z-.008)!==occupied(mid,z+.008))zz(z,a,b);
  }
  for(let i=1;i<l.line.length;i++){
   const [x,z]=l.line[i-1],[a,b]=l.line[i],d=Math.hypot(x-a,z-b),n=Math.max(1,Math.floor(d/1.30));
   if(ladies)for(let j=0;j<n;j++){
    const t=(j+.5)/n,u=x+(a-x)*t,v=z+(b-z)*t;
    box(u,4.14,v,x===a?l.w*2+.12:.17,.14,x===a?.17:l.w*2+.12,j%3===0?teal:timber);
   }
   if(ladies)ladiesStyle.segment(x,z,a,b,l.w-.08,4.08,{blush:true});
   else if(d>1.4){
    const id={southPassage:'inner-south',southLink:'first-court',readingPassage:'reading-court',archiveLink:'archive-court',
     chamberSouth:'private-court',chamberNorth:'private-court',upperWest:'upper-court',upperEast:'inner-east'}[l.id];
    const pad0=i===1?.03:l.w+.075,pad1=i===l.line.length-1?.03:l.w+.075;
    if(d>pad0+pad1+.56)courtGallery.segment(x+(a-x)*pad0/d,z+(b-z)*pad0/d,a-(a-x)*pad1/d,b-(b-z)*pad1/d,l.w-.08,4.202,id);
    if(i<l.line.length-1)courtGallery.corner(a,b,l.w+.015,[1,1,1,1],4.202,id);
   }
   const k=Math.max(1,Math.floor(d/5.6));
   for(let j=0;j<k;j++){
    const t=(j+.5)/k;
    lantern(x+(a-x)*t,z+(b-z)*t,40+i+j);
   }
  }
 }
 const cushion=surface('#53624f',wood,.83),cover=surface('#765354',wood,.87),matEdge=surface('#aa865f',wood,.91);
 function salonFurniture(f){
  const {x,z,w,d,kind}=f;
  if(kind==='bookWall'){
   box(x,1.05,z,w,1.98,.081,mahogany);
   for(const a of [-1,0,1])box(x+a*(w*.5-.056),1.01,z,.114,2.0,d+.06,carved);
   for(const y of [.21,.59,1.00,1.43,1.89]){
    box(x,y,z,w,.071,d+.16,carved);
    if(y<1.6)for(let k=0;k<11;k++){
     const u=x-w*.435+k*w*.086,h=.165+(k*7%5)*.021;
     box(u,y+.04+h*.5,z+d*.13,.16+(k%4)*.025,h,d*.70,[paper,verdigris,carved,teal][(k+Math.round(y*8))%4]);
    }
   }
  }else if(kind==='rack'){
   box(x,1.08,z,w,.16,d,mahogany);box(x,2.01,z,w+.12,.14,d+.1,carved);
   for(const j of [-1,1])box(x,1.02,z+j*(d-.11)*.5,w,2.03,.12,mahogany);
   for(const y of [.23,.61,1.05,1.51])box(x,y,z,w,.072,d,carved);
   for(let k=0;k<8;k++){
    const zz=z-d*.36+k*d*.103;box(x,.84+(k%2)*.025,zz,w*.68,.32,.115,[paper,teal,carved][k%3]);
    box(x,1.27+(k%3)*.035,zz,w*.60,.29,.135,[paper,verdigris,carved][k%3]);
   }
  }else if(kind==='chest'){
   box(x,.33,z,w,.64,d,mahogany);box(x,.68,z,w+.07,.11,d+.07,carved);
   box(x,.41,z+d*.52,w*.16,.12,.038,gold);
  }else if(kind==='bed'){
   box(x,.23,z,w,.39,d,mahogany);box(x,.46,z,w-.19,.20,d-.17,cushion);
   box(x-.55,.60,z+.03,w*.64,.12,d*.83,cover);
   for(const a of [-1,1])for(const b of [-1,1])box(x+a*(w*.5-.07),1.25,z+b*(d*.5-.07),.13,2.5,.13,carved);
   box(x,2.49,z,w+.13,.14,d+.13,carved);box(x-w*.46,1.49,z,.08,1.81,d-.02,silk);
  }else if(kind==='screen'){
   box(x,.12,z,w+.2,.19,d+.23,mahogany);box(x,1.06,z,w,1.65,d,carved);
   for(let i=-1;i<=1;i++)lattice([x+i*w/3,z+d*.55,Math.PI],w/3-.17,1.25,.44,true);
  }else{
   const h=kind==='bench'?.46:.76;
   box(x,h,z,w+.065,.12,d+.065,carved);
   for(const a of [-1,1])for(const b of [-1,1])box(x+a*w*.37,h*.48,z+b*d*.34,.13,h*.98,.13,mahogany);
   if(kind==='table'){
    box(x+.37,h+.086,z+.04,.73,.041,.33,paper);
    box(x-.67,h+.095,z-.053,.26,.115,.23,iron);
   }
  }
 }
 function paintSalon(r){
  const b=r.bounds,x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2,w=b.x1-b.x0,d=b.z1-b.z0;
  outlineRoom(b,[r.door],{room:true,id:r.id,label:r.label});
  box(x,4.28,z,w+.66,.28,d+.51,mahogany);
  box(x,4.41,z,w+.98,.16,d+.83,teal);
  for(const side of [-1,1]){
   const half=(d+1.16)*.5;
   block(x,4.93,z+side*half*.48,w+1.36,.19,half+.24,darkRoof,0,boxG,side*.26,0);
   box(x,4.56,z+side*(half+.08),w+1.44,.14,.12,edgeRoof);
  }
  box(x,5.29,z,w+1.53,.145,.16,edgeRoof);
  ceilingTrim(x,z,4.123,w-.57,d-.40,true);
  for(let a=b.x0+.95;a<b.x1-.4;a+=1.36)box(a,4.03,z,.145,.15,d+.30,timber);
  for(const u of [x-w*.23,x+w*.23])interiorLantern(u,z,Math.round(u)%31);
  if(r.style!=='guard'){
   const rug= r.style==='private'||r.style==='reading'?cushion:cover;
   box(x,.004,z,w*.53,.032,d*.54,matEdge);
   box(x,.018,z,w*.53-.20,.022,d*.54-.20,rug);
  }
  for(const f of r.furniture)salonFurniture(f);
 }
 for(const l of imperialWing.links)paintLink(l);
 for(const c of imperialWing.courts){
  const b=c.bounds;
  groundPaving.push(b);pavingHoles.push(...c.lawns);
  for(const a of c.lawns)boxArea(a,-.045,.106,lawnMaterial);
  outlineRoom(b,c.gates,{id:c.id});
  for(const [x,z] of c.lamps)lanternStand(x,z);
  for(const r of c.rooms)paintSalon(r);
 }
 // Passage to the women's compounds, a small enclosed yard and modest temporary quarters.
 const route=shinWing;
 const localSkirt=surface('#564739',stone,.91),guardianPaint=surface('#6d554b',wood,.83);
 function makeShinHall(){
  groundPaving.push(...route.arms);layerUnion(route.arms,4.33,.231,mahogany);
  // Grounds beyond the balustrades, deliberately not walkable into adjacent compounds.
  const skirt=[];
  for(const r of route.arms)skirt.push({x0:r.x0-11.1,x1:r.x1+11.1,z0:r.z0-9.4,z1:r.z1+9.4});
  layerUnion(skirt,-.188,.164,localSkirt);
  wallZ(-30.63,120.4,232.3);wallZ(-10.35,120.4,234.0);
  wallX(234.0,-81.4,-30.6);wallX(shinEastScreen.x,shinEastScreen.z0,shinEastScreen.z1);
  wallX(120.41,-29.6,-24.8);wallZ(-41.12,97.32,114.3);
  distantHall(132.03,-33.95,9.12,4.85);distantHall(154.7,-34.86,12.5,5.1);
  distantHall(187.14,-34.7,11.8,5.0);distantHall(218.83,-7.42,12.1,4.9);
  distantHall(260.96,-58.63,9.5,4.9);distantHall(228.4,-69.3,10.3,5.5);
  const xC=[...new Set(route.arms.flatMap(a=>[a.x0,a.x1]))].sort((a,b)=>a-b),zC=[...new Set(route.arms.flatMap(a=>[a.z0,a.z1]))].sort((a,b)=>a-b);
  const occupied=(x,z)=>route.arms.some(a=>x>a.x0&&x<a.x1&&z>a.z0&&z<a.z1);
  function wallLine(a,c,k,alongX){
   const d=c-a,u=(a+c)*.5;
   if(d<.015)return;
   if(!alongX&&Math.abs(k-route.line[0][0])<.52&&Math.abs(u-route.line[0][1])<=route.w)return;
   if(alongX&&Math.abs(k-route.line.at(-1)[1])<.62&&Math.abs(u-route.line.at(-1)[0])<=route.w)return;
   box(alongX?u:k,.68,alongX?k:u,alongX?d:.20,1.37,alongX?.20:d,plaster);
   box(alongX?u:k,.158,alongX?k:u,alongX?d:.30,.30,alongX?.30:d,localSkirt);
   box(alongX?u:k,1.376,alongX?k:u,alongX?d:.33,.12,alongX?.33:d,paleStone);
   const count=Math.max(1,Math.ceil(d/3.62)),stride=d/count;
   for(let j=0;j<count;j++){
    const t=a+(j+.50)*stride,x=alongX?t:k,z=alongX?k:t;
    box(x,.21,z,.34,.34,.35,borderStone);
    cyl(x,2.07,z,.132,3.54,red);
    box(x,3.96,z,.47,.23,.47,guardianPaint);
    box(x,4.103,z,.53,.105,.52,teal);
   }
   box(alongX?u:k,4.09,alongX?k:u,alongX?d:.24,.23,alongX?.24:d,carved);
   box(alongX?u:k,4.263,alongX?k:u,alongX?d+.07:.52,.112,alongX?.52:d+.07,darkRoof);
  }
  for(const x of xC)for(let j=1;j<zC.length;j++){
   const a=zC[j-1],b=zC[j],m=(a+b)*.5;if(occupied(x-.008,m)!==occupied(x+.008,m))wallLine(a,b,x,false);
  }
  for(const z of zC)for(let j=1;j<xC.length;j++){
   const a=xC[j-1],b=xC[j],m=(a+b)*.5;if(occupied(m,z-.008)!==occupied(m,z+.008))wallLine(a,b,z,true);
  }
  for(let i=1;i<route.line.length;i++){
   const [x,z]=route.line[i-1],[a,b]=route.line[i],d=Math.hypot(a-x,b-z);
   const n=Math.max(1,Math.ceil(d/2.42));
   if(i===route.line.length-1)for(let j=0;j<n;j++){
    const t=(j+.5)/n,u=x+(a-x)*t,v=z+(b-z)*t;
    box(u,4.16,v,x===a?route.w*2+.18:.128,.133,x===a?.128:route.w*2+.18,j%3?timber:teal);
   }
   if(i===route.line.length-1)ladiesStyle.segment(x,z,a,b,route.w-.10,4.09,{blush:true});
   else{
    const p0=i===1?.06:route.w+.08,p1=route.w+.08;
    if(d>p0+p1+.56)courtGallery.segment(x+(a-x)*p0/d,z+(b-z)*p0/d,a-(a-x)*p1/d,b-(b-z)*p1/d,route.w-.12,4.20,'inner-east');
    if(i<route.line.length-2)courtGallery.corner(a,b,route.w-.02,[1,1,1,1],4.20,'inner-east');
   }
   const lights=Math.max(1,Math.round(d/8.1));
   for(let j=0;j<lights;j++){const t=(j+.50)/lights;lantern(x+(a-x)*t,z+(b-z)*t,60+i*7+j);}
  }
  for(const g of route.gates.filter(g=>g.id==='cross'||g.id==='screen')){
   if(g.axis==='x'){wallX(g.x,g.z-route.w,g.z-1.42);wallX(g.x,g.z+1.42,g.z+route.w);}
   else{wallZ(g.z,g.x-route.w,g.x-1.42);wallZ(g.z,g.x+1.42,g.x+route.w);}
   shutGate(g.x,g.z,g.axis==='x'?Math.PI/2:Math.PI,true);
   const sign=[g.x,g.z,g.axis==='x'?Math.PI/2:Math.PI];
   local(sign,0,3.94,-.49,1.87,.30,.103,mahogany);
   local(sign,0,3.78,-.56,1.91,.039,.096,beamTrim);
  }
 }
 function juniorBalustrade(a,b,z){
  const count=Math.max(1,Math.ceil((b-a)/2.94)),span=(b-a)/count,mid=(a+b)*.5;
  const dark=surface('#49352b',wood,.69,.07),trim=surface('#9b7850',wood,.69,.12);
  const relief=courtGallery.style('pond-arcade').relief;
  box(mid,.083,z,b-a,.16,.245,plinth);
  box(mid,.238,z,b-a,.093,.162,dark);
  box(mid,.83,z,b-a+.11,.124,.19,dark);
  box(mid,.9,z,b-a+.12,.039,.211,trim);
  for(let i=0;i<=count;i++){
   const x=a+i*span;
   box(x,.119,z,.30,.236,.33,white);
   cyl(x,2.095,z,.113,3.686,carved);
   box(x,3.77,z,.28,.17,.277,mahogany);
   box(x,3.88,z,.29,.069,.29,trim);
   if(i<count){
    const panels=Math.max(1,Math.round(span/.90));
    for(let j=0;j<panels;j++){
     const px=x+(j+.50)*span/panels;
     block(px,.527,z,span/panels-.11,.465,.47,trim,0,relief);
    }
   }
  }
 }
 function makeShinYard(){
  const B=route.court,O=route.room,G=route.gallery,opening=route.threshold;
  groundPaving.push(B,G);pavingHoles.push(...route.lawns);
  for(const a of route.lawns)boxArea(a,-.045,.106,lawnMaterial);
  const v=[],idx=[];
  for(let x=G.x0+.08;x<G.x1-.12;x+=.84)for(let z=G.z0+.10;z<G.z1-.11;z+=.73){
   const X=Math.min(x+.821,G.x1-.07),Z=Math.min(z+.711,G.z1-.07),i=v.length/3;
   v.push(x,.020,z,x,.020,Z,X,.020,z,X,.020,Z);idx.push(i,i+1,i+2,i+1,i+3,i+2);
  }
  meshPaving(v,idx,artCourt.slabs);
  for(const bed of route.lawns.filter(r=>r.z1-r.z0>3)){
   for(let i=0;i<16;i++){
    const x=bed.x0+.43+seed(i+912)*(bed.x1-bed.x0-.8),z=bed.z0+.42+seed(i+1445)*(bed.z1-bed.z0-.81);
    planting.record(i%3?'shrub':'flower',x,z,.44+(i%5)*.11,i+753);
   }
  }
  outlineRoom(B,[{side:'s',axis:244.7,open:true},{side:'n',axis:route.courtyardEntry,open:true},{side:'e',axis:waitingCourt.line[0][1],open:true}],{openNorth:juniorBalustrade});
  for(const [x,z] of route.posts)lanternStand(x,z);
  for(const x of [G.x0,G.x1])passageWall(x,G.z0,x,B.z0,true);
  // One continuous range and one roof, not a row of freestanding suites.
  const rangeX=(G.x0+G.x1)*.5,rangeW=G.x1-G.x0;
  const sharedZ=(O.z0+B.z0)*.5,sharedD=B.z0-O.z0;
  legacyCanopies.push({x0:G.x0-.40,x1:G.x1+.40,z0:O.z0-.26,z1:B.z0+.26});
  passageWall(G.x0,O.z0,G.x1,O.z0,true);
  passageWall(G.x0,O.z0,G.x0,G.z0,true);
  passageWall(G.x1,O.z0,G.x1,G.z0,true);
  for(const r of route.adjacentRooms)passageWall(r.bounds.x1,O.z0,r.bounds.x1,G.z0,true);
  const facades=[...route.adjacentRooms,{id:'shinRoom',x:opening,bounds:O}];
  let edge=G.x0;
  for(const r of facades){
   passageWall(edge,G.z0,r.x-1.42,G.z0,true);
   const herRoom=r.id==='shinRoom';
   shutGate(r.x,G.z0,0,false,{id:r.id,label:herRoom?'Дверь в покои Шин Хе':'Соседняя комната'});
   edge=r.x+1.42;
  }
  passageWall(edge,G.z0,G.x1,G.z0,true);
  for(const at of [O.z0,G.z0,B.z0]){
   box(rangeX,3.97,at,rangeW+.075,.43,.186,mahogany);
   box(rangeX,4.105,at,rangeW+.11,.051,.23,timber);
  }
  box(rangeX,4.28,sharedZ,rangeW+.45,.251,sharedD+.43,mahogany);
  artCourtRoof(meshPaving,box,cyl,artCourt,mahogany,rangeX,sharedZ,rangeW,sharedD,4.42,.96);
  ladiesStyle.segment(G.x0+.14,-105.60,G.x1-.12,-105.60,1.27,4.08,{blush:true});
  for(const x of [243.68,249.40,254.48])lantern(x,-105.67,Math.round(x));
 }
 function makeWaitingCourt(){
  const p=waitingCourt,b=p.bounds,[entryX]=p.line.at(-1);
  paintLink(p,true);
  groundPaving.push(b);pavingHoles.push(...p.lawns);
  outlineRoom(b,[{side:'s',axis:entryX,open:true},
                 {side:'e',axis:p.closedEast.z,open:true,label:'Длинная восточная улица'},
                 {side:'e',axis:-131.2,open:true,label:'Садовый переход женского крыла'}],{id:'waitingCourt'});
  for(const a of p.lawns)boxArea(a,-.045,.106,lawnMaterial);
  for(const [x,z] of p.lamps)lanternStand(x,z);
  for(const [x,z] of p.pillars)column(x,z,3.54);
  const a=p.hall;
  legacyCanopies.push({x0:a.x-a.w/2-.48,x1:a.x+a.w/2+.48,z0:a.z-a.d/2-.09,z1:a.z+a.d/2+.09});
  ladiesStyle.segment(a.x-a.w/2+.19,a.z,a.x+a.w/2-.19,a.z,a.d*.5-.28,4.045,{blush:true});
  groundPaving.push({x0:a.x-a.w/2,x1:a.x+a.w/2,z0:a.z-a.d/2,z1:a.z+a.d/2});
  for(const sign of [-1,1]){
   const ez=a.z+sign*a.d*.47;
   carvedBeam(a.x,ez,a.w,true);
   box(a.x,3.82,ez,a.w+.32,.130,.20,ornament);
   box(a.x,3.93,ez,a.w+.45,.094,.24,teal);
   block(a.x,4.52,a.z+sign*a.d*.245,a.w+.82,.154,a.d*.525,darkRoof,0,boxG,sign*.275,0);
   box(a.x,4.10,a.z+sign*a.d*.515,a.w+.96,.102,.164,edgeRoof);
  }
  box(a.x,4.99,a.z,a.w+1.00,.157,.184,edgeRoof);
  box(a.x,4.16,a.z,a.w,.183,a.d,mahogany);
  for(const [x,z] of [[266.04,-128.88],[274.19,-128.88]])lantern(x,z,Math.round(x));
  for(const f of p.benches)salonFurniture({...f,kind:'bench'});
  salonFurniture({...p.screen,kind:'screen'});
  // The screen and stone sill are part of the waiting shelter, not an NPC interaction.
  for(const [x,z,r,h] of [[262.15,-125.80,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.80,-127.22,.34,.36]]){
   block(x,h*.24,z,r,h*.61,r*.74,borderStone,.72,rockShape,.18,.24);
  }
  distantHall(265.61,-140.97,7.68,3.89);
  const apron={x0:257.0,x1:301.2,z0:-144.5,z1:-96.5};
  boxArea(apron,-.197,.19,localSkirt);
 }
 makeShinHall();makeShinYard();makeWaitingCourt();
 for(const [x,z] of legacyStands){const site=streetLamp(x,z);if(site)overlay(site[0],.028,site[1],3.63,glow,true,.77);}
 flushPaving();
 flushWallSkirts();
 const legacyItemCount=items.length;
 const fullTrees=[];
 const fullPondLife=renderGrounds({artCourt,box,block,cyl,meshPaving,surface,stone,wood,meadowMap,waterMap,boxG,sphere,shutGate,door,streetLamp,galleryLamp,ladiesStyle,courtGallery,guardModel,red,plinth,pavingMat,scene,addGardenPondLife,fullTrees,rockShape,finish,planting});
 for(const a of grounds.patrol.segments){
  const posts=[a.lo+34, a.hi-37, a.lo+(a.hi-a.lo)*.36, a.lo+(a.hi-a.lo)*.67];
  for(const [i,t] of posts.entries()){
   const q=a.axis==='x',x=q?t:a.wall+a.inward*.93,z=q?a.wall+a.inward*.93:t;
   if(patrolHeight(x,z)===grounds.patrol.level)guardAt(x,grounds.patrol.level,z,q?(a.inward===1?Math.PI:0):(a.inward===1?-Math.PI/2:Math.PI/2),'gate','wall-'+a.id+i,i%2?1:-1);
  }
 }
 palaceGuards.mount();


 const plantedTreeKeys=new Set();
 function tree(x,z,i,height=null,cypress=false){
  const key=x.toFixed(2)+','+z.toFixed(2);if(plantedTreeKeys.has(key))return;
  plantedTreeKeys.add(key);planting.record(cypress?'cypress':'pine',x,z,height??3.72+(i%3)*.22,i);
 }
 tree(92.11,-73.72,1);tree(92.04,-79.24,2,4.14,true);tree(5.54,4.9,0);tree(5.67,-3.0,1);
 for(const t of [...innerYard.trees,...residencePlan.trees,...northResidence.trees,...gardenPlan.trees,
  ...eastGardenPlan.trees,...imperialWing.courts.flatMap(c=>c.trees),...shinWing.trees,...waitingCourt.trees]){
  tree(t.x,t.z,t.variant??0);
 }
 for(const [x,z,height,i] of fullTrees){
  const ceremonial=z>170&&x>62&&x<264,upperGarden=z<-278&&x>14&&x<230;
  tree(x,z,i,height,(ceremonial||upperGarden)?i%3!==0:i%7===1);
 }
 const greenspace=[...grounds.lawns,...innerYard.lawns,...shinWing.lawns,...waitingCourt.lawns];
 for(const [i,r] of greenspace.entries()){
  const w=r.x1-r.x0,d=r.z1-r.z0;if(w<1||d<1)continue;
  const n=Math.max(2,Math.min(14,Math.ceil(w*d/95)));
  for(let j=0;j<n;j++){
   const h=i*197+j*13,u=.14+.72*seed(h+142),v=.10+.80*seed(h+575);
   const x=r.x0+w*u,z=r.z0+d*v;
   planting.record('grass',x,z,.60+.61*seed(h+386),h);
  }
  // Ground foliage is low and can be crossed; existing walk geometry is unchanged.
  if(i%3===0&&w>2.65&&d>3.1)
   planting.record('shrub',r.x0+w*.17,r.z0+d*.75,.90+i%5*.055,i);
 }
 main.dataset.planting=JSON.stringify(planting.mount());
 main.dataset.treeMode='fixed-3d';
 finishTex();
 planting.ready.then(ok=>{main.dataset.treeDetail=ok?'ready':'fallback';if(litDesktop)renderer.shadowMap.needsUpdate=true;});
 for(const [x,z] of [[5.49,-3],[5.54,4.9]]){
  box(x,-.11,z,1.88,.18,1.63,plinth);box(x,-.016,z,1.60,.07,1.35,verdigris);
 }
 // Warm pools on the timber; ambient light and the courtyard retain cool depth.
 const hemi=new HemisphereLight('#b8bfd5','#755641',1.21),ambient=new AmbientLight('#c4aa8d',.25);scene.add(hemi,ambient);
 const moon=new DirectionalLight('#a3bedf',1.08);moon.position.set(5,12,2);moon.target.position.set(0,0,-3);scene.add(moon,moon.target);
 if(litDesktop){
  moon.castShadow=true;const c=moon.shadow.camera;c.left=-14;c.right=14;c.top=18;c.bottom=-18;c.near=.5;c.far=31;
  moon.shadow.mapSize.set(1024,1024);moon.shadow.bias=-.00015;moon.shadow.normalBias=.026;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 }
 const interior=new DirectionalLight('#ffc284',1.06);interior.position.set(-5,5,9);scene.add(interior);
 const outdoor=new DirectionalLight('#ebd5af',0);outdoor.position.set(-5,12,6);scene.add(outdoor);
 const warm=new DirectionalLight('#ffad62',.53);warm.position.set(1,2,-14);scene.add(warm);
 const family={
  paving:[pavingMat,bridgeMat,courtFloor],stone:[white,plinth,under,floorEdge,paleStone,stoneBead,carvedStone,borderStone,bankRock,blackRock,ladiesStyle.finish?.stone],
  plaster:[plaster],lacquer:[red,redLit,carved,ladiesStyle.finish?.red],
  timber:[mahogany,beam,timber,ladiesStyle.finish?.wood],coolWood:[teal,blue,verdigris,ladiesStyle.finish?.cool],slate:[darkRoof,edgeRoof],
  grass:[lawnMaterial,courtyardMoss],plain:[ladiesStyle.finish?.paint]
 };
 for(const [kind,mats] of Object.entries(family))finish.register(kind,mats.flat().filter(Boolean));
 // Low cost geometry: group identical surfaces into batches instead of hundreds
 // of draw calls. The lantern shades and rings are the only independent pieces.
 const buckets=new Map();
 for(let j=0;j<items.length;j++){
  const it=items[j];
  it.newGround=j>=legacyItemCount;
  const width=it.newGround?68:32;
  // Bound legacy geometry too: a view of one room must not draw the full wing.
  // Keep the layer in the key: the old transforms use a different Euler order.
  const cell=(it.newGround?'grounds:':'original:')+Math.floor(it.x/width)+','+Math.floor(it.z/width);
  const k=it.g.id+'-'+it.m.id+'-'+cell;
  if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(it);
 }
 const temp=new Object3D();
 for(const bucket of buckets.values()){
  const m=new InstancedMesh(bucket[0].g,bucket[0].m,bucket.length);
  bucket.forEach((v,i)=>{temp.position.set(v.x,v.y,v.z);temp.rotation.set(v.rx,v.rot,v.rz,bucket[0].newGround?'YXZ':'XYZ');temp.scale.set(v.w,v.h,v.d);temp.updateMatrix();m.setMatrixAt(i,temp.matrix);});
  m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();scene.add(m);
  if(litDesktop){m.castShadow=m.material!==courtFloor&&m.material!==under&&m.material!==pavingMat;m.receiveShadow=true;}
 }
 mountDoorBatches();
 scene.updateMatrixWorld(true);
 let {x,z,yaw}=palace.route.spawn,pitch=-.037,upper=false,joyX=0,joyY=0,last=0,look=null,stickId=null,near=false,hintTime=0;
 const progress=window.PTASHKA_PROGRESS,query=new URLSearchParams(location.search),saved=progress?.read();
 const morningPreview=query.get('morning-visit')==='preview';
 let previewSpot=null,previewReady=false,previewHallDone=false;
 if(morningPreview)try{
  previewSpot=JSON.parse(sessionStorage.getItem('ptashka-morning-preview-position')||'null');
  previewReady=sessionStorage.getItem('ptashka-morning-preview-ready')==='1';
  previewHallDone=JSON.parse(sessionStorage.getItem('ptashka-lady-hall-preview-v1')||'null')?.done===true;
 }catch{}
 const morningSpot=morningPreview?previewSpot:saved?.walk;
 const restoredMorning=restoreMorningEscort(morningSpot?.morningEscort,morningSpot);
 const carryMorning=restoredMorning.row;
 const morningReady=morningPreview?previewReady&&!previewHallDone:
  saved?.quarters?.firstNight?.phase==='complete'&&saved?.quarters?.outfit==='visit'&&!saved?.ladyHall?.done;
 const guardPreview=query.get('preview')?.startsWith('guard-');
 const plantingPreview=query.get('preview')==='planting';
 const patioPreview=plantingPreview||finishPreview||guardPreview||query.get('preview')==='patrol'||query.get('preview')==='ring'||query.get('preview')==='umen'||query.get('preview')==='ladies'||query.get('preview')==='service'||query.get('preview')==='carving'||query.get('preview')==='formal'||query.get('preview')==='palace';
 if(patioPreview){x=208;z=-394.5;yaw=0;}
 if(guardPreview){
  const guardStarts={
   'guard-south':[162,534,0,false],
   'guard-north':[162,-413,0,false],
   'guard-east':[503,183,-Math.PI/2,false],
   'guard-west':[-207,183,Math.PI/2,false],
   'guard-wall':[20,521,-Math.PI/2,true],
   'guard-ladies':[244.7,-86.7,0,false],
   'guard-cabinet':[0,4.8,Math.PI,false],
   'guard-temple':[307.05,-37.4,.32,false]
  };
  if(guardStarts[query.get('preview')])[x,z,yaw,upper]=guardStarts[query.get('preview')];
  // The A/B artwork trial starts centered on the stance so walking forward
  // keeps the face in the same part of the view as the quality switches.
  if(query.get('preview')==='guard-temple'&&query.get('detail')==='1'){x=306.15;z=-38.15;yaw=0;pitch=.12;}
 }
 if(query.get('preview')==='ring'){x=20;z=491;yaw=Math.PI;}
 if(query.get('preview')==='umen'){x=162;z=567;yaw=0;}
 if(query.get('preview')==='ladies'){x=292;z=-138;yaw=0;}
 if(query.get('preview')==='service'){yaw=Math.PI;x=-111.5;z=121;}
 if(query.get('preview')==='carving'){x=297;z=-128;yaw=0;pitch=.12;}
 if(query.get('preview')==='palace'){x=162;z=311;yaw=0;pitch=.035;}
 if(query.get('preview')==='formal'){x=162;z=311;yaw=0;pitch=.035;}
 if(plantingPreview){x=247.34;z=-94.89;yaw=.819;pitch=.11;}
 if(finishPreview){
  const starts={
   room:[249.36,-97.45,0,.03],
   gallery:[244.70,-88.5,0,.022],
   pond:[17.57,-13.02,2.96,-.065],
   formal:[162,311,0,.035],
   service:[-111.5,121,Math.PI,.018],
   garden:[162,-367,Math.PI,.025],
   temple:[307.05,-37.4,.32,.035]
  };
  [x,z,yaw,pitch]=starts[query.get('part')]??starts.room;
 }
 if(!patioPreview&&query.get('start')==='umen'){x=162;z=514;yaw=0;}
 if(morningPreview){
  const atGate=query.get('from')==='hall';
  [x,z,yaw]=atGate?[262,-203.6,Math.PI]:[254.48,-105.65,Math.PI];
  if(!atGate&&previewSpot&&[previewSpot.x,previewSpot.z,previewSpot.yaw,previewSpot.pitch].every(Number.isFinite)&&walkable(previewSpot.x,previewSpot.z,false)){({x,z,yaw,pitch}=previewSpot);}
 }
 if(!patioPreview&&!escortPreview&&!morningPreview&&query.get('from')!=='cabinet'&&(query.get('resume')==='1'||saved?.active==='walk')){
  const w=saved?.walk;
  const savedUpper=!!w&&(w.layer==='wall'||(w.layer==null&&legacyPatrol(w.x,w.z)))&&patrolHeight(w.x,w.z)!==null;
  const point=w&&(juniorSaveFallback(w)||(walkable(w.x,w.z,savedUpper)?w:(recoverLadiesPoint(grounds.ladies,w,(x,z)=>walkable(x,z,false))??recoverServicePoint(grounds.service,w,(x,z)=>walkable(x,z,false))??safeRitualPoint(grounds.formal.ritual,w,(x,z)=>walkable(x,z,false))??recoverResidential(grounds.residential,w,(x,z)=>walkable(x,z,false))??pondSaveFallback(w.x,w.z,W))));
  if(point&&walkable(point.x,point.z,point===w&&savedUpper)){x=point.x;z=point.z;upper=point===w&&savedUpper;yaw=point.yaw??w.yaw;pitch=Math.max(-.62,Math.min(.59,point.pitch??w.pitch));}
 }
 if(morningReady&&restoredMorning.landing&&(morningPreview||query.get('resume')==='1'||saved?.active==='walk')&&query.get('from')!=='hall'&&query.get('start')!=='umen'&&!patioPreview&&!escortPreview){
  ({x,z,yaw,pitch}=restoredMorning.landing);upper=false;
 }
 let escort=null,escortKind=null,escortAngular=0,escortHandLookUntil=0;
 let walkClaimed=false,nextSave=0,snapshot='';
 function storeWalk(claim=false){
  const morningState=escortKind==='morning'?escort?.snapshot():carryMorning;
  if(morningPreview){
   try{sessionStorage.setItem('ptashka-morning-preview-position',JSON.stringify({x,z,yaw,pitch,morningEscort:morningState}));}catch{}
   return;
  }
  if(patioPreview||escortPreview)return;
  const storyState=escortKind==='evening'?escort?.snapshot():carryEscort;
  const spot={x:+x.toFixed(5),z:+z.toFixed(5),yaw:+Math.atan2(Math.sin(yaw),Math.cos(yaw)).toFixed(5),pitch:+pitch.toFixed(5),layer:upper?'wall':'ground',label:$('place').textContent,...(storyState?{escort:storyState}:{}),...(morningState?{morningEscort:morningState}:{})};
  const json=JSON.stringify(spot);
  if(!claim&&(!walkClaimed||snapshot===json))return;
  if(progress?.save('walk',spot,{claim})){snapshot=json;walkClaimed=true;}
 }
 function refreshDoorAccess(state){
  for(const d of routeDoors)d.access=doorAccess(d.gate,state);
 }
 refreshDoorAccess(saved);
 addEventListener('storage',e=>{if(e.key===progress?.key||e.key===null)refreshDoorAccess(progress?.read());});
 addEventListener('pageshow',()=>refreshDoorAccess(progress?.read()));
 tickRouteDoors(x,z,0,true);
 main.dataset.doorLayout=JSON.stringify(routeDoors.map(({gate:g})=>[g.id,g.x,g.z,g.axis,g.connected]));

 const keys=new Set(), fwdV=new Vector2(), desired=new Vector2(), velocity=new Vector2(), target=new Vector2();
 const hint=()=>$('controls').classList.add('faded');
 const moveKeys=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'];
 function goCabinet(){if(near){storeWalk();location.assign(palace.portals.cabinetDoor.href);}}
 addEventListener('pagehide',()=>storeWalk());
 addEventListener('keydown',e=>{
  if(guide.open||traveling||window.PTPalaceMap?.isOpen||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='KeyE'&&!e.repeat&&!e.defaultPrevented)goCabinet();
  if(moveKeys.includes(e.code)){e.preventDefault();escort?.manual();keys.add(e.code);hint();}
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 const hideInput=()=>{keys.clear();velocity.set(0,0);look=null;stickId=null;joyX=joyY=0;stick.style.setProperty('--jx','0px');stick.style.setProperty('--jy','0px');view.classList.remove('grabbing');};
 if(wantsEscort&&!patioPreview&&!morningPreview&&!morningReady){
   escortKind='evening';escort=attachEscort({scene,main,state:escortPreview||query.get('from')==='cabinet'?null:carryEscort,preview:escortPreview,
    terrain:terrainElevation,save:()=>storeWalk(true),stop:hideInput,light:(x,z)=>finish.tone(Math.round(x*2)/2,Math.round(z*2)/2)});
   window.PTStoryEscort=Object.freeze({preview:escortPreview,canEnter:escort.canEnter});
 }
 const canMeetMorning=morningReady&&!patioPreview&&!escortPreview&&query.get('start')!=='umen';
 if(canMeetMorning){
  window.PTMorningEscort=Object.freeze({active:()=>escortKind==='morning'&&escort?.active()===true,
   canEnter:()=>escortKind==='morning'?escort.canEnter():carryMorning?.done===true});
 }
 function startMorningIfNear(){
  if(!canMeetMorning||escort)return;
  const [x0,z0]=morningPath[0];
  if(!carryMorning&&Math.hypot(x-x0,z-z0)>2.25)return;
  escortKind='morning';
  if(!carryMorning){yaw=Math.atan2(x-x0+1.6,z-z0-.68);pitch=-.022;}
  escort=attachEscort({scene,main,state:carryMorning,preview:morningPreview,
   terrain:terrainElevation,save:()=>storeWalk(true),stop:hideInput,light:(x,z)=>finish.tone(Math.round(x*2)/2,Math.round(z*2)/2),
   kind:'morning',route:morningEscort,lookAt:morningLook,resumeAutomatic:restoredMorning.auto,routeRevision:MORNING_ROUTE_REVISION,startOffset:[-1.6,.68],pathLabel:'Дорога на утренний поклон'});
 }

 addEventListener('blur',()=>{storeWalk();hideInput();});document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){storeWalk();hideInput();}});
 view.addEventListener('pointerdown',e=>{
  if(e.button!==0||look)return;
  look={id:e.pointerId,x:e.clientX,y:e.clientY};view.setPointerCapture(e.pointerId);view.classList.add('grabbing');hint();
 });
 view.addEventListener('pointermove',e=>{
  if(look?.id!==e.pointerId)return;
  if(escort?.active()&&(e.clientX!==look.x||e.clientY!==look.y)){escortHandLookUntil=performance.now()+2600;escortAngular=0;}
  yaw-=(e.clientX-look.x)*.0046;pitch=Math.max(-.62,Math.min(.59,pitch-(e.clientY-look.y)*.00385));
  look.x=e.clientX;look.y=e.clientY;
 });
 const releaseLook=e=>{if(look?.id===e.pointerId){look=null;view.classList.remove('grabbing');}};
 for(const k of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(k,releaseLook);
 function adjust(e){
  const r=stick.getBoundingClientRect(),R=r.width*.335;
  let jx=(e.clientX-(r.left+r.width*.5))/R,jy=(e.clientY-(r.top+r.height*.5))/R;
  const mag=Math.hypot(jx,jy);if(mag>1){jx/=mag;jy/=mag;}
  const dead=.13,m=Math.min(1,mag);
  if(m<dead)joyX=joyY=0;else{const s=(m-dead)/(m*(1-dead));joyX=jx*s;joyY=jy*s;}
  stick.style.setProperty('--jx',jx*R+'px');stick.style.setProperty('--jy',jy*R+'px');
 }
 stick.addEventListener('pointerdown',e=>{if(stickId!==null)return;escort?.manual();stickId=e.pointerId;stick.setPointerCapture(e.pointerId);adjust(e);hint();});
 stick.addEventListener('pointermove',e=>{if(stickId===e.pointerId)adjust(e);});
 for(const k of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(k,e=>{
  if(stickId!==e.pointerId)return;
  stickId=null;joyX=joyY=0;stick.style.setProperty('--jx','0px');stick.style.setProperty('--jy','0px');
 });
 enter.onclick=goCabinet;
 $('help').onclick=()=>{hideInput();guide.showModal();};$('close').onclick=()=>guide.close();
 guide.addEventListener('click',e=>{if(e.target===guide)guide.close();});
 let zone='',fullArea=null;
 function ui(){
  const q=palace.portals.cabinetDoor;
  const d=Math.hypot(x-q.at[0],z-q.at[2]);
  near=!escort?.active()&&d<2.10&&(Math.cos(yaw)<-.22||z>8.38);
  const extension=shinWingAt(x,z)||imperialAt(x,z)||(x>89.21?sideGalleryAt(x,z):null)||(x>64.38?eastGardenAt(x,z):null)||(z<-44.28?gardenAt(x,z):null)||(z<-24.62?northResidenceAt(x,z):null)||(x>34.54?residenceAt(x,z):null);
  const patch=extension||(x>10.23?courtyardAt(x,z):null);
  const closeToOriginal=(Math.abs(x)<2.06&&z>=-15.15&&z<=9.44)||(x>=-2.05&&x<=10.25&&z>=-15.05&&z<=-10.95);
  fullArea=!patch&&!closeToOriginal?groundsAt(x,z,false,upper):null;
  if(fullArea&&camera.far!==170){camera.far=170;camera.updateProjectionMatrix();scene.fog.density=.0068;outdoor.intensity=finish.isActive()?0:.84;}
  else if(!fullArea&&camera.far!==70){camera.far=70;camera.updateProjectionMatrix();scene.fog.density=.0265;outdoor.intensity=0;}
  const n=fullArea?.id||((shinWing.labels[extension?.id]||imperialLabels[extension?.id])?extension.id:extension?.id==='sideGallery'?'sideGallery':extension?.id==='eastGardenPassage'?'eastGardenPassage':extension?.id==='eastGarden'?(extension.surface==='bridge'?'eastGardenBridge':'eastGarden'):extension?.id==='gardenPassage'?'gardenPassage':extension?.id==='gardenPavilion'?'gardenPavilion':extension?.id==='garden'?'garden':extension?.id==='northPassage'?'northPassage':extension?.id==='privateCourt'?'privateCourt':extension?.id==='eastPassage'?'eastPassage':extension?.id==='residence'?'residence':patch?.surface==='bridge'?'bridge':patch?.surface==='grass'?'lawn':patch?'courtyard':x>8.04?'gate':x>1.92||z<-10.9?'turn':z>6.1?'cabinet':'gallery');
  if(zone!==n){zone=n;$('place').textContent=fullArea?.label||{...shinWing.labels,...imperialLabels,sideGallery:'Боковая галерея',eastGardenPassage:'Переход между садами',eastGarden:'Восточный сад',eastGardenBridge:'Мост в Восточном саду',gardenPassage:'Садовый проход',gardenPavilion:'Садовый павильон',garden:'Сад при покоях',northPassage:'Северный проход',privateCourt:'Северный двор при покоях',eastPassage:'Восточный проход',residence:'Первый жилой двор',bridge:'Мост над водоёмом',lawn:'Газон внутреннего двора',courtyard:'Внутренний двор',gate:'Порог внутреннего двора',turn:'Поворот галереи',cabinet:'Дверь кабинета',gallery:'Дворцовая галерея'}[zone];}
  enter.hidden=!near;
  const routeMarker=routeDoors.filter(d=>d.access==='open'?approachGate(x,z,d.gate,d.waiting).near:Math.hypot(x-d.gate.x,z-d.gate.z)<2.1)
   .sort((a,b)=>Math.hypot(x-a.gate.x,z-a.gate.z)-Math.hypot(x-b.gate.x,z-b.gate.z))[0];
  const message=n==='wall-patrol'?'Дозорный ход соединяет все четыре стороны стены. Лестницы отмечены на карте.':routeMarker?routeMarker.gate.label+(routeMarker.access==='story'?' · пока нет доступа':routeMarker.access==='unbuilt'?' · пока закрыто':routeMarker.access==='portal'?'':routeMarker.open<.96?' · открывается':''):n==='gate'?'Пруд можно обойти по берегу или перейти по каменному мосту.':n==='courtyard'&&x>33.37&&Math.abs(z-east.z)<1.9?'Восточные ворота ведут к жилому двору.':n==='privateCourt'&&z<-43.0&&Math.abs(x-NG.x)<1.9?'Ворота в сад открыты.':n==='garden'&&z<-70.3&&Math.abs(x-gn.x)<1.9?'Ворота ведут в дальнюю садовую галерею.':n==='eastGarden'&&x>88.1&&Math.abs(z-ee.z)<1.9?'Боковая галерея открыта.':n==='sideGallery'&&z<S.end.z+1.5?'Дальше открывается садовый двор.':n==='residence'&&z<-23.45&&Math.abs(x-narrowX)<1.9?'Северные ворота открыты.':n==='residence'&&x>60.10&&Math.abs(z-re.z)<1.7?'Проход к личным покоям открыт.':n==='courtyard'&&z>-5.68&&Math.abs(x-south.x)<1.9?'Южный проход ведёт к приёмной и стражам.':'';
  main.dataset.surface=fullArea?.surface||patch?.surface||'stone';
  main.dataset.district=fullArea?.id||(n==='eastGardenBridge'?n:extension?.id||'');
  main.dataset.groundsZone=fullArea?.zone||'';
  main.dataset.groundsLabel=fullArea?.label||'';
  main.dataset.routeDoors=JSON.stringify(routeDoors.map(d=>[d.gate.id,+d.open.toFixed(3),d.guards.length,d.access]));
  if(message!==label.textContent){label.textContent=message;label.hidden=!message;}
 }
 function markPosition(){
  main.dataset.position=[x,z,yaw].map(v=>v.toFixed(3)).join(',');
  main.dataset.eyeHeight=camera.position.y.toFixed(3);
  main.dataset.walkLayer=upper?'wall':'ground';
 }
 let traveling=false;
 const cleanLanding=(u,v,onWall)=>{
  if(!guardClear(u,v,onWall))return false;
  return onWall||!routeDoors.some(({gate:g})=>Math.hypot(u-g.x,v-g.z)<.65);
 };
 const jumps=destinations(window.PT_PALACE_PLAN?.zones||[],cleanLanding);
 const screen=$('travel-veil'),announce=$('travel-message');
 window.PTLadyHallDoor=Object.freeze({
  async open(){
   const d=routeDoors.find(g=>g.gate.id===LADY_HALL_PORTAL);
   if(!d||d.access!=='portal'||Math.hypot(x-d.gate.x,z-d.gate.z)>2.6)return false;
   hideInput();d.portalOpening=true;
   if(reduced){d.open=1;paintDoor(d);return true;}
   await new Promise(resolve=>setTimeout(resolve,470));
   screen?.classList.add('crossing');
   await new Promise(resolve=>setTimeout(resolve,135));return true;
  },
  reset(){const d=routeDoors.find(g=>g.gate.id===LADY_HALL_PORTAL);if(d)d.portalOpening=false;screen?.classList.remove('crossing');}
 });
 window.PTFastTravel=Object.freeze({
  options:region=>jumps.filter(j=>j.region===region).map(({id,label,x,z})=>({id,label,x,z})),
  async go(region,id){
   const jump=jumps.find(j=>j.region===region&&j.id===id);
   if(window.PTMorningEscort?.active()){announce.textContent='Сначала закончите дорогу с Минь Минь.';return false;}
   if(!jump||traveling||!walkable(jump.x,jump.z,jump.wall)||!cleanLanding(jump.x,jump.z,jump.wall))return false;
   traveling=true;escort?.manual();hideInput();announce.textContent='';
   try{
    screen?.classList.add('crossing');
    if(!reduced)await new Promise(r=>setTimeout(r,150));
    x=jump.x;z=jump.z;yaw=jump.yaw;pitch=-.037;upper=jump.wall;last=0;
    camera.position.set(x,SHIN_HE_EYE_HEIGHT+terrainElevation(x,z,upper),z);camera.rotation.set(pitch,yaw,0,'YXZ');
    tickRouteDoors(x,z,0,true);ui();markPosition();storeWalk(true);
    main.dataset.arrived=jump.id;announce.textContent='Вы здесь: '+jump.label;
    if(!reduced)await new Promise(r=>setTimeout(r,90));
    return true;
   }finally{traveling=false;screen?.classList.remove('crossing');}
  }
 });
 main.dataset.travelDestinations=String(jumps.length);
 // Stable coordinates are available for continuation and automated traversal tests.
 function frame(t){
  requestAnimationFrame(frame);
  if(document.hidden){last=0;return;}
  const dt=last?Math.min((t-last)/1000,.12):0;last=t;
  startMorningIfNear();
  if(!guide.open&&!traveling&&!window.PTPalaceMap?.isOpen){
   yaw+=(Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight')))*dt*1.68;
   const f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))-joyY;
   const s=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+joyX;
   desired.set(s,f);if(desired.lengthSq()>1)desired.normalize();
   fwdV.set(-Math.sin(yaw),-Math.cos(yaw));
   target.set(fwdV.x*desired.y+Math.cos(yaw)*desired.x,fwdV.y*desired.y-Math.sin(yaw)*desired.x).multiplyScalar(walkingSpeed(keys.has('ShiftLeft')||keys.has('ShiftRight'),Math.hypot(joyX,joyY)));
   const storyIntent=escort?.intent(x,z);
   if(storyIntent){
    const dx=storyIntent.x-x,dz=storyIntent.z-z;
    target.set(dx*storyIntent.pace,dz*storyIntent.pace);
    if(!look&&t>=escortHandLookUntil){
     const cam=approachEscortCamera(yaw,escortAngular,storyIntent.yaw,dt);
     yaw=cam.yaw;escortAngular=cam.angular;
     pitch+=(storyIntent.pitch-pitch)*(1-Math.exp(-dt*1.65));
    }else escortAngular=0;
    desired.set(0,1);
   }else escortAngular=0;
   // Integrate small time slices for smooth acceleration and consistent wall
   // collision at lower frame rates. Walking never changes eye height or tilt.
   tickRouteDoors(x,z,dt);
   const count=Math.max(1,Math.ceil(dt/.016)),slice=dt/count;
   const blend=1-Math.exp(-slice/(desired.lengthSq()>.001?.085:.050));
   for(let j=0;j<count;j++){
    velocity.lerp(target,blend);
    if(velocity.lengthSq()<.00002)velocity.set(0,0);
    const [nx,nz,up]=step(x,z,velocity.x*slice,velocity.y*slice,travelClear,upper,guardClear);x=nx;z=nz;upper=up;
   }
   camera.position.set(x,SHIN_HE_EYE_HEIGHT+terrainElevation(x,z,upper),z);camera.rotation.set(pitch,yaw,0,'YXZ');
   if(t>hintTime){hintTime=t+90;ui();
    markPosition();
    if(!walkClaimed&&nextSave===0){
     storeWalk(true);nextSave=t+800;
     if(walkClaimed&&query.get('from')==='cabinet'){const url=new URL(location.href);url.searchParams.delete('from');history.replaceState(null,'',url);}
    }else if(t>=nextSave){nextSave=t+800;storeWalk();}
   }
  }
  escort?.tick(x,z,camera,dt,t);
  planting.tick(x,z,camera.far);
  for(const [mesh,phase,halo] of independent){
   const f=reduced?0:Math.sin(t*.0029+phase)*.010+Math.sin(t*.0057+phase)*.005;
   if(halo){mesh.quaternion.copy(camera.quaternion);mesh.material.opacity=.24+f;}
   else mesh.material.emissiveIntensity=1.75+f;
  }
  const pondTime=reduced?null:t;
  runPondLife(pondTime,x,z);gardenPondLife(pondTime,x,z);eastPondLife(pondTime,x,z);
  for(const pond of fullPondLife)pond(pondTime,x,z);
  if(!reduced){waterMap.offset.x=(t*.000007)%1;waterMap.offset.y=(t*.000011)%1;}
  finish.update(x,z);
  palaceGuards.tick(finish.tone,dt,t,walkable);
  renderer.render(scene,camera);
 }
 view.addEventListener('webglcontextlost',event=>{event.preventDefault();hideInput();$('unsupported').hidden=false;},{once:true});
 const legacyGarden=[innerYard.bounds,gardenPlan.bounds,eastGardenPlan.bounds].filter(Boolean).map(b=>({b,style:'garden'}));
 const extra=[...legacyGarden,{b:shinWing.court,style:'ladies'},{b:shinWing.gallery,style:'ladies'},{b:waitingCourt.bounds,style:'residence'}];
 finish.start({bounds:sceneBox,grounds,legacyCover:legacyCanopies,extra,lamps:finishLamps},{hemi,ambient,moon,interior,warm,outdoor});
 ui();requestAnimationFrame(frame);
}
