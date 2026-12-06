import {CanvasTexture,Color,DoubleSide,Group,Mesh,MeshBasicMaterial,PlaneGeometry,SRGBColorSpace} from 'three';
import {escortVista,wrapEscortAngle} from './escort-sights-v1.mjs';
import {FAN_LAYOUT,MIN_MIN_FAN_COUNT,bindMinMinFan} from './escort-fan-v1.mjs';
import {eveningEscort} from './escort-route-v1.mjs';
import {createEscortGait,makeEscortBoots} from './escort-gait-v1.mjs';
const artURL='story/min-min-reference.webp';
// Fine atlas outlines follow the actual studio-image boundary in both views.
// Spare hue around the figure is not part of the silhouette; the reference stays intact.
const views=[
 {b:[52,8,207,519],p:'M133.5 11L127 11L117 15L111 23L109.5 27.5L106.5 31.5L107.5 46.5L100.5 46.5L101 48.5L108 49L104 55.5L104.5 63L109.5 67.5L118 67.5L119.5 69.5L119.5 74L118 74.5L116.5 73.5L114.5 74.5L114 77.5L113 77L112 81.5L110 83L109 87L94.5 94.5L87.5 100.5L87.5 103L85 105L85.5 108L83.5 110.5L80 120.5L80 123.5L81.5 119L83 121L82.5 140L79.5 141.5L74.5 154L73.5 173.5L74.5 174L74 184Q74.2 191 80.5 198Q87 207 98.6 214.1L97.2 218L95.8 222L92.5 235L92.5 238.5L94 239.5L92.5 245L94 246L93 255L94.5 259.5L89.5 277.5L81.5 282.5L84.5 286L83.5 309L75 343.5L75 352L74 353L72.5 366.5L69.5 378L70 385.5L68 388L63 412.5L63.5 425L61 428.5L59.5 443.5L57 455.5L55 456.5L55 466L59 468L66 469L69 475.5L86 476.5L87.5 478.5L90 479.5L90 483L94 486L93.5 513L97 516L102.5 517L122.5 517L126.5 515.5L143.5 515.5L144.5 513.5L162 514L168.5 513L169 507L167.5 502L164.5 499L160.5 498L153 491L151.5 487L149.5 485L152.5 479.5L161.5 478.5L164.5 473L191.5 473L193.5 472L194 466L200.5 465L202.5 463.5L193 362L192 361.5L189 320L185 291L185 285L188 283L183.5 260.5L182 247.5L177 227.5L177.5 225L182 224.5L185 220.5L188 212L188 208L191 202L191 196.5L189 191.5L189 188L190.5 185L190.5 178.5L187 174L188 164L184 157.5L183.5 150L173.5 129L173.5 122L172.5 117.5L170.5 114.5L168 101.5L143.5 84L139.5 78.5L139.5 76L142 75L149.5 66L154 62.5L154.5 59.5L155.5 59.5L156.5 49L159 46L159 34L158 33.5L158 30.5L155.5 26.5L155 23L147 15L144 13Z'},
 {b:[262,4,414,519],p:'M335.5 8L325 11L317 17.5L312 29L312.5 41L313.5 43L305 44L305.5 46.5L310.5 45.5L313.5 46L310.5 50L310.5 57.5L312.5 61L316.5 64L320 65L322.5 64L325.5 67.5L325 69L322.5 70.5L323.5 71.5L323 73L319.5 75L317.5 83L311 90.5L309 91L304.5 96L300.5 103L299.5 103L300 100.5L298 103.5L297.5 106L294 110.5L293.5 121.5L291.5 127L293 140L289.5 157L289.5 164.5L291 168L291 179L298 191L302.5 196.5L305 214L304 216.5L303.5 227.5L301.5 228.5L299.5 237L292.5 286.5L295.5 288.5L296.5 294.5L291 316L290 328L288.5 332.5L288 340.5L287 341L286 354.5L284.5 358.5L276.5 413L274.5 418.5L273 433L268.5 456L268.5 461.5L267.5 463.5L268.5 465.5L267 466.5L279 470.5L279 475L280 476L290 477.5L292 479L299.5 479.5L299.5 483L302.5 486.5L300.5 496L300.5 510.5L301.5 511.5L317 512.5L318 513.5L327 514.5L354 515L356.5 513L374.5 511L382 511.5L383 509.5L379.5 509L380 504L378 499L376 497L368 496L365 494.5L358 487.5L357.5 485L360 481L379.5 481.5L380.5 480.5L380.5 477L382 476L392 474.5L392.5 472L395 470.5L402.5 470.5L408 469L408.5 457L410.5 455.5L410.5 450L406.5 420.5L399 331.5L393 292L393 287.5L395 286L392 261L391 260.5L391 255.5L384.5 224.5L388 222L390.5 212.5L394.5 204L394.5 198.5L393 193.5L394.5 180L393 176.5L389.5 173.5L389.5 168L391.5 164.5L391.5 159.5L383.5 143.5L382.5 139.5L381 138L381 127.5L377 116L377 111L376 110L375.5 105L372.5 98L365 90.5L354.5 87L346.5 78L346.5 76.5L347.5 75.5L348.5 76L349.5 71.5L359.5 72L360.5 71L360.5 67.5L364 61.5L364 58L366.5 56L365.5 52.5L365.5 45L367 44L366 43L367 38L364.5 39L365.5 32.5L366.5 31.5L366.5 25.5L365.5 23L359.5 16L346.5 9.5L341.5 8Z'}
];
function guideArt(scene){
 const dummy=new CanvasTexture(Object.assign(document.createElement('canvas'),{width:2,height:2}));
 const mats=views.map(()=>new MeshBasicMaterial({map:dummy,alphaTest:.40,side:DoubleSide,toneMapped:true,color:'#e4cbb0'}));
 const root=new Group();root.name='Минь Минь';
 const figure=new Mesh(new PlaneGeometry(.503,1.63,6,16),mats[0]);figure.position.y=.80;figure.renderOrder=2;root.add(figure);
 root.visible=false;scene.add(root);
 const fan=bindMinMinFan(figure,()=>{
  const {w,h,pad}=FAN_LAYOUT;figure.scale.x=1.63*(w-2*pad)/(.503*(h-2*pad));
 });
 const boots=makeEscortBoots(root),gait=createEscortGait();
 const light=new Color('#e7cdb5');
 let available=false;
 const img=new Image();
 img.onload=()=>{
  for(const [i,{b,p}] of views.entries()){
   const [x0,y0,x1,y1]=b,w=x1-x0,h=y1-y0,c=document.createElement('canvas');
   c.width=w*2;c.height=h*2;
   const g=c.getContext('2d');g.scale(2,2);g.translate(-x0,-y0);
   const outline=new Path2D(p);
   if(i===0)outline.addPath(new Path2D('M106 159.5Q107.5 161 107.7 164.5Q107.8 166.2 110 167.5L111.8 173L111.7 175.5L107.4 174.4L105.2 172.8L104.5 167Z'));
   g.clip(outline,'evenodd');g.drawImage(img,0,0,800,533);
   // Clear the half-pixel of colour mixed with the paper in the reference.
   g.globalCompositeOperation='destination-out';g.lineJoin='round';g.lineWidth=.92;g.stroke(outline);
   const tex=new CanvasTexture(c);tex.colorSpace=SRGBColorSpace;tex.anisotropy=4;
   mats[i].map=tex;mats[i].needsUpdate=true;
  }
  dummy.dispose();available=true;
 };
 img.src=artURL;
 return {root,figure,mats,fan,boots,gait,light,loaded:()=>available||fan.ready()};
}
export function attachEscort({scene,main,state,preview,terrain,save,stop,light,room,
 route=eveningEscort,lookAt=escortVista,kind='evening',resumeAutomatic=false,routeRevision=0,startOffset=[-.13,-2.35],pathLabel='Дорога к покоям'}){
 const {steps,escortPoint,escortProject,escortHeading,escortLead,escortStops,acceptEscortLine,readEscort,spawnEscort}=route;
 main.dataset.escortKind=kind;
 const panel=document.querySelector('#story-escort'),title=document.querySelector('#story-title'),caption=document.querySelector('#story-line'),
  reply=document.querySelector('#story-reply'),next=document.querySelector('#story-next'),toggle=document.querySelector('#story-toggle'),
  task=document.querySelector('#story-task'),distance=document.querySelector('#story-distance'),
  aside=document.querySelector('#story-aside'),asideLine=document.querySelector('#story-aside-line');
 const initial=readEscort(state)||spawnEscort(),art=initial.done?null:guideArt(scene);
 let row=initial,autowalk=!initial.done&&resumeAutomatic,talking=row.waiting,last='',side=0,lastPaint=-200,actorYaw=null,asideUntil=0;
 const vistas=new Set(initial.vistas??[]);
 const close=()=>Boolean(document.querySelector('dialog[open]'))||Boolean(window.PTPalaceMap?.isOpen);
 const snapshot=()=>({...row,vistas:[...vistas],...(routeRevision?{routeRevision,auto:autowalk}:{})});
 const paint=(x,z,t,force=false)=>{
  if(t-lastPaint<100&&!force)return;lastPaint=t;
  const line=steps[row.next],p=escortPoint(row.s);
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
   panel.setAttribute('aria-label',row.waiting&&talking?'Разговор с Минь Минь':pathLabel);
  }
  aside.hidden=row.done||row.waiting||close()||t>=asideUntil;
  distance.textContent=d>7?(kind==='morning'?'Минь Минь ждёт на дорожке':'Минь Минь ждёт в галерее')+(d>15?' · '+Math.round(d)+' м':''):d>3?'Минь Минь впереди':'Минь Минь рядом';
 };
 function advance(){
  if(!row.waiting||row.done)return;
  row=acceptEscortLine(row);talking=false;
  if(row.done){autowalk=false;stop();if(art)art.root.visible=false;room?.();}
  else if(row.next===1){autowalk=true;stop();}
  paint(lastX,lastZ,lastPaint,true);save();
 }
 let {x:lastX,z:lastZ}=escortPoint(0);
 next.onclick=advance;
 toggle.onclick=()=>{if(!row.done){autowalk=!autowalk;stop();paint(lastX,lastZ,lastPaint,true);if(routeRevision)save();}};
 return {
  active:()=>!row.done,
  preview,
  snapshot,
  canEnter:()=>row.done,
  manual(){if(!autowalk)return;autowalk=false;paint(lastX,lastZ,lastPaint,true);if(routeRevision)save();},
  intent(x,z){
   if(row.done||!autowalk||row.waiting||close())return null;
   const target=escortStops[row.next],p=escortProject(x,z,row.s-12,Math.min(target,row.s+3.1));
   if(p.distance>8.5){autowalk=false;paint(x,z,lastPaint,true);return null;}
   const q=escortPoint(Math.min(target,p.s+.47,row.s+.36));
   // Touch and keyboard share the same normal door/collision integrator.
   const heading=escortHeading(p.s),guide=escortPoint(row.s);
   const targetYaw=Math.atan2(x-guide.x,z-guide.z),d=Math.hypot(x-guide.x,z-guide.z);
   // Follow the attendant with a bit of anticipation towards the next turn.
   // Where a sight is visible, allow a brief head turn while she's still in frame.
   const following=d>1.15?heading+wrapEscortAngle(targetYaw-heading)*.81:heading;
   const vista=lookAt(p.s,x,z,following);
   return {x:q.x,z:q.z,pace:Math.min(4.65/Math.max(.35,Math.hypot(q.x-x,q.z-z)),8),
    yaw:vista?.focus??following,pitch:-.025+(vista?vista.weight*(vista.pitch+.025):0)};
  },
  tick(x,z,cam,dt,t){
   lastX=x;lastZ=z;
   if(row.done){paint(x,z,t);return;}
   if(!close()){
    const lastS=row.s;
    const updated=escortLead(row,x,z,dt);
    if(updated.waiting&&!row.waiting){stop();talking=true;row=updated;save();}
    else row=updated;
    const p=escortPoint(row.s),d=Math.hypot(x-p.x,z-p.z);
    if(!row.waiting){
     const at=escortProject(x,z,row.s-11,row.s+3);
     const vista=at.distance<4.2&&lookAt(at.s,x,z,escortHeading(at.s));
     if(vista&&vista.weight>.36&&!vistas.has(vista.id)&&(autowalk||Math.abs(wrapEscortAngle(vista.yaw-cam.rotation.y))<.75)){
      vistas.add(vista.id);asideUntil=t+6600;asideLine.textContent=vista.line;main.dataset.escortVista=vista.id;
     }
    }
    const start=row.next===0,dialogue=row.waiting;
    const back=!dialogue&&!start&&(x-p.x)*(-Math.sin(p.yaw))+(z-p.z)*(-Math.cos(p.yaw))<0;
    if(art.loaded()){
     const fx=start?startOffset[0]:dialogue?Math.cos(p.yaw)*.48:0;
     const fz=start?startOffset[1]:dialogue?-Math.sin(p.yaw)*.48:0;
     const wx=p.x+fx,wz=p.z+fz,viewYaw=Math.atan2(wx-x,wz-z);
     const floor=terrain(p.x,p.z,false),palette=light?.(p.x,p.z),walkYaw=escortHeading(row.s);
     const gait=art.gait.tick(Math.max(0,row.s-lastS),dt,!start&&!dialogue&&art.fan.ready());
     if(art.fan.ready()){
      const aim=start?(kind==='morning'?viewYaw:Math.PI):dialogue?p.yaw+Math.PI:escortHeading(row.s);
      actorYaw??=aim;
      const delta=Math.atan2(Math.sin(aim-actorYaw),Math.cos(aim-actorYaw));
      actorYaw+=delta*(1-Math.exp(-dt*5.2));
      const f=art.fan.frame(actorYaw,viewYaw,Math.hypot(x-wx,z-wz),gait);
      main.dataset.escortArt='directional';
      main.dataset.escortArtFrame=String(f.frame);
      main.dataset.escortArtDetail=f.detail?'close':'base';
      main.dataset.escortArtTexels=String(f.texelHeight);
      main.dataset.escortArtBlend=String(f.blend);
      main.dataset.escortArtViews=String(MIN_MIN_FAN_COUNT);
     }else{
      if(back!==Boolean(side)){side=Number(back);art.figure.material=art.mats[side];}
     }
     art.root.rotation.y=viewYaw+Math.PI;
     art.root.position.set(wx,floor,wz);
     art.boots.pose(gait,walkYaw,art.root.rotation.y,wx,wz,floor,terrain,palette);
     main.dataset.escortMotion=gait.walking?'stepping':'standing';
     main.dataset.escortStepPhase=gait.phase.toFixed(3);
     main.dataset.escortFootLift=gait.feet.map(f=>f.lift.toFixed(3)).join(',');
     if(palette)art.figure.material.color.setRGB(palette[0],palette[1],palette[2]);
     // When the player gets too close, leave the dialogue portrait rather
     // than upscaling a billboard across the camera at the doorway.
     art.root.visible=d<27&&Math.hypot(x-wx,z-wz)>1.05;
    }
   }
   paint(x,z,t);
  }
 };
}
