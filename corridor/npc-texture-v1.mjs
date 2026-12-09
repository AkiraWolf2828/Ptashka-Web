import {Vector2} from 'three';
export const NPC_SAMPLE_GLOBALS=`
uniform vec2 npcTexel;
uniform float npcClarity;
vec4 npcTextureSample(sampler2D img, vec2 uv) {
 vec4 c=texture2D(img,uv);
 if(npcClarity<0.005||c.a<0.96)return c;
 vec4 l=texture2D(img,uv-vec2(npcTexel.x,0.0));
 vec4 r=texture2D(img,uv+vec2(npcTexel.x,0.0));
 vec4 u=texture2D(img,uv-vec2(0.0,npcTexel.y));
 vec4 d=texture2D(img,uv+vec2(0.0,npcTexel.y));
 vec3 delta=((c.rgb-l.rgb)*l.a+(c.rgb-r.rgb)*r.a+
             (c.rgb-u.rgb)*u.a+(c.rgb-d.rgb)*d.a)*0.25;
 c.rgb=clamp(c.rgb+npcClarity*clamp(delta,vec3(-0.15),vec3(0.15)),0.0,1.0);
 return c;
}`;
export function npcSampling(){
 const scale={value:new Vector2(0,0)},strength={value:0};
 return {
  uniforms:{npcTexel:scale,npcClarity:strength},
  set(map,d,hi){
   // Half-texel safety is provided by the padded cells; RGBA silhouette is
   // never changed. Only sample extra texels when the sprite is magnified.
   scale.value.set(1/(map.image.width||1),1/(map.image.height||1));
   strength.value=(hi?0.31:.68)*Math.max(0,Math.min(1,(4.5-d)/2.5));
  }
 };
}
