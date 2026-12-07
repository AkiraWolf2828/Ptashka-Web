import {BufferGeometry,CanvasTexture,Float32BufferAttribute,SRGBColorSpace} from 'three';

// Original motifs for the game, not reconstructions of specific monuments.
// Base enamel, secondary paint, accent, lacquer and gilding.
const palettes={
 'umen-gate':['#393e64','#526b8b','#b45e48','#864639','#e5b678','cloud'],
 'umen-towers':['#32515d','#51817a','#b26549','#783f38','#d9be86','key'],
 'grand-plaza':['#283e6b','#427795','#a86042','#863a32','#e8bd68','cloud'],
 'outer-south':['#3e5e79','#5a9a9c','#a95642','#844239','#dec08b','cloud'],
 'outer-middle':['#722f3f','#987153','#518181','#713b38','#ecc284','ribbon'],
 'outer-north':['#26585a','#617f64','#b27d51','#7c4c3a','#dbc493','lotus'],
 'inner-gate':['#423d65','#7c6a9c','#b5796d','#70434c','#e1b992','cloud'],
 'northwest':['#414c3d','#697a57','#a68057','#654f3d','#d5ba85','bamboo'],
 'archives-inner':['#303e53','#566578','#966957','#593d32','#ceac7c','key'],
 'queen-mother':['#4d6265','#829b8e','#b38278','#765553','#e2c6a1','blossom'],
 'kitchen':['#5b4433','#8d7253','#7c8b66','#674b37','#dab583','bamboo'],
 'workshops':['#66503b','#9c7c53','#747d60','#674137','#d2aa78','weave'],
 'guards-west':['#384953','#637379','#a07659','#5c4740','#c8ae81','key'],
 'west-culture':['#3c4164','#65799b','#995c62','#72404a','#d5b787','ribbon'],
 'east-culture':['#27565d','#54928a','#ac7b50','#754c3a','#ebc194','blossom'],
 'east-service':['#4d5242','#78826a','#a9705b','#745449','#d6bd91','weave'],
 'attendants':['#50445d','#776584','#a57567','#6a4b53','#d5b99d','bamboo'],
 'princes':['#294d70','#54849a','#b28160','#783f3d','#dbc491','wave'],
 'north-east-princes':['#354a58','#68879b','#a47573','#6b4955','#d0bfa5','cloud'],
 'ancestral':['#502f38','#84504f','#5b6869','#693a37','#d3ac75','key'],
 'retirement':['#4b536d','#75879a','#aa7961','#78454a','#d6b38b','lotus'],
 'east-service-small':['#635044','#8c7557','#78948a','#6e5347','#d1b795','weave'],
 'imperial-garden':['#2d5653','#5b8b73','#bd8071','#79534a','#e3cda1','lotus'],
 'cining-garden':['#414b61','#71839c','#b77987','#694951','#e1bd9b','blossom'],
 'qianlong-garden':['#39594a','#759875','#ad805f','#6b4c42','#dcc594','bamboo'],
 'east-garden-court':['#336161','#6e9e9a','#b97870','#795456','#e4cba3','wave'],
 'east-long-street':['#344963','#6785a2','#a86558','#734644','#d9bd92','wave'],
 'north-garden-walk':['#364f4a','#5a7767','#9f785c','#704d40','#d5b98c','bamboo'],
 'west-palaces-0':['#474b66','#697d9a','#9b786d','#704653','#d7bb8e','ribbon'],
 'west-palaces-1':['#3f505e','#6b7b76','#a16a69','#77494d','#dbc096','blossom'],
 'west-palaces-2':['#49425b','#827291','#aa786a','#6d4550','#dbc4a1','lotus'],
 'west-palaces-3':['#46515b','#6f9290','#99766f','#70434c','#d2ba92','wave'],
 'west-palaces-4':['#424855','#777593','#987658','#684651','#d8bc8d','cloud'],
 'west-palaces-5':['#474653','#8a7863','#a57066','#724951','#d5ba95','weave'],
 'east-palaces-0':['#375852','#739384','#bd8a7c','#854f48','#ead2a9','blossom'],
 'east-palaces-1':['#435851','#778a79','#b39472','#82574b','#dfc8a4','bamboo'],
 'east-palaces-3':['#425c62','#77948b','#b38180','#815753','#e3cda9','lotus'],
 'east-palaces-4':['#395a60','#7c9a8d','#9d7469','#81564c','#dbcca0','wave'],
 'east-palaces-5':['#475966','#8a9b91','#ba8981','#805558','#dec7ac','ribbon'],
 'west-palace-link':['#4d495e','#827392','#a17566','#6e4a4b','#dcc29d','ribbon'],
 'princes-link':['#314d59','#5a8b8b','#a98053','#715544','#d4b68c','wave'],
 'ancestral-link':['#50383d','#805958','#aa855f','#69413d','#d6b284','cloud'],
 'south-imperial-link':['#3d4d69','#67859a','#a86148','#81463a','#e6bb80','cloud'],
 'north-imperial-link':['#354b62','#6c8c8d','#b78860','#75493e','#dec396','ribbon'],
 'cabinet':['#3c4c5c','#5b8081','#ba705b','#874738','#e5bb86','cloud'],
 'first-court':['#436263','#748d80','#b97765','#885345','#ddc398','blossom'],
 'north-court':['#37495d','#5f7c92','#a17e64','#6c4a3e','#d1b88f','bamboo'],
 'pond-arcade':['#292f34','#3f5554','#a06044','#642f24','#e4bc73','blossom'],
 'chamber-garden':['#385b4d','#71977a','#be826d','#754c42','#e2c39d','lotus'],
 'side-gallery':['#334c62','#689396','#c09164','#795547','#e0c599','wave'],
 'inner-south':['#4e4b62','#7c7490','#b17d66','#754f42','#ddbf91','ribbon'],
 'reading-court':['#434757','#717b96','#af8978','#6a5148','#ddc096','bamboo'],
 'archive-court':['#4d453b','#8b795f','#77968e','#6d5444','#d2b993','key'],
 'private-court':['#39545a','#699191','#b78274','#765059','#e0c39b','blossom'],
 'upper-court':['#395750','#6e987d','#b97975','#73544a','#dcc99d','lotus'],
 'inner-east':['#3a5264','#6c938e','#b98660','#745040','#e2c39b','wave'],
};
export function courtGalleryTheme(x,z,courts){
 const c=courts.find(({b,id})=>palettes[id]&&x>=b.x0-.09&&x<=b.x1+.09&&z>=b.z0-.09&&z<=b.z1+.09);
 if(c)return c.id;
 if(z>122&&z<372&&x>=98&&x<=226)return z>=288?'grand-plaza':z>=200?'outer-south':z>=139?'outer-middle':'outer-north';
 if(x>=250&&x<=294&&z>=-98&&z<=-70)return 'east-long-street';
 if(z<=-260&&x>=17&&x<=294)return 'north-garden-walk';
 if(x<25&&z<-260)return 'west-palace-link';
 if(x>390&&z<=-154&&z>=-187)return 'retirement';
 if(x>=376&&x<=390&&z>=-16&&z<=50)return 'princes-link';
 if(x>=351&&z>=-16&&z<=0)return 'ancestral-link';
 if(z>15&&z<=31&&x<40)return 'south-imperial-link';
 if(z<-94&&x<110&&x>60)return 'north-imperial-link';
 if(z<0&&x<32)return 'archive-court';
 return 'inner-east';
}
// Long boundary galleries change their paint at district lines, not under
// the middle of a coffer. Trim distances only affect decoration, not roofs.
export function courtGallerySections(r,courts){
 const dx=r.a-r.x,dz=r.b-r.z,L=Math.hypot(dx,dz),cuts=[0,1];
 if(!L)return [];
 for(const c of courts){
  for(const k of [c.b.x0,c.b.x1])if(dx&&r.z>=c.b.z0&&r.z<=c.b.z1)cuts.push((k-r.x)/dx);
  for(const k of [c.b.z0,c.b.z1])if(dz&&r.x>=c.b.x0&&r.x<=c.b.x1)cuts.push((k-r.z)/dz);
 }
 if(dz)for(const k of [139,200,288])cuts.push((k-r.z)/dz);
 const edges=[...new Set(cuts.filter(v=>v>=0&&v<=1))].sort((a,b)=>a-b),parts=[];
 for(let i=1;i<edges.length;i++){
  const t=edges[i-1],s=edges[i],u=(t+s)*.5;
  const id=courtGalleryTheme(r.x+u*dx,r.z+u*dz,courts);
  const a=r.x+s*dx,b=r.z+s*dz,last=parts.at(-1);
  if(last?.id===id){last.a=a;last.b=b;}else parts.push({x:r.x+t*dx,z:r.z+t*dz,a,b,id});
 }
 // Tiny slivers at borders use the adjoining bay's finish.
 for(let i=0;i<parts.length&&parts.length>1;){
  const k=parts[i];if(Math.hypot(k.a-k.x,k.b-k.z)>1.30){i++;continue;}
  if(i){parts[i-1].a=k.a;parts[i-1].b=k.b;}else{parts[1].x=k.x;parts[1].z=k.z;}
  parts.splice(i,1);
 }
 return parts;
}
const circle=2*Math.PI;
function motif(name,p,x,y,r){
 p.save();p.translate(x,y);p.scale(r,r);
 const line=(points,close=false)=>{p.beginPath();for(const [i,[a,b]] of points.entries())p[i?'lineTo':'moveTo'](a,b);if(close)p.closePath();p.stroke();};
 if(name==='lotus'){
  for(const k of [-2,-1,0,1,2]){
   p.save();p.rotate(k*.57);p.beginPath();p.moveTo(0,.35);p.bezierCurveTo(-.39,-.07,-.24,-.58,0,-.96+Math.abs(k)*.11);p.bezierCurveTo(.29,-.58,.37,-.10,0,.35);p.fill();p.stroke();p.restore();
  }line([[-.65,.42],[0,.58],[.65,.42]]);
 }else if(name==='blossom'||name==='ribbon'){
  const petals=name==='blossom'?5:8;
  for(let i=0;i<petals;i++){p.save();p.rotate(i*circle/petals);p.beginPath();p.moveTo(0,0);p.bezierCurveTo(-.52,-.30,-.33,-.77,0,-.88);p.bezierCurveTo(.45,-1,.49,-.41,0,0);p.fill();p.stroke();p.restore();}
  p.beginPath();p.arc(0,0,.19,0,circle);p.fill();p.stroke();
 }else if(name==='bamboo'){
  for(const k of [-.64,0,.54]){
   line([[k-.13,.85],[k+.13,-.88]]);
   for(const v of [-.56,-.11,.34]){
    p.beginPath();p.moveTo(k,v);p.quadraticCurveTo(k+.25,v-.47,k+.47,v-.37);p.quadraticCurveTo(k+.32,v-.19,k,v);p.quadraticCurveTo(k-.23,v-.11,k-.40,v-.35);p.quadraticCurveTo(k-.19,v-.43,k,v);p.fill();p.stroke();
   }
  }
 }else if(name==='cloud'||name==='wave'){
  for(const j of [-.47,0,.47]){
   p.beginPath();p.moveTo(-.91,j+.06);p.bezierCurveTo(-.55,j+.09,-.42,j-.49,-.05,j-.24);p.bezierCurveTo(.24,j+.03,.46,j+.18,.88,j-.20);p.stroke();
   if(name==='cloud'){p.beginPath();p.moveTo(.35,j-.05);p.bezierCurveTo(.66,j-.60,.99,j-.43,.94,j-.10);p.bezierCurveTo(.85,j+.23,.53,j+.22,.54,j+.02);p.stroke();}
  }
 }else if(name==='weave'){
  for(const k of [-.48,0,.48])line([[-.90,k],[k,-.90],[.90,-k],[-k,.90]],true);
 }else{
  for(const k of [.81,.61,.41])line([[-k,-k*.68],[k,-k*.68],[k,k*.68],[-k,k*.68]],true);
  line([[0,-.32],[.36,0],[0,.32],[-.36,0]],true);
 }
 p.restore();
}
function spray(p,x,y,sx,sy,gold,leaf,accent){
 p.save();p.translate(x,y);p.scale(sx,sy);
 p.strokeStyle=gold;p.lineWidth=1.5;
 for(const sign of [-1,1]){
  p.beginPath();p.moveTo(-48,0);p.bezierCurveTo(-13,-sign*12,5,sign*38,36,sign*24);
  p.bezierCurveTo(55,sign*15,51,-sign*5,36,-sign*3);
  p.bezierCurveTo(24,-sign*2,27,sign*13,36,sign*12);p.stroke();
  for(let i=0;i<4;i++){
   const j=-31+i*15,v=sign*(i===0?7:i===1?10:i===2?18:24);
   p.beginPath();p.moveTo(j,v*.64);p.quadraticCurveTo(j-5,v+sign*16,j+3,v+sign*(18-i*2));
   p.quadraticCurveTo(j+11,v+sign*10,j,v*.64);p.fillStyle=i%3?leaf:accent;p.fill();p.stroke();
  }
 }
 p.restore();
}
function tile(colors,narrow,id){
 const [base,mid,accent,,gold,form]=colors,canvas=document.createElement('canvas'),W=384,H=narrow?96:256;
 canvas.width=W;canvas.height=H;
 const p=canvas.getContext('2d'),g=p.createLinearGradient(0,0,W,H);
 const variant=[...id].reduce((v,c)=>(v*33+c.charCodeAt(0))>>>0,2166136261);
 g.addColorStop(0,base);g.addColorStop(.52,mid);g.addColorStop(1,base);
 p.fillStyle=base;p.fillRect(0,0,W,H);
 for(const [pad,col,w] of [[4,gold,2.4],[9,mid,4],[15,accent,2.4],[21,gold,1.35]]){
  p.strokeStyle=col;p.lineWidth=w;p.strokeRect(pad,pad,W-pad*2,H-pad*2);
 }
 const f=narrow?26:39;p.beginPath();p.roundRect(f,f,W-2*f,H-2*f,narrow?12:32);p.fillStyle=g;p.fill();p.strokeStyle=gold;p.stroke();
 if(!narrow){
  p.save();p.translate(W*.5,H*.5);p.scale(1+(variant%3)*.10,1);
  p.beginPath();p.arc(0,0,63,0,circle);p.fillStyle=base;p.fill();p.lineWidth=2;p.stroke();
  p.beginPath();p.arc(0,0,56,0,circle);p.lineWidth=1;p.stroke();p.restore();
 }
 p.fillStyle=accent;p.strokeStyle=gold;p.lineWidth=narrow?.074:.039;
 motif(form,p,W/2,H/2,narrow?16:47);
 for(const s of [-1,1]){
  const companion=['blossom','bamboo','lotus','ribbon','wave','weave','cloud'][(variant>>>4)%7];
  spray(p,W*.5+s*(narrow?89:109),H*.5,s*(narrow?.84:1),narrow?.34:1.04,gold,mid,accent);
  p.fillStyle=accent;p.strokeStyle=gold;p.lineWidth=.066;
  motif(companion,p,W*.5+s*(narrow?119:119),H*.5,narrow?10:17);
  if(!narrow)for(const y of [63,H-63])motif('ribbon',p,W*.5+s*(119+variant%16),y,9);
 }
 for(let i=0;i<1700;i++){
  p.fillStyle=i%3?'#ebd1a616':'#221b1d16';p.fillRect(((i*97)%941)/941*W,((i*137)%1103)/1103*H,.75+(i%3)*.51,.85);
 }
 const t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t;
}
const curves={
 cloud:[[[0,.03],[-.22,-.29],[-.46,-.08],[-.37,.19],[-.20,.20],[-.19,.02]],[[0,.03],[.22,-.29],[.46,-.08],[.37,.19],[.20,.20],[.19,.02]]],
 bamboo:[[[0,-.42],[0,.42]],[[-.37,-.23],[0,-.07],[.36,.18]],[[-.35,.17],[0,.29],[.32,.42]]],
 weave:[[[-.48,0],[0,.36],[.48,0],[0,-.36],[-.48,0]],[[-.28,0],[0,.25],[.28,0],[0,-.25],[-.28,0]]],
 key:[[[-.47,-.32],[-.18,-.32],[-.18,.18],[-.35,.18],[-.35,-.10],[.35,-.10],[.35,.18],[.18,.18],[.18,-.32],[.47,-.32]],[[0,.04],[.12,.25],[0,.41],[-.12,.25],[0,.04]]],
 wave:[[[-.46,-.23],[-.29,-.19],[-.15,.18],[-.04,.28],[.08,.12],[.19,-.18],[.31,-.27],[.46,.01]],[[-.44,.12],[-.29,.17],[-.17,.40],[-.03,.39]]],
};
function relief(form){
 const paths=curves[form]||Array.from({length:form==='blossom'?5:form==='lotus'?3:4},(_,i)=>{
  const a=form==='lotus'?(i-1)*.84:i*circle/(form==='blossom'?5:4);
  return [[0,0],[-.13,.22],[0,.42],[.13,.22],[0,0]].map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]);
 });
 const vertices=[];
 function tube([x,y],[a,b],r){
  const l=Math.hypot(a-x,b-y),u=(y-b)/l,v=(a-x)/l;
  if(l<.001)return;
  const q=(j,X,Y)=>[X+u*r*Math.cos(j*circle/6),Y+v*r*Math.cos(j*circle/6),r*Math.sin(j*circle/6)];
  for(let i=0;i<6;i++)vertices.push(...q(i,x,y),...q(i+1,x,y),...q(i,a,b),...q(i+1,x,y),...q(i+1,a,b),...q(i,a,b));
 }
 for(const p of [[[-.49,-.43],[.49,-.43],[.49,.43],[-.49,.43],[-.49,-.43]],...paths])
   for(let i=1;i<p.length;i++)tube(p[i-1],p[i],.023);
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(vertices,3));g.computeVertexNormals();return g;
}
export function makeCourtGallery({box,block,surface,wood,finish}){
 const mats=new Map(),cuts=new Map();
 function style(id){
  if(mats.has(id))return mats.get(id);
  const c=palettes[id];if(!c)throw new Error('Undefined gallery finish: '+id);
  const t=tile(c,false,id),f=tile(c,true,id);
  const pigment=(color,map=wood,emissive='#513b29',power=.20)=>surface(color,map,.78,.035,{emissive,emissiveMap:map===wood?null:map,emissiveIntensity:power});
  if(!cuts.has(c[5]))cuts.set(c[5],relief(c[5]));
  const m={ceiling:pigment('#f4e3d0',t,'#d7c6b0',.33),fascia:pigment('#e9d8bd',f,'#cfbda3',.31),
   rib:pigment(c[1]),wood:pigment(c[3]),gold:pigment(c[4],null,'#725637',.30),relief:cuts.get(c[5])};
  finish.register('plain',[m.ceiling,m.fascia,m.rib,m.wood,m.gold]);mats.set(id,m);return m;
 }
 function segment(x,z,a,b,w,y,id,{bay=2.93,edges=true,drop=0}={}){
  const L=Math.hypot(a-x,b-z);if(L<.54||w<.39)return;
  const ang=Math.atan2(z-b,a-x),co=Math.cos(ang),si=Math.sin(ang),m=style(id);
  const at=(u,v)=>[x+co*u+si*v,z-si*u+co*v];
  const B=(u,h,v,l,t,d,mat)=>{const [cx,cz]=at(u,v);box(cx,y+h-drop,cz,l,t,d,mat,ang);};
  const n=Math.max(1,Math.ceil(L/bay)),step=L/n,depth=w*2;
  for(let k=0;k<n;k++){
   const u=(k+.5)*step;
   B(u,-.033,0,step-.07,.051,depth-.08,m.ceiling);
   if(k){B(k*step,-.117,0,.126,.184,depth+.065,m.rib);B(k*step,-.219,0,.073,.035,depth+.03,m.gold);}
   if(edges)for(const s of [-1,1]){
    const f=s*(w-.045);
    B(u,-.180,f,step-.06,.222,.09,m.fascia);
    B(u,-.074,f,step-.025,.052,.131,m.gold);
    B(u,-.306,f,step-.051,.046,.128,m.wood);
    B(u,-.120,f+s*.102,step-.052,.091,.128,m.wood);
    if(step>1.16){
     B(u,-.423,f,.116,.199,.208,m.rib);
     for(const q of [-1,1]){
      const [j,l]=at(u+q*Math.min(.44,step*.23),f);
      block(j,y-.433-drop,l,Math.min(.74,step*.4),.214,.70,m.gold,ang,m.relief);
     }
    }
   }
  }
 }
 function corner(x,z,r,arms,y,id){
  const m=style(id),s=r-.11;box(x,y-.033,z,s*2,.051,s*2,m.ceiling);
  const w=Math.min(r-.20,1.55);
  for(const [i,[dx,dz,angle]] of [[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries()){
   box(x+dx*w,y-.117,z+dz*w,w*2,.13,.117,m.rib,angle);
   if(!arms[i])box(x+dx*(r-.19),y-.20,z+dz*(r-.19),s*2,.19,.09,m.fascia,angle);
  }
 }
 return {segment,corner,style};
}
