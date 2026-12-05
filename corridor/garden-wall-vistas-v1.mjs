import {BufferGeometry,CanvasTexture,Color,DoubleSide,Float32BufferAttribute,Mesh,MeshStandardMaterial,RepeatWrapping,SRGBColorSpace} from 'three';
import {GARDEN_BOUNDS as B, WALL_GARDENS, canPlace, pathClearance, rockBlocks} from './imperial-garden-plan-v1.mjs';

const TAU=Math.PI*2;
const rand=n=>{const x=Math.sin(n*17.163+.82)*43758.5453;return x-Math.floor(x);};
const broad=new Set(['shrub','heath','spire','redleaf']);
const GREEN=['#346340','#4d7441','#536e32','#356043','#4a7142','#7c7544'];
const AUTUMN=['#71414a','#5b3e50','#804753','#565938'];
const PETALS=['#b35b77','#e1b4ab','#be8f9a','#d5ba95','#a999c4','#d38d64'];
const color=s=>new Color(s);
function wall(x,z){
 const d=[x-B.x0,B.x1-x,z-B.z0,B.z1-z];
 let side=0;
 for(let i=1;i<d.length;i++)if(d[i]<d[side])side=i;
 return [side,d[side]];
}
function pointOnWall(side,u,d){
 return [[B.x0+d,u],[B.x1-d,u],[u,B.z0+d],[u,B.z1-d]][side];
}
function withinClearing(x,z,pad=0){
 return WALL_GARDENS.some(g=>Math.hypot((x-g.x)/(g.rx*.73+pad),(z-g.z)/(g.rz*.73+pad))<1);
}
function permit(x,z,r){
 if(pathClearance(x,z)<r+.34||withinClearing(x,z,r*.55)||!canPlace(x,z,.49+r*.50))return false;
 for(let j=0;j<8;j++){
  const t=j*TAU/8,u=x+r*Math.cos(t),v=z+r*Math.sin(t);
  if(!canPlace(u,v,.22)||rockBlocks(u,v)||withinClearing(u,v,.11)||wall(u,v)[1]<.9)return false;
 }
 return !rockBlocks(x,z);
}
export function planWallVistas(stand,patches){
 const tiles=new Map(),rest=[],absorbed=[],newLobes=[];
 const reserve=stand.filter(([k])=>k==='peony'||k==='bamboo');
 const keepHerbs=patches.filter(row=>['iris','hosta'].includes(row[4]));
 function save(side,x,z,form){
  const u=side<2?z:x,k=side+':'+Math.floor(u/18);
  if(!tiles.has(k))tiles.set(k,{side,forms:[],works:0});
  const t=tiles.get(k);t.forms.push(form);return t;
 }
 for(const r of patches){
  const [x,z,size,a,kind,seed]=r,[side,d]=wall(x,z);
  if(d>11.8||d<1.6||!broad.has(kind)||withinClearing(x,z,.22)){rest.push(r);continue;}
  const radius=size*.76;
  // Retain every original shrub footprint; combine its recognizable volume and color.
  save(side,x,z,{x,z,r:radius,h:size*(kind==='spire'?1.09:kind==='heath'?.66:.84),
                seed,theme:kind==='redleaf'?2:kind==='heath'?1:0,turn:a});
  absorbed.push(r);
 }
 for(let side=0;side<4;side++){
  const vertical=side<2,lo=vertical?B.z0:B.x0,hi=vertical?B.z1:B.x1;
  for(let row=0;row<3;row++)for(let u=lo+3.2+row*1.72,k=0;u<hi-3.0;u+=row===0?3.4:3.72,k++){
   const h=913+k*193+side*3877+row*8751,v=u+(rand(h+1)-.5)*1.25;
   const d=[3.04,6.32,9.52][row]+(rand(h+3)-.5)*1.68;
   const [x,z]=pointOnWall(side,v,d);
   const p=(n)=>rand(h+n);
   let r=(row===0?1.52:row===1?1.24:1.04)+p(5)*(row===0?.81:.59);
   if(reserve.some(t=>Math.hypot(x-t[1],z-t[2])<r*.61+.38)||
      keepHerbs.some(a=>Math.hypot(x-a[0],z-a[1])<r*.55+.44)||
      newLobes.some(a=>Math.hypot(x-a.x,z-a.z)<r*.50+a.r*.44))continue;
   if(!permit(x,z,r+.27))r*=.72;
   if(r<.71||!permit(x,z,r+.22))continue;
   const nearby=absorbed.filter(a=>Math.hypot(x-a[0],z-a[1])<r*.63+a[2]*.36);
   // No fresh tall bush directly on top of a former bed.
   if(nearby.length>3||nearby.some(a=>a[2]>1.05))continue;
   const section=Math.floor((u-lo)/14),theme=(side*29+section)%6===1?2:(section+side)%3===1?1:0;
   const form={x,z,r,h:r*(row===0?.79+p(10)*.28:row===1?.60+p(10)*.32:.48+p(10)*.30),
              seed:h,theme,turn:p(17)*TAU,fresh:true};
   newLobes.push(form);save(side,x,z,form);
  }
 }
 return {strips:[...tiles.values()],rest,absorbed,newLobes};
}
function atlas(){
 const c=document.createElement('canvas');c.width=c.height=256;
 const g=c.getContext('2d');g.fillStyle='#878a6a';g.fillRect(0,0,256,256);
 for(let i=0;i<1950;i++){
  const h=i*7919,x=rand(h)*256,y=rand(h+7)*256;
  g.save();g.translate(x,y);g.rotate(rand(h+11)*TAU);g.scale(.68+rand(h+9)*.74,.61+rand(h+15)*.71);
  g.fillStyle=['#969978','#dfdfb8','#aeb587','#f5eeca','#c4c49d','#8e9472'][i%6];
  g.beginPath();g.moveTo(-2.5,0);g.quadraticCurveTo(-.25,-2.8,3.8,0);g.quadraticCurveTo(.8,2.4,-2.5,0);g.fill();
  if(i%4===0){g.strokeStyle='#e3dbc259';g.lineWidth=.48;g.beginPath();g.moveTo(-1.6,0);g.lineTo(2.6,.1);g.stroke();}
  g.restore();
 }
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;
 return t;
}
function makeStrip(forms){
 const v=[],uv=[],rgb=[],idx=[];
 function at(x,y,z,c,u=x*.85,w=z*.85){const i=v.length/3;v.push(x,y,z);uv.push(u,w);rgb.push(c.r,c.g,c.b);return i;}
 const tri=(a,b,c)=>idx.push(a,b,c);
 function mound({x,z,r,h,seed:q,theme,turn},dx,dz,hr,wr,phase){
  const count=18,n=6,col=color((theme===2?AUTUMN:GREEN)[Math.floor(rand(q+phase*7)*4)]),start=v.length/3;
  const px=x+dx,pz=z+dz;
  for(let j=0;j<=n;j++){
   const t=[0,.10,.25,.49,.69,.88,1][j],e=[.77,1,.98,.93,.84,.64,.19][j];
   for(let i=0;i<=count;i++){
    const a=TAU*(i%count)/count;
    const lobes=.92+.10*Math.sin(a*3+turn)+.065*Math.cos(5*a+q%41)+.073*(rand(q+j*37+(i%count)*13+phase)-.5);
    const rr=r*wr*e*lobes, y=-.044+(h*hr)*(t+.115*Math.sin(t*Math.PI)*(rand(q+j*17+(i%count)*3)-.36));
    const tone=col.clone().multiplyScalar(.71+.35*t+.20*rand(q+(i%count)*11+j*939+phase));
    const u=px+rr*Math.cos(a),w=pz+rr*Math.sin(a)*(.86+.13*Math.cos(turn));
    at(u,y,w,tone,u*.99+y*.30,w*.99+y*.74);
    if(i>0&&j>0){const k=start+j*(count+1)+i,a=k-(count+1);tri(a-1,k-1,a);tri(a,k-1,k);}
   }
  }
  const cap=at(px,h*hr+.003,pz,col);
  for(let i=0;i<count;i++){const j=start+n*(count+1)+i;tri(j,cap,j+1);}
 }
 function leaves(f,n){
  const {x,z,r,h,seed:q,theme}=f,cyan=color('#66844c'),moss=color('#325a38');
  for(let i=0;i<n;i++){
   const a=i*2.399963+rand(q+21)*5,d=r*(.53+.27*rand(q+i*127)),s=r*(.15+.13*rand(q+i*91));
   const ring=.27+.57*rand(q+731+i),dist=d*(1.17-ring*.65);
   const u=x+Math.cos(a)*dist,w=z+Math.sin(a)*dist,y=h*(ring*.76+.15);
   const paint=(theme===2?color('#a26059'):cyan.clone()).multiplyScalar(.71+.30*rand(q+i*91+9));
   const a0=at(u,y-.10,w,moss),mid=at(u+Math.cos(a)*s*.36,y+.20*s,w+Math.sin(a)*s*.36,paint);
   const l=at(u+Math.cos(a)*s*.44-Math.sin(a)*s*.33,y,w+Math.sin(a)*s*.44+Math.cos(a)*s*.33,paint);
   const rr=at(u+Math.cos(a)*s*.44+Math.sin(a)*s*.33,y,w+Math.sin(a)*s*.44-Math.cos(a)*s*.33,paint);
   const tip=at(u+Math.cos(a)*s*.86,y+s*.27,w+Math.sin(a)*s*.86,paint.clone().multiplyScalar(1.13));
   tri(a0,l,mid);tri(a0,mid,rr);tri(mid,l,tip);tri(rr,mid,tip);
  }
 }
 function blooms(f,n){
  const {x,z,r,h,seed:q,theme}=f,petal=color(PETALS[Math.floor(rand(q+97)*PETALS.length)]);
  const accent=color('#e4c386');
  for(let i=0;i<n;i++){
   const t=i*2.399963+rand(q+24)*6,s=r*(.43+.32*rand(q+i*127));
   const u=x+Math.cos(t)*s,w=z+Math.sin(t)*s,y=h*(.44+.38*Math.sqrt(1-(s/r)**2));
   const d=.065+.043*rand(q+i*893),v0=at(u,y+d*.37,w,accent);
   for(let j=0;j<5;j++){
    const a=(j/5)*TAU+t,px=Math.cos(a),pz=Math.sin(a);
    const L=at(u+d*(.56*px-.43*pz),y+d*.30,w+d*(.56*pz+.43*px),petal);
    const T=at(u+d*px,y+d*.56,w+d*pz,petal.clone().multiplyScalar(1.22));
    const R=at(u+d*(.56*px+.43*pz),y+d*.17,w+d*(.56*pz-.43*px),petal);
    tri(v0,L,T);tri(v0,T,R);
   }
  }
 }
 for(const f of forms){
  mound(f,0,0,1,.92,0);
  if(f.fresh){
   const t=f.turn,s=f.r*.39;
   mound(f,Math.cos(t)*s,Math.sin(t)*s,.69,.65,19);
   if(f.r>1.28)mound(f,-Math.cos(t)*s*.83,-Math.sin(t)*s*.83,.74,.64,41);
  }else if(f.h>.64){
   const t=f.turn,s=f.r*.32;mound(f,Math.cos(t)*s,Math.sin(t)*s,.62,.57,43);
  }
  leaves(f,f.fresh?25:16);
  if(f.theme!==0)blooms(f,f.fresh?16:9);
 }
 const g=new BufferGeometry();
 g.setAttribute('position',new Float32BufferAttribute(v,3));
 g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setAttribute('color',new Float32BufferAttribute(rgb,3));
 g.setIndex(idx);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
export function addWallVistas(scene,finish,desktop,stream,stand,patches){
 const plan=planWallVistas(stand,patches);
 const mat=new MeshStandardMaterial({map:atlas(),vertexColors:true,side:DoubleSide,roughness:.96});
 finish.register('plain',[mat]);
 for(const {forms} of plan.strips){
  const b={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity};
  for(const p of forms){
   const r=p.r*1.1;b.x0=Math.min(b.x0,p.x-r);b.x1=Math.max(b.x1,p.x+r);
   b.z0=Math.min(b.z0,p.z-r);b.z1=Math.max(b.z1,p.z+r);
  }
  let m=null;
  const mount=()=>{
   if(!m){m=new Mesh(makeStrip(forms),mat);m.receiveShadow=desktop;}
   scene.add(m);return ()=>m.removeFromParent();
  };
  if(stream)stream.add(b,mount,64);else mount();
 }
 return {rest:plan.rest,report:{panoramas:plan.strips.length,repacked:plan.absorbed.length,newGroups:plan.newLobes.length}};
}
