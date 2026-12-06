// The same approved trees, in several taller, wide-crowned groves.
// Ground positions and the lower flowering layer are retained.
const silhouettes={
 pine:[10.8,14.4,1.30,1.57,.82],
 cypress:[10.4,13.7,1.49,1.91,.73],
 ginkgo:[10.5,14.8,1.50,1.82,.81],
 magnolia:[8.7,11.1,1.45,1.70,.96],
 sophora:[8.5,11.25,1.23,1.47,.90],
 crabapple:[7.6,9.25,1.34,1.62,.90],
 maple:[7.6,9.65,1.27,1.50,.90],
};
const mix=(a,b,t)=>a+(b-a)*t;
const dice=n=>{const f=Math.sin(24.17+n*17.705)*45758.5453;return f-Math.floor(f);};
const dist=(a,x,z)=>Math.hypot(a[1]-x,a[2]-z);
// Irregular anchors, not a row along each wall: openings and gates remain legible.
const plantingBands=[
 {zone:'west',n:10,x:42,z:-345,rx:23,rz:42},
 {zone:'north',n:14,x:134,z:-374,rx:78,rz:14},
 {zone:'east',n:10,x:202,z:-340,rx:21,rz:38},
 {zone:'south',n:9,x:125,z:-306,rx:60,rz:11},
 {zone:'water',n:12,x:109,z:-337.5,rx:54,rz:25},
];
export function chooseHighTrees(stand,bounds,clearance){
 const picked=new Map(),best=[];
 // Keep the layer away from the immediate wall and buildings even if its trunk fits.
 const limits=p=>Math.min(p[1]-bounds.x0,bounds.x1-p[1],p[2]-bounds.z0,bounds.z1-p[2]);
 const candidates=stand.filter(p=>silhouettes[p[0]]&&p[6]&&limits(p)>4.4&&clearance(p[1],p[2])>1.45);
 for(const band of plantingBands){
  const pool=candidates.filter(p=>Math.hypot((p[1]-band.x)/band.rx,(p[2]-band.z)/band.rz)<1.07);
  for(let i=0;i<band.n;i++){
   let rating=-Infinity,item=null;
   for(const p of pool){
    const [kind,x,z,h,seed]=p;
    if(picked.has(p))continue;
    const small=['crabapple','maple'].includes(kind),near=Math.min(23,...best.map(q=>dist(q,x,z)));
    if(near<(kind==='sophora'?8.1:6.5))continue;
    const rim=Math.hypot((x-band.x)/band.rx,(z-band.z)/band.rz);
    const value=(near*.53)+(small?-1.55:0)+dice(seed+i*1.71)*2.4-rim*.74;
    if(value>rating){rating=value;item=p;}
   }
   if(!item)break;
   const [kind,x,z,h,seed]=item,[lo,hi,w0,w1,crown]=silhouettes[kind];
   const height=mix(lo,hi,dice(seed+31)),width=mix(w0,w1,dice(seed+111));
   const stemRadius=(kind==='sophora'?.55:.37)*width*(item[5]??1);
   const upper={band:band.zone,x,z,kind,seed,height,stretch:height/h,
    width,crownLift:1+(height/h-1)*crown,stemRadius,range:119};
   picked.set(item,upper);best.push(item);
  }
 }
 return picked;
}
