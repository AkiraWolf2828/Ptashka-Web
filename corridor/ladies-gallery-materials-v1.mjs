import {CanvasTexture,SRGBColorSpace,BufferGeometry,Float32BufferAttribute} from 'three';
// The ceiling paintings are original, muted designs built from the
// visual vocabulary in the reference photos, not photos mapped overhead.
const ink='#38575b',jade='#527875',brass='#cfb286',cream='#e6d3ac',rose='#b77f6d',lapis='#495975';
function atlas(long=false,alt=false){
 const c=document.createElement('canvas'),S=long?768:512,H=long?256:512;c.width=S;c.height=H;
 const p=c.getContext('2d');p.fillStyle=alt?lapis:ink;p.fillRect(0,0,S,H);
 const rect=(pad,col,w=2)=>{p.strokeStyle=col;p.lineWidth=w;p.strokeRect(pad,pad,S-pad*2,H-pad*2);};
 for(const [a,b,w] of [[4,cream,3],[11,brass,5],[19,jade,10],[28,rose,4],[33,cream,1.8],[39,brass,2],[49,cream,1.2]])rect(a,b,w);
 function ellipse(x,y,u,v,c,l=0){
  p.beginPath();p.ellipse(x,y,u,v,0,0,Math.PI*2);p.fillStyle=c;p.fill();
  if(l){p.strokeStyle=brass;p.lineWidth=l;p.stroke();}
 }
 function petal(x,y,a,s,col){
  p.save();p.translate(x,y);p.rotate(a);
  p.beginPath();p.moveTo(0,0);p.bezierCurveTo(-s*.88,-s*.85,-s*.69,-s*1.72,0,-s*1.97);
  p.bezierCurveTo(s*.76,-s*1.67,s*.8,-s*.67,0,0);p.fillStyle=col;p.fill();p.lineWidth=1.5;p.strokeStyle=brass;p.stroke();
  p.beginPath();p.moveTo(0,-s*.4);p.quadraticCurveTo(s*.13,-s,s*.025,-s*1.65);p.strokeStyle=cream;p.lineWidth=1;p.stroke();p.restore();
 }
 function bloom(x,y,s){
  for(let k=0;k<8;k++)petal(x,y,k*Math.PI/4,s,[cream,jade,rose,jade][k%4]);
  for(let k=0;k<6;k++)petal(x,y,k*Math.PI/3+.15,s*.63,k%2?rose:brass);
  ellipse(x,y,s*.24,s*.24,brass,1.7);ellipse(x,y,s*.10,s*.10,cream);
 }
 function ornament(x,y,a,s=1){
  p.save();p.translate(x,y);p.rotate(a);p.scale(s,s);
  p.beginPath();p.moveTo(0,0);p.bezierCurveTo(58,-42,70,19,32,28);p.bezierCurveTo(5,35,3,7,21,6);
  p.strokeStyle=brass;p.lineWidth=3;p.stroke();
  petal(41,8,.95,13,jade);petal(55,4,2.4,10,rose);petal(23,23,2.2,10,cream);
  p.restore();
 }
 const panel=(a,b,w,h,r=23)=>{
  p.beginPath();p.roundRect(a,b,w,h,[r,r,r,r]);p.strokeStyle=cream;p.lineWidth=2;p.fillStyle=alt?'#576c7d':'#556e67';p.fill();p.stroke();
 };
 if(long){
  panel(88,56,S-176,H-112,42);
  ornament(136,128,-.18,1.7);ornament(S-136,128,Math.PI+.18,1.7);
  ornament(239,120,.72,.92);ornament(S-239,136,Math.PI+.72,.92);
  bloom(S/2,H/2,36);
  for(const x of [70,S-70])for(const y of [81,H-81])bloom(x,y,9.5);
 }else{
  panel(103,103,306,306,52);
  ellipse(256,256,102,102,alt?'#405971':'#427571',2.4);
  ellipse(256,256,91,91,alt?'#65737b':'#527672',1.8);
  bloom(256,256,42);
  for(let k=0;k<4;k++){
   const a=k*Math.PI/2;
   ornament(256+Math.cos(a+.78)*142,256+Math.sin(a+.78)*142,a+2.2,1.08);
   bloom(256+Math.cos(a)*161,256+Math.sin(a)*161,14.4);
  }
  for(const x of [75,437])for(const y of [75,437])bloom(x,y,12);
 }
 for(let j=0;j<11000;j++){
  const u=(Math.sin(j*51.41+4.2)*9754.012)%1,v=(Math.sin(j*13.8+9)*5347.58)%1;
  p.fillStyle=j%3?'#f3d9ae0c':'#213f3d16';p.fillRect(Math.abs(u)*S,Math.abs(v)*H,(j%4)*.52+.36,(j%3)*.65+.55);
 }
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return t;
}
function carving(){
 // A real openwork panel made of round moulding, linked petals and
 // open arches. Dimensional relief stays visible when seen from the side.
 const out=[];
 const quad=(p,q,r,s)=>out.push(...p,...q,...r,...r,...q,...s);
 const tube=(ax,ay,bx,by,r)=>{
  const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);if(d<.0005)return;
  const vx=-dy/d,vy=dx/d,N=5;
  const p=(i,x,y)=>{const a=i*2*Math.PI/N;return [x+vx*r*Math.cos(a),y+vy*r*Math.cos(a),r*Math.sin(a)];};
  for(let j=0;j<N;j++)quad(p(j,ax,ay),p(j+1,ax,ay),p(j,bx,by),p(j+1,bx,by));
 };
 const path=(p,r)=>{for(let j=1;j<p.length;j++)tube(...p[j-1],...p[j],r);};
 path([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);
 for(const side of [-1,1]){
  const list=[];
  for(let j=0;j<=12;j++){const v=j/12;list.push([side*(.04+v*.45),-.38+.58*Math.sin(Math.PI*v)]);}
  path(list,.015);
  for(const q of [-1,1]){
   const leaf=[];
   for(let j=0;j<=14;j++){
    const a=j/14*Math.PI*2;
    leaf.push([side*(.22+.118*Math.cos(a)),q*.14+.153*Math.sin(a)]);
   }
   path(leaf,.012);
  }
 }
 for(let j=0;j<4;j++){
  const a=j*Math.PI/2,rot=(x,y)=>([x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]);
  path([rot(0,0),rot(.058,.136),rot(0,.255),rot(-.058,.136),rot(0,0)],.014);
 }
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(out,3));g.computeVertexNormals();return g;
}
export function makeLadiesGalleryStyle({box,block,cyl,surface,wood,stone,boxG}){
 const head=atlas(true),a=atlas(),b=atlas(false,true);
 const glazed=[a,b].map(t=>surface('#eadcc4',t,.83,.03,{emissive:'#d6c6ab',emissiveMap:t,emissiveIntensity:.42}));
 const scroll=surface('#e9d8b8',head,.83,.05,{emissive:'#d6c69d',emissiveMap:head,emissiveIntensity:.34});
 const clay=surface('#9c6257',wood,.83,0,{emissive:'#442323',emissiveIntensity:.18});
 const sage=surface('#5c8174',wood,.85,0,{emissive:'#465f50',emissiveIntensity:.23});
 const teal=surface('#506d73',wood,.83,0,{emissive:'#3d535e',emissiveIntensity:.27});
 const milk=surface('#b7b7a3',stone,.90),carved=surface('#bf9d72',null,.79,.07,{emissive:'#765b3b',emissiveIntensity:.32});
 const inset=surface('#9f826b',wood,.86);
 const openwork=carving();
 function segment(x,z,a,b,w,ceiling=3.35,{trim=true,steps=true,blush=false}={}){
  const L=Math.hypot(a-x,b-z);if(L<2.1)return;
  const ang=Math.atan2(z-b,a-x),co=Math.cos(ang),si=Math.sin(ang);
  const at=(u,v)=>[x+co*u+si*v,z-si*u+co*v];
  const B=(u,y,v,ww,h,d,m)=>{const [cx,cz]=at(u,v);box(cx,y,cz,ww,h,d,m,ang);};
  const n=Math.max(1,Math.ceil(L/2.83)),step=L/n,depth=w*2;
  for(let k=0;k<n;k++){
   const u=(k+.5)*step;
   B(u,ceiling-.032,0,step-.062,.053,depth-.08,glazed[k%2]);
   B(k*step+.046,ceiling-.13,0,.146,.212,depth+.12,teal);
   B(k*step+.046,ceiling-.237,0,.093,.037,depth+.10,carved);
   for(const s of [-1,1]){
    const f=s*(w-.094),space=Math.min(.59,(step-.35)*.27);
    B(u,ceiling-.20,f,step-.17,.225,.070,scroll);
    for(const q of [-1,1]){
     B(u+q*(step*.5-.176),ceiling-.36,f,.103,.38,.20,sage);
     B(u+q*(step*.5-.176),ceiling-.503,f,.168,.085,.23,carved);
    }
    if(trim)for(const d of [-1,0,1]){
     const [j,l]=at(u+d*space,f);
     block(j,ceiling-.495,l,space*.89,.158,.52,carved,ang,openwork);
    }
   }
  }
  for(const s of [-1,1]){
   const p=s*(w+.006);
   B(L/2,ceiling-.087,p,L-.08,.075,.103,carved);
   B(L/2,ceiling-.340,p,L-.10,.076,.112,blush?clay:teal);
   if(trim)B(L/2,ceiling-.598,p,L-.16,.053,.088,inset);
  }
 }
 function column(x,z,h=3.38,tinted=false){
  box(x,.133,z,.39,.244,.39,milk);
  cyl(x,(h+.24)*.5,z,.124,h-.24,tinted?sage:clay);
  box(x,h-.16,z,.31,.167,.35,teal);
  box(x,h-.035,z,.39,.085,.42,carved);
 }
 function corner(x,z,r,arms,ceiling=3.35){
  const reach=Math.min(r-.21,1.56),length=2*reach;
  box(x,ceiling-.032,z,length,.053,length,glazed[0]);
  for(const [i,[dx,dz,angle]] of [[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries()){
   box(x+dx*reach,ceiling-.084,z+dz*reach,length+.07,.08,.105,carved,angle);
   if(!arms[i]){
    box(x+dx*(r-.22),ceiling-.18,z+dz*(r-.22),2*r-.43,.22,.11,scroll,angle);
    for(const k of [-1,0,1]){
     block(x+dx*(r-.25)+dz*k*.67,ceiling-.37,z+dz*(r-.25)-dx*k*.67,.61,.151,.48,carved,angle,openwork);
    }
   }
  }
 }
 return {segment,column,corner,finish:{stone:[milk],red:[clay],carved:[carved,inset],teal:[sage,teal],decoration:[...glazed,scroll]}};
}
