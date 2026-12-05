import {BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,DoubleSide,Color,
 InstancedMesh,Object3D,IcosahedronGeometry} from 'three';
const TAU=Math.PI*2;
const rand=n=>{const h=Math.sin(n*17.163+.82)*43758.5453;return h-Math.floor(h);};
let mapleGeo=null,petalGeo=null,budGeo=null,leafMat=null,flowerMat=null;
function mesh(v,c){
 const g=new BufferGeometry();
 g.setAttribute('position',new Float32BufferAttribute(v,3));
 g.setAttribute('color',new Float32BufferAttribute(c,3));
 g.computeVertexNormals();return g;
}
function blades(){
 const v=[],c=[],fan=[[-.62,.38],[-.48,.57],[-.76,.86],[-.39,.76],[-.52,1.16],[-.19,.88],
 [-.10,1.40],[.08,.94],[.30,1.39],[.29,.89],[.72,1.15],[.52,.71],[.90,.73],[.55,.46],[.67,.27],[.30,.29],[.16,.11],[-.08,.09],[-.40,.27]];
 for(let i=0;i<fan.length;i++){
  const q=fan[i],p=fan[(i+1)%fan.length],k=.82+.17*rand(i+9),l=.88+.16*rand(i+27);
  v.push(.07,.036,.44,q[0],Math.sin(q[1]*3)*.10,q[1],p[0],Math.sin(p[1]*3)*.10,p[1]);
  c.push(1,.95,.89,k,k*.87,k*.83,l,l*.90,l*.86);
 }
 // Short petiole joins the small leaf to the twig.
 v.push(.015,.006,-.28,-.015,.006,-.28,.028,.018,.20,-.015,.006,-.28,-.028,.018,.20,.028,.018,.20);
 c.push(...Array(6).fill([.56,.36,.25]).flat());
 return mesh(v,c);
}
function plumPetal(){
 const v=[],c=[],S=6;
 for(let j=0;j<5;j++){
  const a=j*TAU/5,ux=Math.cos(a),uz=Math.sin(a);
  for(let i=0;i<S;i++){
   const u=i*TAU/S,w=(i+1)*TAU/S,pp=t=>[ux*(.42+.45*Math.cos(t))-uz*.29*Math.sin(t),.075+.05*Math.cos(t),uz*(.42+.45*Math.cos(t))+ux*.29*Math.sin(t)];
   v.push(ux*.42,.044,uz*.42,...pp(u),...pp(w));
   c.push(.98,.68,.71,1,.95,.83,.97,.86,.81);
  }
 }
 return mesh(v,c);
}
export function attachGardenOrnament(root,finish,kind,nodes,seed,form){
 const isMaple=kind==='maple';
 if(!leafMat){
  mapleGeo=blades();petalGeo=plumPetal();budGeo=new IcosahedronGeometry(1,1);
  leafMat=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.82,emissive:'#5e2418',emissiveIntensity:.23});
  flowerMat=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.74,emissive:'#71342e',emissiveIntensity:.19});
  finish.register('plain',[leafMat,flowerMat]);
 }
 // Individual leaf and flower meshes, all fixed in the world and instanced
 // in batches. There is no billboard sheet or white matte on a new tree.
 const count=isMaple?33:23,group=new InstancedMesh(isMaple?mapleGeo:petalGeo,isMaple?leafMat:flowerMat,nodes.length*count);
 const buds=isMaple?null:new InstancedMesh(budGeo,new MeshStandardMaterial({color:'#e4b774',roughness:.89}),nodes.length*5);
 const colors=(isMaple?['#c95538','#984340','#d7653b','#b85234','#8d473c','#df7950']:
   ['#ffd4c5','#f1a4a8','#fcdbc8','#ee879b','#f2c2bb']).map(s=>{
    const col=new Color(s);
    if(form){
     if(!isMaple&&form[10]===1)col.lerp(new Color('#fff1dc'),.53);
     else col.offsetHSL(form[7],form[8],form[9]);
    }
    return col;
   });
 const o=new Object3D(),q=new Object3D();
 for(const [j,l] of nodes.entries())for(let i=0;i<count;i++){
  const k=seed*2971+j*521+i*7,t=(i/count)*TAU*1.618+rand(k),r=.18+.82*Math.sqrt(rand(k+1));
  const len=l.w*(isMaple?.53:.43),h=l.h*(isMaple?.44:.37);
  const x=l.p.x+len*r*Math.cos(t),z=l.p.z+len*r*Math.sin(t),y=l.p.y+(rand(k+2)-.54)*h;
  const s=isMaple?.112+rand(k+3)*.127:.063+rand(k+3)*.054;
  o.position.set(x,y,z);o.rotation.set((rand(k+4)-.5)*1.8,t,(rand(k+5)-.5)*1.75);
  o.scale.set(s*(.85+.22*rand(k+5)),s,s);o.updateMatrix();
  group.setMatrixAt(j*count+i,o.matrix);group.setColorAt(j*count+i,colors[(i+j*2+seed)%colors.length]);
  if(buds&&i<5){
   q.position.copy(o.position).addScalar(.004);q.scale.setScalar(s*.28);q.updateMatrix();buds.setMatrixAt(j*5+i,q.matrix);
  }
 }
 group.computeBoundingSphere();group.receiveShadow=true;root.add(group);
 if(buds){buds.computeBoundingSphere();root.add(buds);}
}
