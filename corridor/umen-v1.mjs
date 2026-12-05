// Adapted to the existing game moat and axis, not a reconstruction to scale.
const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const fronts=[
 {id:'south-gate-west',x:142,z:521,axis:'z',label:'Умэнь · западная арка'},
 {id:'south-gate',x:162,z:521,axis:'z',label:'Умэнь · центральная арка'},
 {id:'south-gate-east',x:182,z:521,axis:'z',label:'Умэнь · восточная арка'}
];
const side=[
 {id:'umen-west-side',x:122,z:536,axis:'x',label:'Умэнь · западный боковой проход'},
 {id:'umen-east-side',x:202,z:536,axis:'x',label:'Умэнь · восточный боковой проход'}
];
export const umen={
 base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts,side,portals:[...fronts,...side],
 wing:{z0:526.8,z1:545,d:5.7,h:8.77},
 apron:rect(109,522,215,550), inner:rect(115,464,209,514),
 bridgeLandings:[rect(124,431,200,440.9),rect(124,462.1,200,471)],
 bridgeXs:[133,147.5,162,176.5,191]
};
