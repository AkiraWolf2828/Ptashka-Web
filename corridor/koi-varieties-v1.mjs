// Courtyard art inspired by ornamental koi; not a historical stocking list.
// Reference: https://zna.jp/en/keep-nishikigoi/varieties-of-nishikigoi/
// Length includes the tail; the model extends from X=-.595 to .345.
export const KOI_SIZE_CM=Object.freeze([18,24,30,37,44,51,58,66,74,84]);
const normalizedLength=.94;
export const KOI_VARIETIES=Object.freeze({
 kohaku:{base:'#fff4dd',accent:'#d43f22',fin:'#dec9ad',mark:'redIslands'},
 sanke:{base:'#f8eedc',accent:'#d0472d',ink:'#282322',fin:'#d7d0bc',mark:'steppingRed'},
 showa:{base:'#292526',accent:'#dd5430',light:'#eddcc9',fin:'#64615b',mark:'blackRedBands'},
 yamabuki:{base:'#efbb25',back:'#d8981a',belly:'#f5d091',fin:'#deb95a',finEdge:'#f1d78e',mark:'gold'},
 asagi:{base:'#729bb6',back:'#46758c',belly:'#bf7960',accent:'#d4775b',ink:'#37556b',fin:'#8db0b6',mark:'blueNet'},
 shiroUtsuri:{base:'#242936',light:'#f1e7dd',fin:'#777b85',finEdge:'#d6cdc5',mark:'whiteBands'},
 shiroBekko:{base:'#f1ead6',ink:'#302d33',fin:'#b9b1a6',mark:'blackIslands'},
 tancho:{base:'#eff0e5',accent:'#cc2926',fin:'#d9ddd9',mark:'redCap'},
 kujaku:{base:'#b1c8cc',accent:'#cc7147',ink:'#536773',fin:'#b5c8c8',finEdge:'#e5e0d1',mark:'copperNet'},
 chagoi:{base:'#a48c54',back:'#7d693f',belly:'#cab685',ink:'#635033',fin:'#887a58',mark:'teaNet'}
});
export const KOI_VARIETY_KEYS=Object.freeze(Object.keys(KOI_VARIETIES));
export function koiLane(palette,size,dx,dz,ax,az,phase,speed=.00034,depth=.145){
 return [dx,dz,ax,az,KOI_SIZE_CM[size]/(100*normalizedLength),phase,speed,palette,'koi',depth,KOI_SIZE_CM[size]];
}
const cap=x=>Math.max(0,Math.min(1,x));
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const island=(x,a,bubbles,ragged=true)=>{
 let dist=6;
 for(const [cx,b,sx,sa] of bubbles)dist=Math.min(dist,Math.hypot((x-cx)/sx,wrap(a-b)/sa));
 if(ragged)dist+=Math.sin(a*7+x*51)*.066+Math.cos(a*4-x*28)*.049;
 return cap((1.065-dist)*9);
};
const red=[[-.232,.24,.082,.92],[-.074,-.39,.109,1.10],[.111,.35,.092,.80],[.221,-.29,.047,.57]];
const steppingBlack=[[-.18,-.34,.041,.72],[.026,.52,.064,.61],[.159,-.24,.043,.55],[-.28,.51,.025,.42]];
const bekko=[[-.245,-.71,.053,.51],[-.107,.12,.068,.51],[.088,-.39,.071,.54],[.181,.55,.036,.44]];
const bands=(x,a)=>Math.sin(x*22.2+Math.sin(a*1.95)*1.57+Math.cos(x*13-a*3)*.51);
const pack=(accent=0,ink=0,light=0,glint=0)=>({accent,ink,light,glint});
export function koiPattern(mark,x,a){
 const C=Math.cos(a),flank=cap((C+.26)*1.7),dorsal=cap((C-.0)*1.38);
 const cellA=x*47,cellB=a*5.2+Math.floor(cellA)*.5;
 const cell=Math.hypot(((cellA%1+1)%1)-.5,(((cellB%1+1)%1)-.5)*.81);
 const net=cap((.50-cell)*8)*dorsal;
 switch(mark){
  case 'redIslands':return pack(island(x,a,red));
  case 'steppingRed':return pack(island(x,a,red.slice(1)),island(x,a,steppingBlack));
  case 'blackRedBands':return pack(cap((bands(x,a-.85)-.12)*2)*flank,0,cap((bands(x+.106,a)-.19)*2.3)*flank*.91);
  case 'whiteBands':return pack(0,0,cap((bands(x+.03,a)-.01)*3.1)*flank);
  case 'blackIslands':return pack(0,island(x,a,bekko));
  case 'redCap':return pack(island(x,a,[[.237,0,.079,.88]],false));
  case 'blueNet':return pack(cap((.43-C)*2.9)*cap((x+.14)*8)*.89,net*.72,0,(1-net)*dorsal*.12);
  case 'copperNet':return pack(island(x,a,red)*.94,net*.62,0,(1-net)*dorsal*.37);
  case 'teaNet':return pack(0,net*.50,0,(1-net)*dorsal*.11);
  case 'gold':return pack(0,0,0,cap((C-.36)*1.55)*(.42+.23*net));
  default:return pack();
 }
}
