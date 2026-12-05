import {
 Color,Vector2,Vector4,Mesh,PlaneGeometry,MeshBasicMaterial,CanvasTexture,TextureLoader,RepeatWrapping,
 SRGBColorSpace,EquirectangularReflectionMapping
} from 'three';
export const TARGET={gateX:249.34,gateZ:-104.05,x:247.41,z:-103.32,face:0};
const PALETTE={
 paving:['paving','#b7ab96','#898478',.53,.81,4.24],
 stone:['stone','#af9f8d','#938f87',.57,.82,1.44],
 plaster:['limewash','#b39c87','#b29e8a',.91,.92,3.8],
 red:['lacquer','#986255','#876a58',.88,.75,2.4],
 carved:['lacquer','#b58f72','#876a58',.67,.85,2.4],
 timber:['lacquer','#715447','#876a58',.77,.86,2.6],
 teal:['lacquer','#63776d','#876a58',.74,.78,2.2],
 roof:['ceramic','#59676a','#707d7c',.85,.84,2.9],
 ridge:['ceramic','#8f8670','#707d7c',.59,.78,2.1],
 decoration:['lacquer','#c8ae89','#876a58',.19,.87,2.9]
};
export function createMaterialsPilot(renderer,scene,camera,main){
 const set={value:1},box={value:new Vector4(239.4,259.6,-112.9,-90.8)};
 const loaded={};const matStyled=new WeakSet();const loader=new TextureLoader();
 const state={ready:false,after:true,sprite:null,frame:-1,atlas:-1,lights:null,oldBG:null,beforeExposure:renderer.toneMappingExposure};
 const landscape=document.getElementById('materials-mode'), newButton=document.getElementById('material-after'), oldButton=document.getElementById('material-before');
 const texture=(url,tiled)=>loader.loadAsync(url).then(t=>{
  t.colorSpace=SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  if(tiled)t.wrapS=t.wrapT=RepeatWrapping;
  renderer.initTexture(t);return t;
 });
 function apply(mat,kind){
  if(!mat||!PALETTE[kind]||matStyled.has(mat))return;
  matStyled.add(mat);
  const c=PALETTE[kind],config={
   time:set,box,tint:{value:new Color(c[1])},ref:{value:new Color(c[2])},
   amount:{value:new Vector2(c[3],c[4])},repeat:{value:1/c[5]},kind:{value:kind==='plaster'?1:kind==='paving'?2:0}
  };
  const old=mat.onBeforeCompile;
  mat.onBeforeCompile=function(shader,host){
   if(old)old.call(mat,shader,host);
   Object.assign(shader.uniforms,{
    pilotTime:config.time,pilotBox:config.box,pilotTint:config.tint,pilotReference:config.ref,
    pilotAmount:config.amount,pilotRepeat:config.repeat,pilotKind:config.kind,pilotTexture:{value:loaded[c[0]]}
   });
   shader.vertexShader='varying vec3 vPilotW;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   vec4 pilotPos = vec4(transformed, 1.0);
   #ifdef USE_INSTANCING
    pilotPos = instanceMatrix * pilotPos;
   #endif
   vPilotW = (modelMatrix * pilotPos).xyz;
   #include <project_vertex>`);
   shader.fragmentShader='varying vec3 vPilotW; uniform float pilotTime; uniform vec4 pilotBox; uniform vec3 pilotTint,pilotReference; uniform vec2 pilotAmount; uniform float pilotRepeat,pilotKind; uniform sampler2D pilotTexture; float pilotWeight;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec3 nPilot = abs(normalize(cross(dFdx(vPilotW), dFdy(vPilotW))));
    vec2 dPilot = min(vPilotW.xz - pilotBox.xz, pilotBox.yw - vPilotW.xz);
    pilotWeight = pilotTime * smoothstep(0.0, 0.82, min(dPilot.x,dPilot.y));
    if(pilotWeight > 0.001) {
     vec3 uvw = vPilotW * pilotRepeat;
     // Both directions use metre-based coordinates. A diagonal cylindrical
     // projection keeps side grain continuous with one texture fetch.
     vec2 surfaceUv = nPilot.y>.58 ? uvw.xz : vec2((uvw.x+uvw.z),uvw.y);
     vec3 detail = texture2D(pilotTexture,surfaceUv).rgb;
     vec3 pigment = pilotTint * clamp(detail/pilotReference, vec3(0.54),vec3(1.48));
     if(pilotKind>0.5 && pilotKind<1.5){
      pigment*=mix(vec3(.77,.74,.70),vec3(1.),smoothstep(0.04,0.83,vPilotW.y));
     }
     if(pilotKind>1.5) pigment*=.93+(.07*sin(vPilotW.x*.36+sin(vPilotW.z*.42)));
     diffuseColor.rgb = mix(diffuseColor.rgb,pigment,pilotAmount.x*pilotWeight);
    }`);
   shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,pilotAmount.y,pilotWeight);`);
  };
  mat.customProgramCacheKey=()=> 'guard-pigment-shared-v1';
  mat.needsUpdate=true;
 }
 function skyBackground(){
  const c=document.createElement('canvas');c.width=768;c.height=384;
  const g=c.getContext('2d'),d=g.createLinearGradient(0,0,0,384);
  for(const [a,b] of [[0,'#686d7a'],[.25,'#868c92'],[.44,'#c7bbb0'],[.52,'#d9c6ae'],[.66,'#9b8a80'],[1,'#615954']])d.addColorStop(a,b);
  g.fillStyle=d;g.fillRect(0,0,768,384);
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.mapping=EquirectangularReflectionMapping;return t;
 }
 let day;
 function captureLight(lights){
  state.lights=lights; state.lighting=Object.fromEntries(Object.entries(lights).map(([k,v])=>[k,{
   color:v.color?.clone(),ground:v.groundColor?.clone(),position:v.position?.clone(),target:v.target?.position.clone(),intensity:v.intensity
  }]));
  state.oldBG=scene.background;state.oldFog=scene.fog.color.clone();day=skyBackground();
 }
 function mode(after){
  state.after=after;set.value=after?1:0;main.dataset.materialMode=after?'after':'before';
  oldButton.setAttribute('aria-pressed',String(!after));newButton.setAttribute('aria-pressed',String(after));
  if(!state.lights)return;
  const {hemi,ambient,moon,interior,warm}=state.lights;
  for(const [k,v] of Object.entries(state.lights)){
   const v0=state.lighting[k];if(v0.color)v.color.copy(v0.color);if(v0.ground)v.groundColor.copy(v0.ground);
   v.intensity=v0.intensity;if(v0.position)v.position.copy(v0.position);if(v0.target)v.target.position.copy(v0.target);
  }
  scene.background=state.oldBG;scene.fog.color.copy(state.oldFog);
  renderer.toneMappingExposure=state.beforeExposure;
  if(after){
   renderer.toneMappingExposure=1.19;
   hemi.color.set('#ece0cf');hemi.groundColor.set('#796254');hemi.intensity=1.27;
   ambient.color.set('#b5a393');ambient.intensity=.23;
   moon.color.set('#f5dfc0');moon.intensity=1.01;
   moon.position.set(246,10,-96);moon.target.position.set(249.5,.4,-103);
   interior.color.set('#c3c4d2');interior.intensity=.43;
   warm.color.set('#e5b086');warm.intensity=.37;
   scene.background=day;scene.fog.color.set('#8e8984');
  }
  scene.updateMatrixWorld(true);
  if(renderer.shadowMap.enabled)renderer.shadowMap.needsUpdate=true;
 }
 oldButton.onclick=()=>mode(false);newButton.onclick=()=>mode(true);
 function ready(groups,lights){
  captureLight(lights);
  mode(location.search.indexOf('coat=before')<0);
  return Promise.all(['stone','paving','limewash','lacquer','ceramic'].map(kind=>texture('textures/guard-pilot/'+kind+'.webp',true).then(t=>loaded[kind]=t)))
   .then(()=>{for(const [kind,mats] of Object.entries(groups))for(const m of mats)apply(m,kind);
    main.dataset.surfaceSet='ready';landscape.hidden=false;state.ready=true;
   }).catch(()=>{main.dataset.surfaceSet='unavailable';landscape.hidden=false;mode(false);
    document.getElementById('materials-status').textContent='Материалы не загрузились. Показан исходный двор.';newButton.disabled=true;
   });
 }
 function actor(x,y,z,heading){
  const geom=new PlaneGeometry(1.95*228/528,1.95);geom.translate(0,1.95*(.5-18/528),0);
  const mat=new MeshBasicMaterial({transparent:true,alphaTest:.20,depthWrite:true,toneMapped:false});
  const sprite=new Mesh(geom,mat);sprite.position.set(x,y+.012,z);sprite.visible=false;
  scene.add(sprite);state.sprite={sprite,geom,mat,x,z,heading};
  Promise.all(['guard.webp','guard-mid.webp','guard-quarter.webp'].map(p=>texture('../guards/fan/'+p,false))).then(textures=>{
   state.sprite.textures=textures;sprite.visible=true;main.dataset.fanGuard='ready';
  }).catch(()=>main.dataset.fanGuard='unavailable');
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const d=g.createRadialGradient(32,32,1,32,32,30);d.addColorStop(0,'#221a15a4');d.addColorStop(.46,'#221a155c');d.addColorStop(1,'#221a1500');g.fillStyle=d;g.fillRect(0,0,64,64);
  const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;
  const m=new MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1});
  const sh=new Mesh(new PlaneGeometry(.82,.48),m);sh.rotation.x=-Math.PI*.5;sh.position.set(x,y+.012,z);scene.add(sh);
 }
 function tick(){
  const p=state.sprite;if(!p?.textures)return;
  const a=Math.atan2(camera.position.x-p.x,camera.position.z-p.z);p.sprite.rotation.y=a;
  const turn=p.heading-a,step=Math.PI/16,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const f=state.frame>=0&&Math.abs(wrap(turn-state.frame*step))<=step*.5+.0096?state.frame:((Math.round(turn/step)%32)+32)%32;
  if(f===state.frame)return;
  const i=f%2?2:(f/2)%2,tile=i===2?Math.floor(f/2):Math.floor(f/4),cols=i===2?8:4;
  if(i!==state.atlas){p.mat.map=p.textures[i];if(state.atlas<0)p.mat.needsUpdate=true;state.atlas=i;}
  const a0=(tile%cols)/cols,a1=a0+1/cols,vz=(1-Math.floor(tile/cols))*.5;
  const uv=p.geom.attributes.uv;uv.setXY(0,a0,vz+.5);uv.setXY(1,a1,vz+.5);uv.setXY(2,a0,vz);uv.setXY(3,a1,vz);uv.needsUpdate=true;
  main.dataset.guardFrame=String(f);state.frame=f;
 }
 return {ready,actor,tick};
}
