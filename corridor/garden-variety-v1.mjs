import {Color,DoubleSide,Group,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace,TextureLoader,Vector3} from 'three';
import {pineStudyScaffold,buildVarietyWood} from './planting-study-core.mjs';

export const GARDEN_STATIONS=Object.freeze([
 {label:'Сосны и цветы у пруда',x:96.35,z:-306.98,yaw:0,pitch:.055},
 {label:'Магнолии и цветущие яблони',x:96.35,z:-309.45,yaw:-.018,pitch:.055},
 {label:'Плакучая софора и бамбук',x:114.00,z:-308.32,yaw:.38,pitch:.092}
]);
const PLANTS=[
 ['pine',87.5,-316.3,4.35,2],['pine',69.7,-317.8,4.05,3],
 ['cypress',83.9,-319.1,5.43,8],['cypress',91.0,-358.0,5.62,21],['cypress',130.55,-334.0,5.63,23],
 ['magnolia',91.55,-316.85,4.33,9],['magnolia',118.3,-316.8,4.4,21],
 ['crabapple',101.85,-317.0,4.62,14],['crabapple',105.79,-318.2,3.83,33],
 ['sophora',110.9,-314.93,5.06,22],['sophora',126.2,-322.72,5.1,31],
 ['ginkgo',106.03,-313.0,5.28,23],['ginkgo',121.91,-320.0,5.6,25],
 ['bamboo',115.7,-318.9,3.55,27],['bamboo',120.3,-319.0,3.45,22],['bamboo',90.4,-319.9,3.39,29],
 ['peony',95.38,-315.42,.96,31],['peony',96.27,-315.73,.80,34],['peony',99.63,-315.93,.85,37],
 ['peony',98.91,-315.77,.82,43],['peony',90.15,-315.85,.88,46],['peony',101.45,-315.87,.88,49],
 ['peony',112.24,-317.08,.90,51],['peony',113.10,-317.19,.88,54],
 ['peony',89.65,-319.37,.79,61],['peony',97.05,-318.77,.89,65]
];
const names={pine:'Сосна',cypress:'Китайская туя',sophora:'Плакучая софора',magnolia:'Магнолия',crabapple:'Декоративная яблоня',ginkgo:'Гинкго',bamboo:'Бамбук',peony:'Пион'};
const maps={cypress:['evergreen',0],sophora:['evergreen',1],crabapple:['flowers',0],magnolia:['flowers',1],ginkgo:['ginkgo',0],peony:['ginkgo',1]};
const TAU=Math.PI*2,GOLD=2.399963;
function bowed(w,h,deep=.07){
 const g=new PlaneGeometry(w,h,3,2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const u=p.getX(i)/w*2,v=p.getY(i)/h*2;
  p.setZ(i,h*(deep*(1-u*u)-.062*v*v));p.setY(i,p.getY(i)+h*.055*Math.sin(u*2.7));
 }
 g.computeVertexNormals();return g;
}
function slot(kind,angle,last=-1,phase=0){
 const count=kind==='pine'?16:4,dt=TAU/count,d=angle+phase;
 const wrap=Math.atan2(Math.sin(d-last*dt),Math.cos(d-last*dt));
 if(last>=0&&Math.abs(wrap)<=dt*.5+.02)return last;
 return ((Math.round(d/dt)%count)+count)%count;
}
function rect(kind,f){
 const pine=kind==='pine',page=pine?'pine'+(f>>3):maps[kind][0];
 const k=pine?f%8:f,col=k%4,row=pine?Math.floor(k/4):maps[kind][1];
 const ux=.75/1536,vy=.75/(pine?448:552);
 return {page,x:col/4+ux,y:(1-row)/2+vy,w:.25-2*ux,h:.5-2*vy};
}
function paint(u,raw,q){
 for(let i=0;i<u.count;i++)u.setXY(i,q.x+raw[i*2]*q.w,q.y+raw[i*2+1]*q.h);
 u.needsUpdate=true;
}
export function makeGardenVariety(scene,finish,root){
 const garden=new Group(),loader=new TextureLoader(),drawings=[],packs={};scene.add(garden);
 const vegetation={};
 for(const [kind,x,z,height,s] of PLANTS){
  vegetation[kind]=(vegetation[kind]||0)+1;
  let nodes=[];
  if(kind==='pine'){
   const t=pineStudyScaffold(garden,finish,x,z,height,s);
   nodes=t.clusters.map((a,i)=>({p:a.p,w:(a.rx*(a.terminal?1.66:2.55)+a.rz*.48)*t.scale,
                    h:(a.ry*.72+(a.terminal?.38:.70))*t.scale,phase:.71*i,lower:!a.terminal}));
  }else if(kind==='peony'){
   for(let i=0;i<5;i++){
    const a=GOLD*i+s*.32,r=.11+.29*Math.sqrt(i/5);
    nodes.push({p:new Vector3(x+Math.cos(a)*r,height*(.25+.065*i),z+Math.sin(a)*r),w:height*.78,h:height*.67,phase:a,lower:false});
   }
  }else{
   nodes=buildVarietyWood(garden,finish,kind,x,z,height,s);
  }
  for(const [i,n] of nodes.entries()){
   const c=new Color(kind==='ginkgo'?'#f0ebc9':kind==='sophora'?(i%4===0?'#889d7a':i%4===1?'#6c836c':'#789077'):kind==='cypress'?'#d9e3dd':'#f0ebdd');
   const m=new MeshBasicMaterial({color:c.clone(),alphaTest:kind==='sophora'?.23:.27,toneMapped:false,side:DoubleSide});
   const mesh=new Mesh(bowed(n.w,n.h),m);mesh.position.copy(n.p);mesh.rotation.order='YXZ';mesh.visible=false;
   garden.add(mesh);
   let underneath=null,uv2=null;
   if(n.lower){
    underneath=new Mesh(bowed(n.w*.74,n.h*.85,.04),m);underneath.position.copy(n.p);underneath.position.y-=n.h*.22;
    underneath.rotation.order='YXZ';underneath.rotation.set(-1.06,((i*3+s)%19)*.36,.06*Math.sin(i));underneath.visible=false;garden.add(underneath);
    uv2=underneath.geometry.attributes.uv.array.slice();
   }
   drawings.push({kind,...n,mesh,m,c,underneath,uv2,raw:mesh.geometry.attributes.uv.array.slice(),k:-1});
  }
 }
 const ready=Promise.all([
  ['pine0','../pine-trial-v1/needles-0.webp'],['pine1','../pine-trial-v1/needles-1.webp'],
  ...['evergreen','flowers','ginkgo'].map(x=>[x,x+'.webp'])
 ].map(([k,url])=>loader.loadAsync('./textures/garden-variety-v1/'+url).then(t=>{t.colorSpace=SRGBColorSpace;t.anisotropy=4;packs[k]=t;})))
 .then(()=>{root.dataset.gardenVariety='ready';root.dataset.gardenPlants=JSON.stringify(vegetation);return true;},()=>{root.dataset.gardenVariety='missing';return false;});
 function tick(camera){
  if(!packs.pine0||!packs.pine1||!packs.flowers||!packs.evergreen||!packs.ginkgo)return;
  const x=camera.position.x,z=camera.position.z;
  for(const a of drawings){
   const b=a.p,dx=x-b.x,dz=z-b.z,r2=dx*dx+dz*dz,visible=r2<55*55;
   a.mesh.visible=visible;if(a.underneath)a.underneath.visible=visible;
   if(!visible)continue;
   const a0=Math.atan2(dx,dz),p=Math.atan2(camera.position.y-b.y,Math.max(.7,Math.sqrt(r2)));
   a.mesh.rotation.set(-Math.max(-.42,Math.min(.42,p)),a0,.08*Math.sin(a.phase));
   const sky=finish.tone(b.x,b.z);
   a.m.color.setRGB(a.c.r*sky[0],a.c.g*sky[1],a.c.b*sky[2]);
   const f=slot(a.kind,a0,a.k,a.phase);
   if(a.k===f)continue;
   const q=rect(a.kind,f);
   if(!a.m.map)a.m.needsUpdate=true;a.m.map=packs[q.page];
   paint(a.mesh.geometry.attributes.uv,a.raw,q);
   if(a.underneath)paint(a.underneath.geometry.attributes.uv,a.uv2,q);a.k=f;
  }
 }
 function clear(x,z){
  return PLANTS.every(([kind,a,b])=>kind==='peony'||Math.hypot(a-x,b-z)>(kind==='bamboo'?.31:kind==='sophora'?.55:.37));
 }
 function nearLabel(x,z){
  let best=3.10,name=null;
  for(const [kind,a,b] of PLANTS){const d=Math.hypot(a-x,b-z);if(d<best){best=d;name=names[kind];}}
  return name;
 }
 return {ready,tick,clear,nearLabel};
}
