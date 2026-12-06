import {BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Mesh, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, DoubleSide} from 'three';
import {GARDEN_BOUNDS as B, clearingCore, canPlace, pathClearance, rockBlocks} from './imperial-garden-plan-v1.mjs';

// Each ribbon is sculpted as one bed. Patches stop short of every junction,
// even where a curving trail meets a wider native stone path.
const S=[
 ['bridge-east-rose','rose',133.15,-335.66,142.8,-335.62,.73,1.14],
 ['bridge-east-peony','peony',144.0,-335.63,156.3,-335.65,.71,.83],
 ['bridge-east-low','jade',125.75,-335.65,128.73,-335.65,.64,.60],
 ['bridge-east-pink','rose',134.5,-342.21,144.5,-342.78,1.15,1.22],
 ['bridge-east-soft','peony',146.1,-343.01,156.5,-342.79,1.34,.88],
 ['bridge-east-red','redleaf',134.35,-326.6,144,-326.93,1.34,1.08],
 ['bridge-east-cream','cream',149.3,-326.55,157.15,-326.9,1.25,1.04],
 ['bridge-west-rose','rose',53.2,-335.75,58,-335.95,1.21,.95],
 ['bridge-west-pink','peony',47.1,-341.87,56.9,-342.42,1.28,.94],
 ['bridge-west-green','jade',48,-326.7,53.66,-326.28,1.06,1.02],
 ['pavilion-south-peony','peony',166.97,-342.8,175.9,-342.34,1.10,.93],
 ['pavilion-north-rose','rose',167.02,-335.69,177.1,-335.69,.75,.98],
 ['pavilion-east-jade','jade',194.8,-335.85,203.0,-335.7,.64,.84],
 ['pavilion-lacquer','redleaf',184.7,-328.25,195.5,-326.25,1.13,1.02],
 ['south-rose','rose',156,-307.0,155.7,-300.8,1.31,1.25],
 ['south-peony','peony',168.5,-302.5,169.8,-298.15,1.13,.91],
 ['south-shore-peony','peony',103.4,-315.94,108.7,-315.9,1.37,.91],
 ['south-shore-red','redleaf',139.8,-315.8,146.1,-313.0,1.25,1.1],
 ['south-shore-cream','cream',76.8,-315.9,84.2,-316.1,1.23,.99],
 ['north-shore-pink','rose',73.5,-363.17,83.5,-364.40,1.39,1.16],
 ['north-shore-peony','peony',90.1,-364.9,99,-365.62,1.25,.84],
 ['north-axis-peony','peony',156.16,-369.6,155.75,-360.9,1.48,1.06],
 ['north-axis-jade','jade',168.7,-367.7,168.9,-360.3,1.34,.89],
 ['north-grove-cream','cream',124.4,-370.4,133.9,-372.25,1.31,1.09],
 ['west-gazebo','cream',42.3,-304.0,50.2,-304.63,1.19,.94],
 ['west-fern','ferns',48.1,-363.5,54.1,-360.5,1.32,.81],
 ['east-grove-rose','rose',199.1,-350.5,196.9,-358.0,1.53,1.18],
 ['east-grove-fern','ferns',209.4,-350.1,208.3,-355.9,1.19,.93],
 ['east-lawn-cream','cream',187.6,-318.5,193.9,-316.2,1.46,1.06],
 ['east-lawn-red','redleaf',201.4,-318.4,206.3,-318.36,1.19,.92],
 ['east-wall-rose','rose',215.95,-309.8,215.16,-303.3,1.24,1.04]
];
const TAU=Math.PI*2;
const rand=n=>{const f=Math.sin(23.7+n*17.163)*43758.5453;return f-Math.floor(f);};
const mix=(a,b,t)=>a+(b-a)*t;
// Ground stays in the bed. The largest projections are soft leaf tips only.
export const SHRUB_TIP_LIMIT=.24;
const footprintSafe=(x,z)=>x>B.x0+1&&x<B.x1-1&&z>B.z0+1&&z<B.z1-1&&pathClearance(x,z)>.16&&canPlace(x,z,.29)&&!rockBlocks(x,z)&&!clearingCore(x,z);
export function planPathBeds(stand,patches=[]){
 const beds=[];
 for(const [i,[id,theme,x,z,u,v,width,H]] of S.entries()){
  const d=Math.hypot(u-x,v-z),dx=(u-x)/d,dz=(v-z)/d,n=Math.ceil(d/.42);
  const seed=4717+i*673;
  const samples=[];let group=[];
  const sep=theme==='peony'?.17:.22;
  const avoided=stand.filter(([k,a,b])=>Math.abs(a-(x+u)/2)<d*.5+3&&Math.abs(b-(z+v)/2)<d*.5+3&&k!=='peony');
  const permits=(px,pz)=>footprintSafe(px,pz)&&!avoided.some(([kind,a,b,,q,spread=1])=>Math.hypot(px-a,pz-b)<(kind==='bamboo'?.80:kind==='sophora'?.70:.47)*spread+sep);
  for(let j=0;j<=n;j++){
   const t=j/n,wave=(Math.sin(t*TAU*(1.15+rand(seed)))*.11+.065*Math.sin(t*19+seed))*width;
   const X=mix(x,u,t)-dz*wave,Z=mix(z,v,t)+dx*wave;
   const taper=Math.max(.31,Math.sin(t*Math.PI)**.42);
   let w=width*taper*(.85+.22*rand(seed+j)),h=mix(.66,1.01,Math.sin(t*Math.PI))*H;
   if(!permits(X,Z)){
    if(group.length>=3)samples.push(group);group=[];continue;
   }
   for(let q=0;q<7;q++){
    if([-1,1].every(k=>permits(X+dz*k*(w+.085),Z-dx*k*(w+.085))))break;
    w*=.75;
   }
   if(w<.18||![-1,1].every(k=>permits(X+dz*k*(w+.085),Z-dx*k*(w+.085)))){
    if(group.length>=3)samples.push(group);group=[];continue;
   }
   group.push([X,Z,w,h,dx,dz,seed+j*109]);
  }
  if(group.length>=3)samples.push(group);
  if(samples.length){
   // Fade and round both ends of a break, rather than leaving a cut surface.

   beds.push({id,theme,samples});
  }
 }
 const nearBed=(x,z)=>beds.some(({samples})=>samples.some(g=>g.some(([u,v,w])=>Math.hypot(u-x,v-z)<w*.96)));
 const broad=new Set(['shrub','heath','spire','redleaf']);
 const rest=patches.filter(row=>!broad.has(row[4])||!nearBed(row[0],row[1]));
 return {beds,rest,replaced:patches.length-rest.length};
}

const themeColors={
 rose:['#325837','#446746','#56713e','#bd6b8a','#df94aa','#a34b6e'],
 peony:['#3d653c','#59824d','#586e40','#ca7a9c','#edb7c1','#a65578'],
 cream:['#455c35','#557344','#748258','#d2ba92','#ead7ab','#ba956a'],
 jade:['#345a46','#466b4d','#5f7c49'],
 redleaf:['#51433d','#6d4550','#8d5257'],
 ferns:['#356048','#496743','#72945c']
};
function plantAtlas(){
 const c=document.createElement('canvas');c.width=c.height=256;
 const g=c.getContext('2d');g.fillStyle='#b8bbae';g.fillRect(0,0,256,256);
 for(let i=0;i<1450;i++){
  const n=i*6997,x=rand(n)*256,y=rand(n+71)*256,a=rand(n+45)*Math.PI*2,k=1.6+rand(n+12)*4.0;
  for(const [u,v] of [[x,y],...(x<7?[[x+256,y]]:x>249?[[x-256,y]]:[]),...(y<7?[[x,y+256]]:y>249?[[x,y-256]]:[])]){
   g.save();g.translate(u,v);g.rotate(a);
   g.fillStyle=['#777d67','#d9ddbf','#969d7e','#b9bca6','#e6e3ca'][i%5];
   g.beginPath();g.moveTo(-k,0);g.quadraticCurveTo(-k*.1,-k*1.17,k*1.52,0);g.quadraticCurveTo(k*.42,k*.8,-k,0);g.fill();
   if(i%4===0){g.strokeStyle='#e0dbc9';g.lineWidth=.39;g.beginPath();g.moveTo(-k,0);g.lineTo(k,0);g.stroke();}
   g.restore();
  }
 }
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;return t;
}
const TONE=(pal,i)=>pal[i%pal.length];
export function buildBedGeometry(bed){
 const pos=[],rgb=[],uv=[],idx=[],pal=themeColors[bed.theme].map(c=>new Color(c)),bloom=pal.length===6;
 const leaves=[pal[0],pal[1],pal[2]],tones=pal.slice(3);
 const at=(x,y,z,c,u=x*.9+y*.41,v=z*.9+y*.69)=>{const i=pos.length/3;pos.push(x,y,z);rgb.push(c.r,c.g,c.b);uv.push(u,v);return i;};
 const tr=(...a)=>idx.push(...a);
 // Find the last safe point continuously from the planted centre. The
 // limit varies by height, so low woody mass cannot occupy the pavement.
 const allowed=(u,v,min)=>pathClearance(u,v)>=min&&canPlace(u,v,.24)&&!rockBlocks(u,v)&&!clearingCore(u,v);
 const reach=(x,z,dx,dz,max,min)=>{
  let lo=0,hi=max;
  for(let f=.25;f<=1;f+=.25){
   const d=max*f;
   if(!allowed(x+dx*d,z+dz*d,min)){hi=d;break;}
   lo=d;
  }
  if(lo===max)return lo;
  for(let i=0;i<5;i++){
   const m=(lo+hi)*.5;
   if(allowed(x+dx*m,z+dz*m,min))lo=m;else hi=m;
  }
  return lo;
 };
 function sprig(x,y,z,a,length,w,seed,side){
  const u=Math.cos(a),v=Math.sin(a),zup=y+.10+.10*rand(seed+7);
  const c0=new Color('#6a6646'),c1=leaves[(seed+29)%leaves.length];
  const mid=length*.55, u0=x+u*mid,v0=z+v*mid;
  const e=at(x,y,z,c0),m=at(u0,zup,v0,c1),q=at(u0-v*.019,zup+.018,v0+u*.019,c0),
   t=at(x+u*length,zup-.021,z+v*length,c1);
  tr(e,m,q,q,m,t);
  for(let i=0;i<4;i++){
   const tip=length*(.20+i*.18), yy=mix(y,zup,i*.24)+.028,xx=x+u*tip,zz=z+v*tip,d=(i%2===0?1:-1)*side;
   const la=a+d*(.57+rand(seed+i*13)*.75),ll=length*(.28+rand(seed+i*17)*.14);
   if(!allowed(xx,zz,-SHRUB_TIP_LIMIT+.02)||!allowed(xx+Math.cos(la)*ll,zz+Math.sin(la)*ll,-SHRUB_TIP_LIMIT+.047))continue;
   leaf(xx,yy,zz,ll,w*(.72+rand(seed+i*7)*.35),la,.036+rand(seed+i*11)*.064,c1.clone().multiplyScalar(1.05+rand(seed+i*23)*.26));
  }
 }
 function leaf(x,y,z,length,width,a,Y,col){
  const u=Math.cos(a),v=Math.sin(a),s=at(x,y,z,col.clone().multiplyScalar(.69)),
   l=at(x+u*length*.44-v*width,y+Y*.64,z+v*length*.44+u*width,col),
   m=at(x+u*length*.52,y+Y,z+v*length*.52,col.clone().multiplyScalar(1.12)),
   r=at(x+u*length*.44+v*width,y+Y*.66,z+v*length*.44-u*width,col),
   t=at(x+u*length,y+Y*.63,z+v*length,col.clone().multiplyScalar(1.05));
  tr(s,l,m,s,m,r,l,t,m,m,t,r);
 }
 function flower(x,y,z,r,seed,large){
  const a0=rand(seed)*TAU, count=large?8:6;
  const petal=TONE(tones,Math.floor(rand(seed+77)*tones.length)),core=new Color(large?'#dca95e':'#d7ad79');
  const c=at(x,y+.045,z,core,.01,.01);
  for(let h=0;h<(large?3:2);h++)for(let j=0;j<count;j++){
   const a=a0+TAU*j/count+h*.31,dx=Math.cos(a),dz=Math.sin(a),
     size=r*(1-h*.25)*(.88+.21*rand(seed+j*191+h)),w=size*(large?.42:.43),
     y1=y+.025+h*.027;
   const color=petal.clone().lerp(tones[1],h*.14).multiplyScalar(.91+.25*rand(seed+j*13));
   const b=at(x+dx*size*.12,y1,z+dz*size*.12,color,0,0);
   const v1=at(x+dx*size*.60-dz*w,y1+size*.22,z+dz*size*.60+dx*w,color,0,.03);
   const m=at(x+dx*size*.79,y1+size*.30,z+dz*size*.79,color.clone().multiplyScalar(1.13),.04,.04);
   const t=at(x+dx*size,y1+size*.48,z+dz*size,color,0,.02);
   const v2=at(x+dx*size*.60+dz*w,y1+size*.25,z+dz*size*.60-dx*w,color,0,.05);
   tr(b,v1,m,b,m,v2,v1,t,m,m,t,v2);
   if(h===(large?2:1))tr(c,b,m);
  }
 }
 for(const g of bed.samples){
  const C=20;let previous=-1;
  for(const [j,[x,z,oldW,oldH,dx,dz,seed]] of g.entries()){
   const rem=Math.min(j,g.length-1-j);
   const tip=Math.min(1,rem/Math.min(3.2,(g.length-1)*.52));
   const rounded=Math.sin(tip*Math.PI/2);
   const H=oldH*(.065+.935*rounded**.74)*(.92+.115*Math.sin(j*.68+seed%9)+.06*rand(seed+2));
   const w=oldW*(.11+.89*rounded**.68), start=pos.length/3;
   const cloud=(side)=>1.49+.21*Math.sin(j*.41+side*2.7+g[0][6]*.0017)+.15*rand(seed+side*57);
   const sideWidths=[-1,1].map(side=>reach(x,z,-dz*side,dx*side,w*cloud(side),.055));
   const crownWidths=[-1,1].map(side=>reach(x,z,-dz*side,dx*side,w*(cloud(side)+.49),-.16));
   if(rem===0){sideWidths[0]=sideWidths[1]=Math.min(w,.10);crownWidths[0]=crownWidths[1]=Math.min(w,.10);}
   for(let k=0;k<=C;k++){
    const kk=k%C,a=TAU*kk/C,t=Math.sin(a),r=Math.cos(a),jitter=rand(seed+kk*83);
    const y=t>0?H*t**.77*(.922+.083*jitter+.047*Math.sin(j*.85+kk*.74)):-.034;
    const side=r>=0?1:0,width=y>.16?mix(sideWidths[side],crownWidths[side],Math.min(1,(y-.16)*4)):sideWidths[side]*.93;
    const contour=Math.min(1,(.94+.045*Math.sin(j*.82+kk*.87)+.04*jitter));
    const fit=reach(x,z,-dz*Math.sign(r),dx*Math.sign(r),Math.abs(r)*width*contour,y>.16?-.14:.041);
    const X=x-dz*fit*Math.sign(r),Z=z+dx*fit*Math.sign(r);
    const c=TONE(leaves,(j+Math.floor(kk/3))%leaves.length).clone().multiplyScalar(.74+.29*Math.max(0,t)+.20*jitter);
    at(X,y,Z,c);
    if(k>0&&previous>=0){const q=start+k,p=previous+k;tr(p-1,p,q-1,p,q,q-1);}
   }
   if(j===0||j===g.length-1){const c=at(x,H*.47,z,leaves[0]);for(let k=0;k<C;k++){const a=start+k;tr(a,a+1,c);}}
   previous=start;
   for(let i=0;i<(bed.theme==='ferns'?15:11);i++){
    const n=seed+i*103.7,side=2*rand(n+4)-1,f=side*w*.72,t=rand(n+51);
    const u=x-dz*f+dx*(t-.5)*.24,v=z+dx*f+dz*(t-.5)*.24;
    if(pathClearance(u,v)<.27)continue;
    const c=TONE(leaves,i).clone().multiplyScalar(.96+.29*rand(n+8));
    const a=(i*2.39996+rand(n+87)*1.5)%TAU;
    leaf(u,H*(.80+.20*Math.sqrt(Math.max(0,1-side**2))),v,Math.min(w*.24,.18)+.035,.051+t*.033,a,.049+t*.06,c);
   }
   if(rem>0)for(const side of [-1,1]){
    const sideWidth=crownWidths[side>0?1:0];
    for(let i=0;i<6;i++){
     const n=seed+i*61.6+side*79, p=.30+.63*rand(n), offset=sideWidth*Math.sqrt(1-p*p)*.86;
     const u=x-dz*offset*side+dx*(rand(n+4)-.5)*.37,v=z+dx*offset*side+dz*(rand(n+4)-.5)*.37;
     const length=.10+.16*rand(n+8);
     if(pathClearance(u,v)<length-.123||H*p**.77<.13)continue;
     const angle=Math.atan2(dx*side,-dz*side)+(rand(n+9)-.5)*2.12;
     const color=TONE(leaves,i+1).clone().multiplyScalar(1+.26*rand(n+7));
     leaf(u,H*p**.77-.032,v,length,.035+.037*rand(n+12),angle,.043+.083*rand(n+28),color);
    }
    const n=seed+391+side*107, vx=-dz*side,vz=dx*side;
    const s=sideWidth*(.78+.11*rand(n)), u=x+vx*s,v=z+vz*s;
    const length=reach(u,v,vx,vz,.28+.28*rand(n+19),-SHRUB_TIP_LIMIT+.035);
    if(rem>1&&length>.17&&H>.38&&rand(n+71)>.22&&allowed(u,v,-.115))
     sprig(u,.40*H+.06,v,Math.atan2(vz,vx),length,.048,Math.floor(n),side);
   }
   if(bloom&&rem>0&&H>.31){
    const large=bed.theme==='peony',N=large?(j%2?0:3):(bed.theme==='rose'?5:4);
    for(let i=0;i<N;i++){
     const n=seed+i*183.9,side=large?[-.57,-.05,.56][i]+(rand(n+15)-.5)*.17:(2*rand(n+14)-1)*.8;
     const r=(large?.125:.075)+(large?.081:.060)*rand(n+31);
     const off=(rand(n+52)-.5)*.33;
     const width=crownWidths[side>0?1:0];
     const u=x-dz*side*width+dx*off,v=z+dx*side*width+dz*off;
     if(pathClearance(u,v)<r-.115||!canPlace(u,v,.24))continue;
     const h=H*(.78+.15*Math.sqrt(1-side**2))+(large?.066:.044)+(rand(n+111)-.4)*.105;
     flower(u,h,v,r,n,large);
    }
   }
  }
 }
 const geo=new BufferGeometry();
 geo.setAttribute('position',new Float32BufferAttribute(pos,3));
 geo.setAttribute('color',new Float32BufferAttribute(rgb,3));
 geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
 geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();return geo;
}
export function addPathBeds(scene,finish,desktop,stream,stand,patches){
 const {beds,rest,replaced}=planPathBeds(stand,patches);
 const mat=new MeshStandardMaterial({map:plantAtlas(),vertexColors:true,side:DoubleSide,roughness:.92});
 finish.register('plain',[mat]);
 for(const bed of beds){
  const samples=bed.samples.flat();
  const bounds={x0:Math.min(...samples.map(q=>q[0]-q[2]*2.07-.55)),x1:Math.max(...samples.map(q=>q[0]+q[2]*2.07+.55)),
   z0:Math.min(...samples.map(q=>q[1]-q[2]*2.07-.55)),z1:Math.max(...samples.map(q=>q[1]+q[2]*2.07+.55))};
  let mesh=null;
  const mount=()=>{if(!mesh){mesh=new Mesh(buildBedGeometry(bed),mat);mesh.receiveShadow=desktop;}scene.add(mesh);return()=>mesh.removeFromParent();};
  if(stream)stream.add(bounds,mount,64,bed.id.startsWith('bridge')?110:76);else mount();
 }
 return {rest,report:{beds:beds.length,replaced,styles:[...new Set(beds.map(b=>b.theme))],bridge:beds.filter(b=>b.id.startsWith('bridge')).length}};
}
