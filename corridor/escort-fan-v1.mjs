import {ClampToEdgeWrapping,DoubleSide,LinearFilter,MeshBasicMaterial,SRGBColorSpace,TextureLoader} from 'three';
import {STORY_CHARACTER_DETAIL,singleCharacterFrame,storyCharacterDetail} from './character-art-v1.mjs';
export const MIN_MIN_FAN_COUNT=32;
export const MIN_MIN_FAN_URL='story/min-min-fan-v2.webp?v=guide-sharp-59';
export const MIN_MIN_DETAIL_ROOT='story/min-min-close-v1/';
export const FAN_LAYOUT=Object.freeze({cols:8,rows:4,w:192,h:448,pad:5});
export const FAN_DETAIL_LAYOUT=Object.freeze({cols:4,rows:2,w:384,h:896,pad:10});
export const minMinDetailIndex=frame=>({sheet:Math.floor(frame/8),cell:frame%8});
export function minMinFanView(facingYaw,cameraYaw,count=MIN_MIN_FAN_COUNT,last=-1){
 // Positive angles in the art look right; choose only one registered view.
 const frame=singleCharacterFrame(facingYaw-cameraYaw,last,count);
 return {a:frame,b:frame,t:0,frame};
}
export function minMinFanUV(f,layout=FAN_LAYOUT){
 const {cols,rows,w,h,pad}=layout,ox=f%cols/cols,oy=(rows-1-Math.floor(f/cols))/rows;
 const scaleX=(1-2*pad/w)/cols,scaleY=(1-2*pad/h)/rows;
 return [ox+pad/(w*cols),oy+pad/(h*rows),scaleX,scaleY];
}
function setup(map){
 map.colorSpace=SRGBColorSpace;map.wrapS=map.wrapT=ClampToEdgeWrapping;
 map.anisotropy=4;
 map.minFilter=LinearFilter;map.magFilter=LinearFilter;map.generateMipmaps=false;
 return map;
}
export function bindMinMinFan(figure,onReady=()=>{}){
 let mat=null,base=null,last='',lastFrame=-1,near=false,wanted=-1,live=-1;
 const loader=new TextureLoader(),detail=new Map(),requested=new Set(),failed=new Set();
 const uv={value:minMinFanUV(0)};
 function demote(){
  for(const [id,texture] of detail){
   if(detail.size<=STORY_CHARACTER_DETAIL.cache)break;
   if(id!==wanted&&id!==live){detail.delete(id);texture.dispose();}
  }
 }
 function loadDetail(id){
  if(detail.has(id)||requested.has(id)||failed.has(id))return;
  requested.add(id);
  loader.load(MIN_MIN_DETAIL_ROOT+id+'.webp',map=>{
   detail.set(id,setup(map));requested.delete(id);demote();
  },undefined,()=>{requested.delete(id);failed.add(id);});
 }
 loader.load(MIN_MIN_FAN_URL,map=>{
  base=setup(map);
  mat=new MeshBasicMaterial({map:base,side:DoubleSide,alphaTest:.24,toneMapped:true});
  mat.onBeforeCompile=shader=>{
   shader.uniforms.ptFanFrame=uv;
   shader.fragmentShader='uniform vec4 ptFanFrame;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
      diffuseColor *= texture2D(map,ptFanFrame.xy+vMapUv*ptFanFrame.zw);
    #endif
   `);
  };
  mat.customProgramCacheKey=()=> 'pt-min-min-fan-32-close-v1';
  figure.material=mat;
  onReady();
 },undefined,()=>{});
 return {
  ready:()=>!!mat,
  frame(facingYaw,viewYaw,distance){
   if(!mat)return null;
   const state=minMinFanView(facingYaw,viewYaw,MIN_MIN_FAN_COUNT,lastFrame),id=minMinDetailIndex(state.frame);
   lastFrame=state.frame;
   near=storyCharacterDetail(distance,near);
   wanted=distance<=STORY_CHARACTER_DETAIL.prefetch?id.sheet:-1;
   if(wanted>=0)loadDetail(wanted);
   const texture=near?detail.get(id.sheet):null;
   const layout=texture?FAN_DETAIL_LAYOUT:FAN_LAYOUT;
   const cell=texture?id.cell:state.frame;
   live=texture?id.sheet:-1;
   const key=live+':'+cell;
   if(last!==key){last=key;uv.value=minMinFanUV(cell,layout);}
   mat.map=texture||base;
   demote();
   return {...state,detail:!!texture,texelHeight:layout.h,blend:0};
  }
 };
}
