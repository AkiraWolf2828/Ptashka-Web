// Minimum first-person approach distance, independent of atlas frame or speed.
export const GUARD_DISTANCE = .90;
const LIMIT2 = GUARD_DISTANCE * GUARD_DISTANCE;

export function makeGuardClearance(posts, elevation){
 return (x,z,upper,fromX,fromZ,fromUpper)=>{
  let floor;
  for(const [px,py,pz] of posts){
   const dx=x-px,dz=z-pz;
   if(Math.abs(dx)>=GUARD_DISTANCE||Math.abs(dz)>=GUARD_DISTANCE)continue;
   const d2=dx*dx+dz*dz;
   if(d2>=LIMIT2)continue;
   floor??=elevation(x,z,upper);
   if(Math.abs(py-floor)>=.55)continue;
   // An older save can already be too close. Let the player back away,
   // but don't allow a new move deeper into the guard or across a layer.
   if(fromUpper===upper&&Number.isFinite(fromX)&&Number.isFinite(fromZ)){
    const ax=fromX-px,az=fromZ-pz,old2=ax*ax+az*az;
    if(old2<LIMIT2&&d2>=old2&&Math.abs(py-elevation(fromX,fromZ,upper))<.55)continue;
   }
   return false;
  }
  return true;
 };
}
