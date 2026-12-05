// Base atlases use two rows. A close atlas uses one row of four
// double-resolution versions of the same view cells.
const make=(f,detail)=>{
 const page=detail?f>>2:f%2?2:(f/2)%2;
 const cols=detail?4:page===2?8:4,rows=detail?1:2;
 const val=detail?f%4:page===2?Math.floor(f/2):Math.floor(f/4);
 const u=val%cols/cols,v=(rows-1-Math.floor(val/cols))/rows,scale=detail?2:1;
 // Insets scale with the source resolution, not the sampled figure.
 const eps=.75/(cols*228),ev=.75/(rows*528);
 return Object.freeze({page,cols,rows,scale,val,left:u+eps,right:u+1/cols-eps,bottom:v+ev,top:v+1/rows-ev});
};
export const normalGuardFrames=Object.freeze(Array.from({length:32},(_,f)=>make(f,false)));
export const closeGuardFrames=Object.freeze(Array.from({length:32},(_,f)=>make(f,true)));
