import {courtyardFish,channelShoals} from './pond-fish-plan-v1.mjs';
import {galleryRunRoof,galleryCornerRoof} from './gallery-roof-v1.mjs';
import {grounds,sceneBox} from './grounds-v1.mjs';
import {galleryJunctions,trimGallery} from './gallery-junction-v1.mjs';
import {courtGalleryTheme,courtGallerySections} from './court-gallery-v1.mjs';
import {hallFront,LADY_HALL_PORTAL,LADY_HALL_VISTA,LADY_COURT_GATE} from './hall-fronts-v1.mjs';
import {buildVarietyWood} from './planting-study-core.mjs';
import {attachGardenOrnament} from './garden-botanical-detail-v1.mjs';
import {AXIS_ROOFS,UMEN_LIONS,carvedGuardian,goldenBridgeLift} from './imperial-axis-art-v1.mjs';
import {wingFamily,wingId,wingCourtAt,WING_TONES} from './wing-craft-v1.mjs';
import {FAR_TONES,farFamily,farCourtAt,upperHallRoof,farHallRise,farPaving,farGalleryRuns} from './far-court-craft-v1.mjs';
import {artCourtRoof} from './art-court-materials-v1.mjs';
import {pavingRuns} from './paving-v1.mjs';
import {BufferGeometry,DoubleSide,Float32BufferAttribute,Group} from 'three';

export function renderGrounds(d){
 const {artCourt,box,block,cyl,meshPaving,surface,stone,wood,meadowMap,waterMap,boxG,sphere,shutGate,door,streetLamp,galleryLamp,ladiesStyle,courtGallery,guardModel,red,plinth,pavingMat,scene,addGardenPondLife,fullTrees,rockShape,finish,planting}=d;
 const earth=surface('#8a8167',meadowMap,1,0,{emissive:'#5c5941',emissiveIntensity:.23});
 const grass=surface('#899a70',meadowMap,1,0,{emissive:'#485438',emissiveIntensity:.30});
 const paving=pavingMat;
 const ceremonySlab=surface('#c1c2b8',artCourt.slabs.map,.85,.025);
 const courtRidge=surface('#a77c49',wood,.64,.105);
 const royalVermilion=surface('#ac5140',wood,.70,.065,{emissive:'#5c3127',emissiveIntensity:.13});
 const royalWood=surface('#51372e',wood,.72,.055);
 const royalScreen=surface('#baa995',artCourt.window.map,.87,0,{emissive:'#534538',emissiveIntensity:.12});
 const foot=surface('#aa9f89',stone,.89),limestone=surface('#d0c3a6',stone,.86);
 const wallEarth=surface('#874e42',stone,.96),panel=surface('#9b5643',wood,.80,0,{emissive:'#6d382d',emissiveIntensity:.19}),post=surface('#bb674a',wood,.76);
 const tile=surface('#534731',stone,.86),eave=surface('#8e7042',wood,.72);
 const innerCeil=surface('#5d4739',wood,.83,0,{emissive:'#5d402c',emissiveIntensity:.13});
 const roofGroove=surface('#8f7045',stone,.84);
 const roofGold=surface('#bd8844',stone,.68,0,{emissive:'#9a662b',emissiveIntensity:.12}),dark=surface('#2d2424',wood,.96),screen=surface('#674d3d',wood,.92);
 const bracket=surface('#426c69',wood,.75,0,{emissive:'#234c48',emissiveIntensity:.13});
 const paper=surface('#d79b5e',null,.94,0,{emissive:'#d18136',emissiveIntensity:.85});
 const closedLeaf=surface('#713c32',wood,.77),doorInset=surface('#975348',wood,.79);
 const doorBrass=surface('#ae8b53',null,.51,.4),doorRecess=surface('#382c28',wood,.94);
 const bark=surface('#4d4438',wood,1),leaves=['#455c45','#54684c','#69765a','#747851'].map(c=>surface(c,null,1));
 const flatWater=surface('#3c6063',waterMap,.34,.19,{emissive:'#132829',emissiveIntensity:.25});
 const channelWater=surface('#466c6d',waterMap,.34,.19,{emissive:'#132829',emissiveIntensity:.25,transparent:true,opacity:.41,depthWrite:false});
 const tiles=(areas,holes,y,mat)=>{
  const v=[],idx=[];
  for(const a of pavingRuns(areas,holes)){
   const n=v.length/3;
   v.push(a.x0,y,a.z0,a.x0,y,a.z1,a.x1,y,a.z0,a.x1,y,a.z1);
   idx.push(n,n+1,n+2,n+1,n+3,n+2);
  }
  if(v.length)meshPaving(v,idx,mat);
 };
 const inWater=grounds.water.map(w=>w.b);
 const paved=grounds.paths.concat(grounds.courts.filter(c=>c.style!=='garden').map(c=>c.b));
 const openHoles=[...grounds.reserves,...inWater,...grounds.lawns];
 const sortedPaving=pavingRuns(paved,[...openHoles,...grounds.formal.paving]);
 const forecourtStone=surface('#696b6c',paving.map,.98,0,{emissive:'#222524',emissiveIntensity:.23});
 // Use architectural material groups instead of recoloring all roofs or
 // painting over the carved ceilings and protected ornamental motifs.
 if(finish){
  const families={
   paving:[forecourtStone],stone:[foot,limestone],oxide:[wallEarth],
   lacquer:[panel,post],timber:[screen,innerCeil,eave,dark,bark],coolWood:[bracket],
   slate:[tile,roofGroove],glazed:[roofGold],grass:[earth,grass],plain:[...leaves,flatWater]
  };
  for(const [kind,mats] of Object.entries(families))finish.register(kind,mats);
  finish.fixture(paper);
 }
 tiles(sortedPaving,[],-.008,paving);
 tiles(grounds.formal.paving,openHoles,-.009,forecourtStone);
 // Draw a pale ceremonial ribbon from the actual south threshold to the
 // bridge landings. The five channels and step profiles are unchanged.
 tiles([{x0:154.6,z0:464,x1:169.4,z1:513.8},{x0:155.0,z0:527.4,x1:169.0,z1:542.8}],openHoles,.012,ceremonySlab);
 tiles([{x0:153.55,z0:401.25,x1:170.45,z1:435.0}],openHoles,.012,ceremonySlab);
 // Cool rectangular stone at the hall exit, instead of the generic ochre yard.
 const cv=LADY_HALL_VISTA,slabColors=['#a2afb3','#b2babc','#939fa8'].map((c,i)=>i===1?artCourt.slabs:surface(c,artCourt.slabs.map,.78,.045));
 const amberWood=surface('#794332',wood,.61,.09,{emissive:'#392721',emissiveIntensity:.13});
 const darkLacquer=surface('#503129',wood,.69,.08);
 const gild=surface('#a78352',wood,.65,.16);
 const limestoneShade=surface('#a6a399',stone,.86);
 const wingMaterials=Object.fromEntries(Object.entries({...WING_TONES,...FAR_TONES}).map(([id,t])=>{
  const m={roof:surface(t.tile,artCourt.roof.map,id==='timber'?.92:.73,.065),ridge:surface(t.ridge,null,.76,.08),
   wood:surface(t.wood,wood,.73,.06,{emissive:'#302220',emissiveIntensity:.13}),
   frame:surface(t.frame,wood,.87),screen:surface(t.paper,artCourt.window.map,.91,0,{emissive:'#534c3b',emissiveIntensity:.16}),
   trim:surface(t.trim,null,.73,.13),stone:surface(t.stone,stone,.90)};
  finish.register('plain',Object.values(m));return [id,m];
 }));
 const trimAt=id=>wingMaterials[wingFamily(id)??farFamily(id)];
 const detailCourtAt=(x,z)=>wingCourtAt(x,z,grounds.courts)??farCourtAt(x,z,grounds.courts);
 const turnRoof=(x,z,angle,w,d,y,rise,finish)=>{
  const cs=Math.cos(angle),sn=Math.sin(angle),X=(u,v)=>x+u*cs+v*sn,Z=(u,v)=>z-u*sn+v*cs;
  const B=(u,y,v,w,h,d,m)=>box(X(u,v),y,Z(u,v),w,h,d,m,angle);
  const C=(u,y,v,r,h,m)=>cyl(X(u,v),y,Z(u,v),r,h,m);
  const mesh=(v,ix,m,uv,smooth)=>{
   const coords=[...v];
   for(let i=0;i<coords.length;i+=3){coords[i]=X(v[i],v[i+2]);coords[i+2]=Z(v[i],v[i+2]);}
   meshPaving(coords,ix,m,uv,smooth);
  };
  artCourtRoof(mesh,B,C,finish,finish.ridge,0,0,w,d,y,rise,{gable:finish.wood});
  return B;
 };
 const walkStone=surface('#a49986',artCourt.slabs.map,.95);
 for(const {id,area} of farPaving){
  const tone=FAR_TONES[farFamily(id)].stone;
  tiles([area],openHoles,.014,surface(tone,artCourt.slabs.map,.89,.02));
 }
 const galleryEndPanel=(x,z,a,b,w,m,start,end)=>{
  // A low collar closes the gable rim without extending the walkable structure.
  const r=Math.atan2(z-b,a-x);
  for(const [active,cx,cz] of [[start,x,z],[end,a,b]])if(active)
   box(cx,3.365,cz,.20,.18,2*w+.42,m.frame,r);
 };
 const stoneJoints=surface('#51575a',stone,.95),paleEdging=surface('#79827f',stone,.92);
 tiles([cv.path],[],.011,stoneJoints);
 // Follow the existing return lane up to the women's covered passage.
 // Paving is rendered once at a higher inset, without changing collision.
 tiles([
  {x0:260.65,z0:-181.25,x1:293.35,z1:-178.55},
  {x0:288.63,z0:-179.87,x1:295.37,z1:-122.72},
  {x0:285.21,z0:-125.30,x1:292.0,z1:-122.70},
 ],openHoles,.008,artCourt.slabs);
 const width=cv.path.x1-cv.path.x0;
 const depth=(cv.path.z1-cv.path.z0)/18;
 for(let i=0;i<slabColors.length;i++){
  const group=[];
  for(let z=0;z<18;z++)for(let x=0;x<5;x++)if((x*5+z*2)%3===i){
   const u=cv.path.x0+width*x/5,v=cv.path.z0+z*depth;
   group.push({x0:u+.012,x1:u+width/5-.012,z0:v+.012,z1:v+depth-.012});
  }
  tiles(group,[],.017,slabColors[i]);
 }
 for(const sx of [-1,1])box(cv.x+sx*(width/2+.065),.035,(cv.path.z0+cv.path.z1)/2,.12,.068,cv.path.z1-cv.path.z0,paleEdging);
 const blossomGrove=()=>{
  const group=new Group();
  for(const [x,z,height,seed] of cv.plum){
   const nodes=buildVarietyWood(group,finish,'plum',x,z,height,seed,1.24);
   attachGardenOrnament(group,finish,'plum',nodes,seed,null);
  }
  for(const [kind,x,z,h,seed,spread] of cv.layered){
   const foliage=buildVarietyWood(group,finish,kind,x,z,h,seed,spread);
   if(kind==='plum'||kind==='magnolia')attachGardenOrnament(group,finish,kind,foliage,seed,null);
  }
  return group;
 };
 if(d.stream){
  let group;
  d.stream.add({x0:248,x1:275,z0:-204,z1:-184},()=>{group??=blossomGrove();scene.add(group);return ()=>group.removeFromParent();},61,80);
 }else scene.add(blossomGrove());
 for(const [x,z,height,seed] of cv.canopy)planting?.record('pine',x,z,height,seed);
 for(const [x,z,r,h] of cv.rocks){
  block(x,h*.30,z,r,h*.76,r*.78,forecourtStone,.83,rockShape,.19,.09);
  for(let j=0;j<4;j++){
   const a=j*2.39,x0=x+Math.cos(a)*r*.74,z0=z+Math.sin(a)*r*.74;
   planting?.record('shrub',x0,z0,.48+j*.07,Math.round(x+z+j+400));
  }
 }
 for(const bed of cv.beds)for(let j=0;j<23;j++){
  const x=bed.x0+(bed.x1-bed.x0)*(.09+((j*11)%23)/27),z=bed.z0+(bed.z1-bed.z0)*(.13+((j*7)%23)/29);
  planting?.record(j%3===0?'flower':'shrub',x,z,.44+(j%4)*.085,980+j);
 }

 tiles(grounds.thresholds.flatMap(o=>o.line.slice(1).map(([x,z],i)=>{
  const [a,b]=o.line[i];
  return {x0:Math.min(x,a)-(x===a?1.31:0),x1:Math.max(x,a)+(x===a?1.31:0),z0:Math.min(z,b)-(z===b?1.31:0),z1:Math.max(z,b)+(z===b?1.31:0)};
 })),[],.001,paving);
 tiles(grounds.lawns,grounds.reserves,-.017,grass);
 tiles([sceneBox],[...grounds.reserves,...inWater],-.057,earth);
 const span=(x,z,a,b,h,w,base,material)=>{
  const length=Math.hypot(a-x,b-z);
  if(length>.005)box((x+a)/2,base+h/2,(z+b)/2,length,h,w,material,Math.atan2(z-b,a-x));
 };
 function wall(r){
  const high=r.h>5, h=r.h,d=r.d;
  span(r.x,r.z,r.a,r.b,h-.50,d,.02,wallEarth);
  span(r.x,r.z,r.a,r.b,high?1.16:.65,d+.18,.02,foot);
  span(r.x,r.z,r.a,r.b,.13,d+.26,h-.61,screen);
  span(r.x,r.z,r.a,r.b,high?.38:.19,d+.49,h-.45,tile);
  if(high){
   const n=Math.max(1,Math.ceil(Math.hypot(r.a-r.x,r.b-r.z)/18));
   for(let i=0;i<n;i++){
    const u=(i+.52)/n;
    const x=r.x+(r.a-r.x)*u,z=r.z+(r.b-r.z)*u;
    box(x,h-.16,z,.94,.33,.94,wallEarth);
   }
  }
 }
 for(const r of grounds.walls)if(!r.umen)wall(r);
 // Frame the unaltered old wings with walls interrupted at the four real
 // connectors. The masks in the collision model are never silent barriers.
 const reserved=grounds.reserves, xs=[...new Set(reserved.flatMap(a=>[a.x0,a.x1]))].sort((a,b)=>a-b),zs=[...new Set(reserved.flatMap(a=>[a.z0,a.z1]))].sort((a,b)=>a-b);
 const used=(x,z)=>reserved.some(a=>x>a.x0&&x<a.x1&&z>a.z0&&z<a.z1);
 function border(f,a,b,horizontal){
  let cuts=[];
  for(const {line} of grounds.thresholds)for(let i=1;i<line.length;i++){
   const [x,z]=line[i-1],[u,v]=line[i];
   if(horizontal&&x===u&&Math.min(z,v)<=f&&Math.max(z,v)>=f)cuts.push(x);
   if(!horizontal&&z===v&&Math.min(x,u)<=f&&Math.max(x,u)>=f)cuts.push(z);
  }
  let p=a;
  for(const k of cuts.filter(t=>t>a-1.6&&t<b+1.6).sort((a,b)=>a-b)){
   const q=Math.min(b,k-1.72);
   if(q>p)horizontal?span(p,f,q,f,2.4,.51,0,wallEarth):span(f,p,f,q,2.4,.51,0,wallEarth);
   p=Math.max(p,k+1.72);
  }
  if(b>p){
   if(horizontal){span(p,f,b,f,2.4,.51,0,wallEarth);span(p,f,b,f,.17,.73,2.42,tile);}
   else{span(f,p,f,b,2.4,.51,0,wallEarth);span(f,p,f,b,.17,.73,2.42,tile);}
  }
 }
 for(const x of xs)for(let j=1;j<zs.length;j++){const a=zs[j-1],b=zs[j],c=(a+b)/2;if(used(x-.01,c)!==used(x+.01,c))border(x,a,b,false);}
 for(const z of zs)for(let j=1;j<xs.length;j++){const a=xs[j-1],b=xs[j],c=(a+b)/2;if(used(c,z-.01)!==used(c,z+.01))border(z,a,b,true);}
 function roof(x,z,w,d,y,rise,material,angle=0,detailed=false,closedGable=false){
  const half=d*.5;
  for(const s of [-1,1]){
   const edge=half+.67, seam=half*.44;
   const shift=(k,h)=>[x+Math.sin(angle)*s*k,h,z+Math.cos(angle)*s*k];
   // A gentle swept eave from two pitched sections with one continuous ridge.
   const [a,h,b]=shift((edge+seam)/2,y+rise*.26);
   const [c,i,f]=shift(seam/2,y+rise*.76);
   block(a,h,b,w+1.6,.24,Math.hypot(edge-seam,rise*.52)+.08,material,angle,boxG,s*Math.atan2(rise*.52,edge-seam));
   block(c,i,f,w+.98,.24,Math.hypot(seam,rise*.48)+.09,material,angle,boxG,s*Math.atan2(rise*.48,seam));
   const [e,t,n]=shift(edge-.03,y+.045);
   box(e,t,n,w+1.63,.18,.17,eave,angle);
   if(detailed){
    const count=Math.max(8,Math.min(96,Math.ceil(w/1.05)));
    for(let i=0;i<count;i++){
     const off=(i+.5-count/2)*(w+.70)/count;
     const ca=Math.cos(angle)*off,sa=-Math.sin(angle)*off;
     block(a+ca,h+.13,b+sa,.055,.040,Math.hypot(edge-seam,rise*.52),roofGroove,angle,boxG,s*Math.atan2(rise*.52,edge-seam));
     block(c+ca,y+rise*.76+.13,f+sa,.055,.040,Math.hypot(seam,rise*.48),roofGroove,angle,boxG,s*Math.atan2(rise*.48,seam));
    }
   }
   for(const k of [-1,1]){
    const xx=e+k*(w+.98)*.5*Math.cos(angle),zz=n-k*(w+.98)*.5*Math.sin(angle);
    block(xx,y+.225,zz,.52,.22,.33,eave,angle,boxG,0,.24*k);
   }
  }
  box(x,y+rise+.12,z,w+1.12,.24,.25,eave,angle);
  if(closedGable){
   // End the wall at the underside of the actual swept profile.
   // Caps are on closed façades only; all genuinely open galleries stay open.
   const C=Math.cos(angle),S=Math.sin(angle);
   for(const end of [-1,1]){
    const u=end*(w*.5-.045),v=[],uv=[];
    for(const [q,h] of [[-half,-.17],[half,-.17],[half,.14*rise],[half*.44,.52*rise],[0,rise],[-half*.44,.52*rise],[-half,.14*rise]]){
     v.push(x+u*C+q*S,y+h,z-u*S+q*C);uv.push((q+half)/3,(h+.17)/3);
    }
    const idx=[];for(let i=1;i<6;i++)idx.push(...(end>0?[0,i+1,i]:[0,i,i+1]));
    meshPaving(v,idx,panel,uv);
   }
  }
 }
 function railEdge(x,z,a,b,h){
  span(x,z,a,b,.16,.28,h+.71,limestone);
  span(x,z,a,b,.14,.27,h+.10,foot);
  const N=Math.max(1,Math.ceil(Math.hypot(a-x,b-z)/3.2));
  for(let i=0;i<=N;i++){
   const k=i/N,px=x+(a-x)*k,pz=z+(b-z)*k;
   box(px,h+.43,pz,.21,.84,.21,limestone);box(px,h+.88,pz,.28,.14,.28,foot);
  }
 }
 for(const p of grounds.terraces){
  const {top:q,h,ramps}=p,x=(q.x0+q.x1)/2,z=(q.z0+q.z1)/2,w=q.x1-q.x0,d=q.z1-q.z0;
  // Three light stone courses and a guarded, traversable upper terrace.
  const outer=p.id.startsWith('outer');
  for(let i=0;i<3;i++){
   const ext=(2-i)*(outer?1.18:.32),y=(i+.5)*h/3;
   box(x,y,z,w+ext,h/3-.016,d+ext,outer?limestone:i===1?limestone:foot);
   if(outer)for(const d2 of [-1,1]){
    const f=z+d2*(d+ext)*.5,g=x+d2*(w+ext)*.5;
    span(x-(w+ext)*.5,f,x+(w+ext)*.5,f,.112,.24,y+h/6-.09,foot);
    span(g,z-(d+ext)*.5,g,z+(d+ext)*.5,.112,.24,y+h/6-.09,foot);
    for(let k=0;k<Math.floor(w/4.2);k++){
     const px=x-w*.47+(k+.5)*4.2;
     box(px,y-.08,f+d2*.021,3.54,.43,.060,limestone);
     box(px,y-.30,f+d2*.04,3.68,.041,.086,foot);
    }
   }
  }
  tiles([q],[],h+.012,paving);
  for(const side of [q.x0+.14,q.x1-.14])railEdge(side,q.z0+.12,side,q.z1-.12,h);
  for(const {face,b} of ramps){
   const ez=face==='s'?q.z1-.13:q.z0+.13;
   railEdge(q.x0+.13,ez,b.x0-.15,ez,h);railEdge(b.x1+.15,ez,q.x1-.13,ez,h);
   const length=b.z1-b.z0, n=Math.ceil(h/.155);
   for(let i=0;i<n;i++){
    const u=(i+.5)/n,y=(i+1)*h/n;
    const zz=face==='s'?b.z1-u*length:b.z0+u*length;
    box(x,y/2,zz,b.x1-b.x0,y,length/n-.014,limestone);
   }
   for(const px of [b.x0+.09,b.x1-.09]){
    const pitch=(face==='s'?1:-1)*Math.atan2(h,length);
    block(px,h/2+.63,(b.z0+b.z1)/2,.23,.17,Math.hypot(h,length),limestone,0,boxG,pitch);
    for(let i=0;i<5;i++){
     const u=i/5,zz=face==='s'?b.z1-u*length:b.z0+u*length;
     box(px,u*h+.29,zz,.21,.60,.21,foot);
    }
   }
   const at=face==='s'?b.z1+1.5:b.z0-1.5;
   for(const side of [-1,1])guardModel([x,at,face==='s'?0:Math.PI,1],side,{id:'formal-'+x+':'+at});
  }
  for(const {face,b} of p.joins||[]){
   const z=face==='s'?q.z1-.13:q.z0+.13;
   railEdge(q.x0+.13,z,b.x0-.15,z,h);railEdge(b.x1+.15,z,q.x1-.13,z,h);
  }
 }
 // A solid stone connection, not a floating carpet: its visible tiers
 // continue the terraces without taking away the side bypass on the ground.
 for(const {b,h0,h1} of grounds.formal.links){
  const w=b.x1-b.x0,x=(b.x0+b.x1)*.5,n=Math.max(1,Math.ceil(Math.abs(h1-h0)/.145));
  const len=(b.z1-b.z0)/n;
  for(let i=0;i<n;i++){
   const h=h0+(h1-h0)*(i+.5)/n,z=b.z0+(i+.5)*len;
   box(x,h*.5-.028,z,w,h+.008,len-.003,limestone);
   tiles([{x0:b.x0+.09,x1:b.x1-.09,z0:z-len*.5+.002,z1:z+len*.5-.002}],[],h+.012,paving);
  }
  for(const u of [b.x0+.12,b.x1-.12]){
   const rise=h1-h0,d=b.z1-b.z0,angle=-Math.atan2(rise,d);
   block(u,(h0+h1)*.5+.81,(b.z0+b.z1)*.5,.24,.135,Math.hypot(d,rise),limestone,0,boxG,angle);
   const posts=Math.ceil(d/2.5);
   for(let i=0;i<=posts;i++){
    const t=i/posts,z=b.z0+t*d,h=h0+t*rise;
    box(u,h+.412,z,.24,.808,.24,limestone);box(u,h+.90,z,.30,.13,.30,foot);
   }
  }
 }
 // The watch route runs over the ground-level gates on a stone deck.
 const {level,segments,stairs,corners}=grounds.patrol;
 const watch=trimAt('wall-watch');
 const ledge=surface('#a78369',stone,.91),cap=surface('#b7a08a',stone,.82);
 const trim=(x,z,a,b,y,w=.31)=>span(x,z,a,b,.128,w,y,cap);
 const sidePoint=(s,t,d)=>s.axis==='x'?[t,s.wall+s.inward*d]:[s.wall+s.inward*d,t];
 const bg=(b,y,h,material)=>box((b.x0+b.x1)*.5,y,(b.z0+b.z1)*.5,b.x1-b.x0,h,b.z1-b.z0,material);
 const rail=(s,lo,hi,d,outer=false)=>{
  if(hi-lo<.08)return;
  const a=sidePoint(s,lo,d),b=sidePoint(s,hi,d);
  span(...a,...b,outer?.68:.76,outer?.44:.35,level,wallEarth);
  trim(...a,...b,level+(outer?.68:.76),outer?.57:.43);
 };
 for(const s of segments){
  const {lo,hi,b}=s;bg(b,level-.12,.237,ledge);
  rail(s,lo-1.58,hi+1.58,-1.55,true);
  for(let t=lo+1.8;t<hi-.6;t+=3.05){
   const [x,z]=sidePoint(s,t,-1.55),long=s.axis==='x';
   box(x,level+.91,z,long?1.26:.51,.46,long?.51:1.26,wallEarth);
   box(x,level+1.16,z,long?1.35:.60,.105,long?.60:1.35,cap);
  }
  let begin=lo+1.56;
  for(const a of stairs.filter(q=>q.wall===s.wall&&q.axis===s.axis).sort((a,b)=>a.t-b.t)){
   rail(s,begin,a.t-2.13,1.55);begin=a.t+2.13;
  }
  rail(s,begin,hi-1.56,1.55);
  for(let t=lo+11;t<hi-6;t+=29){
   const [x,z]=sidePoint(s,t,1.53);
   streetLamp(x,z,level);
  }
 }
 tiles(segments.map(s=>s.b),[],level+.012,paving);
 for(const a of stairs){
  const {t,axis,inward,run,landing}=a,point=(off,d)=>sidePoint(a,t+off,d);
  const xlong=axis==='x';
  bg(landing,level/2-.022,level,wallEarth);
  // Only painted stone at the actual stair foot; no artificial step or obstruction.
  const pad=point(0,25.25);
  tiles([{x0:pad[0]-(xlong?1.85:1.28),z0:pad[1]-(xlong?1.28:1.85),
          x1:pad[0]+(xlong?1.85:1.28),z1:pad[1]+(xlong?1.28:1.85)}],openHoles,.023,walkStone);
  tiles([landing],[...segments.map(s=>s.b)],level+.012,paving);
  const N=58,tread=20/N,rise=level/N;
  for(let i=0;i<N;i++){
   const h=rise*(i+1),d=23.74-(i+.5)*tread,[x,z]=point(0,d),[u,v]=point(0,d+tread*.40);
   box(x,h*.5-.041,z,xlong?4.25:tread-.004,h+.08,xlong?tread-.004:4.25,ledge);
   box(u,h-.022,v,xlong?4.255:.059,.059,xlong?.059:4.255,cap);
  }
  for(const offset of [-2.08,2.08]){
   const [x,z]=point(offset,13.74),dir=Math.atan2(level,20)*inward,angle=xlong?0:Math.PI/2;
   block(x,level*.5+.39,z,.39,.73,Math.hypot(20,level)+.12,wallEarth,angle,boxG,xlong?dir:dir);
   block(x,level*.5+.78,z,.50,.13,Math.hypot(20,level)+.12,cap,angle,boxG,xlong?dir:dir);
   const p=point(offset,1.31),q=point(offset,3.75);
   span(...p,...q,.76,.37,level,wallEarth);trim(...p,...q,level+.76,.47);
   for(const [d,h] of [[23.78,0],[3.74,level]]){
    const [u,v]=point(offset,d);
    box(u,h+.54,v,.60,1.07,.59,limestone);box(u,h+1.102,v,.70,.136,.69,cap);
   }
  }
  const [g,h]=point(0,25.25),angle=xlong?(inward>0?0:Math.PI):(inward>0?Math.PI/2:-Math.PI/2);
  for(const side of [-1,1])guardModel([g,h,angle,1],side,{id:'wall-'+a.id});
  const [x,z]=point(0,27.5);
  tiles([{x0:x-(xlong?5:3.75),z0:z-(xlong?3.75:5),x1:x+(xlong?5:3.75),z1:z+(xlong?3.75:5)}],[],.018,paving);
 }
 for(const {x,z} of corners){
  // Open lookout loggia at the turn. No room scene or interior is added.
  for(const dx of [-2.11,2.11])for(const dz of [-2.11,2.11]){
   box(x+dx,level+.22,z+dz,.66,.42,.66,limestone);cyl(x+dx,level+1.85,z+dz,.21,3.37,post);
  }
  box(x,level+3.46,z,5.25,.25,5.25,watch.frame);
  artCourtRoof(meshPaving,box,cyl,watch,watch.ridge,x,z,5.98,5.52,level+3.65,1.33,{gable:watch.wood});
  turnRoof(x,z,Math.PI/2,4.0,3.76,level+4.9,1.21,watch);
  for(const s of [-1,1]){
   box(x,level+3.31,z+s*2.39,4.72,.23,.22,watch.frame);
   box(x,level+3.35,z+s*2.52,4.74,.083,.086,watch.trim);
  }
 }
 for(const r of grounds.halls){
  const {x,z,w,d,kind}=r,royal=kind==='royal',tower=kind==='tower',lady=kind==='ladies',base=r.base||0,ys=base+(royal?1.05:tower?3.5:lady?.43:.32);
  if(tower){box(x,3.36,z,w,6.73,d,wallEarth);box(x,.45,z,w+.32,.91,d+.32,foot);continue;}
  const central=r.id==='outer-middle',north=r.id==='outer-north',south=r.id==='outer-south';
  const h=central?5.8:north?7.4:r.monument?9.8:royal?5.1:tower?5:3.34;
  const wing=trimAt(wingId(r.id));
  const front=hallFront(r),bayCount=front.bays,artHall=front.live||front.through,onAxis=AXIS_ROOFS.has(r.id)||central;
  if(front.live){
   // Cut the entrance through the podium and facing, not a door decal on a wall.
   const wing=(w+1.56-3.04)*.5, wallWing=(w-.95-3.04)*.5;
   for(const side of [-1,1]){
    box(x+side*(1.52+wing*.5),(ys+base)*.5-.04,z,wing,ys-base,d+1.55,foot);
    box(x+side*(1.52+wallWing*.5),ys+h*.5,z,wallWing,h,d-.95,panel);
   }
   box(x,.02,front.z-.32,3.04,.12,1.76,foot);
   box(x,1.67,front.z-1.42,3.07,3.34,.12,doorRecess);
   box(x,ys+h-.13,front.z,3.24,.28,.62,eave);
   door([front.x,front.z,front.side===1?0:Math.PI],{id:LADY_HALL_PORTAL});
  }else if(front.through){
   // The door at the end of the vista now opens into a roofed passage.
   // Preserve the sides and roof silhouette, but leave the centre open
   // through the podium, both facades and the court's south boundary.
   const g=cv.exit,sideBase=(w+1.56-2*g.half)*.5,sideWall=(w-.95-2*g.half)*.5;
   for(const side of [-1,1]){
    box(x+side*(g.half+sideBase*.5),(ys+base)*.5-.04,z,sideBase,ys-base,d+1.55,foot);
    box(x+side*(g.half+sideWall*.5),ys+h*.5,z,sideWall,h,d-.95,panel);
   }
   tiles([{x0:x-g.half,z0:front.z-.07,x1:x+g.half,z1:g.turnZ}],[],.012,forecourtStone);
   door([x,front.z,Math.PI],{id:LADY_COURT_GATE,outer:true,open:true});
   box(x,2.95,g.wallZ,2*g.half+.32,.31,.64,eave);
   box(x,3.15,g.wallZ,2*g.half+.42,.12,.88,tile);
   for(const side of [-1,1])guardModel([x,g.wallZ+.24,0,-1],side,{id:LADY_COURT_GATE,lateral:2.17,distance:.78});
  }else{
   // Non-story halls are still closed, with an architectural door and sill.
   box(x,(ys+base)*.5-.04,z,w+1.56,ys-base,d+1.55,foot);
   box(x,ys+h*.5,z,w-.95,h,d-.95,wing?.wood??panel);
   const pz=front.z+front.side*.027,W=front.width,T=h*.85;
   box(x,ys+T*.5,pz,W,T,.14,closedLeaf);
   for(const side of [-1,1]){
    box(x+side*(W*.5+.035),ys+T*.49,pz,.114,T+.16,.246,post);
    for(const level of [.24,.65,.88])box(x+side*W*.25,ys+T*level,pz+front.side*.092,W*.438,T*(level===.65?.375:.185),.048,doorInset);
    box(x+side*W*.082,ys+T*.41,pz+front.side*.163,.104,.135,.066,doorBrass);
   }
   box(x,ys+T*.998,pz,W+.24,.157,.259,eave);
   box(x,ys+.035,pz,W+.14,.105,.357,foot);
   box(x,ys+T*.5,pz+front.side*.103,.044,T,.063,post);
   if(wing){
    const l=pz+front.side*.145;
    // Doors without an interior keep their closed silhouette. The sill,
    // brass and transom now read as one assembled bay.
    for(const side of [-1,1]){
     box(x+side*(W*.5+.145),ys+T*.51,l,.16,T+.13,.103,wing.frame);
     box(x+side*(W*.5+.145),ys+.16,l,.28,.31,.255,wing.stone);
    }
    box(x,ys+T+.23,l,W+.42,.28,.105,wing.frame);
    box(x,ys+T+.237,l+front.side*.062,W+.15,.205,.048,wing.screen);
    box(x,ys+T+.397,l,W+.47,.071,.11,wing.trim);
   }
  }
  for(const s of [-1,1]){
   const zz=z+s*d*.497,spacing=(w-.8)/bayCount;
   for(let i=0;i<=bayCount;i++){
    const u=x+(i-bayCount*.5)*spacing;
    cyl(u,ys+h*.49,zz,royal?.25:artHall?.174:.14,h,artHall?amberWood:onAxis?royalVermilion:wing?.wood??post);
    box(u,ys+.16,zz,.52,.31,.52,limestone);
    if(artHall){
     cyl(u,ys+.32,zz,.197,.09,limestoneShade);cyl(u,ys+h-.13,zz,.186,.06,gild);
     box(u,ys+h-.24,zz,.36,.19,.36,darkLacquer);
    }
    if(onAxis){
     cyl(u,ys+.35,zz,.33,.15,foot);
     cyl(u,ys+h-.38,zz,.28,.13,courtRidge);
     box(u,ys+h-.25,zz,.78,.28,.68,royalWood);
    }
    if(i===bayCount)continue;
    const mx=u+spacing*.5;
    if((s===front.side||front.through)&&i===(bayCount-1)/2)continue;
    if(artHall){
     const f=zz+s*.068;
     box(mx,ys+h*.586,f,spacing-.51,h*.49,.14,darkLacquer);
     box(mx,ys+h*.611,f+s*.077,spacing-.65,h*.40,.038,artCourt.window);
     box(mx,ys+h*.323,f+s*.075,spacing-.57,.095,.102,gild);
     box(mx,ys+h*.246,f+s*.042,spacing-.55,.20,.095,amberWood);
     continue;
    }
    if(wing){
     const f=zz+s*.082;
     box(mx,ys+h*.52,f,spacing-.46,h*.76,.135,wing.frame);
     box(mx,ys+h*.594,f+s*.077,spacing-.59,h*.51,.035,wing.screen);
     box(mx,ys+h*.285,f+s*.071,spacing-.56,.098,.090,wing.trim);
     box(mx,ys+h*.217,f+s*.082,spacing-.59,.115,.08,wing.wood);
     continue;
    }
    if(onAxis){
     const f=zz+s*.122;
     box(mx,ys+h*.475,f,spacing-.54,h*.78,.14,royalWood);
     box(mx,ys+h*.597,f+s*.080,spacing-.71,h*.46,.058,royalScreen);
     for(const q of [-1,1])box(mx+q*spacing*.152,ys+h*.597,f+s*.127,.093,h*.46,.076,royalVermilion);
     box(mx,ys+h*.19,f+s*.083,spacing-.73,h*.20,.050,royalVermilion);
     for(const y of [.29,.36,.83])box(mx,ys+h*y,f+s*.127,spacing-.52,.075,.09,courtRidge);
     continue;
    }
    box(mx,ys+h*.56,zz-s*.10,spacing-.47,h*.59,.16,screen);
    for(const j of [-.25,.25])box(mx+spacing*j,ys+h*.56,zz-s*.194,.057,h*.56,.045,post);
    if((r.monument||lady)&&i%2===0){box(mx,ys+h*.20,zz-s*.055,spacing-.28,.10,.08,limestone);box(mx,ys+h*.86,zz-s*.035,spacing-.24,.23,.24,eave);}
    for(const j of [.28,.58,.82])box(mx,ys+h*j,zz-s*.205,spacing-.39,.064,.045,post);
   }
   box(x,ys+h-.09,zz,w+.42,.23,.27,artHall?darkLacquer:wing?.frame??eave);
   if(wing){
    box(x,ys+h-.207,zz+s*.12,w+.54,.062,.109,wing.trim);
    for(let i=0;i<bayCount;i++){
     const px=x+(i-(bayCount-1)*.5)*spacing;
     box(px,ys+h-.219,zz+s*.181,.27,.25,.30,wing.wood);
    }
   }
   if(artHall){
    box(x,ys+h-.21,zz+s*.165,w+.52,.073,.065,gild);
    for(const direction of [-1,1]){
     const cx=x+direction*(front.through?2.45:3.62);
     box(cx,ys+h-.283,zz+s*.15,.49,.25,.24,amberWood);
     galleryLamp(cx,zz+s*.28,ys+h-.235);
    }
   }
  }
  if(farFamily(wingId(r.id))&&wing&&!artHall){
   // End walls from oblique approach: inset side bays, not false doors.
   // Keep trim inside the footprint of the surrounding podium.
   const run=d-.96,spacing=run/3;
   for(const side of [-1,1]){
    const face=x+side*(w*.5-.48);
    for(let i=0;i<4;i++){
     const v=z-run*.5+i*spacing;
     box(face+side*.065,ys+h*.50,v,.17,h,.19,wing.frame);
     box(face+side*.075,ys+.16,v,.24,.31,.25,wing.stone);
    }
    for(const k of [-1,0,1]){
     const v=z+k*spacing;
     box(face+side*.059,ys+h*.593,v,.115,h*.46,spacing-.30,wing.frame);
     box(face+side*.125,ys+h*.606,v,.030,h*.384,spacing-.46,wing.screen);
     box(face+side*.13,ys+h*.335,v,.10,.10,spacing-.32,wing.trim);
    }
    box(face+side*.093,ys+h-.14,z,.27,.25,run+.20,wing.frame);
    box(face+side*.23,ys+h-.16,z,.07,.07,run+.21,wing.trim);
   }
  }
  if(r.monument){
   for(const s of [-1,1]){
    const zz=z+s*(d*.5+.15), y=ys+h-.52;
    box(x,y,zz,w+.30,.39,.45,bracket);
    box(x,y+.22,zz,w+.36,.088,.47,eave);
    for(let i=0;i<bayCount;i++){
     const px=x+(i-(bayCount-1)*.5)*w/bayCount;
     box(px,y-.24,zz,.52,.33,.62,eave);
     for(const j of [-.26,0,.26])box(px+j,y+.03,zz+.31*s,.075,.22,.11,bracket);
     if(i%2===0){
      if(south||north||central)galleryLamp(px,zz+s*.38,y-.36);
      else{cyl(px,y-.87,zz+s*.29,.14,.56,eave);box(px,y-1.11,zz+s*.29,.40,.48,.39,paper);}
     }
    }
   }
  }
  if(central){
   // Compact single tent roof, its four sloping sides converge at the finial.
   const yy=ys+h+.14,v=[],idx=[],UV=[],levels=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];
   for(let k=1;k<levels.length;k++)for(const ax of [0,1])for(const s of [-1,1]){
    const a=levels[k-1],b=levels[k],j=v.length/3,pt=(p,t)=>[x+w*.5*p[1]*(ax?s:t),yy+p[0],z+d*.5*p[1]*(ax?t:s)];
    for(const l of [pt(a,-1),pt(a,1),pt(b,-1),pt(b,1)]){v.push(...l);UV.push(l[0]*.15,l[2]*.15);}
    const rev=ax?s===1:s===-1;
    idx.push(...(rev?[j,j+2,j+1,j+1,j+2,j+3]:[j,j+1,j+2,j+1,j+3,j+2]));
   }
   meshPaving(v,idx,roofGold,UV);
   for(const s of [-1,1]){box(x,yy-.03,z+s*d*.527,w*1.065,.16,.28,eave);box(x+s*w*.527,yy-.03,z,.28,.16,d*1.065,eave);}
   cyl(x,yy+4.22,z,.27,.39,eave);cyl(x,yy+4.49,z,.13,.20,roofGold);
  }else{
   if(r.id==='west-culture:principal')artCourtRoof(meshPaving,box,cyl,artCourt.royal,courtRidge,x,z,w,d,ys+h+.12,4.07,{gable:panel});
   else if(r.id==='east-culture:principal')artCourtRoof(meshPaving,box,cyl,artCourt,darkLacquer,x,z,w,d,ys+h+.12,4.07,{gable:panel});
   else if(AXIS_ROOFS.has(r.id))artCourtRoof(meshPaving,box,cyl,artCourt.royal,courtRidge,x,z,w,d,ys+h+.12,north?3.48:4.4,{gable:panel});
   else if(artHall)artCourtRoof(meshPaving,box,cyl,artCourt,darkLacquer,x,z,w,d,ys+h+.03,front.through?1.13:1.55);
   else if(wing)artCourtRoof(meshPaving,box,cyl,wing,farFamily(wingId(r.id))?wing.ridge:wing.frame,x,z,w,d,ys+h+.13,farFamily(wingId(r.id))?farHallRise(r.id,royal):lady?1.54:1.10,{gable:wing.wood});
   else roof(x,z,w,d,ys+h+.12,(north?3.48:r.monument?4.4:royal?2.45:1.55),royal||tower?roofGold:r.id===LADY_HALL_VISTA.pavilion?forecourtStone:lady?bracket:tile,0,!!r.monument||lady,true);
   if(upperHallRoof(r.id,kind)){
    const level=ys+h+(north?3.61:r.monument?4.78:royal?1.87:1.27);
    if(r.monument)box(x,level-.92,z,w*.78,1.85,d*.68,panel);
    if(AXIS_ROOFS.has(r.id))artCourtRoof(meshPaving,box,cyl,artCourt.royal,courtRidge,x,z,w*.82,d*.72,level,north?2.57:3.25,{gable:panel});
    else roof(x,z,w*.82,d*(r.monument?.72:.62),level,north?2.57:royal?3.25:1.64,roofGold,0,!!r.monument);
   }
  }
  if(royal)for(let j=0;j<4;j++)box(x,base+.105+(j*.198),z+d/2+1.4-j*.26,Math.min(w*.31,23),.24+j*.15,.36,limestone);
 }
 const decoratedGalleries=farGalleryRuns(grounds.galleries);
 const cornerKits=galleryJunctions(decoratedGalleries);
 // One solid scaled roof per run plus one solid joint at each turn.
 // No thin one-sided triangles or mismatched stacked sloping boxes.
 const drawGalleryRoof=(faces,mat)=>{
  for(const [name,face] of Object.entries(faces))if(face.idx.length)
   meshPaving(face.v,face.idx,name==='top'?mat:name==='fascia'?eave:innerCeil,face.uv);
 };
 for(const corner of cornerKits.values()){
  const {x,z,r,carved,arms}=corner;
  const id=detailCourtAt(x,z),wing=trimAt(id);
  drawGalleryRoof(galleryCornerRoof(corner),wing?.roof??(carved?bracket:tile));
  box(x,3.43,z,2*r,.16,2*r,innerCeil);
  if(wing)courtGallery.corner(x,z,r,arms,3.349,id);
  else if(carved)ladiesStyle.corner(x,z,r,arms);
  else courtGallery.corner(x,z,r,arms,3.349,courtGalleryTheme(x,z,grounds.courts));
  for(const [sx,ix] of [[-1,0],[1,2]])for(const [sz,iz] of [[-1,3],[1,1]]){
   if(arms[ix]||arms[iz])continue;
   const a=x+sx*(r-.31),b=z+sz*(r-.31);
   if(wing){cyl(a,1.73,b,.137,3.4,wing.wood);box(a,.15,b,.37,.28,.37,wing.stone);}
   else if(carved)ladiesStyle.column(a,b,3.36,z<-175);
   else{cyl(a,1.73,b,.112,3.4,post);box(a,.15,b,.32,.28,.32,foot);}
  }
 }
 for(const source of decoratedGalleries){
  const {x,z,a,b,w,pavilion,carved:etched,L,trimStart,trimEnd}=trimGallery(source,cornerKits);
  if(L<.56)continue;
  const angle=Math.atan2(z-b,a-x),mx=(a+x)/2,mz=(b+z)/2;
  const eastApproach=etched&&mx>=284.8&&mx<=298&&mz>=-216&&mz<=-113.4;
  const id=detailCourtAt(mx,mz),wing=trimAt(id);
  drawGalleryRoof(galleryRunRoof({...source,x,z,a,b,L,trimStart,trimEnd,craft:!!wing}),wing?.roof??(eastApproach?artCourt.roof:etched?bracket:tile));
  if(wing)galleryEndPanel(x,z,a,b,w,wing,!trimStart,!trimEnd);
  box(mx,3.43,mz,L+(trimStart||trimEnd?0:.04),.16,w*2+.37,innerCeil,angle);
  if(wing)courtGallery.segment(x,z,a,b,w,3.349,id,{bay:id==='west-palace-link'?3.52:2.9});
  else if(etched)ladiesStyle.segment(x,z,a,b,w,3.35,{blush:(x%2)>1});
  else for(const q of courtGallerySections({x,z,a,b},grounds.courts))courtGallery.segment(q.x,q.z,q.a,q.b,w,3.349,q.id);
  for(const s of [-1,1]){
   const off=(w+.11)*s;
   box(mx+Math.sin(angle)*off,3.31,mz+Math.cos(angle)*off,L+(trimStart||trimEnd?0:.23),.17,.22,wing?.frame??(etched?post:courtGallery.style(courtGalleryTheme(mx,mz,grounds.courts)).wood),angle);
  }
  // A tiny terminal link is part of the overhead span, not a second
  // free-standing portico with doubled columns or a hanging lamp.
  if(L<2.1)continue;
  const N=Math.max(1,Math.ceil(L/(pavilion?2.8:5.7)));
  for(let i=0;i<=N;i++){
   const u=(i+.07)/(N+.14);
   const cx=x+(a-x)*u,cz=z+(b-z)*u;
   if(i%2===0&&i!==N&&L>2.2){
    const k=1.77/L;
    galleryLamp(cx+(a-x)*k,cz+(b-z)*k,3.35);
   }
   for(const s of [-1,1]){
    const r=(w+.11)*s;
    const px=x+(a-x)*u+Math.sin(angle)*r,pz=z+(b-z)*u+Math.cos(angle)*r;
    if(wing){
     cyl(px,1.735,pz,.134,3.41,wing.wood);
     box(px,.13,pz,.392,.25,.392,wing.stone);
     box(px,.271,pz,.328,.075,.328,wing.frame);
     box(px,3.14,pz,.315,.265,.315,wing.frame);
     box(px,3.21,pz,.448,.100,.458,wing.trim);
    }else if(etched)ladiesStyle.column(px,pz,3.39,z< -175);
    else{cyl(px,1.73,pz,.112,3.4,courtGallery.style(courtGalleryTheme(cx,cz,grounds.courts)).wood);box(px,.15,pz,.32,.28,.32,foot);}
   }
  }
 }
 const U=grounds.umen;
 const gateBrick=surface('#894535',stone,.89,0,{emissive:'#532219',emissiveIntensity:.23});
 const archStone=surface('#98816a',stone,.93,0,{emissive:'#33261b',emissiveIntensity:.13});
 const vermilion=surface('#9e4b36',wood,.78,0,{emissive:'#57251a',emissiveIntensity:.21});
 const bronzeTrim=surface('#c59756',wood,.69);
 const recessStone=surface('#726b5d',stone,.95),palaceRailStone=surface('#a5a096',stone,.84);
 for(const a of UMEN_LIONS)carvedGuardian({box,block,sphere},a,limestone,palaceRailStone,recessStone);
 for(const r of grounds.walls.filter(r=>r.umen)){
  span(r.x,r.z,r.a,r.b,8.52,r.d,0,gateBrick);
  span(r.x,r.z,r.a,r.b,.64,r.d+.30,-.025,foot);
  span(r.x,r.z,r.a,r.b,.115,r.d+.32,.62,limestone);
  span(r.x,r.z,r.a,r.b,.34,r.d+.40,8.43,cap);
 }
 for(const g of U.portals){
  const front=g.axis==='z',d=front?U.base.d:U.wing.d;
  const R=1.43,y0=3.54,N=18;
  // Cut the rounded silhouette into the depth of the passage and
  // face it with separate radial stone blocks at both ends.
  const v=[],idx=[],uv=[];
  const point=(u,y,z)=>[g.x+(front?u:z),y,g.z+(front?z:u)];
  const quad=(p,rev,down=false)=>{
   const n=v.length/3;
   for(const a of p){v.push(...a);uv.push((a[front?0:2])/4.24,(down?a[front?2:0]:a[1])/4.24);}
   idx.push(...(rev?[n,n+2,n+1,n+1,n+2,n+3]:[n,n+1,n+2,n+1,n+3,n+2]));
  };
  for(let i=0;i<N;i++){
   const a=-R*Math.cos(Math.PI*i/N),b=-R*Math.cos(Math.PI*(i+1)/N);
   const ha=y0+Math.sqrt(Math.max(0,R*R-a*a)),hb=y0+Math.sqrt(Math.max(0,R*R-b*b)),t=d*.5;
   for(const s of [-1,1])quad([point(a,ha,s*t),point(b,hb,s*t),point(a,8.77,s*t),point(b,8.77,s*t)],(s<0)===front);
   quad([point(a,ha,-t),point(b,hb,-t),point(a,ha,t),point(b,hb,t)],!front,true);
  }
  meshPaving(v,idx,gateBrick,uv);
  for(const s of [-1,1]){
   const plane=s*(d*.5+.011);
   for(const q of [-1,1]){
    const x=g.x+(front?q*1.57:plane),z=g.z+(front?plane:q*1.57);
    box(x,1.80,z,front?.28:.28,3.54,front?.23:.33,archStone);
    box(x,3.51,z,.39,.19,.39,limestone);
   }
   for(let i=0;i<15;i++){
    const a=(i+.5)*Math.PI/15,r=R+.16,u=r*Math.cos(a),y=y0+r*Math.sin(a);
    const x=g.x+(front?u:plane),z=g.z+(front?plane:u);
    block(x,y,z,.312,.329,.205,i===7?limestone:archStone,front?0:-Math.PI/2,boxG,0,a);
   }
   const z=g.z+(front?plane*1.027:0),x=g.x+(front?0:plane*1.03);
   if(g.id==='south-gate'){
    // Timber and warm suspended fittings frame the old stone arch. This
    // dressing never enters the clear span or touches the moving leaves.
    const gz=g.z+s*(d*.5+.214),um=surface('#713325',wood,.64,.065),cut=surface('#684932',wood,.75);
    for(const q of [-1,1]){
     const px=g.x+q*2.74;
     box(px,.26,gz,.96,.48,.53,limestone);
     box(px,2.86,gz,.51,4.76,.29,um);
     box(px,4.97,gz,.79,.48,.44,cut);
     box(px,5.21,gz,.83,.082,.48,bronzeTrim);
     for(const i of [1.01,2.5,4.67])box(px,i,gz,.555,.090,.34,bronzeTrim);
     box(g.x+q*2.31,4.79,gz+s*.27,.57,.13,.56,cut);
     galleryLamp(g.x+q*2.31,gz+s*.50,4.78);
    }
    box(g.x,5.32,gz,5.99,.29,.45,um);
    box(g.x,5.48,gz,6.12,.071,.48,bronzeTrim);
    box(g.x,5.20,gz+s*.245,5.92,.082,.07,bronzeTrim);
   }else for(const off of [-2.4,2.4]){
    box(x+(front?off:0),3.49,z+(front?0:off),.35,.48,.35,paper);
    box(x+(front?off:0),3.77,z+(front?0:off),.46,.079,.46,eave);
   }
  }
  door([g.x,g.z,front?0:Math.PI/2],{outer:true,open:true});
 }
 // Three front portals beneath a long central hall; roofed wings look
 // onto the approach, with an open, uninterrupted walk along the crest.
 function galleryHall(x,z,w,d,y,angle=0,main=false){
  const at=(u,v)=>[x+Math.cos(angle)*u+Math.sin(angle)*v,z-Math.sin(angle)*u+Math.cos(angle)*v];
  const count=main?11:5,h=main?5.3:3.85;
  const [a,b]=at(-w*.5,0),[u,v]=at(w*.5,0);
  courtGallery.segment(a,b,u,v,d*.426,y+h-.075,main?'umen-gate':'umen-towers',{bay:main?4.5:3.7});
  box(x,y+.10,z,w+.70,.21,d+.55,foot,angle);
  box(x,y+h+.035,z,w+.57,.21,d+.52,innerCeil,angle);
  for(const side of [-1,1])for(let i=0;i<=count;i++){
   const u=(i/count-.5)*w,[a,b]=at(u,side*d*.44);
   cyl(a,y+h*.50,b,main?.21:.16,h,vermilion);
   box(a,y+.17,b,.66,.29,.66,limestone,angle);
   const v=side*d*.453;
   if(i===0)for(const [ht,mat] of [[h-.22,bracket],[h+.105,bronzeTrim],[h+.28,eave]]){
    const [j,k]=at(0,v);box(j,y+ht,k,w+.47,.135,.32,mat,angle);
   }
   for(const off of [-.22,.22]){
    const [j,k]=at(u+off,side*(d*.45+.09));box(j,y+h-.38,k,.185,.34,.52,bracket,angle);
   }
   if((i%2===1&&i!==count)||(!main&&i===2)){
    const [j,k]=at(u+.77,side*d*.44);box(j,y+h-1.11,k,.32,.49,.32,paper,angle);
    box(j,y+h-.815,k,.37,.09,.38,eave,angle);
   }
  }
  if(main)artCourtRoof(meshPaving,box,cyl,artCourt.royal,courtRidge,x,z,w,d,y+h+.31,2.36,{gable:panel});
  else roof(x,z,w,d,y+h+.31,1.55,roofGold,angle,true);
  if(main){
   box(x,y+h+1.66,z,w*.82,1.68,d*.66,panel,angle);
   artCourtRoof(meshPaving,box,cyl,artCourt.royal,courtRidge,x,z,w*.88,d*.73,y+h+2.42,2.19,{gable:panel});
   const [a,b]=at(0,d*.47);
   box(a,y+h-.52,b,4,.83,.31,bracket,angle);
   box(a,y+h-.52,b+.17,3.44,.52,.06,bronzeTrim,angle);
  }
 }
 galleryHall(162,521,48.8,12.42,8.79,0,true);
 for(const x of [122,202]){
  galleryHall(x,528,19.5,6.45,8.77,Math.PI/2);
  galleryHall(x,543,12.1,10.48,8.77,0);
  roof(x,543,10.2,8.8,14.4,1.8,roofGold,Math.PI/2,true);
 }
 // Limestone apron along the bank, with rail breaks only where people
 // actually cross the moat and the five Inner Golden Water bridges.
 const A=U.apron;
 for(const [x,z,a,b] of [[A.x0,529,A.x0,A.z1],[A.x1,529,A.x1,A.z1],
  [A.x0,A.z1,159.55,A.z1],[164.45,A.z1,A.x1,A.z1]])
  span(x,z,a,b,.56,.47,-.29,foot);
 for(const z of [442.3,460.7]){
  let from=124;
  for(const x of U.bridgeXs){
   const gap=x===162?4.04:3.10;
   if(x-gap>from)railEdge(from,z,x-gap,z,.015);
   from=x+gap;
  }
  railEdge(from,z,200,z,.015);
 }
 for(const z of [473,484,495,505])for(const x of [132.2,191.8]){
  streetLamp(x,z);
 }
 for(const g of grounds.gates){
  if(g.id===LADY_COURT_GATE)continue;
  if(g.monument==='umen'){
   const angle=g.axis==='x'?Math.PI/2:0;
   for(const side of [-1,1])for(const face of [-1,1])guardModel([g.x,g.z,angle,face],side,{...g,distance:g.axis==='x'?3.69:7.7});
   continue;
  }
  const angle=g.axis==='x'?Math.PI/2:0;
  const wing=trimAt(wingId(g.id));
  shutGate(g.x,g.z,angle,g.connected,{id:g.id,label:g.label,requires:g.requires||[],wingRoof:!!wing});
  if(wing){
   const distal=farFamily(wingId(g.id));
   const B=turnRoof(g.x,g.z,angle,4.14,1.72,4.08,.63,distal?wing:{...wing,ridge:wing.frame});
   if(distal){
    const hw=g.axis==='x'?1.9:1.30,hd=g.axis==='x'?1.30:1.9;
    tiles([{x0:g.x-hw,z0:g.z-hd,x1:g.x+hw,z1:g.z+hd}],openHoles,.025,walkStone);
   }
   for(const s of [-1,1]){
    B(0,3.91,s*.77,4.09,.32,.18,wing.frame);
    B(0,3.94,s*.877,3.15,.202,.048,courtGallery.style(wingId(g.id)).fascia);
    B(0,4.108,s*.824,4.23,.066,.094,wing.trim);
    for(const q of [-1,1]){
     B(q*1.65,3.65,s*.55,.39,.26,.36,wing.wood);
     B(q*1.67,.27,s*.21,.34,.12,.39,wing.stone);
    }
   }
  }
  if(g.id==='taihe-gate'||g.id==='inner-gate'){
   box(g.x,4.52,g.z,23.5,.27,5.6,eave);
   artCourtRoof(meshPaving,box,cyl,artCourt.royal,courtRidge,g.x,g.z,22.9,5.0,4.68,1.85,{gable:panel});
   for(const k of [-9,-5,5,9]){
    cyl(g.x+k,2.24,g.z-1.48,.18,4.43,post);
    box(g.x+k,3.55,g.z-1.50,.38,.48,.37,paper);
   }
  }
  if(g.perimeter){
   const axis=g.axis==='x',span=axis?13:15;
   const B=turnRoof(g.x,g.z,angle,span,7.2,12.25,2.1,watch);
   for(const s of [-1,1]){
    B(0,12.13,s*3.13,span+.18,.26,.23,watch.frame);
    B(0,12.20,s*3.27,span+.21,.080,.098,watch.trim);
    for(const q of [-1,1])B(q*(span*.34),11.98,s*2.71,.56,.47,.47,watch.wood);
   }
   box(g.x,7.699,g.z,axis?5.55:span-.9,2.10,axis?span-.9:5.55,panel);
   for(const t of [-1,1])for(const q of [-1,1]){
    const x=g.x+(axis?q*2.83:t*5.28),z=g.z+(axis?t*5.28:q*2.83);
    cyl(x,level+1.71,z,.22,3.45,post);
   }
  }
 }
 // Matching static guards for principal façades. Closed interiors are not
 // allocated any walkable floor or visible furniture.
 for(const {x,z,face,id,kind} of grounds.doors){
  // The royal stair footprint extends 1.58 m beyond the south façade.
  // Reserve the axis for arrivals and station the guard on clear yard paving.
  const stand=kind==='royal'&&face==='s'&&id.endsWith(':principal')?{lateral:4.15,distance:2.05}:{};
  guardModel([x,z+(face==='s'?.42:-.42),face==='s'?0:Math.PI,1],1,{id,...stand,privateFacade:kind==='ladies'||id?.startsWith('queen-mother')});
 }
 const flower=[surface('#a86478',null,.94),surface('#d69ba3',null,.94),surface('#ddb7a9',null,.95)];
 const gardenLeaf=surface('#586745',null,.94),pot=surface('#76625a',stone,.9);
 function blossom(x,z,h,s){
  cyl(x,h*.5,z,.026,h,gardenLeaf);
  for(let i=0;i<5;i++){
   const a=i*Math.PI*.4;
   block(x+Math.cos(a)*s*.45,h+Math.sin(a)*s*.20,z+Math.sin(a)*s*.45,s*.49,s*.39,s*.47,flower[i%3],a,rockShape,.19,.11);
  }
  block(x,h,z,s*.26,s*.24,s*.27,limestone,0,rockShape);
 }
 for(const bench of grounds.ladiesDecor.benches){
  const {x,z,w,d}=bench;
  box(x,.49,z,w,.16,d+.18,limestone);
  for(const s of [-1,1])box(x+s*(w*.5-.34),.231,z,.43,.45,d,foot);
 }
 for(const {x,z,kind,n} of grounds.ladiesDecor.plots){
  if(kind==='bamboo'){
   for(let j=0;j<14;j++){
    const a=2.399*j,r=.21+1.63*Math.sqrt(j/14),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r*.77,h=1.86+(j%5)*.24;
    cyl(u,h*.5,v,.038,h,gardenLeaf);
    for(let k=0;k<4;k++){
     const a2=a+k*1.73,h2=h*(.51+.115*k);
     block(u+Math.cos(a2)*.21,h2,v+Math.sin(a2)*.21,.56,.052,.18,gardenLeaf,a2,rockShape,.12,.19);
    }
   }
  }else if(kind==='peony'||kind==='pavilion'){
   for(let i=0;i<9;i++){
    const a=2.399*i,r=.38+.21*i,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r*.67;
    if(planting){
     planting.record('shrub',px,pz,.73+(i%3)*.12,3*n+i);
     planting.record('flower',px,pz,.91+(i%3)*.09,n+i);
    }else{
     block(px,.24,pz,.47,.45,.39,gardenLeaf,a,rockShape);
     blossom(px,pz,.52+(i%3)*.07,.23);
    }
   }
  }
  if(kind==='bamboo'&&planting)for(const side of [-1,1]){
   planting.record('grass',x+side*1.12,z+.66,.94,n+(side>0?1:0));
   planting.record('shrub',x+side*.76,z-.83,.65,n+(side>0?3:2));
  }
  if(kind!=='pond')for(const s of [-1,1]){
   const u=x+s*2.85,v=z+1.93;
   cyl(u,.24,v,.29,.45,pot);cyl(u,.45,v,.34,.11,foot);
   blossom(u,v,.79,.27);
  }
 }

 // Low groundcover at existing garden stones. The new leaves stay
 // within marked planting/rock areas and don't add walking obstacles.
 const herb=[surface('#55694c',null,.94,0,{side:DoubleSide}),surface('#707c51',null,.94,0,{side:DoubleSide})];
 const sprigs=[];
 for(let n=0;n<9;n++){
  const a=n*2.39996,x=Math.cos(a),z=Math.sin(a),l=.245+(n%4)*.047,w=.045+(n%3)*.008;
  const px=-z*w,pz=x*w,tx=x*.17,tz=z*.17;
  sprigs.push(x*.075-px,0,z*.075-pz,x*.075+px,0,z*.075+pz,tx+px*.57,l*.60,tz+pz*.57,
               x*.075-px,0,z*.075-pz,tx+px*.57,l*.60,tz+pz*.57,tx-px*.50,l*.59,tz-pz*.50,
               tx-px*.50,l*.59,tz-pz*.50,tx+px*.57,l*.60,tz+pz*.57,tx+x*.085,l,tz+z*.085);
 }
 const herbShape=new BufferGeometry();
 herbShape.setAttribute('position',new Float32BufferAttribute(sprigs,3));herbShape.computeVertexNormals();
 finish?.register('plain',herb);
 const planted=grounds.courts.filter(c=>c.style==='garden'||c.style==='ladies').map(c=>c.b);
 for(const [i,r] of grounds.rockeries.entries()){
  const m=i%3===0?limestone:foot;
  block(r.x,r.h*.42,r.z,r.r,r.h,r.r*.82,m,i*1.12,rockShape,.19,.15);
  for(let j=0;j<3;j++){
   const k=i+j*2.39,c=r.r*(j*.16+.32);
   block(r.x+Math.cos(k)*r.r*.48,r.h*(.19+j*.105),r.z+Math.sin(k)*r.r*.42,c,r.h*(.47+j*.055),c*.77,m,k,rockShape,.17,-.28);
  }
  if(planted.some(b=>r.x>b.x0&&r.x<b.x1&&r.z>b.z0&&r.z<b.z1))for(let j=0;j<7;j++){
   const k=i*.61+j*.78,s=.41+((i+j*3)%7)*.069,d=r.r*(.50+(j%3)*.095);
   block(r.x+Math.cos(k)*d,.012,r.z+Math.sin(k)*d,s,s,s,herb[(i+j)%2],k,herbShape);
  }
 }
 for(const [i,t] of grounds.trees.entries()){
  // Existing pine art, two sizes; shadows and rocks stay ordinary geometry.
  fullTrees.push([t.x,t.z,4.35*t.s+(i%5)*.24,i]);
  if(i%4===0)for(let n=0;n<3;n++){
   const a=n*2.39+i, r=.37+n*.29;
   block(t.x+Math.cos(a)*1.24,.15+r*.21,t.z+Math.sin(a)*1.24,r,.29+r*.30,r*.82,foot,a,rockShape,.19,.12);
  }
 }
 for(const [x,z] of grounds.lanterns)streetLamp(x,z);
 // Quiet exterior service furnishings. Props are grouped off the clear
 // north-south lane; crates and low benches have matching collision pads.
 const birch=surface('#99704f',wood,.88),oak=surface('#624634',wood,.93);
 const clay=surface('#95654b',stone,.90),glaze=surface('#6c796d',stone,.82);
 const canvas=surface('#9a8b69',null,.94),cord=surface('#665747',null,.92);
 function crate(x,z,y,w=.84,d=.60,h=.53){
  box(x,y+h/2,z,w,h,d,birch);
  for(const a of [-1,1]){
   box(x+a*w*.383,y+h*.51,z,.09,h+.04,d+.045,oak);
   box(x,y+h+.018,z+a*d*.37,w+.04,.047,.096,oak);
  }
  for(const a of [-1,0,1])box(x+a*w*.21,y+h*.52,z+d*.501,.014,h*.92,.012,oak);
 }
 function urn(x,z,s=1,m=clay){
  // Seven stepped bands, rounded silhouette, dark inset mouth.
  const fn=[.64,.81,.95,1,.95,.77,.48,.52];
  for(let i=0;i<fn.length;i++)cyl(x,s*(.064+i*.113),z,fn[i]*.32*s,.124*s,i===fn.length-1?oak:m);
  cyl(x,s*.876,z,.122*s,.025,screen);
 }
 function sack(x,z,a,s=.76){
  block(x,s*.38,z,s,s*.8,s*.8,canvas,a,rockShape,.1,.11);
  cyl(x,s*.71,z,.146*s,.11,cord);
 }
 function bench(x,z,w,d){
  box(x,.52,z,w,.16,d,octWood);
  for(const a of [-1,1])box(x+a*(w*.5-.24),.232,z,.23,.47,d*.79,oak);
 }
 const octWood=surface('#77543d',wood,.81);
 function trolley(x,z){
  box(x,.60,z,2.1,.19,1.18,birch);box(x,.45,z,.34,.19,1.68,oak);
  for(const s of [-1,1]){
   const at=z+s*.75;
   cyl(x,.44,at,.49,.14,oak,'z');
   cyl(x,.44,at+s*.08,.37,.075,birch,'z');
   for(let i=0;i<6;i++)block(x,.44,at+s*.13,.065,.66,.067,oak,0,boxG,0,i*Math.PI/6);
   cyl(x,.44,at+s*.15,.107,.081,bronzeTrim,'z');
   box(x+.93,.69,z+s*.34,2.85,.075,.09,oak);
  }
  crate(x-.62,z,.71,.64,.56,.47);
 }
 for(const {kind,x,z} of grounds.serviceProps){
  if(kind==='cargo'||kind==='food'){
   crate(x-1.42,z-.59,0,1.17,.82,.62);crate(x-.21,z-.52,0,.98,.79,.51);
   crate(x-1.45,z-.59,.62,.75,.66,.47);
   for(let n=0;n<3;n++)sack(x+n*.56,z+.55,n*.71,.81-.07*n);
   if(kind==='food'){urn(x+1.6,z-.61,.91,glaze);urn(x+2.25,z-.47,.65);sack(x+1.6,z+.57,1.32,.68);}
  }else if(kind==='jar'){
   const jars=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.60,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];
   for(let i=0;i<jars.length;i++){const [a,b,s]=jars[i];urn(x+a,z+b,s,i%3?clay:glaze);}
   for(const a of [-2.27,2.24])crate(x+a,z+.65,0,.64,.61,.41);
  }else if(kind==='cart'){trolley(x,z);sack(x-1.68,z+.71,.81,.79);sack(x-2.27,z+.63,.36,.78);}
  else if(kind==='records'){
   bench(x,z,3.8,1.01);crate(x-1.13,z,.60,.84,.69,.32);crate(x+.21,z,.60,.91,.72,.28);sack(x+1.18,z,.12,.58);
   box(x,.50,z-1.18,4.2,.15,.37,oak);
  }else if(kind==='timber'){
   for(let i=0;i<8;i++)box(x+(i%2)*.11,.22+Math.floor(i/2)*.135,z-1.04+(i%2)*.26,4.45,.133,.24,birch);
   for(const s of [-1,1])box(x+s*1.45,.13,z-.88,.22,.21,.77,oak);
   bench(x,z+.69,3.8,.66);
  }else if(kind==='workbench'){
   bench(x,z,4.65,.91);
   box(x-1.3,.65,z-.16,1.75,.083,.32,birch);
   crate(x+.82,z,.61,.68,.54,.27);
   for(const a of [-2.42,2.32])sack(x+a,z+.71,a,.72);
  }else{
   bench(x-.22,z-.59,4.4,.74);
   bench(x-.22,z+.51,4.4,.74);
   crate(x+2.5,z,.0,.68,.58,.40);
  }
 }
 // Bronze ceremonial vessels and low pale plinths emphasize the axis
 // without filling the open square with oversized scenery.
 const ceremonyBronze=surface('#756345',null,.65,.38);
 for(const {x,z,r} of grounds.formal.ritualObjects){
  box(x,.133,z,r*1.72,.24,r*1.71,limestone);
  for(let k=0;k<3;k++){
   const a=k*Math.PI*2/3;cyl(x+Math.cos(a)*r*.38,.396,z+Math.sin(a)*r*.38,.087,.52,ceremonyBronze);
  }
  for(let j=0;j<7;j++){
   const h=.55+j*.118,s=r*(.44+.40*Math.sin(j/6*Math.PI*.66));
   cyl(x,h,z,s,.133,ceremonyBronze);
  }
  cyl(x,1.345,z,r*.77,.125,ceremonyBronze);cyl(x,1.426,z,r*.55,.079,screen);
 }
 const pondFx=[];
 for(const a of grounds.water){
  const {b,id}=a,dx=b.x1-b.x0,dz=b.z1-b.z0,x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2;
  if(id.endsWith(':pond')){
   const rx=dx/2,rz=dz/2;
   tiles([b],[],-.57,flatWater);
   pondFx.push(addGardenPondLife(scene,{x,z,rx,rz,y:-.18,clusters:[[-rx*.65,-rz*.54,.76,0],[rx*.48,rz*.50,.69,1]],lanes:courtyardFish(rx,rz,id,!!a.span)},waterMap,{lit:false}));
   for(const [u,v,p,q] of [[b.x0,b.z0,b.x1,b.z0],[b.x0,b.z1,b.x1,b.z1],[b.x0,b.z0,b.x0,b.z1],[b.x1,b.z0,b.x1,b.z1]])span(u,v,p,q,.13,.24,-.05,limestone);
  }else{
   tiles([b],[],-.78,flatWater);
   tiles([b],[],-.34,channelWater);
   for(const patch of channelShoals(id,b))pondFx.push(addGardenPondLife(scene,patch,waterMap));
   if(id==='bridges')for(const v of [b.z0,b.z1])span(b.x0,v,b.x1,v,.38,.32,-.28,foot);
  }
 }
 for(const [x,z,a,b] of grounds.borderWater){
  const axial=x===a,c=axial?183:162;
  if(axial){span(x,z,a,c-2.38,.29,.45,-.04,foot);span(a,c+2.38,a,b,.29,.45,-.04,foot);}
  else{span(x,z,c-2.38,b,.29,.45,-.04,foot);span(c+2.38,b,a,b,.29,.45,-.04,foot);}
 }
 const {x0,x1,z0,z1}=grounds.playable;
 for(const [x,z,a,b] of [[x0,z0,x1,z0],[x1,z0,x1,z1],[x0,z1,x1,z1],[x0,z0,x0,z1]]){
  span(x,z,a,b,.47,.59,-.04,foot);
  const N=Math.ceil(Math.hypot(a-x,b-z)/8);
  for(let i=0;i<=N;i++){
   const k=i/N,px=x+(a-x)*k,pz=z+(b-z)*k;
   box(px,.33,pz,.52,.73,.52,limestone);
  }
  span(x,z,a,b,.095,.24,.68,limestone);
 }
 function whiteBridge(b){
  const n=32,v=[],idx=[],sideV=[],sideIdx=[],uv=[],sideUV=[];
  const h=z=>goldenBridgeLift(b,z),D=b.z1-b.z0,w=b.x1-b.x0;
  for(let i=0;i<=n;i++){
   const z=b.z0+D*i/n,y=h(z),left=b.x0,right=b.x1;
   v.push(left,y+.025,z,right,y+.025,z);uv.push(left/4.24,-z/4.24,right/4.24,-z/4.24);
   for(const x of [left,right]){sideV.push(x,y+.024,z,x,y-.275,z);sideUV.push(z*.34,y*.61,z*.34,(y-.275)*.61);}
   if(i){const j=2*i,k=4*i;
    idx.push(j-2,j,j-1,j-1,j,j+1);
    sideIdx.push(k-4,k-3,k,k,k-3,k+1,k-2,k+2,k-1,k-1,k+2,k+3);
   }
  }
  meshPaving(v,idx,ceremonySlab,uv);
  meshPaving(sideV,sideIdx,limestone,sideUV,true);
  for(const s of [-1,1]){
   const x=(b.x0+b.x1)*.5+s*(w*.5-.16),N=Math.max(9,Math.ceil(D/1.49));
   for(let i=0;i<N;i++){
    const u=b.z0+D*(i+.50)/N,H=h(u),run=D/N,angle=-Math.atan2(h(u+.10)-h(u-.10),.20);
    const length=run+.034;
    block(x,H+.645,u,.24,.14,length,limestone,0,boxG,angle);
    block(x,H+.121,u,.245,.154,length,archStone,0,boxG,angle);
    box(x,H+.375,u,.24,.52,.23,limestone);
   }
   for(const z of [b.z0+.2,b.z1-.2]){
    box(x,h(z)+.46,z,.42,.90,.41,foot);
    box(x,h(z)+.945,z,.49,.108,.48,limestone);
    cyl(x,h(z)+1.08,z,.155,.18,limestone);
   }
  }
 }
 for(const {b,axis,overMoat,id} of grounds.bridges){
  if(id.startsWith('golden-water-')){whiteBridge(b);continue;}
  const x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2,w=b.x1-b.x0,d=b.z1-b.z0;
  box(x,-.17,z,w,.36,d,foot);tiles([b],[],.023,paving);
  for(const s of [-1,1]){
   if(axis==='z'){
    const u=x+s*(w*.5-.14);
    span(u,b.z0,u,b.z1,.12,.17,.57,limestone);
    const N=overMoat?Math.ceil(d/2.5):7;
    for(let i=0;i<N;i++){
     const z=b.z0+(i+.5)*d/N;
     box(u,.287,z,.22,.58,.22,limestone);
    }
   }else{
    const v=z+s*(d*.5-.13);
    span(b.x0,v,b.x1,v,.12,.17,.57,limestone);
    const N=overMoat?Math.ceil(w/2.5):7;
    for(let i=0;i<N;i++)box(b.x0+(i+.5)*w/N,.28,v,.22,.57,.22,limestone);
   }
  }
 }
 return pondFx;
}
