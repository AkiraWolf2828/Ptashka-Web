import {koiLane} from './koi-varieties-v1.mjs';
import {school} from './pond-fish-plan-v1.mjs';
// One built stone crossing and calm, layered shores. All dimensions in world metres.
export const POND_WATER_Y=-.18;
export const POND_FLOWERS=[
 [-28,13,1.66,'#b97596'],[-25.8,14.4,1.28,'#e1b09c'],[-23,13.4,1.55,'#d390a6'],
 [-26.6,7.3,1.3,'#e4c4ae'],[-22.1,10.2,1.45,'#bd7493'],[-16.4,14.4,1.35,'#d39199'],
 [-9,14.8,1.7,'#c67598'],[-6.3,14,1.40,'#eab6b7'],[3.1,14.8,1.2,'#c9849e'],
 [10.4,13.3,1.28,'#d4a19a'],[19.8,14.5,1.75,'#bd819f'],[22.5,12.7,1.64,'#e7babb'],
 [26.3,13.8,1.41,'#cd88a3'],[27.3,7.7,1.55,'#d489aa'],[25.8,5.25,1.27,'#f1bea9'],
 [-27.4,-5.7,1.5,'#c380a5'],[-26,-8,1.5,'#dd9bb4'],[-27.8,-11.8,1.54,'#bb769d'],
 [-23,-14.4,1.58,'#ecd3b0'],[-20.8,-12.1,1.36,'#cf7f9b'],[-12.6,-14,1.8,'#ce85a4'],
 [-8.9,-14.5,1.34,'#e8baa7'],[2.2,-15.0,1.64,'#d293ad'],[11.6,-14.6,1.40,'#ca7998'],
 [21.2,-12.2,1.54,'#e9c2a9'],[23.5,-14.7,1.45,'#d28297'],[27.7,-9.6,1.42,'#d694ac'],
 [25.9,-6.8,1.75,'#d681a1'],[27.4,-4.2,1.29,'#ebcca9']
];
export const POND_FISH=[
 koiLane('kohaku',9,-21.6,5.3,6.45,2.38,2.8,.00038,.160),
 koiLane('sanke',8,10.6,7.4,5.5,2.69,.62,.00037,.153),
 koiLane('showa',7,19.1,6.6,7.9,3.1,3.0,.00034,.156),
 koiLane('yamabuki',6,-20.3,-7.3,6.4,3.8,3.26,.00033,.153),
 koiLane('asagi',5,17.1,-6.7,8.5,3.28,.52,.00034,.137),
 koiLane('shiroUtsuri',4,-17.2,-6.9,5.7,3.35,2.74,.00037,.134),
 koiLane('shiroBekko',3,20.2,-11.2,6.3,2.22,2.04,.00042,.125),
 koiLane('tancho',2,-24.4,3.31,2.71,1.01,2.1,.00042,.115),
 koiLane('kujaku',1,21.7,4.0,4.1,1.62,.31,.00040,.104),
 koiLane('chagoi',0,-26.2,-3.95,2.01,1.15,.85,.00045,.102),
 [-18.6,5.6,6.8,2.11,.86,2.33,.00047,'apricot','goldfish',.114],
 [17.6,-5.5,7.2,2.6,.80,.12,.00048,'vermilion','goldfish',.118],
 [20.1,7.3,7,2.14,.79,.93,.00041,'apricot','goldfish',.096],
 ...school(-18,-12,4.7,1.91,{scale:.43,phase:.42}),
 ...school(16,12.7,4.4,1.75,{scale:.42,phase:2.1})
];
export const pondFishPose=(x,z,y,lane,t,index=0,decorated=false)=>{
 const [dx,dz,ax,az,,phase,speed]=lane,theta=phase+t*speed,C=Math.cos(theta),S=Math.sin(theta);
 const minDepth=(lane[8]==='goldfish'?.184:lane[8]==='gudgeon'?.084:.139)*lane[4]+.017;
 const depth=Math.max(minDepth,lane[9]??(decorated?.135+(index%3)*.035:.149));
 return [x+dx+ax*C,y-depth+Math.sin(theta*2)*.012,z+dz+az*S,Math.atan2(-az*C,-ax*S)];
};
export function buildImperialPond(pool,{box,cyl,surface,stone,finish}){
 const {b,span}=pool;
 const pale=surface('#c4b8a4',stone,.94),cream=surface('#d6c6ab',stone,.93),shade=surface('#8e8373',stone,.97);
 const wash=surface('#5d6960',stone,.95),deep=surface('#4d4942',stone,.98),bronze=surface('#988160',stone,.82,.16);
 const sands=['#a29581','#b7ab96','#a89d8a','#c0b29d'].map(c=>surface(c,stone,.95));
 finish.register('stone',[pale,cream,shade,wash,deep,...sands]);finish.register('plain',[bronze]);
 const bar=(x,z,u,v,y,h,d,m)=>{
  const l=Math.hypot(u-x,v-z); if(l>.001)box((x+u)/2,y,(z+v)/2,l,h,d,m,Math.atan2(z-v,u-x));
 };
 const pier=(x,z,large=false)=>{
  const k=large?1.27:1;
  box(x,.07,z,.32*k,.13,.32*k,shade);
  box(x,.40*k,z,.234*k,.67*k,.234*k,pale);
  box(x,.70*k,z,.272*k,.083*k,.272*k,cream);
  box(x,.77*k,z,.327*k,.072*k,.327*k,pale);
  cyl(x,.819*k,z,.104*k,.038*k,bronze);
  cyl(x,.846*k,z,.085*k,.035*k,pale);
  cyl(x,.877*k,z,.065*k,.032*k,cream);
  cyl(x,.902*k,z,.045*k,.019*k,cream);
 };
 function spanRail(x,z,u,v,bridge=false){
  const len=Math.hypot(u-x,v-z),n=Math.ceil(len/(bridge?2.75:3.85)),dx=(u-x)/n,dz=(v-z)/n,y=bridge?.74:.64;
  const J=(i,f)=>[x+(i+f)*dx,z+(i+f)*dz];
  for(let i=0;i<n;i++){
   const [sx,sz]=J(i,0),[tx,tz]=J(i,1);
   if(i>0||bridge)pier(sx,sz,i===0&&bridge);
   bar(sx,sz,tx,tz,.17,.13,bridge?.20:.18,shade);
   bar(sx,sz,tx,tz,y,.103,bridge?.19:.16,pale);
   bar(sx,sz,tx,tz,y+.064,.036,bridge?.22:.18,cream);
   bar(sx,sz,tx,tz,y-.096,.031,.13,shade);
   // Light, open panels leave views through the railing.
   for(const [j,p] of [.16,.38,.62,.84].entries()){
    const [xx,zz]=J(i,p);
    box(xx,(y+.22)/2,zz,.071,y-.23,.071,j%2?shade:pale);
    box(xx,y-.19,zz,.114,.064,.114,cream);
   }
   if(bridge||i%2===0){
    const [cx,cz]=J(i,.5),vx=Math.sign(dx),vz=Math.sign(dz);
    for(const [t,h,sz] of [[0,.437,.193],[-.086,.437,.092],[.086,.437,.092],[0,.352,.092],[0,.522,.092]]){
     box(cx+vx*t,h,cz+vz*t,sz,.069,.061,shade,Math.atan2(-dz,dx),undefined,0,t===0?Math.PI*.25:0);
    }
    box(cx,.437,cz,.080,.077,.081,bronze);
   }
   for(const side of [.32,.68]){
    const [aa,az]=J(i,side-.075),[bb,bz]=J(i,side+.075);
    bar(aa,az,bb,bz,.35,.035,.069,pale);
    bar(aa,az,bb,bz,.47,.029,.064,pale);
   }
  }
  if(bridge)pier(u,v,true);
 }
 const sides=[[b.x0,b.z0,b.x1,b.z0],[b.x1,b.z0,b.x1,b.z1],[b.x1,b.z1,b.x0,b.z1],[b.x0,b.z1,b.x0,b.z0]];
 for(const [i,[x,z,u,v]] of sides.entries()){
  const l=Math.hypot(u-x,v-z),nx=(v-z)/l,nz=(x-u)/l;
  const T=(t,o)=>[x+(u-x)*t+nx*o,z+(v-z)*t+nz*o];
  const walkEntry=i%2===1;
  const parts=walkEntry? [[0,Math.min((span.z0-z)/(v-z),(span.z1-z)/(v-z))-.045/l],[Math.max((span.z0-z)/(v-z),(span.z1-z)/(v-z))+.045/l,1]]:[[0,1]];
  for(const [p,q] of parts){
   const [a,c]=T(p,.01),[e,f]=T(q,.01);
   bar(a,c,e,f,-.27,.53,.27,deep);
   bar(a,c,e,f,-.097,.094,.36,wash);
   bar(a,c,e,f,-.012,.094,.34,pale);
   const blocks=Math.ceil((q-p)*l/1.26);
   for(let j=0;j<blocks;j++){
    const m=p+(q-p)*j/blocks,h=p+(q-p)*(j+1)/blocks,amount=.011/l;
    const A=T(m+amount,.049),B=T(h-amount,.049);
    bar(...A,...B,.054,.096,.34,sands[(j+i*3)%sands.length]);
    if(j%3===0){const C=T(m+amount,.16),D=T(h-amount,.16);bar(...C,...D,-.16,.024,.10,wash);}
    if(j%6===2){
     const C=T(m+(h-m)*.18,.165),D=T(h-(h-m)*.16,.165);
     bar(...C,...D,-.045,.031,.105,shade);
    }
   }
   spanRail(a,c,e,f);
  }
  const [aa,az]=T(0,.01);pier(aa,az,true);
 }
 // All new posts sit inside the original handrail strip, not at the centre.
 for(const z of [span.z0+.15,span.z1-.15]){
  spanRail(span.x0+.10,z,span.x1-.10,z,true);
  bar(span.x0,z,span.x1,z,-.11,.17,.28,shade);
  bar(span.x0,z,span.x1,z,.023,.049,.245,cream);
 }
 return {bridges:1,flowers:POND_FLOWERS.length,fish:POND_FISH.length,bankSides:4,clearLane:+(span.z1-span.z0-.77).toFixed(2)};
}
