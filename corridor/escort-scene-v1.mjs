import {CanvasTexture,Color,DoubleSide,Group,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace} from 'three';
import {ESCORT_STEPS,escortLength,escortPoint,escortProject,escortLead,escortStops,acceptEscortLine,readEscort,spawnEscort} from './escort-route-v1.mjs';
const artURL='story/min-min-reference.webp';
// Shapes are atlas clipping paths in the original illustration's coordinate
// system, not a resculpt or a redrawing of the approved character.
const views=[
 {b:[52,8,207,519],p:'M104 47Q99 36 109 23Q126 4 144 15Q158 17 161 36L159 57L152 65L147 77L160 87L175 97L180 122L185 153L190 185L193 211L186 229L181 225L186 273L184 297L191 337L197 390L204 462L194 475L174 478L157 482L158 493L169 503L171 509L160 517L119 517L99 518L90 514L91 499L90 478L74 478L54 472L59 448L67 407L74 351L81 305L85 277L91 234L79 217L72 202L73 173L80 140L84 115L92 98L107 89L115 80L116 69Q103 70 103 60L98 53Z'},
 {b:[262,4,414,519],p:'M308 47Q307 28 318 17Q336 4 352 10Q363 15 368 31L366 47L368 58L355 63L350 75L362 87L374 99L381 135L384 153L394 182L397 208L390 223L393 250L393 291L393 332L400 388L403 414L412 470L397 478L380 485L365 486L366 497L380 503L382 511L373 516L318 515L300 513L298 505L302 484L283 480L265 473L274 432L278 393L283 354L287 323L292 294L293 267L300 231L296 202L289 178L289 151L292 123L296 100L309 89L321 78L323 65Q310 68 309 60L304 52Z'}
];
function guideArt(scene){
 const dummy=new CanvasTexture(Object.assign(document.createElement('canvas'),{width:2,height:2}));
 const mats=views.map(()=>new MeshBasicMaterial({map:dummy,alphaTest:.40,side:DoubleSide,toneMapped:true,color:'#e4cbb0'}));
 const root=new Group();root.name='Минь Минь';
 const figure=new Mesh(new PlaneGeometry(.503,1.63),mats[0]);figure.position.y=.80;root.add(figure);
 root.visible=false;scene.add(root);
 const light=new Color('#e7cdb5');
 let available=false;
 const img=new Image();
 img.onload=()=>{
  for(const [i,{b,p}] of views.entries()){
   const [x0,y0,x1,y1]=b,w=x1-x0,h=y1-y0,c=document.createElement('canvas');
   c.width=w*2;c.height=h*2;
   const g=c.getContext('2d');g.scale(2,2);g.translate(-x0,-y0);
   g.clip(new Path2D(p));g.drawImage(img,0,0,800,533);
   const tex=new CanvasTexture(c);tex.colorSpace=SRGBColorSpace;tex.anisotropy=4;
   mats[i].map=tex;mats[i].needsUpdate=true;
  }
  dummy.dispose();available=true;
 };
 img.src=artURL;
 return {root,figure,mats,light,loaded:()=>available};
}
export function attachEscort({scene,main,state,preview,terrain,save,stop,light,room}){
 const panel=document.querySelector('#story-escort'),title=document.querySelector('#story-title'),caption=document.querySelector('#story-line'),
  reply=document.querySelector('#story-reply'),next=document.querySelector('#story-next'),toggle=document.querySelector('#story-toggle'),
  task=document.querySelector('#story-task'),distance=document.querySelector('#story-distance');
 const initial=readEscort(state)||spawnEscort(),art=initial.done?null:guideArt(scene);
 let row=initial,autowalk=false,talking=row.waiting,last='',side=0,lastPaint=-200;
 const close=()=>Boolean(document.querySelector('dialog[open]'))||Boolean(window.PTPalaceMap?.isOpen);
 const snapshot=()=>({...row});
 const paint=(x,z,t,force=false)=>{
  if(t-lastPaint<100&&!force)return;lastPaint=t;
  const line=ESCORT_STEPS[row.next],p=escortPoint(row.s);
  const d=Math.hypot(x-p.x,z-p.z);const signature=[row.next,row.waiting,row.done,autowalk,talking,close()].join(':');
  main.dataset.escortStage=row.done?'arrived':row.waiting?'dialogue':'walking';
  main.dataset.escortStop=String(row.next);main.dataset.escortDistance=d.toFixed(2);main.dataset.escortLead=row.s.toFixed(1);
  if(signature!==last){
   last=signature;
   panel.hidden=row.done||close();
   panel.dataset.mode=row.waiting&&talking?'dialogue':'walk';
   title.textContent=line.title;caption.textContent=line.line;
   reply.textContent=line.reply||'';reply.hidden=!line.reply;
   next.textContent=line.action;
   toggle.textContent=autowalk?'Идти самой':'Идти вместе';
   task.textContent='Следуй за Минь Минь';
   panel.setAttribute('aria-label',row.waiting&&talking?'Разговор с Минь Минь':'Дорога к покоям');
  }
  distance.textContent=d>7?'Минь Минь ждёт в галерее'+(d>15?' · '+Math.round(d)+' м':''):d>3?'Минь Минь впереди':'Минь Минь рядом';
 };
 function advance(){
  if(!row.waiting||row.done)return;
  row=acceptEscortLine(row);talking=false;
  if(row.done){autowalk=false;stop();if(art)art.root.visible=false;room?.();}
  else if(row.next===1){autowalk=true;stop();}
  paint(lastX,lastZ,lastPaint,true);save();
 }
 let lastX=0,lastZ=7.64;
 next.onclick=advance;
 toggle.onclick=()=>{if(!row.done){autowalk=!autowalk;stop();paint(lastX,lastZ,lastPaint,true);}};
 return {
  active:()=>!row.done,
  preview,
  snapshot,
  canEnter:()=>row.done,
  manual(){if(!autowalk)return;autowalk=false;paint(lastX,lastZ,lastPaint,true);},
  intent(x,z){
   if(row.done||!autowalk||row.waiting||close())return null;
   const target=escortStops[row.next],p=escortProject(x,z,row.s-12,Math.min(target,row.s+3.1));
   if(p.distance>8.5){autowalk=false;paint(x,z,lastPaint,true);return null;}
   const q=escortPoint(Math.min(target,p.s+.47,row.s+.36));
   // Touch and keyboard share the same normal door/collision integrator.
   return {x:q.x,z:q.z,pace:Math.min(4.65/Math.max(.35,Math.hypot(q.x-x,q.z-z)),8),yaw:q.yaw};
  },
  tick(x,z,cam,dt,t){
   lastX=x;lastZ=z;
   if(row.done){paint(x,z,t);return;}
   if(!close()){
    const moving=!row.waiting;
    const updated=escortLead(row,x,z,dt);
    if(updated.waiting&&!row.waiting){stop();talking=true;row=updated;save();}
    else row=updated;
    const p=escortPoint(row.s),d=Math.hypot(x-p.x,z-p.z);
    const start=row.next===0,dialogue=row.waiting;
    const back=!dialogue&&!start&&(x-p.x)*(-Math.sin(p.yaw))+(z-p.z)*(-Math.cos(p.yaw))<0;
    if(art.loaded()){
     const fx=start?-0.13:dialogue?Math.cos(p.yaw)*.48:0;
     const fz=start?-2.35:dialogue?-Math.sin(p.yaw)*.48:0;
     if(back!==Boolean(side)){side=Number(back);art.figure.material=art.mats[side];}
     art.root.rotation.y=cam.rotation.y;
     art.root.position.set(p.x+fx,terrain(p.x,p.z,false)+(moving&&!dialogue?.007*Math.sin(row.s*9):0),p.z+fz);
     const palette=light?.(p.x,p.z);if(palette)art.figure.material.color.setRGB(palette[0],palette[1],palette[2]);
     // When the player gets too close, leave the dialogue portrait rather
     // than upscaling a billboard across the camera at the doorway.
     art.root.visible=d<27&&Math.hypot(x-p.x-fx,z-p.z-fz)>1.05;
    }
   }
   paint(x,z,t);
  }
 };
}
