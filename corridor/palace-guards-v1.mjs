import {Color,Mesh,PlaneGeometry,MeshBasicMaterial,CanvasTexture,TextureLoader,SRGBColorSpace,MathUtils} from 'three';
import {guardFrame,postProfile,profiles} from './guard-roster-v1.mjs';
import {SHIN_HE_EYE_HEIGHT} from './character-scale-v1.mjs';
import {normalGuardFrames,closeGuardFrames} from './guard-atlas-layout-v1.mjs';

export function makePalaceGuards(scene,camera,main){
 const refs=new Map(),posts=[],keys=new Set(),loader=new TextureLoader();
 const closeButton=document.getElementById('escort-detail-toggle'), query=new URLSearchParams(location.search);
 const closeTrial=!!closeButton&&query.get('preview')==='guard-temple'&&query.get('detail')==='1';
 const closePages=new Map();
 let closeEnabled=closeTrial,frameTick=0;
 if(closeTrial){
  closeButton.hidden=false;
  closeButton.onclick=()=>{
   closeEnabled=!closeEnabled;
   closeButton.setAttribute('aria-pressed',String(closeEnabled));
   closeButton.textContent=closeEnabled?'Детальный кадр':'Исходный кадр';
  };
 }
 function closePage(group){
  let r=closePages.get(group);
  if(!r){
   r={t:null,error:false,touched:frameTick};closePages.set(group,r);
   read('./textures/escort-close-v1/'+group+'.webp').then(t=>r.t=t,()=>r.error=true);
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
 const read=url=>loader.loadAsync(url).then(t=>{t.colorSpace=SRGBColorSpace;return t});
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
  const sprite=new Mesh(g,m);sprite.position.set(x,y+.012,z);sprite.visible=false;
  const shadow=new Mesh(shadowGeo,shadowMat);shadow.position.set(x,y+.028,z);shadow.rotation.y=heading;shadow.visible=false;
  scene.add(sprite,shadow);
  posts.push({x,y,z,heading,kit,index,p,g,m,sprite,shadow,frame:-1,atlas:-1,detailPost:closeTrial&&key==='ancestral:principal'});
  return true;
 }
 function tick(sky=null){
  let near=0,display=0,failed=0,nearest=null,range=Infinity,detailVisible=false;
  frameTick++;
  const reach=Math.min(camera.far,55);
  const forwardX=-Math.sin(camera.rotation.y),forwardZ=-Math.cos(camera.rotation.y);
  for(const a of posts){
   const dx=camera.position.x-a.x,dz=camera.position.z-a.z,dy=camera.position.y-SHIN_HE_EYE_HEIGHT-a.y;
   const d2=dx*dx+dz*dz;
   if(d2>=reach*reach||Math.abs(dy)>4.4||(-dx*forwardX-dz*forwardZ)<-2.0){a.sprite.visible=false;a.shadow.visible=false;continue;}
   near++;
   if(near<=35&&d2<625){for(let j=0;j<3;j++)page(a.kit,j);}
   const az=Math.atan2(dx,dz),f=guardFrame(a.heading-az,a.frame);
   let layout=normalGuardFrames[f];
   const i=layout.page;
   let r=page(a.kit,i);
   if(r.error){r=page('boundary',i);failed++;}
   if(!r.t){a.sprite.visible=false;a.shadow.visible=false;continue;}
   if(a.detailPost&&closeEnabled&&d2<2.55*2.55){
    const closeLayout=closeGuardFrames[f],group=closeLayout.page,hi=closePage(group);
    if(hi.t){r=hi;layout=closeLayout;detailVisible=true;}
    if(!hi.error&&f%4===0)closePage((group+7)%8);
    if(!hi.error&&f%4===3)closePage((group+1)%8);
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
   const k=sky??[.84,.81,.82];
   // A scene-wide tint factors lighting separately from illustrated pigments.
   a.m.color.setRGB(...a.p.shade.map((v,j)=>MathUtils.clamp(v*k[j],0,1.4)));
  }
  if(closeTrial){
   main.dataset.guardDetail=detailVisible?'high':'base';
   const old=[...closePages.entries()].filter(([,p])=>p.t||p.error).sort((a,b)=>a[1].touched-b[1].touched);
   while(old.length>3){
    const [key,p]=old.shift();
    if(posts.some(a=>a.m.map===p.t))continue;
    p.t?.dispose();closePages.delete(key);
   }
  }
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
