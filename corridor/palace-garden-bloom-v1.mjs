import {BufferGeometry,Color,DoubleSide,Float32BufferAttribute,Mesh,MeshStandardMaterial} from 'three';
import {grounds} from './grounds-v1.mjs';
import {GARDEN_BOUNDS,GARDEN_ROUTES,canPlace,pathClearance,clearingCore,rockBlocks} from './imperial-garden-plan-v1.mjs';
import {gardenTreeClear} from './garden-specimens-v1.mjs';
import {gardenPlan} from './garden-v1.mjs';
import {eastGardenPlan} from './east-garden-v1.mjs';
import {COURTYARD_GARDENS,gardenBedPermit} from './side-garden-botany-v1.mjs';
import {OUTER_GARDENS,outerGardenClear} from './outer-gardens-v1.mjs';
import {movedStreetLampClear} from './street-lantern-placement-v1.mjs';

const PI=Math.PI,TAU=PI*2,GA=2.399963;
const R=n=>{const f=Math.sin(6.7+n*15.737)*43758.5453;return f-Math.floor(f);};
const near=(x,z,o)=>Math.hypot(x-o.x,z-o.z);
const pointNear=(x,z,[u,v])=>Math.hypot(x-u,z-v);
const inside=(b,x,z,r=0)=>x>b.x0+r&&x<b.x1-r&&z>b.z0+r&&z<b.z1-r;
const format=(rows,w)=>rows.map(points=>({points,w}));
const signature={
 'imperial-garden': ['peony','rose','ivory','camellia','violet','peony','ivory'],
 rooms:['rose','peony','camellia','ivory','violet','rose'],
 east:['camellia','ivory','violet','peony','rose','camellia'],
 'cining-garden':['ivory','violet','rose','ivory','peony','camellia'],
 'qianlong-garden':['camellia','peony','violet','ivory','rose','camellia'],
 'east-garden-court':['peony','camellia','ivory','rose','violet','peony']
};
const references={
 rooms:[[54.34,-54.39],[55.49,-60.45],[54.42,-67.25],[60.39,-61.95]],
 east:[[68.32,-66.52],[75.44,-66.52],[79.47,-66.52],[86,-65.7]],
 'imperial-garden':[[162,-296.6],[65,-338.5],[125,-338.5],[162,-359.7],[183,-338.5],[97.4,-308.8]],
 'cining-garden':[[-129,36],[-80.8,90],[-168.1,66.5],[-134,66.5]],
 'qianlong-garden':[[436,-270],[436,-192],[440.5,-231],[466.3,-231]],
 'east-garden-court':[[358.5,-208],[358.5,-158],[359.1,-183],[350.5,-183]]
};
const gardenLamps=grounds.lanterns.map(([x,z])=>({x,z})).filter(o=>inside(GARDEN_BOUNDS,o.x,o.z,-.5));
const configs=[
 {id:'imperial-garden',b:GARDEN_BOUNDS,routes:GARDEN_ROUTES,gap:2.9,count:455,min:.45,max:.90,seed:92431,
  allow:(x,z,r)=>canPlace(x,z,r+.21)&&pathClearance(x,z)>r+.16&&!rockBlocks(x,z)&&gardenTreeClear(x,z)&&!clearingCore(x,z)
                   &&gardenLamps.every(o=>near(x,z,o)>.42+r)},
 ...COURTYARD_GARDENS.map(g=>{
  const p=g.id==='rooms'?gardenPlan:eastGardenPlan;
  return {id:g.id,b:g.b,routes:format(p.paths,p.pathHalfWidth),gap:.85,count:g.id==='rooms'?105:115,min:.19,max:.43,seed:g.id==='rooms'?6331:7509,
   allow:(x,z,r)=>gardenBedPermit(g.id,x,z,r+.04)&&g.trees.every(o=>near(x,z,o)>o.r+.20+r*.55)
    &&g.shrubs.every(o=>near(x,z,o)>o.r*.83+r*.52)};
 }),
 ...OUTER_GARDENS.map(p=>({id:p.id,b:p.b,routes:format(p.trails,p.wide),gap:p.theme==='eastern'?1.0:1.75,count:p.theme==='eastern'?120:290,min:p.theme==='eastern'?.23:.36,max:p.theme==='eastern'?.50:.79,seed:p.seed+19618,
  allow:(x,z,r)=>p.permitted(x,z,r)&&outerGardenClear(x,z)&&[...p.rocks,...p.benches,...p.trees].every(o=>near(x,z,o)>o.r+r*.75)
    &&p.shrubs.every(o=>near(x,z,o)>o.r*.83+r*.52)}))
];
export const canPlaceGardenBloom=(id,x,z,r)=>{const a=configs.find(g=>g.id===id);return !!a&&inside(a.b,x,z,r+.36)&&a.allow(x,z,r)&&movedStreetLampClear(x,z,false);};
function plan(config){
 const {id,b,gap,count,min,max,seed}=config,rows=[],palette=signature[id],pins=references[id];
 const cells=new Map(), pitch=1.44;
 const key=(x,z)=>Math.floor(x/pitch)+':'+Math.floor(z/pitch);
 function add(x,z,r,n,at,style){
  if(rows.length>=(at==='trail'&&id==='imperial-garden'?count-72:count)||!canPlaceGardenBloom(id,x,z,r))return false;
  const ix=Math.floor(x/pitch),iz=Math.floor(z/pitch);
  for(let i=ix-1;i<=ix+1;i++)for(let j=iz-1;j<=iz+1;j++)if((cells.get(i+':'+j)??[]).some(o=>near(x,z,o)<(o.r+r)*.92))return false;
  const row=Object.freeze({x,z,r,seed:n,at,style,h:.24+r*(.60+R(n+187)*.34),count:Math.round(5+r*9+R(n+15)*4)});
  const k=key(x,z);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(row);rows.push(row);return true;
 }
 // Loose, coordinated drifts, not one uniform stripe of identical plants.
 for(const [which,[x,z]] of pins.entries()){
  const hue=which%palette.length,m=id==='imperial-garden'?18:id==='rooms'||id==='east'?10:14;
  for(let n=0,placed=0;n<100&&placed<m;n++){
   const k=seed+which*2239+n*173,a=n*GA+which*.85,d=.8+3.20*Math.sqrt(n/100)+R(k+3)*1.12,r=min+(max-min)*(.29+.69*R(k+19));
   if(add(x+Math.cos(a)*d,z+Math.sin(a)*d,r,k,'arrival',palette[(hue+(n%7===0?2:0))%palette.length]))placed++;
  }
 }
 for(const [j,{points,w}] of config.routes.entries())for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i],L=Math.hypot(u-x,v-z);if(L<.01)continue;
  const dx=(u-x)/L,dz=(v-z)/L,slots=Math.ceil(L/gap);
  for(let k=0;k<slots;k++)for(const side of [-1,1]){
   const n=seed+j*5171+i*271+k*49+side*.31;
   if(R(n+17)<.14)continue;
   const hue=(i+j+(side>0?2:0)+Math.floor(k/3))%palette.length;
   for(let j=0;j<3;j++){
    const r=min+(max-min)*R(n+13+j*31),d=(k+.22+R(n+28)*.55)*L/slots,s=side*(w+r+.13+R(n+7)*.38+j*.43);
    if(add(x+d*dx+s*dz,z+d*dz-s*dx,r,n,'trail',palette[hue]))break;
   }
  }
 }
 // Fill wall-side blank spaces; retain real gate/rock/paving footprints.
 for(let j=0;j<1750&&rows.length<count;j++){
  const n=seed+j*51.331,side=j%4,t=R(n+37),w=b.x1-b.x0,d=b.z1-b.z0,a=1+R(n+27)*2.65;
  const x=side===0?b.x0+a:side===1?b.x1-a:b.x0+t*w;
  const z=side===2?b.z0+a:side===3?b.z1-a:b.z0+t*d;
  const r=min+(max-min)*R(n+56);
  add(x,z,r,n,'wall',palette[(side+Math.floor(t*13))%palette.length]);
 }
 return {id,b,rows:Object.freeze(rows)};
}
export const PALACE_GARDEN_BLOOMS=Object.freeze(configs.map(plan));

const swatch={
 peony:['#a93d66','#ea80a1','#efb5c3','#e5b265'],
 rose:['#963d5e','#ce557b','#ee92ad','#e3c384'],
 ivory:['#bd9156','#edc58e','#fff1d2','#e1b965'],
 camellia:['#943648','#cd4e60','#ec818d','#f0c978'],
 violet:['#65507e','#9377b1','#c4aad3','#f0c783']
};
const petals=Object.fromEntries(Object.entries(swatch).map(([k,v])=>[k,v.map(x=>new Color(x))]));
const greens=['#314e3a','#4d7247','#668354','#91a36b'].map(x=>new Color(x));
export function gardenBloomGeometry(rows,desktop=true){
 const pos=[],rgb=[],idx=[];
 const dot=(x,y,z,t)=>{const i=pos.length/3;pos.push(x,y,z);rgb.push(t.r,t.g,t.b);return i;};
 function blade(x,z,w,h,ang,len,wd,col){
  const c=Math.cos(ang),s=Math.sin(ang);
  const a=dot(x,w,z,col),b=dot(x+c*len*.60+s*wd,w+h*.72,z+s*len*.60-c*wd,col),
   m=dot(x+c*len*.54,w+h,z+s*len*.54,col.clone().multiplyScalar(1.13)),
   d=dot(x+c*len*.63-s*wd,w+h*.64,z+s*len*.63+c*wd,col),e=dot(x+c*len,w+h*.74,z+s*len,col);
  idx.push(a,b,m,a,m,d,b,e,m,m,e,d);
 }
 for(const {x,z,r,h,seed:n,style,count} of rows){
  const p=petals[style],sizing=style==='peony'?1.22:style==='violet'?.78:1,k0=desktop?count:Math.ceil(count*.83);
  for(let i=0;i<k0;i++){
   const a=GA*i+n,spread=r*(.08+.68*Math.sqrt((i+.3)/k0)),u=x+Math.sin(a)*spread,v=z+Math.cos(a)*spread,
    q=n+i*53.41,lift=h*(.51+.48*R(q+53)),w=.023+r*.014,sz=Math.min(r*.94-spread,Math.min(r*.27,.148)*(.79+.33*R(q+12))*sizing);
   // Narrow stems and sculpted foliage; petals have an extra ring on desktop.
   const g=greens[(i+1)%3];blade(u,v,.008,lift*.91,a,.044,w*.45,g);
   const stem=dot(u,.011,v,g),top=dot(u+.015,lift,v-.019,g),side=dot(u+.024,lift*.46,v+.014,g);
   idx.push(stem,top,side);
   for(let f=0;f<3;f++)blade(u,v,lift*(.13+.16*f),.045+sz*.20,a+f*GA,
                            Math.min(r-spread,.074+sz*(1.34+.42*R(q+f))),sz*.49,greens[(i+f)%greens.length]);
   const center=dot(u,lift+.018,v,p[3]);
   const nP=style==='violet'?5:desktop?8:6;
   for(let t=0;t<(desktop&&style!=='violet'?2:1);t++)for(let j=0;j<nP;j++){
    const a=TAU*j/nP+t*.34+q,c=Math.cos(a),s=Math.sin(a),w=sz*(t?.67:1),b=w*(.39+R(q+j)*.10);
    const t0=p[((j+i)%7===0)?0:1],t1=p[2].clone().lerp(p[1],R(q+j*13)*.40);
    const A=dot(u+c*w*.17,lift+t*.017,v+s*w*.17,t0),
      L=dot(u+c*w*.60-s*b,lift+w*.30+t*.012,v+s*w*.60+c*b,t1),
      M=dot(u+c*w,lift+w*.46+t*.014,v+s*w,t1),
      B=dot(u+c*w*.66+s*b,lift+w*.27+t*.018,v+s*w*.66-c*b,t1);
    idx.push(center,A,L,center,B,A,A,L,M,A,M,B);
   }
  }
 }
 const g=new BufferGeometry();
 g.setAttribute('position',new Float32BufferAttribute(pos,3));
 g.setAttribute('color',new Float32BufferAttribute(rgb,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function addPalaceGardenBlooms(scene,finish,desktop,stream,main){
 const reports={},cells=[],range=desktop?78:60;let mat,last=0,prev='';
 for(const {id,rows} of PALACE_GARDEN_BLOOMS){
  const map=new Map();
  for(const a of rows){const key=Math.floor(a.x/9)+','+Math.floor(a.z/9);if(!map.has(key))map.set(key,[]);map.get(key).push(a);}
  reports[id]={clusters:rows.length,flowers:rows.reduce((n,a)=>n+(desktop?a.count:Math.ceil(a.count*.83)),0),tiles:map.size};
  for(const group of map.values()){
   const b={x0:Math.min(...group.map(a=>a.x-a.r)),x1:Math.max(...group.map(a=>a.x+a.r)),z0:Math.min(...group.map(a=>a.z-a.r)),z1:Math.max(...group.map(a=>a.z+a.r))};
   const row={b,id,mesh:null};cells.push(row);
   stream.add(b,()=>{
    if(!mat){mat=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.89,emissive:'#634634',emissiveIntensity:.13});finish.register('plain',[mat]);finish.refresh();}
    const mesh=new Mesh(gardenBloomGeometry(group,desktop),mat);mesh.name='land flowers';mesh.receiveShadow=desktop;row.mesh=mesh;scene.add(mesh);
    return ()=>{mesh.removeFromParent();mesh.geometry.dispose();row.mesh=null;};
   },range,group.some(a=>a.at==='arrival')?47:26);
  }
 }
 main.dataset.gardenBlooms=JSON.stringify(reports);
 return (x,z,t)=>{
  if(t-last<230)return;last=t;
  const live=Object.fromEntries(PALACE_GARDEN_BLOOMS.map(a=>[a.id,0]));
  for(const {b,id,mesh} of cells)if(mesh){
   mesh.visible=Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.z0-z,0,z-b.z1))<range;
   if(mesh.visible)live[id]++;
  }
  const stamp=JSON.stringify(live);if(stamp!==prev){main.dataset.gardenBloomsActive=stamp;prev=stamp;}
 };
}
