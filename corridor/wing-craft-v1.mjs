// Courtyard materials, not new spaces. An existing court, hall or gate
// gets its finish from its district; the known story set stays untouched.
const service=new Set(['northwest','archives-inner','kitchen','workshops','guards-west','east-service','attendants','east-service-small']);
const protectedStory='east-palaces-2';
export function wingFamily(id){
 if(!id||id===protectedStory)return null;
 if(id.startsWith('west-palaces-')||id==='west-palace-link')return 'slate';
 if(id.startsWith('east-palaces-')||id==='queen-mother')return 'celadon';
 if(id==='archives-inner'||id==='archive-court'||id==='guards-west')return 'archive';
 if(service.has(id))return 'timber';
 return null;
}
export function wingCourtAt(x,z,courts){
 const court=courts.find(({b,id})=>wingFamily(id)&&x>=b.x0-.001&&x<=b.x1+.001&&z>=b.z0-.001&&z<=b.z1+.001);
 if(court)return court.id;
 if(Math.abs(x-30)<.35&&z>=-266&&z<=-113)return 'west-palace-link';
 if(x<=-20&&x>=-25&&z>=-315&&z<=-261)return 'west-palace-link';
 if(x>15&&x<28&&Math.abs(z+313.75)<.02)return 'west-palace-link';
 return null;
}
export const wingId=id=>id.split(':')[0];
export const WING_TONES={
 slate:{tile:'#c5c6e0',ridge:'#38424f',wood:'#663e45',frame:'#48313b',paper:'#d7c5a5',trim:'#bf9760',stone:'#b5b2ab'},
 celadon:{tile:'#a7d8c0',ridge:'#334e4a',wood:'#824e46',frame:'#4b4038',paper:'#e1ceba',trim:'#b69b6b',stone:'#bdc2b5'},
 archive:{tile:'#899fb7',ridge:'#343d45',wood:'#594438',frame:'#342e2a',paper:'#b7aa8d',trim:'#888370',stone:'#999d96'},
 timber:{tile:'#bba18a',ridge:'#514139',wood:'#6a503a',frame:'#41332b',paper:'#ba9d78',trim:'#9c8053',stone:'#a19b89'},
};
