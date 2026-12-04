/* Interpolate the position of the original hand and sleeve, not full-frame
   opacity. Landmark coordinates and textures use the same 500px space. */
(() => {
 'use strict';
 const sources = new Map(), phases = [
  [0,1,440],[1,1,300],[2,1,360],[2,0,350],[2,-1,270],[1,-1,320],[0,-1,510]
 ];
 function source(key){
  if(!sources.has(key)){
   const img=new Image();
   img.src='mirror-'+key+'.webp';
   sources.set(key,img.decode().then(()=>img,()=>null));
  }
  return sources.get(key);
 }
 function renderer(canvas){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:true,depth:false,stencil:false});
  if(!gl)return null;
  const program=gl.createProgram();
  function shader(type,code){
   const shader=gl.createShader(type);
   gl.shaderSource(shader,code);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  shader(gl.VERTEX_SHADER,`
   attribute vec2 p; attribute vec2 ua; attribute vec2 ub;
   varying vec2 a; varying vec2 b; varying vec2 position;
   void main(){a=ua;b=ub;position=p;gl_Position=vec4(p.x/250.0-1.0,1.0-p.y/250.0,0.0,1.0);}
  `);
  shader(gl.FRAGMENT_SHADER,`
   precision mediump float;
   varying vec2 a; varying vec2 b; varying vec2 position;
   uniform sampler2D illustrated; uniform float portion;
   uniform vec2 offsetA; uniform vec2 offsetB;
   void main(){
    vec2 lo=vec2(0.5), hi=vec2(499.5);
    vec4 A=texture2D(illustrated,(clamp(a,lo,hi)+offsetA)/1000.0);
    vec4 B=texture2D(illustrated,(clamp(b,lo,hi)+offsetB)/1000.0);
    vec4 stepPose=mix(A,B,smoothstep(.22,.78,portion));
    // Keep eyes, nose, and mouth exactly as in the original resting frame.
    // The ear and the hand are outside this holdout and free to move.
    float face=1.0-smoothstep(.78,1.2,length((position-vec2(267.0,112.0))/vec2(26.0,40.0)));
    vec4 still=texture2D(illustrated,clamp(position,lo,hi)/1000.0);
    gl_FragColor=mix(stepPose,still,face);
   }
  `);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer=gl.createBuffer(),texture=gl.createTexture();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bindTexture(gl.TEXTURE_2D,texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  ['p','ua','ub'].forEach((name,i)=>{
   const at=gl.getAttribLocation(program,name);
   gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,24,i*8);
  });
  const params=['portion','offsetA','offsetB'].map(k=>gl.getUniformLocation(program,k));
  const arr=new Float32Array(2500);let current;
  return (key,img,link,t)=>{
   if(gl.isContextLost())return false;
   if(img!==current){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);current=img;}
   const [poses,links]=window.PTASHKA_MIRROR_MESH[key], [i,j,vertices]=links[link];
   const p=poses[i],q=poses[j];let k=0;
   for(const index of vertices){
    const [x,y]=p[index],[u,v]=q[index];
    arr[k++]=x+(u-x)*t;arr[k++]=y+(v-y)*t;
    arr[k++]=x;arr[k++]=y;arr[k++]=u;arr[k++]=v;
   }
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
   gl.bufferData(gl.ARRAY_BUFFER,arr.subarray(0,k),gl.DYNAMIC_DRAW);
   gl.uniform1f(params[0],t);gl.uniform2f(params[1],(i%2)*500,Math.floor(i/2)*500);
   gl.uniform2f(params[2],(j%2)*500,Math.floor(j/2)*500);
   gl.drawArrays(gl.TRIANGLES,0,vertices.length);
   return true;
  };
 }
 function ease(t){return t*t*(3-2*t);}
 window.PTASHKA_MIRROR_MOTION = canvas => {
  let draw,token=0;
  return {preload:source,stop(){++token;canvas.dataset.playing='0';},async play(key,onFrame){
   const id=++token,img=await source(key);
   if(!img||id!==token||!window.PTASHKA_MIRROR_MESH?.[key])return false;
   try{draw ||= renderer(canvas);}catch{return false;}
   if(!draw)return false;
   return new Promise(resolve=>{
    let start;
    function frame(stamp){
     if(id!==token)return resolve(false);
     start??=stamp;
     let time=stamp-start;
     for(let i=0;i<phases.length;i++){
      const [link,direction,length]=phases[i];
      if(time>=length){time-=length;continue;}
      // Preserve a soft beginning and end. Through the intermediate
      // landmarks the forearm keeps moving rather than pausing.
      const u=time/length, v=i===0||i===2||i===4||i===6?(.46*u+.54*ease(u)):u;
      const t=direction===0?1:direction<0?1-v:v;
      if(!draw(key,img,link,t)){canvas.dataset.playing='0';return resolve(false);}
      canvas.dataset.playing='1';
      onFrame?.(i,t);
      return requestAnimationFrame(frame);
     }
     canvas.dataset.playing='0';resolve(true);
    }
    requestAnimationFrame(frame);
   });
  }};
 };
})();
