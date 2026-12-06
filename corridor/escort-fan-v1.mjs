import {ClampToEdgeWrapping,DoubleSide,MeshBasicMaterial,SRGBColorSpace,TextureLoader} from 'three';
const TAU=Math.PI*2;
export const MIN_MIN_FAN_COUNT=16;
export const MIN_MIN_FAN_URL='story/min-min-fan-v1.webp';
export const FAN_LAYOUT=Object.freeze({cols:4,rows:4,w:192,h:448,pad:5});
const mod=(n,m)=>(n%m+m)%m;
const ease=(t)=>t*t*(3-2*t);
export function minMinFanView(facingYaw,cameraYaw,count=MIN_MIN_FAN_COUNT){
 // Positive angles in the art look to the right of the page, so the
 // viewpoint on the character is the negative of the camera's world bearing.
 const k=mod((facingYaw-cameraYaw)*count/TAU,count);
 const lower=Math.floor(k),near=k-lower,i=mod(lower,count),j=(i+1)%count;
 // Brief alpha-matched blend around a boundary; the original frames remain
 // fully sharp through most of each sector.
 if(near<=.34)return {a:i,b:i,t:0,frame:i};
 if(near>=.66)return {a:j,b:j,t:0,frame:j};
 return {a:i,b:j,t:ease((near-.34)/.32),frame:near<.5?i:j};
}
export function minMinFanUV(f,layout=FAN_LAYOUT){
 const {cols,rows,w,h,pad}=layout,ox=f%cols/cols,oy=(rows-1-Math.floor(f/cols))/rows;
 const scaleX=(1-2*pad/w)/cols,scaleY=(1-2*pad/h)/rows;
 return [ox+pad/(w*cols),oy+pad/(h*rows),scaleX,scaleY];
}
export function bindMinMinFan(figure,onReady=()=>{}){
 let mat=null,ready=false,last='';
 const starter=new TextureLoader();
 starter.load(MIN_MIN_FAN_URL,map=>{
  map.colorSpace=SRGBColorSpace;map.wrapS=map.wrapT=ClampToEdgeWrapping;
  map.anisotropy=4;
  const uA={value:minMinFanUV(0)},uB={value:minMinFanUV(0)},mix={value:0};
  mat=new MeshBasicMaterial({map,side:DoubleSide,alphaTest:.24,toneMapped:true});
  mat.onBeforeCompile=shader=>{
   shader.uniforms.ptFanA=uA;shader.uniforms.ptFanB=uB;shader.uniforms.ptFanMix=mix;
   shader.fragmentShader='uniform vec4 ptFanA; uniform vec4 ptFanB; uniform float ptFanMix;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
      vec4 va = texture2D(map,ptFanA.xy+vMapUv*ptFanA.zw);
      vec4 vb = texture2D(map,ptFanB.xy+vMapUv*ptFanB.zw);
      float fanAlpha = mix(va.a,vb.a,ptFanMix);
      vec3 rgb = mix(va.rgb*va.a,vb.rgb*vb.a,ptFanMix)/max(fanAlpha,0.0001);
      diffuseColor *= vec4(rgb,fanAlpha);
    #endif
   `);
  };
  mat.customProgramCacheKey=()=> 'pt-min-min-fan-16-v1';
  mat.userData.set=(a,b,t)=>{
   const key=a+':'+b;if(key!==last){last=key;uA.value=minMinFanUV(a);uB.value=minMinFanUV(b);}
   mix.value=t;
  };
  ready=true;
  figure.material=mat;
  onReady();
 },undefined,()=>{});
 return {
  ready:()=>ready,
  frame(facingYaw,viewYaw){
   if(!mat)return null;
   const state=minMinFanView(facingYaw,viewYaw);
   mat.userData.set(state.a,state.b,state.t);
   return state;
  }
 };
}
