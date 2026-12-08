// Courtyard finish only; generation, collision and doors retain their positions.
const courtFamilies={
 ancestral:'ritual',
 retirement:'ning-shou',
 princes:'south-princes',
 'north-east-princes':'north-princes'
};
const known={...courtFamilies,'ancestral-link':'ritual','princes-link':'south-princes','wall-watch':'wall-watch'};
export const farFamily=id=>Object.hasOwn(known,id)?known[id]:null;
export function farCourtAt(x,z,courts){
 const c=courts.find(({id,b})=>Object.hasOwn(courtFamilies,id)&&x>=b.x0-.001&&x<=b.x1+.001&&z>=b.z0-.001&&z<=b.z1+.001);
 if(c)return c.id;
 // Two existing lanes: the roofed approach from the Ningshou garden, and
 // the elbow outside the temple on the way to the southern princes' courts.
 if(x>=432.5&&x<=438.2&&z>=-188&&z<=-154)return 'retirement';
 if(x>=351.9&&x<=378.15&&Math.abs(z+15)<.2)return 'ancestral-link';
 if(Math.abs(x-378)<.20&&z>-15&&z<=43)return z<0?'ancestral-link':'princes-link';
 return null;
}
export const isCulturePrincipal=id=>id==='west-culture:principal'||id==='east-culture:principal';
export const upperHallRoof=(id,kind)=>(kind==='royal'||kind==='tower')&&!isCulturePrincipal(id)&&!farFamily(id.split(':')[0]);
export const farHallRise=(id,royal)=>id==='ancestral:principal'?3.26:royal?1.90:1.13;
export const FAR_TONES={
 ritual:{tile:'#848383',ridge:'#494044',wood:'#874940',frame:'#533137',paper:'#c4a684',trim:'#bf9563',stone:'#bdb1a0'},
 'ning-shou':{tile:'#95b9a2',ridge:'#445a52',wood:'#895a42',frame:'#554439',paper:'#dbc7a6',trim:'#b69a63',stone:'#acb3a5'},
 'south-princes':{tile:'#91aebf',ridge:'#3d5364',wood:'#79504a',frame:'#4e3c45',paper:'#cfb694',trim:'#a98e6b',stone:'#aeb2b4'},
 'north-princes':{tile:'#93a6a7',ridge:'#3d484e',wood:'#805a55',frame:'#51454b',paper:'#d2bc9e',trim:'#aa947c',stone:'#beb1a9'},
 'wall-watch':{tile:'#ab9e92',ridge:'#524737',wood:'#875145',frame:'#5b443a',paper:'#d1ba98',trim:'#a9805a',stone:'#b7ac99'}
};
export const farPaving=[
 {id:'ancestral',area:{x0:298.32,z0:-48,x1:305.68,z1:1.45}},
 {id:'retirement',area:{x0:433.14,z0:-154.14,x1:437.86,z1:-2.98}},
 {id:'princes',area:{x0:422.2,z0:50,x1:425.8,z1:133}},
 {id:'north-east-princes',area:{x0:309.3,z0:-332.0,x1:312.7,z1:-297}}
];

// Merge the short sideways splice into one continuous roof along the
// existing Ningshou approach. The source walkable segments stay intact.
export function farGalleryRuns(galleries){
 const i=galleries.findIndex(g=>g.x===436&&g.z===-187&&g.a===436&&g.b===-170);
 const j=galleries.findIndex(g=>g.x===436&&g.z===-170&&g.a===435.5&&g.b===-170);
 const k=galleries.findIndex(g=>g.x===435.5&&g.z===-170&&g.a===435.5&&g.b===-154);
 if([i,j,k].some(n=>n<0)||![j,k].every(n=>galleries[n].w===galleries[i].w))return galleries;
 return galleries.flatMap((g,n)=>n===i?[{...g,x:galleries[k].x,a:galleries[k].a,b:galleries[k].b}]:n===j||n===k?[]:[g]);
}
