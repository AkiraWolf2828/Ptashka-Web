import {Color,BufferGeometry,Float32BufferAttribute,Mesh,MeshStandardMaterial,DoubleSide,
 CanvasTexture,RepeatWrapping,SRGBColorSpace,LinearMipmapLinearFilter} from 'three';
import {WALL_GARDENS,gardenPavingField} from './imperial-garden-plan-v1.mjs';

const PI=Math.PI,TAU=PI*2;
const rand=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
function mintTexture(){
 const tex=document.createElement('canvas');tex.width=tex.height=256;
 const g=tex.getContext('2d');g.fillStyle='#a1a182';g.fillRect(0,0,256,256);
 for(let i=0;i<6900;i++){
  const k=i*7,x=rand(k)*256,y=rand(k+1)*256,len=.4+rand(k+2)*2.65;
  g.fillStyle=['#aead90','#b8ba94','#86896b','#a1a080','#c1c19b','#8b8d70'][i%6];
  g.fillRect(x,y,len*.44,len);
 }
 const t=new CanvasTexture(tex);t.colorSpace=SRGBColorSpace;t.minFilter=LinearMipmapLinearFilter;
 t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;return t;
}
export function placeWallLawns(scene,finish,lit,phase){
 const m=new MeshStandardMaterial({color:'#c6ce9b',map:mintTexture(),transparent:true,side:DoubleSide,
  vertexColors:true,roughness:.97,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.10,
  emissive:'#58723c',emissiveIntensity:phase==='day'?.21:.06});
 finish.register('grass',[m]);
 const tones=[
  [new Color('#c0c6a0'),new Color('#677d4e')], // cool moss
  [new Color('#d0d5a5'),new Color('#80965b')], // flowering glades
  [new Color('#cad0a3'),new Color('#74864d')],
 ];
 const S=88,R=17;
 for(const [id,g] of WALL_GARDENS.entries()){
  const v=[],idx=[],c=[],uv=[];
  for(let j=0;j<=R;j++)for(let i=0;i<=S;i++){
   const t=i/S*TAU,r=j/R,bend=1+.09*Math.sin(t*3+id)+.069*Math.cos(t*2-id*.71);
   const x=g.x+Math.cos(t)*g.rx*r*bend,z=g.z+Math.sin(t)*g.rz*r*bend;
   const edge=Math.max(0,Math.min(1,(1-r)/.33)),fade=Math.max(0,Math.min(1,gardenPavingField(x,z)/.88));
   const a=edge*fade*.87;
   const col=tones[g.theme][0].clone().lerp(tones[g.theme][1],r*.72).multiplyScalar(.96+.09*rand(id*993+j*57+i%S));
   v.push(x,-.0046,z);uv.push(x*.53,z*.53);c.push(col.r,col.g,col.b,a);
   if(j&&i){const n=j*(S+1)+i,k=n-S-1;idx.push(k-1,n-1,k,k,n-1,n);}
  }
  const geo=new BufferGeometry();
  geo.setIndex(idx);geo.setAttribute('position',new Float32BufferAttribute(v,3));
  geo.setAttribute('uv',new Float32BufferAttribute(uv,2));geo.setAttribute('color',new Float32BufferAttribute(c,4));geo.computeVertexNormals();
  const mesh=new Mesh(geo,m);mesh.receiveShadow=lit;mesh.renderOrder=1;scene.add(mesh);
 }
 return WALL_GARDENS.length;
}
