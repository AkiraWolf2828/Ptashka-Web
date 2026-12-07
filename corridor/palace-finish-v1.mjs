import {CanvasTexture,Color,EquirectangularReflectionMapping,LinearFilter,RepeatWrapping,SRGBColorSpace,Vector3,Vector4} from 'three';
import {galleryOverhang} from './gallery-cover-v1.mjs';
import {galleryJunctions,trimGallery} from './gallery-junction-v1.mjs';

// Each surface family uses metres rather than mesh UV scale. Fine, muted
// variation preserves the underlying forms and avoids a grid flashing in motion.
const pigment={
 paving:['paving','#b0a695','#898478',.59,.88,4.9],
 stone:['stone','#b1a08a','#938f87',.47,.84,2.1],
 plaster:['limewash','#c6b7a3','#b29e8a',.67,.95,3.8],
 oxide:['limewash','#a46b55','#b29e8a',.42,.90,3.8],
 lacquer:['lacquer','#946057','#876a58',.46,.75,2.7],
 timber:['lacquer','#745e4c','#876a58',.41,.84,3.1],
 coolWood:['lacquer','#657974','#876a58',.24,.84,2.5],
 slate:['ceramic','#66706e','#707d7c',.48,.76,2.9],
 glazed:['ceramic','#bb914e','#707d7c',.30,.65,2.5]
};
const phases={
 day:{sky:['#8e9db0','#b1b8bd','#d3c5ae','#a19588','#686878'],fog:'#adb0b3',hemi:'#eee5d8',ground:'#938270',sun:'#fff0cd',ambient:'#e9d4bf',power:1.75,hemiPower:1.43,ambientPower:.26,near:.58,exposure:1.12,lamp:.18,guard:[.96,.935,.912],sunAt:[-15,24,12],plant:'#b9b6a4'},
 dawn:{sky:['#616c8a','#8e8da3','#e5b7a3','#b08d89','#756f79'],fog:'#b1a6a2',hemi:'#d4d7e5',ground:'#938081',sun:'#ffd4a2',ambient:'#cbc0c9',power:1.55,hemiPower:1.25,ambientPower:.23,near:.50,exposure:1.14,lamp:.43,guard:[.89,.85,.85],sunAt:[-24,10,9],plant:'#aea7a4'},
 dusk:{sky:['#626a8a','#8d8193','#e5b29a','#9b7c88','#53566d'],fog:'#8c8190',hemi:'#ddd0d6',ground:'#76636e',sun:'#ffc58e',ambient:'#b8a7b9',power:1.28,hemiPower:1.13,ambientPower:.22,near:.47,exposure:1.12,lamp:.59,guard:[.87,.80,.83],sunAt:[-17,12,8],plant:'#9892a2'},
 night:{sky:['#233251','#3a4965','#68708b','#4a4b67','#353950'],fog:'#475670',hemi:'#aab9da',ground:'#675f72',sun:'#a0afd2',ambient:'#c0b9d1',power:.56,hemiPower:.87,ambientPower:.21,near:.38,exposure:1.16,lamp:1,guard:[.70,.74,.85],sunAt:[-12,21,10],plant:'#777e99'}
};
const scheme={
 plaza:1,royal:.9,ladies:.54,residence:.48,garden:.27,service:0
};
const size=1024,TAU=Math.PI*2;
const X=(x,b)=>(x-b.x0)*size/(b.x1-b.x0),Y=(z,b)=>(z-b.z0)*size/(b.z1-b.z0);
function addRect(ctx,b,box,c,pad=0){
 ctx.fillStyle=c;ctx.fillRect(X(box.x0-pad,b),Y(box.z0-pad,b),X(box.x1+pad,b)-X(box.x0-pad,b),Y(box.z1+pad,b)-Y(box.z0-pad,b));
}
export function buildPalaceLightField({bounds:b,grounds,legacyCover=[],extra=[],lamps=[]}){
 const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d',{willReadFrequently:true});
 g.fillStyle='rgb(0,0,85)';g.fillRect(0,0,size,size);
 for(const a of [...extra,...grounds.courts]){
  const tone=Math.round((scheme[a.style]??.36)*255);addRect(g,b,a.b,`rgb(0,0,${tone})`,1.5);
 }
 g.globalCompositeOperation='lighter';
 const junctions=galleryJunctions(grounds.galleries);
 for(const a of junctions.values())addRect(g,b,{x0:a.x-a.r,z0:a.z-a.r,x1:a.x+a.r,z1:a.z+a.r},'rgb(187,0,0)');
 for(const ref of grounds.galleries){
  const a=trimGallery(ref,junctions);if(a.L<.56)continue;
  const dx=(a.a-a.x)/a.L,dz=(a.b-a.z)/a.L,h=galleryOverhang(a),start=a.trimStart?0:.73,end=a.trimEnd?0:.73;
  const ps=[[a.x-dx*start-dz*h,a.z-dz*start+dx*h],[a.a+dx*end-dz*h,a.b+dz*end+dx*h],
            [a.a+dx*end+dz*h,a.b+dz*end-dx*h],[a.x-dx*start+dz*h,a.z-dz*start-dx*h]];
  g.fillStyle='rgb(187,0,0)';g.beginPath();for(const [i,[x,z]] of ps.entries())g[i?'lineTo':'moveTo'](X(x,b),Y(z,b));g.closePath();g.fill();
 }
 for(const a of legacyCover)addRect(g,b,a,'rgb(173,0,0)');
 for(const [x,z,r,alpha=1] of lamps){
  const a=X(x,b),q=Y(z,b),w=X(x+r,b)-a,h=Y(z+r,b)-q;
  g.save();g.translate(a,q);g.scale(w,h);
  const fall=g.createRadialGradient(0,0,0,0,0,1);
  fall.addColorStop(0,`rgba(0,239,0,${alpha})`);fall.addColorStop(.38,`rgba(0,168,0,${alpha*.72})`);fall.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=fall;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore();
 }
 const bytes=g.getImageData(0,0,size,size).data;
 const t=new CanvasTexture(c);t.flipY=false;t.generateMipmaps=false;t.minFilter=LinearFilter;t.magFilter=LinearFilter;
 function sample(x,z){
  const u=Math.max(0,Math.min(size-1.00001,X(x,b)-.5)),v=Math.max(0,Math.min(size-1.00001,Y(z,b)-.5));
  const ax=Math.floor(u),ay=Math.floor(v),fx=u-ax,fy=v-ay,j=(ay*size+ax)*4;
  return [0,1,2].map(n=>(((bytes[j+n]*(1-fx)+bytes[j+4+n]*fx)*(1-fy)+(bytes[j+size*4+n]*(1-fx)+bytes[j+size*4+4+n]*fx)*fy)/255));
 }
 return {texture:t,sample};
}
function skyFor(p,phase){
 const c=document.createElement('canvas');c.width=512;c.height=256;
 const g=c.getContext('2d'),d=g.createLinearGradient(0,0,0,256);
 for(const [i,h] of [0,.28,.49,.59,1].entries())d.addColorStop(h,p.sky[i]);
 g.fillStyle=d;g.fillRect(0,0,512,256);
 let s=174;const rand=()=>((s=(1664525*s+1013904223)>>>0)/4294967296);
 for(let i=0;i<130;i++){
  const x=rand()*512,y=56+rand()*74,r=16+rand()*53;
  const glow=g.createRadialGradient(0,0,0,0,0,1);glow.addColorStop(0,i%5?'#fff3df08':'#75839c13');glow.addColorStop(1,'#ffffff00');
  g.save();g.translate(x,y);g.scale(r,2+rand()*7);g.fillStyle=glow;g.fillRect(-1,-1,2,2);g.restore();
 }
 if(phase==='night'){
  const x=371,y=91,r=17,m=g.createRadialGradient(x,y,1,x,y,r);
  m.addColorStop(0,'#e6edfe63');m.addColorStop(.31,'#b3c9f440');m.addColorStop(1,'#94acf300');
  g.fillStyle=m;g.fillRect(x-r,y-r,2*r,2*r);g.fillStyle='#ebeff7';g.beginPath();g.ellipse(x,y,3.8,3.1,-.28,0,TAU);g.fill();
 }
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.mapping=EquirectangularReflectionMapping;return t;
}
export function makePalaceFinish(renderer,scene,root,textureLoader,{phase='day',enabled=true}={}){
 const chosen=phases[phase]??phases.day;
 const active={value:0},lampPower={value:chosen.lamp},fieldTex={value:null},fieldBox={value:new Vector4()};
 const definitions=new Map(),fixtureEmit=[],tabs=root.querySelector('#finish-compare');
 let enabledNow=enabled,ready=false,field=null,lights=null,previous=null,daySky=null,images=null,sceneSpec=null;
 const BASE_GUARD=[.84,.81,.82];
 const tints=new Map();
 function register(kind,mats){
  for(const mat of mats.flat().filter(Boolean))if(!definitions.has(mat)){definitions.set(mat,kind);if(images)install(mat,kind,images);}
 }
 function fixture(mat){if(mat&&!fixtureEmit.some(o=>o[0]===mat)){
  fixtureEmit.push([mat,mat.emissiveIntensity]);
  if(ready&&enabledNow)mat.emissiveIntensity*=.25+.85*chosen.lamp;
 }}
 function install(mat,kind,images){
  const standard=pigment[kind],q=standard??['paving','#ffffff','#898478',0,.86,5];
  const old=mat.onBeforeCompile;
  mat.onBeforeCompile=function(shader,host){
   if(old)old.call(mat,shader,host);
   Object.assign(shader.uniforms,{
    courtActive:active,courtLampPower:lampPower,courtField:fieldTex,courtBounds:fieldBox,
    courtColor:{value:new Color(q[1])},courtReference:{value:new Color(q[2])},
    courtDetail:{value:images[q[0]]},courtValues:{value:new Vector3(q[3],q[4],1/q[5])},
    courtRole:{value:kind==='plaster'||kind==='oxide'?1:kind==='paving'?2:kind==='grass'?3:0}
   });
   shader.vertexShader='varying vec3 vCourtWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    vec4 cw = vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      cw = instanceMatrix*cw;
    #endif
    vCourtWorld=(modelMatrix*cw).xyz;
    #include <project_vertex>`);
   shader.fragmentShader='varying vec3 vCourtWorld; uniform float courtActive,courtLampPower,courtRole; uniform vec4 courtBounds; uniform vec3 courtColor,courtReference,courtValues; uniform sampler2D courtDetail,courtField; vec3 courtFieldValue;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    courtFieldValue=vec3(0.0);
    if(courtActive>0.5){
     courtFieldValue=texture2D(courtField,(vCourtWorld.xz-courtBounds.xy)*courtBounds.zw).rgb;
     if(courtValues.x>0.001){
      vec3 nearN=abs(normalize(cross(dFdx(vCourtWorld),dFdy(vCourtWorld))));
      vec3 p=vCourtWorld*courtValues.z;
      vec2 uv=nearN.y>.58?p.xz:vec2(mix(p.x,p.z,smoothstep(.35,.65,nearN.x)),p.y);
      vec3 tone=clamp(texture2D(courtDetail,uv).rgb/courtReference,vec3(.69),vec3(1.34));
      vec3 tint=courtColor;
      float area=courtFieldValue.b;
      tint*=mix(vec3(.94,.955,.92),vec3(1.065,1.018,.965),area);
      if(courtRole>0.5&&courtRole<1.5)tint*=mix(vec3(.72,.74,.72),vec3(1.),smoothstep(.0,.68,vCourtWorld.y));
      if(courtRole>1.5&&courtRole<2.5)tint*=.959+.041*sin(vCourtWorld.x*.33+sin(vCourtWorld.z*.41));
      diffuseColor.rgb=mix(diffuseColor.rgb,tint*tone,courtValues.x);
     }
     if(courtRole>2.5){
      float moss=.89+.06*sin(vCourtWorld.x*.62+sin(vCourtWorld.z*.43))+.05*cos(vCourtWorld.z*.71);
      diffuseColor.rgb*=vec3(moss,.99*moss,.94*moss);
     }
    }`);
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    if(courtActive>0.5&&courtValues.x>0.001)roughnessFactor=mix(roughnessFactor,courtValues.y,courtValues.x);`);
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    if(courtActive>0.5){
      float shade=courtFieldValue.r*(1.0-smoothstep(2.4,4.4,vCourtWorld.y));
      float hearth=courtFieldValue.g*courtLampPower;
      outgoingLight*=mix(vec3(1.),vec3(.73,.76,.80),shade);
      outgoingLight+=diffuseColor.rgb*vec3(.32,.20,.095)*hearth;
    }
    #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey=()=> 'palace-finish-registered-v1';
  mat.needsUpdate=true;
 }
 function mode(){
  if(!lights||!ready)return;
  active.value=enabledNow?1:0;root.dataset.palaceFinish=enabledNow?'ready':'original';
  if(tabs){tabs.setAttribute('aria-pressed',String(enabledNow));tabs.textContent=enabledNow?'Новое оформление':'Исходное оформление';}
  const {hemi,ambient,moon,interior,warm,outdoor}=lights,p=chosen;
  if(enabledNow){
   scene.background=daySky;scene.fog.color.set(p.fog);
   renderer.toneMappingExposure=p.exposure;hemi.color.set(p.hemi);hemi.groundColor.set(p.ground);hemi.intensity=p.hemiPower;
   ambient.color.set(p.ambient);ambient.intensity=p.ambientPower;
   moon.color.set(p.sun);moon.intensity=p.power;interior.intensity=p.near;warm.intensity=p.near*.69;
   outdoor.intensity=0;
   for(const [mat,em] of fixtureEmit)mat.emissiveIntensity=em*(.25+.85*p.lamp);
  }else{
   scene.background=previous.bg;scene.fog.color.copy(previous.fog);renderer.toneMappingExposure=previous.exposure;
   for(const [n,{color,ground,power}] of Object.entries(previous.lights)){
    const l=lights[n];l.color.copy(color);if(ground)l.groundColor.copy(ground);l.intensity=power;
   }
   outdoor.intensity=root.dataset.groundsZone ? .84 : 0;
   moon.position.copy(previous.sunPosition);moon.target.position.copy(previous.sunTarget);
   const c=moon.shadow.camera;Object.assign(c,previous.shadow);c.updateProjectionMatrix();
   moon.target.updateMatrixWorld(true);
   if(renderer.shadowMap.enabled)renderer.shadowMap.needsUpdate=true;
   for(const [mat,em] of fixtureEmit)mat.emissiveIntensity=em;
  }
  shadowAnchor=null;
 }
 async function start(spec,allLights){
  sceneSpec=spec;lights=allLights;previous={bg:scene.background,fog:scene.fog.color.clone(),exposure:renderer.toneMappingExposure,
    sunPosition:lights.moon.position.clone(),sunTarget:lights.moon.target.position.clone(),
   shadow:Object.fromEntries(['left','right','bottom','top','near','far'].map(k=>[k,lights.moon.shadow.camera[k]])),
   lights:Object.fromEntries(Object.entries(lights).map(([k,l])=>[k,{color:l.color.clone(),ground:l.groundColor?.clone(),power:l.intensity}]))};
  root.dataset.palaceFinish='loading';
  try{
   images=Object.fromEntries(await Promise.all(['paving','stone','limewash','lacquer','ceramic'].map(async name=>{
    const t=await textureLoader.loadAsync('./textures/guard-pilot/'+name+'.webp');
    t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return [name,t];
   })));
   field=buildPalaceLightField(spec);fieldTex.value=field.texture;
   const b=spec.bounds;fieldBox.value.set(b.x0,b.z0,1/(b.x1-b.x0),1/(b.z1-b.z0));
   for(const [mat,kind] of definitions)install(mat,kind,images);
   daySky=skyFor(chosen,phase);ready=true;mode();
   root.dataset.palaceMaterialCount=String(definitions.size);root.dataset.palaceLightPhase=phase;
   if(tabs&&new URLSearchParams(location.search).get('preview')==='finish'){
    tabs.hidden=false;tabs.onclick=()=>{enabledNow=!enabledNow;mode();};
   }
  }catch(e){root.dataset.palaceFinish='fallback';console.warn('Palace surfaces kept in their original finish.',e);}
 }
 let shadowAnchor=null;
 function update(x,z){
  if(!ready||!enabledNow)return;
  const n=lights.moon,ax=Math.round(x/10)*10,az=Math.round(z/10)*10;
  if(shadowAnchor?.[0]===ax&&shadowAnchor?.[1]===az)return;
  shadowAnchor=[ax,az];
  const [dx,dy,dz]=chosen.sunAt;
  n.position.set(ax+dx,dy,az+dz);n.target.position.set(ax,0,az);
  n.target.updateMatrixWorld(true);
  if(renderer.shadowMap.enabled){
   const c=n.shadow.camera;c.left=-17;c.right=17;c.bottom=-17;c.top=17;c.near=.5;c.far=57;c.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true;
  }
 }
 function tone(x,z){
  if(!ready||!enabledNow)return BASE_GUARD;
  const key=x+':'+z;
  if(tints.has(key))return tints.get(key);
  const [cover,lantern]=field.sample(x,z),amber=lantern*chosen.lamp;
  const c=chosen.guard.map((v,i)=>Math.min(1.15,v*(1-cover*[.235,.218,.193][i])+amber*[.26,.15,.06][i]));
  tints.set(key,c);return c;
 }
 function plantColor(){return ready&&enabledNow?chosen.plant:'#b7bcc5';}
 function refresh(){
  if(!ready||!sceneSpec)return;
  const old=field;field=buildPalaceLightField(sceneSpec);fieldTex.value=field.texture;
  tints.clear();old?.texture?.dispose();
 }
 return {register,fixture,start,refresh,update,tone,plantColor,isActive:()=>ready&&enabledNow};
}
