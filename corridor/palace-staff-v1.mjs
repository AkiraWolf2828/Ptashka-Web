import {CanvasTexture,Color,DoubleSide,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace,TextureLoader,Vector4} from 'three';
import {PALACE_STAFF_RANK,STAFF_YAW_VIEWS,approachStaff,staffDirections,staffPose} from './staff-etiquette-v1.mjs';
import {SHIN_HE_EYE_HEIGHT} from './character-scale-v1.mjs';
import {siteStaff} from './palace-staff-sites-v1.mjs';

export const STAFF_LAYOUT=Object.freeze({cols:8,rows:4,w:176,h:384,pad:5});
const roles={
 maid:{label:'Служанка',height:1.60,art:'maid'},
 attendant:{label:'Дворцовый евнух',height:1.68,art:'attendant'},
 worker:{label:'Дворцовый работник',height:1.71,art:'worker'}
};
const MIN_DIST=.94;
const rect=(f)=>{const {cols,rows,w,h,pad}=STAFF_LAYOUT;
 return [(f%cols+pad/w)/cols,(rows-1-Math.floor(f/cols)+pad/h)/rows,(1-2*pad/w)/cols,(1-2*pad/h)/rows];};
export function makePalaceStaff(scene,camera,main,{walkable,guardClear,groundClear,terrain,doors,reduced}){
 const actors=[],textures=new Map(),loader=new TextureLoader();
 let selectCount=0,stamp='',rank=PALACE_STAFF_RANK.JUNIOR;
 const cmap=document.createElement('canvas');cmap.width=cmap.height=64;
 const cx=cmap.getContext('2d'),g=cx.createRadialGradient(32,32,1,32,32,31);
 g.addColorStop(0,'#241a1499');g.addColorStop(.41,'#251d1463');g.addColorStop(1,'#261e1500');
 cx.fillStyle=g;cx.fillRect(0,0,64,64);
 const shadow=new MeshBasicMaterial({map:new CanvasTexture(cmap),transparent:true,opacity:.66,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,toneMapped:false});
 const shadowShape=new PlaneGeometry(.76,.55).rotateX(-Math.PI/2);
 function atlas(role){
  if(textures.has(role))return textures.get(role);
  const a={map:null,err:false};textures.set(role,a);
  loader.load('story/staff-'+roles[role].art+'-fan-v1.webp',map=>{
   if(map.image.width!==STAFF_LAYOUT.cols*STAFF_LAYOUT.w||map.image.height!==STAFF_LAYOUT.rows*STAFF_LAYOUT.h){map.dispose();a.err=true;return;}
   map.colorSpace=SRGBColorSpace;map.anisotropy=4;a.map=map;
  },undefined,()=>{a.err=true;});return a;
 }
 function bodyMaterial(){
  const o=new MeshBasicMaterial({alphaTest:.26,side:DoubleSide,toneMapped:false,color:new Color(1,1,1)});
  const a={value:new Vector4(...rect(0))},b={value:new Vector4(...rect(0))},mix={value:0},bow={value:0};
  o.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{staffA:a,staffB:b,staffMix:mix,staffBow:bow});
   shader.vertexShader='uniform float staffBow;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float upper=smoothstep(.57, .95, uv.y);
     transformed.y -= staffBow * upper * upper;
     transformed.z += staffBow * .44 * upper;
   `);
   shader.fragmentShader='uniform vec4 staffA, staffB; uniform float staffMix;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     vec4 a1=texture2D(map,staffA.xy+vMapUv*staffA.zw);
     vec4 b1=texture2D(map,staffB.xy+vMapUv*staffB.zw);
     float qa=mix(a1.a,b1.a,staffMix);
     diffuseColor*=vec4(mix(a1.rgb*a1.a,b1.rgb*b1.a,staffMix)/max(qa,.0001),qa);
    #endif
   `);
  };
  o.customProgramCacheKey=()=> 'court-staff32-greet';
  let lastA=-1,lastB=-1;
  return {o,set(f,nod){if(f.a!==lastA){a.value.set(...rect(f.a));lastA=f.a;}if(f.b!==lastB){b.value.set(...rect(f.b));lastB=f.b;}mix.value=f.t;bow.value=nod;}};
 }
 function mount(){
  const candidate=(x,z)=>walkable(x,z,false)&&guardClear(x,z,false)&&groundClear(x,z)&&Math.abs(terrain(x,z,false))<.37;
  const stats={};for(const p of siteStaff(candidate,doors())){
   const info=roles[p.role],material=bodyMaterial(),{w,h,pad}=STAFF_LAYOUT;
   const physicalHeight=info.height*(h-2*pad)/(h-21),width=physicalHeight*(w-2*pad)/(h-2*pad);
   const geometry=new PlaneGeometry(width,physicalHeight,1,18);geometry.translate(0,physicalHeight*.5-.025,0);
   const sprite=new Mesh(geometry,material.o),shade=new Mesh(shadowShape,shadow),y=terrain(p.x,p.z,false);
   sprite.position.set(p.x,y+.006,p.z);shade.position.set(p.x,y+.025,p.z);
   sprite.visible=shade.visible=false;
   scene.add(sprite,shade);
   actors.push({...p,sprite,shade,material,y,state:staffPose(p.heading),ready:false,frame:-1});
   stats[p.role]=(stats[p.role]||0)+1;
  }
  main.dataset.staffPosts=JSON.stringify(stats);main.dataset.staffAngles=String(STAFF_YAW_VIEWS);
  main.dataset.staffRank=rank;
 }
 function canSee(x,z,u,v,d){
  if(d<1.38)return true;
  for(let f=.16;f<.92;f+=.15)if(!walkable(x+(u-x)*f,z+(v-z)*f,false))return false;
  return true;
 }
 function tick(x,z,dt,t,tone){
  const reach=Math.min(camera.far,37),fx=-Math.sin(camera.rotation.y),fz=-Math.cos(camera.rotation.y);
  let nearest=null,dist=1000,visible=0,ready=0,loadErr=0;
  for(const a of actors){
   const dx=x-a.x,dz=z-a.z,d=Math.hypot(dx,dz),sameFloor=Math.abs(camera.position.y-SHIN_HE_EYE_HEIGHT-a.y)<.78;
   if(d>=reach||!sameFloor||(-dx*fx-dz*fz)<-2.6){a.sprite.visible=a.shade.visible=false;if(d>4.5)a.state.engaged=false;continue;}
   const pg=atlas(a.role);
   if(!pg.map){a.sprite.visible=a.shade.visible=false;if(pg.err)loadErr++;continue;}
   if(!a.ready){a.material.o.map=pg.map;a.material.o.needsUpdate=true;a.ready=true;}
   ready++;
   const az=Math.atan2(dx,dz),seen=d<4.7&&canSee(x,z,a.x,a.z,d);
   const look=approachStaff(a.state,{dt,t,distance:d,playerBearing:az,seen,reduced,rank,role:a.role});
   const f=staffDirections(look.yaw,az);
   if(look.event){
    main.dataset.staffGreeting=a.id;main.dataset.staffGreets=String(++selectCount);
    // Future dialogue can subscribe to this visual event without altering
    // the proximity, plot or introductions today.
    main.dispatchEvent(new CustomEvent('palace-staff-greet',{detail:{id:a.id,role:a.role,rank}}));
   }
   a.sprite.rotation.y=az;a.shade.rotation.y=a.state.yaw;
   a.sprite.visible=a.shade.visible=true;visible++;
   a.material.set(f,look.nod);
   const tint=tone?.(a.x,a.z)??[.84,.81,.82];
   a.material.o.color.setRGB(tint[0],tint[1],tint[2]);
   if(d<dist){dist=d;nearest={id:a.id,role:a.role,frame:f.frame,engaged:look.engaged,yaw:+look.yaw.toFixed(3),nod:+look.nod.toFixed(3),x:a.x,z:a.z};}
  }
  const stat=JSON.stringify([visible,nearest,loadErr]);if(stat!==stamp){
   stamp=stat;main.dataset.staffVisible=String(visible);main.dataset.staffNearest=JSON.stringify(nearest);
   main.dataset.staffArtwork=loadErr?'unavailable':ready?'directional':'waiting';
  }
 }
 function clear(x,z,upper,fromX,fromZ){
  if(upper)return true;
  return !actors.some(a=>a.ready&&Math.hypot(x-a.x,z-a.z)<MIN_DIST&&
    (!Number.isFinite(fromX)||Math.hypot(fromX-a.x,fromZ-a.z)>=MIN_DIST||
      Math.hypot(fromX-a.x,fromZ-a.z)>Math.hypot(x-a.x,z-a.z)));
 }
 return {mount,tick,clear,
  setRank(next){if(!Object.values(PALACE_STAFF_RANK).includes(next))return;rank=next;main.dataset.staffRank=rank;}};
}
