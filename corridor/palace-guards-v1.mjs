import {Color,Mesh,PlaneGeometry,MeshBasicMaterial,CanvasTexture,LinearFilter,TextureLoader,SRGBColorSpace,MathUtils} from 'three';
import {guardFrame,postProfile,profiles} from './guard-roster-v1.mjs';
import {approachStaff,staffPose} from './staff-etiquette-v1.mjs';
import {SHIN_HE_EYE_HEIGHT} from './character-scale-v1.mjs';
import {normalGuardFrames,closeGuardFrames} from './guard-atlas-layout-v1.mjs';
import {characterCloseArt,CHARACTER_DETAIL_IN,CHARACTER_DETAIL_OUT} from './character-art-v1.mjs';

import {npcSampling,NPC_SAMPLE_GLOBALS} from './npc-texture-v1.mjs';

export function makePalaceGuards(scene,camera,main){
 const refs=new Map(),posts=[],keys=new Set(),loader=new TextureLoader();
 const closeButton=document.getElementById('escort-detail-toggle'), query=new URLSearchParams(location.search);
 const closeTrial=!!closeButton&&query.get('preview')==='guard-temple'&&query.get('detail')==='1';
 const closePages=new Map();
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const mobile=matchMedia('(any-pointer:coarse)').matches,room=mobile?4:6,nearLimit=mobile?3:4;
 let closeEnabled=true,frameTick=0,downloads=0;
 if(closeTrial){
  closeButton.hidden=false;
  closeButton.onclick=()=>{
   closeEnabled=!closeEnabled;
   closeButton.setAttribute('aria-pressed',String(closeEnabled));
   closeButton.textContent=closeEnabled?'Детальный кадр':'Исходный кадр';
  };
 }
 function closePage(kit,group,needed){
  const key=kit+':'+group, root=characterCloseArt[kit];
  if(!root)return null;
  let r=closePages.get(key);
  if(!r){
   if(downloads>=2)return null;
   if(closePages.size>=room){
    const old=[...closePages.entries()]
     .filter(([k,p])=>!needed.has(k)&&!p.pending&&p.touched<frameTick-1)
     .sort((a,b)=>a[1].touched-b[1].touched)[0];
    if(!old)return null;
    old[1].t?.dispose();closePages.delete(old[0]);
   }
   r={t:null,error:false,pending:true,touched:frameTick};closePages.set(key,r);downloads++;
   read(root+group+'.webp').then(t=>r.t=t,()=>r.error=true).finally(()=>{r.pending=false;downloads--;});
  }
  r.touched=frameTick;return r;
 }
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;
 const ctx=shadowCanvas.getContext('2d'),d=ctx.createRadialGradient(32,32,1,32,32,31);
 d.addColorStop(0,'#241b17bb');d.addColorStop(.4,'#241b1768');d.addColorStop(1,'#241b1700');
 ctx.fillStyle=d;ctx.fillRect(0,0,64,64);
 const shadowTex=new CanvasTexture(shadowCanvas);shadowTex.colorSpace=SRGBColorSpace;
 const shadowGeo=new PlaneGeometry(.80,.56).rotateX(-Math.PI/2);
 const shadowMat=new MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.77,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,toneMapped:false});
 const read=url=>loader.loadAsync(url).then(t=>{t.colorSpace=SRGBColorSpace;t.minFilter=LinearFilter;t.generateMipmaps=false;return t});
 function page(kit,index){
  const key=kit+':'+index;
  if(!refs.has(key)){
   const r={t:null,error:false};refs.set(key,r);
   const historical=['guard.webp','guard-mid.webp','guard-quarter.webp'];
   const folder='../guards/fan/';
   const url=kit==='boundary'?folder+historical[index]:'./textures/palace-guards-v1/'+kit+'-'+index+'.webp';
   read(url).then(t=>r.t=t,()=>{r.error=true;});
  }
  return refs.get(key);
 }
 function add(x,y,z,heading,kit,key,side){
  if(!kit)return false;
  const k=[x.toFixed(2),y.toFixed(2),z.toFixed(2)].join(':');
  if(keys.has(k))return false;
  keys.add(k);
  const index=postProfile(key,side),p=profiles[index];
  // Ground contact is image row 510. The hats begin below the cell's
  // transparent top; measure height to the painted silhouette, not the cell.
  // Keep the same registration for every view so a turn cannot bob or stretch.
  const crown=kit==='boundary'?18:24, feet=510, cellH=528, cellW=228;
  const metresPerPixel=p.height/(feet-crown), h=cellH*metresPerPixel;
  const g=new PlaneGeometry(cellW*metresPerPixel*p.width,h);
  g.translate(0,(feet-cellH/2)*metresPerPixel,0);
  const m=new MeshBasicMaterial({transparent:false,alphaTest:.20,depthWrite:true,toneMapped:false,color:new Color(1,1,1)});
  const clarity=npcSampling();
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,clarity.uniforms);
   shader.fragmentShader=NPC_SAMPLE_GLOBALS+shader.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     diffuseColor*=npcTextureSample(map,vMapUv);
    #endif
   `);
  };
  m.customProgramCacheKey=()=> 'guard32-close-sampling';
  const sprite=new Mesh(g,m);sprite.position.set(x,y+.012,z);sprite.visible=false;
  const shadow=new Mesh(shadowGeo,shadowMat);shadow.position.set(x,y+.028,z);shadow.rotation.y=heading;shadow.visible=false;
  scene.add(sprite,shadow);
  posts.push({x,y,z,heading,kit,index,p,g,m,clarity,sprite,shadow,pose:staffPose(heading),frame:-1,atlas:-1,detailPost:closeTrial&&key==='ancestral:principal',high:false});
  return true;
 }
 function tick(sky=null,dt=0,t=performance.now(),lineOpen=null){
  let near=0,display=0,failed=0,nearest=null,range=Infinity,detailVisible=false;
  frameTick++;
  const reach=Math.min(camera.far,55);
  const forwardX=-Math.sin(camera.rotation.y),forwardZ=-Math.cos(camera.rotation.y);
  // Prefer higher resolution for the nearest few visible characters. This
  // caps decoded atlas memory even when many doors/gates have nearby posts.
  const choices=[];
  for(const a of posts){
   const dx=camera.position.x-a.x,dz=camera.position.z-a.z,dy=camera.position.y-SHIN_HE_EYE_HEIGHT-a.y;
   const d2=dx*dx+dz*dz;
   if(d2<21||a.pose.engaged||Math.abs(a.pose.yaw-a.heading)>.003){
    const d=Math.sqrt(d2);
    const seen=d<4.55&&Math.abs(dy)<.62&&(!lineOpen||lineOpen(a.x+dx*.53,a.z+dz*.53,false));
    approachStaff(a.pose,{dt,t,distance:d,playerBearing:Math.atan2(dx,dz),seen,role:'guard',reduced});
   }
  }
  for(const a of posts){
   if(!characterCloseArt[a.kit]||(closeTrial&&!closeEnabled&&a.detailPost))continue;
   const dx=camera.position.x-a.x,dz=camera.position.z-a.z,d2=dx*dx+dz*dz;
   const radius=a.high?CHARACTER_DETAIL_OUT:CHARACTER_DETAIL_IN;
   if(d2>=radius*radius||Math.abs(camera.position.y-SHIN_HE_EYE_HEIGHT-a.y)>.75||(-dx*forwardX-dz*forwardZ)<-.12)continue;
   const f=guardFrame(a.pose.yaw-Math.atan2(dx,dz),a.frame),group=closeGuardFrames[f].page;
   choices.push({a,d2,f,group,key:a.kit+':'+group,tex:null});
  }
  choices.sort((a,b)=>a.d2-b.d2);choices.length=Math.min(choices.length,nearLimit);
  const needed=new Set(choices.map(c=>c.key)),selected=new Map();
  for(const c of choices){c.tex=closePage(c.a.kit,c.group,needed);selected.set(c.a,c);}
  // Warm the next page only once the on-screen requests are served.
  for(const c of choices)if(c.tex?.t&&c.f%4===0)closePage(c.a.kit,(c.group+7)%8,needed);
  else if(c.tex?.t&&c.f%4===3)closePage(c.a.kit,(c.group+1)%8,needed);
  const highKinds=new Set();
  for(const a of posts){
   const dx=camera.position.x-a.x,dz=camera.position.z-a.z,dy=camera.position.y-SHIN_HE_EYE_HEIGHT-a.y;
   const d2=dx*dx+dz*dz;
   if(d2>=reach*reach||Math.abs(dy)>4.4||(-dx*forwardX-dz*forwardZ)<-2.0){a.sprite.visible=false;a.shadow.visible=false;a.high=false;continue;}
   near++;
   if(near<=35&&d2<625){for(let j=0;j<3;j++)page(a.kit,j);}
   const az=Math.atan2(dx,dz),f=guardFrame(a.pose.yaw-az,a.frame);
   let layout=normalGuardFrames[f];
   const i=layout.page;
   let r=page(a.kit,i);
   if(r.error){r=page('boundary',i);failed++;}
   if(!r.t&&!selected.get(a)?.tex?.t){a.sprite.visible=false;a.shadow.visible=false;a.high=false;continue;}
   const close=selected.get(a);
   a.high=!!close?.tex?.t;
   if(a.high){
    r=close.tex;layout=closeGuardFrames[f];highKinds.add(a.kit);
    if(a.detailPost)detailVisible=true;
   }
   a.sprite.rotation.y=az;a.sprite.visible=true;a.shadow.visible=true;display++;
   if(d2<range){range=d2;nearest=a.kit+'-'+a.index+':'+f;}
   if(a.frame!==f||a.m.map!==r.t){
    if(!a.m.map)a.m.needsUpdate=true;
    a.m.map=r.t;
    const {left,right,top,bottom}=layout,uv=a.g.attributes.uv;
    uv.setXY(0,left,top);uv.setXY(1,right,top);
    uv.setXY(2,left,bottom);uv.setXY(3,right,bottom);
    uv.needsUpdate=true;a.frame=f;a.atlas=layout.page;
   }
   a.clarity.set(r.t,Math.sqrt(d2),a.high);
   const k=typeof sky==='function'?sky(a.x,a.z):sky??[.84,.81,.82];
   // A scene-wide tint factors lighting separately from illustrated pigments.
   a.m.color.setRGB(...a.p.shade.map((v,j)=>MathUtils.clamp(v*k[j],0,1.4)));
  }
  if(closeTrial)main.dataset.guardDetail=detailVisible?'high':'base';
  main.dataset.guardDetailKinds=[...highKinds].join(',');main.dataset.guardFramePolicy='single';
  main.dataset.guardVisible=String(display);main.dataset.guardNearest=nearest||'';
  main.dataset.guardFailed=String(failed);
 }
 function mount(){
  const stats={};
  for(const p of posts)stats[p.kit]=(stats[p.kit]||0)+1;
  main.dataset.guardPosts=JSON.stringify(stats);
 }
 return {add,tick,mount,posts};
}
