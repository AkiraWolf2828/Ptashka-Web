import {koiLane,KOI_VARIETY_KEYS} from './koi-varieties-v1.mjs';
import {school} from './pond-fish-plan-v1.mjs';
const offset=(b,x,z,r)=>b.oval?((Math.abs(x)+r)/b.rx)**2+((Math.abs(z)+r)/b.rz)**2<1:Math.abs(x)+r<b.rx&&Math.abs(z)+r<b.rz;
const bridgeClear=(b,z,r)=>!b.bridgeGap||z+r<b.bridgeGap[0]||z-r>b.bridgeGap[1];
const shapeFits=(b,x,z,r)=>offset(b,x,z,r)&&bridgeClear(b,z,r);
const rand=n=>{const t=Math.sin(n*17.86+4.621)*43758.5453;return t-Math.floor(t);};
const bankPalettes=[
 ['#d16395','#ed9caa','#f2d89e','#e3a8b8'],
 ['#cb709a','#aa467d','#f2aac2','#ebd9b8'],
 ['#e08eaa','#f0c4bd','#c45187','#efd9a4']
];
const gold=(x,z,a,d,scale,phase,m)=>[x,z,a,d,scale,phase,.00044+(m%3)*.000062,m%2?'vermilion':'apricot','goldfish',.107];
export function pondViewingStock(b){
 const {rx,rz}=b,lanes=[],long=rx*rz>53,small=rx*rz<14;
 const seed=13+Math.abs(Math.floor(b.x*13+b.z*19)),cx=rx*(long?.74:.22);
 const sites=[];
 if(b.bridgeGap){
  const [lo,hi]=b.bridgeGap;
  const n=long?3:1;
  for(let i=0;i<n;i++){
   const x=n===3?cx*(i-1):0;
   for(const s of [-1,1]){
    const edge=s<0?lo:hi, max=s<0?rz+lo:rz-hi;
    if(max>1.45)sites.push([x,edge+s*Math.min(max*.47,long?2.7:Math.max(1.48,max*.51)),s]);
   }
  }
  if(long&&rz>10)for(const s of [-1,1])sites.push([0,s*rz*.77,s]);
 }else if(b.oval){
  sites.push([-.73,.50,1],[.67,-.86,-1],[-.15,rz*.68,1]);
 }else{
  sites.push([-rx*.21,-rz*.22,-1],[rx*.24,rz*.22,1]);
  if(rx>2.3)sites.push([rx*.53,-rz*.50,-1]);
 }
 const points=[];
 for(const [i,[ox,oz,direction]] of sites.entries()){
  const ax=Math.min(rx*(small?.39:.35),long?2.12:.84),
        az=Math.min(rz*(small?.22:.18),long?1.12:.61),
        kinds=[0,5,7,3,2,6,8,4,1,9];
  const size=long?5+(i%4):small?3+(i%3):4+i%3;
  const palette=KOI_VARIETY_KEYS[kinds[(seed+i*3)%10]],alt=KOI_VARIETY_KEYS[kinds[(seed+i*3+5)%10]];
  const rows=[
   koiLane(palette,size,ox,oz,ax,az,.08+i*.71,.00046,.123),
   koiLane(alt,Math.max(2,size-1),ox+ax*.12,oz+direction*.10,ax*.83,az*.86,2.38+i*.62,.00052,.119),
   gold(ox-ax*.12,oz+direction*.26,ax*.71,az*.77,small?.54:.64,4.14+i*.63,i),
   ...school(ox,oz+direction*.11,ax*.66,az*.68,{scale:.42,phase:1.75+i*.99,depth:.087,count:long?4:3})
  ];
  for(const [j,l] of rows.entries()){
   const scale=l[4],r=(l[8]==='koi'?.61:l[8]==='goldfish'?.50:.40)*scale;
   let a=l;
   for(let j=0;j<4;j++){
    if(offset(b,Math.abs(a[0])+a[2],Math.abs(a[1])+a[3],r+.025)&&bridgeClear(b,a[1],a[3]+r+.025))break;
    a=[...a];a[2]*=.79;a[3]*=.79;
   }
   if(!offset(b,Math.abs(a[0])+a[2],Math.abs(a[1])+a[3],r+.024)||!bridgeClear(b,a[1],a[3]+r+.024))continue;
   a=[...a];a[6]*=1+(j%3)*.065;lanes.push(a);
   if(j===0)points.push([a[0],a[1]]);
  }
 }
 return {lanes,points};
}
export function pondFlowerPockets(b,existing=[]){
 const {rx,rz}=b,seed=64+Math.abs(Math.floor(b.x*19+b.z*29)),big=rx*rz>55,narrow=rx<2.8;
 const colors=bankPalettes[seed%bankPalettes.length],seeds=[];
 for(const side of [-1,1]){
  const n=big?7:narrow?5:6;
  for(let i=0;i<n;i++){
   const fraction=(i+.41)/n;
   const z=(fraction*2-1)*rz*.96;
   seeds.push([side*rx*(narrow?.49:.81),z]);
   if(big||i%2===0)seeds.push([(fraction*2-1)*rx*.91,side*rz*(big?.83:.66)]);
  }
 }
 if(b.bridgeGap){
  const [a,c]=b.bridgeGap;
  for(const [j,z] of [a-1.42,c+1.42].entries()){
   const n=big?9:narrow?2:4;
   for(let i=0;i<n;i++)seeds.push([rx*(((i+.5)/n)*2-1)*(narrow?.52:.94),z+(j===0?-1:1)*.27*Math.sin(i*1.77)]);
  }
 }
 const pockets=[];
 for(const [i,[sx,sz]] of seeds.entries()){
  const n=seed+i*41.411,sw=big?.91:(narrow||rz<2.1)?.44:.68,
        x=sx+(rand(n+1)-.5)*sw*.45,z=sz+(rand(n+2)-.5)*sw*.46;
  if(!shapeFits(b,x,z,sw+.095)||existing.some(([u,v,k])=>Math.hypot(u-x,v-z)<sw*.72+k*.31)||
     pockets.some(p=>Math.hypot(p.x-x,p.z-z)<(p.r+sw)*.88))continue;
  const blooms=Array.from({length:big?(i%3===0?4:3):i%4===0?3:2},(_,j)=>{
   const a=j*2.399963+n*.13,d=j===0?0:sw*(.26+rand(n+j*33)*.30);
   return [Math.cos(a)*d,Math.sin(a)*d,(big?1.12:narrow?.80:.94)+.37*rand(n+j*177),colors[(i+j)%colors.length],.022+.10*rand(n+j*15)];
  });
  const pads=Array.from({length:big?9:7},(_,j)=>{
   const a=j*2.399963+n*.17,d=Math.sqrt((j+.25)/(big?9:7))*sw*.86;
   return [Math.cos(a)*d,Math.sin(a)*d,(big?.24:narrow?.15:.19)+rand(n+j*88)*.085,a];
  });
  pockets.push({x,z,r:sw,blooms,pads});
 }
 return pockets;
}
