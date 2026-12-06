import {BoxGeometry,CylinderGeometry,ExtrudeGeometry,Group,InstancedMesh,LatheGeometry,Mesh,Shape,Vector2} from 'three';
import {STONE_NOOK as nook,GARDEN_DRAW_CAP} from './side-garden-botany-v1.mjs';
const T=Math.PI*2;
const create=(g,m)=>new Mesh(g,m);
export function addStoneNook(scene,finish,desktop,stream,surface,stone,main){
 const bounds={x0:54.99,x1:64,z0:-56.25,z1:-52.15};
 let stand=null;
 function build(){
  const pale=surface('#c1bbab',stone,.91),cap=surface('#d0c8b7',stone,.84),trim=surface('#969081',stone,.94);
  const relief=surface('#a39b85',stone,.96),cut=surface('#7c796d',stone,.95),paving=surface('#b3ab8d',stone,.97);
  finish.register('stone',[pale,cap,trim,relief,cut,paving]);
  const whole=new Group();
  const mesh=(o,g,m,x,y,z,yaw=0)=>{
   const a=create(g,m);a.position.set(x,y,z);a.rotation.y=yaw;a.receiveShadow=desktop;o.add(a);return a;
  };
  const lathe=(rows,n)=>new LatheGeometry(rows.map(([r,y])=>new Vector2(r,y)),n);
  const foot=lathe([[.27,-.015],[.30,.007],[.30,.035],[.274,.053],[.267,.077],[.223,.080],[.204,.107],[.204,.149],[.173,.175],[.125,.249],[.116,.49],[.15,.539],[.209,.583],[.24,.592],[.248,.625]],20);
  const body=lathe([[.13,.584],[.45,.584],[.59,.608],[.645,.647],[.674,.671],[.674,.692],[.652,.705],[.647,.724],[.670,.741],[.670,.759],[.643,.78],[.624,.788],[0,.788]],48);
  const disk=new CylinderGeometry(.50,.52,.008,48);
  mesh(whole,foot,pale,nook.x,0,nook.z);
  mesh(whole,body,cap,nook.x,0,nook.z);
  mesh(whole,disk,pale,nook.x,.789,nook.z);
  const band=lathe([[.655,.711],[.652,.716],[.652,.720],[.659,.723]],48);
  mesh(whole,band,relief,nook.x,0,nook.z);
  const stoneSlab=new CylinderGeometry(1,1.02,.049,30);
  const pad=mesh(whole,stoneSlab,paving,nook.x,.014,nook.z,Math.PI/8);
  pad.scale.set(1.81,1,1.64);
  const step=new CylinderGeometry(.31,.335,.043,8);
  for(const [i,[x,z]] of nook.steps.entries()){
   const p=mesh(whole,step,i%3===0?trim:paving,x,.012,z,i*.17);
   p.scale.set(.84+i%2*.16,.79,1.35);
  }
  const base=lathe([[.214,-.010],[.274,.02],[.265,.046],[.227,.061],[.216,.094],[.180,.123],[.167,.197],[.154,.311],[.174,.346],[.191,.352],[.193,.382]],12);
  function plate(shape,depth,bevel=.025){
   const g=new ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:bevel,bevelThickness:bevel,curveSegments:12});
   g.translate(0,0,-depth/2);return g;
  }
  const back=new Shape();
  back.moveTo(-.241,0);back.lineTo(.241,0);back.lineTo(.221,.303);
  back.quadraticCurveTo(.198,.378,.15,.37);back.quadraticCurveTo(0,.468,-.15,.37);
  back.quadraticCurveTo(-.198,.378,-.221,.303);back.closePath();
  const backGeo=plate(back,.069,.023);
  const seat=new Shape();seat.moveTo(-.23,-.196);seat.lineTo(.23,-.196);seat.quadraticCurveTo(.264,-.181,.27,-.145);seat.lineTo(.27,.183);
  seat.quadraticCurveTo(0,.275,-.27,.183);seat.lineTo(-.27,-.145);seat.quadraticCurveTo(-.263,-.181,-.23,-.196);
  const seatGeo=plate(seat,.073,.022);seatGeo.rotateX(-Math.PI/2);
  const sliver=new BoxGeometry(1,1,1);
  function stroke(o,a,b,y,h,w,m){
   const [x,z]=a,[u,v]=b,d=Math.hypot(u-x,v-z);
   const p=mesh(o,sliver,m,(x+u)/2,y,(z+v)/2,Math.atan2(z-v,u-x));
   p.scale.set(d+.001,h,w);
  }
  const strokes=[];
  function tableRing(rad,width,y){
   for(let j=0;j<36;j++){
    const a=j/36*T,b=(j+1)/36*T;
    strokes.push([[nook.x+rad*Math.cos(a),nook.z+rad*Math.sin(a)],[nook.x+rad*Math.cos(b),nook.z+rad*Math.sin(b)],y,width]);
   }
  }
  tableRing(.544,.013,.7898);
  tableRing(.572,.008,.7900);
  tableRing(.176,.007,.7935);
  for(let i=0;i<8;i++){
   const a=i/8*T;
   const path=[];
   for(let j=0;j<=13;j++){
    const t=j/13,k=.133+.162*Math.sin(Math.PI*t),ang=a+(t-.5)*.61;
    path.push([nook.x+k*Math.cos(ang),nook.z+k*Math.sin(ang)]);
   }
   for(let j=1;j<path.length;j++)strokes.push([path[j-1],path[j],.7938,.010]);
  }
  for(const [x,z,y,w] of strokes)stroke(whole,x,z,y,.0028,w,cut);
  for(const c of nook.chairs){
   const chair=new Group();chair.position.set(c.x,0,c.z);
   // Front faces the tabletop, backrest faces outwards.
   chair.rotation.y=Math.atan2(-Math.cos(c.a),-Math.sin(c.a)); whole.add(chair);
   mesh(chair,base,trim,0,0,0);
   mesh(chair,seatGeo,cap,0,.419,.015);
   mesh(chair,backGeo,pale,0,.444,-.159);
   const med=new CylinderGeometry(.072,.075,.014,14);med.rotateX(Math.PI/2);
   mesh(chair,med,relief,0,.684,-.109);
   for(const side of [-1,1]){
    const flow=new BoxGeometry(.047,.14,.074);
    mesh(chair,flow,relief,side*.210,.493,-.160,0);
   }
  }
  // One streamed group; combine identical flat ornaments into one merged draw.
  const byMaterial=new Map();
  whole.updateMatrixWorld(true);
  for(const a of whole.children.filter(x=>x.isMesh&&x.geometry===sliver)){
   if(!byMaterial.has(a.material))byMaterial.set(a.material,[]);
   byMaterial.get(a.material).push(a);
  }
  for(const [mat,parts] of byMaterial){
   const batch=new InstancedMesh(sliver,mat,parts.length);
   for(const [i,p] of parts.entries()){batch.setMatrixAt(i,p.matrixWorld);p.removeFromParent();}
   batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();batch.receiveShadow=desktop;whole.add(batch);
  }
  finish.refresh();
  return whole;
 }
 stream.add(bounds,()=>{
  stand??=build();scene.add(stand);main.dataset.stoneNookActive='true';
  return ()=>{stand.removeFromParent();main.dataset.stoneNookActive='false';};
 },GARDEN_DRAW_CAP.tiles,60);
 main.dataset.stoneNook=JSON.stringify({table:1,pedestals:1,chairs:nook.chairs.length,x:nook.x,z:nook.z});
}
