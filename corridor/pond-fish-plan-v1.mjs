import {KOI_VARIETY_KEYS,koiLane} from './koi-varieties-v1.mjs';
// Compositions for garden basins and for near-bank stretches of large waters.
// lane: centre X/Z offsets, radii, scale, phase, speed, palette, species, depth
const tau=Math.PI*2;
export const FISH_PROFILES=Object.freeze({
 koi:[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],
 goldfish:[[-.25,.027,.021],[-.20,.067,.052],[-.13,.123,.093],[-.044,.149,.112],[.046,.134,.107],[.131,.099,.085],[.19,.058,.068],[.229,.028,.04],[.243,.008,.014]],
 gudgeon:[[-.24,.015,.013],[-.19,.024,.019],[-.12,.044,.032],[-.04,.057,.043],[.054,.058,.046],[.125,.047,.039],[.186,.035,.032],[.225,.015,.02],[.237,.006,.008]]
});
export const FIRST_POND_FISH=[
 koiLane('kohaku',6,-.02,3.54,1.12,1.27,.28,.000232,.132),
 koiLane('tancho',2,.82,-4.50,.62,.75,1.96,.00042,.126),
 [-.90,-3.22,.93,1.12,.66,1.65,.00051,'vermilion','goldfish',.116],
 [.88,-3.05,.87,1.04,.58,2.88,.00053,'apricot','goldfish',.101]
];
export function school(dx,dz,ax,az,{scale=.34,phase=.7,speed=.00085,count=4,depth=.137}={}){
 return Array.from({length:count},(_,i)=>[
  dx+((i%3)-1)*.16,dz+Math.floor(i/3)*.23-.13,
  ax*(1-i*.036),az*(1-i*.042),scale*(1-((i*3)%5)*.045),
  phase-i*.23,speed,i%2?'reed':'silver','gudgeon',depth+(i%3)*.017
 ]);
}
export function courtyardFish(rx,rz,id,bridged=false){
 const hash=Array.from(id).reduce((h,c)=>(33*h+c.charCodeAt(0))>>>0,5381);
 const variant=(hash%5)/5,kind=hash%KOI_VARIETY_KEYS.length;
 const dz=bridged?rz*.51:0;
 const lanes=[
  koiLane(KOI_VARIETY_KEYS[kind],bridged?6+hash%3:2+hash%3,0,-dz,rx*.57,rz*(bridged?.27:.51),variant*tau,.0003),
  koiLane(KOI_VARIETY_KEYS[(kind+3)%KOI_VARIETY_KEYS.length],bridged?3+hash%3:hash%3,rx*.17,dz,rx*.35,rz*(bridged?.21:.50),1.1+variant,.00044,.128),
  [-rx*.12,dz,rx*.39,rz*(bridged?.23:.41),bridged?.83:.60,1.8+variant,.00046,'vermilion','goldfish',.104],
  [rx*.13,dz,rx*.38,rz*(bridged?.21:.40),bridged?.73:.51,3.15+variant,.00048,'apricot','goldfish',.093]
 ];
 if(bridged)lanes.push(...school(rx*.23,-dz,rx*.35,rz*.20,{scale:.42,phase:variant*tau}));
 return lanes;
}
// These are habitat patches inside the existing river and moat, not new basins.
// Schools are concentrated along the banks and where players can view them.
export function channelShoals(id,b){
 const w=b.x1-b.x0,d=b.z1-b.z0,x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
 const pts=[];
 if(id==='bridges'){
  for(const [a,i] of [-144,-83,-21,44,125,155,169,199,254,322,386,448].map((x,i)=>[x,i]))
   pts.push([a,z+(i%2?-4.5:4.5),false,i]);
 }else{
  const vertical=d>w;
  const length=vertical?d:w;
  const n=Math.max(2,Math.ceil(length/92));
  for(let i=0;i<n;i++){
   const k=(i+.5)/n;
   if(vertical)pts.push([b.x0+(b.x0<0?w-4.8:4.8),b.z0+d*k,true,i]);
   else pts.push([b.x0+w*k,b.z0+(z>0?4.8:d-4.8),false,i]);
  }
  if(vertical&&b.z0<182&&b.z1>190)
   pts.push([b.x0+(b.x0<0?w-5.8:5.8),190,true,0]);
  if(!vertical&&b.x0<162&&b.x1>162)
   pts.push([168,b.z0+(z>0?4.9:d-4.9),false,0]);
 }
 return pts.map(([x,z,vert,i])=>({
  x,z,rx:vert?4.2:5.4,rz:vert?5.4:4.2,y:-.34,fishOnly:true,
  lanes:[
   koiLane(KOI_VARIETY_KEYS[(i+(id==='bridges'?2:9)+Math.abs(Math.round(x/40+z/55)))%KOI_VARIETY_KEYS.length],
    3+(i+Math.abs(Math.round(x/25)))%7,-.4,-.17,vert?1.46:3.9,vert?3.9:1.55,i*.93,.00033,.161),
   koiLane(KOI_VARIETY_KEYS[(i+5+Math.abs(Math.round(z/29)))%KOI_VARIETY_KEYS.length],
    2+i%5,.45,-.19,vert?1.15:2.86,vert?3.2:1.25,2.75+i*.53,.00039,.144),
   ...school(.51,.44,vert?1.19:3.0,vert?3.3:1.10,{scale:.39,phase:i*1.23+.6,depth:.11,count:4})
  ]
 }));
}
export function pondBankFlowers(id,rx,rz){
 const themes={
  'cining-garden:pond':['#efdcb8','#f3e5cc','#d2979e','#f2d3b3'],
  'qianlong-garden:pond':['#c3839e','#ad607f','#dc9bb8','#e8bdba'],
  'east-garden-court:pond':['#d998ae','#f3dfc5','#cf7799','#f4dac5']
 };
 if(!themes[id])return [[-rx*.65,-rz*.54,.76,0],[rx*.48,rz*.50,.69,1]];
 const palette=themes[id];
 const n=id==='east-garden-court:pond'?8:12;
 return Array.from({length:n},(_,i)=>{
  const side=i%2?1:-1,k=(Math.floor(i/2)+.32)/(n/2),edge=i%4<2;
  const u=edge?(k*2-1)*rx*.72:side*rx*(id==='east-garden-court:pond'?.72:.84);
  const v=edge?side*rz*(.76+(i%3)*.039):side*rz*(.32+k*.53);
  return [u,v,(id==='east-garden-court:pond'?.68:1.04)+(i%3)*.13,palette[i%4]];
 });
}
