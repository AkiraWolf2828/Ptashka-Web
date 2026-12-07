import {CanvasTexture,RepeatWrapping,SRGBColorSpace} from 'three';

function sheet(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 draw(c.getContext('2d'));
 const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.anisotropy=4;return t;
}
const frac=a=>a-Math.floor(a), rand=(i,s=0)=>frac(Math.sin(i*81.191+s*19.89)*19872.534);
export function createArtCourtMaterials(surface){
 // One mipmapped ten-channel atlas suggests rounded glazed tiles rather
 // than thousands of thin parts fighting over the same roof surface.
 const ceramic=sheet(640,384,c=>{
  for(let col=0;col<10;col++){
   const x=col*64,offset=Math.round((rand(col)-.5)*15);
   const p=c.createLinearGradient(x,0,x+64,0);
   for(const [a,t] of [[0,36],[.10,43],[.37,63],[.53,79],[.68,65],[.87,43],[1,35]]){
    const v=t+offset;p.addColorStop(a,`rgb(${v},${v+9},${v+14})`);
   }
   c.fillStyle=p;c.fillRect(x,0,64,384);
   for(let row=-1;row<=7;row++){
    const y=row*64+(col%2)*5;
    c.fillStyle='#141e245b';c.fillRect(x,y,64,2);
    c.fillStyle='#9aa5a024';c.fillRect(x,y+3,64,2);
    c.fillStyle='#090e121f';c.fillRect(x,y+6,64,5);
   }
  }
  for(let n=0;n<9000;n++){
   c.fillStyle=n%4?'#aab3ae13':'#08121918';
   c.fillRect(rand(n,1)*640,rand(n,2)*384,rand(n,3)*2+.35,1.3);
  }
 });
 const imperialCeramic=sheet(640,384,c=>{
  c.drawImage(ceramic.image,0,0);
  c.globalCompositeOperation='color';
  c.fillStyle='#be843c';c.fillRect(0,0,640,384);
  c.globalCompositeOperation='screen';
  c.fillStyle='#9e682730';c.fillRect(0,0,640,384);
 });
 const lattice=sheet(320,416,c=>{
  const g=c.createLinearGradient(0,0,320,416);
  g.addColorStop(0,'#a4aaa8');g.addColorStop(.52,'#d1c9b8');g.addColorStop(1,'#858983');
  c.fillStyle=g;c.fillRect(0,0,320,416);
  for(let i=0;i<4200;i++){c.fillStyle=i%2?'#ffffff19':'#302a2520';c.fillRect(rand(i,5)*320,rand(i,8)*416,.5+rand(i)*1.5,2);}
  c.strokeStyle='#48332b';c.lineWidth=12;c.strokeRect(17,17,286,382);
  const line=(a,b,u,v)=>{
   c.strokeStyle='#382a27';c.lineWidth=7;c.beginPath();c.moveTo(a,b);c.lineTo(u,v);c.stroke();
   c.strokeStyle='#986c4e';c.lineWidth=1.6;c.beginPath();c.moveTo(a+1,b+1);c.lineTo(u+1,v+1);c.stroke();
  };
  for(let x=45;x<290;x+=33)line(x,20,x,396);
  for(let y=52;y<385;y+=52)line(16,y,304,y);
  c.strokeStyle='#493129';c.lineWidth=6;c.beginPath();
  c.moveTo(160,134);c.lineTo(225,208);c.lineTo(160,282);c.lineTo(95,208);c.closePath();c.stroke();
 });
 const slate=sheet(384,384,c=>{
  c.fillStyle='#7d8587';c.fillRect(0,0,384,384);
  for(let j=0;j<20;j++){
   const x=rand(j,11)*384,z=rand(j,12)*384,r=24+rand(j,13)*54;
   for(const i of [-384,0,384])for(const k of [-384,0,384]){
    const g=c.createRadialGradient(x+i,z+k,0,x+i,z+k,r);
    g.addColorStop(0,j%2?'#b4b5aa4a':'#44515946');g.addColorStop(1,'#88908a00');
    c.fillStyle=g;c.fillRect(x+i-r,z+k-r,r*2,r*2);
   }
  }
  for(let j=0;j<7000;j++){
   c.fillStyle=j%3?'#3e4a4b22':'#dbdbd329';c.fillRect(rand(j,14)*384,rand(j,15)*384,.4+rand(j,16)*2,1.6);
  }
 });
 return {
  roof:surface('#c5d0d5',ceramic,.68,.095),
  royal:{roof:surface('#f0d496',imperialCeramic,.65,.105),ridge:surface('#987442',null,.72,.09)},
  ridge:surface('#394449',null,.70,.08),
  window:surface('#e3d3c4',lattice,.86,0,{emissive:'#5c5246',emissiveIntensity:.13}),
  slabs:surface('#aab7bf',slate,.75,.05),
 };
}

// In the courtyard and the gallery toward Shin Hye, the tiled slope is a
// single swept piece. Its profile and cap stay aligned at both ends.
export function artCourtRoof(draw,box,cyl,m,wood,x,z,w,d,y,rise,options={}){
 const v=[],uv=[],ii=[],lip=[],li=[],lu=[],half=d*.5+.64,n=16,k=12;
 const p=(u,t,drop=0)=>{
  const q=Math.abs(t),halfWidth=w*.5+.57-.29*(1-q);
  const height=y+rise*((1-q)**1.37*.81+(1-q)*.19)+.30*q**4*Math.abs(u)**10-drop;
  return [x+halfWidth*u,height,z+half*t];
 };
 for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){
  const t=2*i/n-1,u=2*j/k-1,a=p(u,t);v.push(...a);uv.push((a[0]-x)/2.25,(a[2]-z)/1.92);
  if(i&&j){const q=i*(k+1)+j;ii.push(q-k-2,q-1,q-k-1,q-k-1,q-1,q);}
 }
 draw(v,ii,m.roof,uv,true);
 const underside=v.map((value,i)=>i%3===1?value-.19:value),reverse=[];
 for(let i=0;i<ii.length;i+=3)reverse.push(ii[i],ii[i+2],ii[i+1]);
 draw(underside,reverse,wood,uv);

 const edges=[Array.from({length:k+1},(_,i)=>[-1+2*i/k,-1]),
  Array.from({length:k+1},(_,i)=>[1-2*i/k,1]),
  Array.from({length:n+1},(_,i)=>[1,-1+2*i/n]),
  Array.from({length:n+1},(_,i)=>[-1,1-2*i/n])];
 for(const edge of edges)for(let i=1;i<edge.length;i++){
  const start=lip.length/3,[a,b]=edge[i-1],[u,t]=edge[i];
  for(const z of [p(a,b),p(u,t),p(a,b,.19),p(u,t,.19)]){lip.push(...z);lu.push((z[0]+z[2])*.27,z[1]*.6);}
  li.push(start,start+2,start+1,start+1,start+2,start+3,start,start+1,start+2,start+1,start+3,start+2);
 }
 draw(lip,li,wood,lu);
 if(options.gable)for(const side of [-1,1]){
  let gp=[],indices=[],uv=[];
  const X=x+side*(w*.5-.045),edge=d*.5-.035;
  for(let j=0;j<=n;j++){
   const t=(2*j/n-1)*edge/half,Z=z+t*half,H=p(side,t,.168)[1],i=2*j;
   gp.push(X,y-.19,Z,X,H,Z);uv.push(Z*.56,y*.64,Z*.56,H*.64);
   if(j)indices.push(...(side<0?[i-2,i-1,i,i,i-1,i+1]:[i-2,i,i-1,i,i+1,i-1]));
  }
  draw(gp,indices,options.gable,uv,true);
 }
 box(x,y+rise+.092,z,w+.70,.16,.22,m.ridge);
 for(const side of [-1,1]){
  const h=y+rise+.15,u=x+side*(w*.5+.24);
  cyl(u,h,z,.112,.12,m.ridge);
  const n=Math.max(9,Math.min(190,Math.ceil((w+1.04)/(w>24?.46:.28))));
  for(let i=0;i<n;i++){
   const [px,py,pz]=p((i+.5)*2/n-1,side);
   box(px,py-.025,pz,.080,.069,.075,m.ridge);
  }
 }
}
