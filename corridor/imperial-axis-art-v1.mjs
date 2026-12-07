// Confirmed threshold coordinates. Ornaments occupy only their stone bases;
// none may take the central route or the existing guard positions.
export const UMEN_LIONS=Object.freeze([
 {x:156.80,z:509.85,face:-1,r:.89},{x:167.20,z:509.85,face:-1,r:.89},
 {x:156.80,z:532.05,face:1,r:.89},{x:167.20,z:532.05,face:1,r:.89}
]);
export const AXIS_ROOFS=new Set(['outer-south','outer-north','family-dry','family-union','family-empress']);
export function artDaylight(story){
 const returnPhase=story?.lunch?.returnChapter?.phase;
 if(['returning','reunion','done'].includes(returnPhase))return 'night';
 if(story?.lunch?.dawn?.phase==='departure')return 'dawn';
 return null;
}
export function carvedGuardian({box,block,sphere},at,stone,trim,recess){
 const {x,z,face}=at;
 const b=(u,y,v,w,h,d,m=stone)=>box(x+u,y,z+face*v,w,h,d,m);
 const oval=(u,y,v,w,h,d,m=stone,lean=0)=>block(x+u,y,z+face*v,w,h,d,m,0,sphere,0,lean);
 b(0,.085,0,1.56,.16,1.56,trim);
 b(0,.33,0,1.38,.34,1.36,stone);
 b(0,.522,0,1.47,.12,1.46,trim);
 b(0,.591,0,1.40,.05,1.41,stone);
 // Articulated seated figure with a recessed mane and a solid pedestal.
 oval(0,1.024,-.15,.42,.55,.49);
 oval(0,1.33,.02,.42,.52,.38);
 oval(0,1.61,.12,.43,.44,.34,trim);
 oval(0,1.716,.23,.365,.36,.33);
 oval(0,1.584,.427,.231,.111,.166,trim);
 oval(0,1.548,.536,.160,.071,.068,stone);
 oval(0,1.646,.528,.132,.066,.094,stone);
 oval(0,1.659,.599,.064,.041,.045,recess);
 oval(0,1.582,.588,.123,.021,.023,recess);
 for(const side of [-1,1]){
  oval(side*.090,1.615,.585,.075,.049,.043);
  oval(side*.101,1.593,.603,.040,.026,.018,stone);
  oval(side*.153,1.557,.546,.040,.054,.047,trim,side*.2);
 }
 for(const side of [-1,1]){
  oval(side*.255,1.8,.18,.127,.14,.109,stone,side*.26);
  oval(side*.233,1.739,.427,.051,.030,.023,recess);
  oval(side*.242,1.783,.386,.092,.043,.069,stone,side*.29);
  oval(side*.197,1.55,.319,.161,.151,.137,trim);
  oval(side*.284,.978,.095,.156,.41,.154,stone,-side*.11);
  oval(side*.289,.682,.189,.178,.117,.261);
  oval(side*.328,.815,-.232,.177,.263,.236);
  for(let j=0;j<3;j++)oval(side*.175+side*j*.075,.648,.365,.065,.044,.081,trim);
 }
 for(let i=0;i<16;i++){
  const t=i*Math.PI/8;
  oval(.36*Math.sin(t),1.61+.36*Math.cos(t),.170,.076,.073,.086,stone);
 }
 oval(.414,.91,-.312,.102,.28,.112,trim,.47);
}
export function goldenBridgeLift(b,z){
 if(z<=b.z0||z>=b.z1)return 0;
 const t=(z-b.z0)/(b.z1-b.z0);
 return (b.x1-b.x0>6.4?.89:.64)*Math.sin(Math.PI*t)**2;
}
