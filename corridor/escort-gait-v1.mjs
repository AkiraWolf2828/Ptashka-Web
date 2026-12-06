import {Color,CylinderGeometry,Group,Mesh,MeshBasicMaterial,SphereGeometry,Vector3} from 'three';
const TAU=Math.PI*2;
const wrap=t=>((t%1)+1)%1;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>t*t*(3-2*t);
export const ESCORT_STRIDE=.84;
const stance=.62;
export function escortFoot(cycle,side,amount=1){
 const phase=wrap(cycle+(side===1?.5:0));
 const swing=phase>=stance,p=swing?(phase-stance)/(1-stance):phase/stance;
 const span=ESCORT_STRIDE*stance*.5*amount;
 const forward=(swing?-1+2*ease(p):1-2*p)*span;
 const lift=swing?Math.sin(Math.PI*p)**1.4*.093*amount:0;
 const pitch=swing?Math.sin(Math.PI*p*2)*.24*amount:0;
 return {side,forward,lift,pitch,planted:!swing};
}
export function createEscortGait(){
 let phase=0,amount=0;
 return {
  tick(moved,dt,walking){
   const advancing=walking&&moved>.001;
   const mix=1-Math.exp(-Math.max(0,dt)*(advancing?19:23));
   amount+=(Number(advancing)-amount)*mix;
   // The game can hurry the guide to catch the next waypoint. Cap the
   // visual cadence in that brief catch-up, not the route or save state.
   if(advancing)phase=wrap(phase+Math.min(moved,2.35*dt)/ESCORT_STRIDE);
   if(!walking||amount<.08){amount=0;return {phase,amount,hem:0,feet:[],walking:false};}
   return {phase,amount,hem:Math.sin(phase*TAU)*amount,
    feet:[escortFoot(phase,-1,amount),escortFoot(phase,1,amount)],walking:true};
  }
 };
}
export function makeEscortBoots(parent){
 const root=new Group();root.name='Минь Минь · обувь';root.visible=false;parent.add(root);
 const leather=new Color('#43372e'),toeColor=new Color('#504137'),soleColor=new Color('#2d261e'),clothColor=new Color('#3c3631');
 const materials=[leather,toeColor,soleColor,clothColor].map(color=>new MeshBasicMaterial({color,toneMapped:true}));
 // Cloth cuff and shin are under the 2.5D skirt: draw them first without
 // winning its depth test. Visible leather shoes keep normal depth rules.
 materials[3].depthWrite=false;
 const sphere=new SphereGeometry(1,18,10),shinShape=new CylinderGeometry(.032,.030,1,12),up=new Vector3(0,1,0);
 const ankle=new Vector3(),knee=new Vector3(),legAxis=new Vector3();
 function part(group,material,x,y,z,sx,sy,sz){
  const piece=new Mesh(sphere,material);
  piece.position.set(x,y,z);piece.scale.set(sx,sy,sz);
  if(material===materials[3])piece.renderOrder=1;
  group.add(piece);
 }
 const feet=[-1,1].map(side=>{
  const pivot=new Group();pivot.name=side<0?'Левая стопа':'Правая стопа';root.add(pivot);
  // Hip-width soft cloth boots: padded round toe, low sole and fabric cuff.
  part(pivot,materials[2],0,.010,-.027,.044,.010,.108);
  part(pivot,materials[0],0,.034,-.010,.041,.030,.076);
  part(pivot,materials[1],0,.025,-.068,.042,.020,.068);
  part(pivot,materials[3],0,.066,.017,.034,.037,.041);
  return pivot;
 });
 const shins=feet.map(()=>{const shin=new Mesh(shinShape,materials[3]);shin.renderOrder=1;root.add(shin);return shin;});
 return {
  pose(result,heading,parentYaw,wx,wz,floor,terrain,palette){
   root.visible=result.walking;
   if(!root.visible)return;
   root.rotation.y=heading-parentYaw;
   const c=Math.cos(heading),s=Math.sin(heading);
   result.feet.forEach((f,i)=>{
    const x=f.side*.078,z=-f.forward,g=terrain(wx+c*x+s*z,wz-s*x+c*z,false);
    feet[i].position.set(x,(Number.isFinite(g)?g-floor:0)+f.lift+.003,z);
    feet[i].rotation.x=f.pitch;
    feet[i].rotation.y=-f.side*.061;
    // Keep an articulated ankle under the swinging hem. A shoe must never
    // detach from the leg when a side view exposes the trailing foot.
    ankle.copy(feet[i].position);ankle.y+=.067;ankle.z+=.017;
    knee.set(x,.244,z*.43+.012);
    const shin=shins[i];
    shin.position.copy(ankle).lerp(knee,.5);
    legAxis.copy(knee).sub(ankle);
    shin.scale.y=legAxis.length();
    shin.quaternion.setFromUnitVectors(up,legAxis.normalize());
   });
   if(palette)materials.forEach((m,i)=>{
    const base=[leather,toeColor,soleColor,clothColor][i];
    m.color.setRGB(base.r*palette[0],base.g*palette[1],base.b*palette[2]);
   });
  }
 };
}
