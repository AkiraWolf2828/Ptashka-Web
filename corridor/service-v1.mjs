const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const has=(b,x,z)=>x>=b.x0&&x<=b.x1&&z>=b.z0&&z<=b.z1;
const spec={
 northwest:['Двор приёмки','Двор тары','cargo','cart'],
 'archives-inner':['Двор внутренних складов','Галерея выдачи','records','cargo'],
 kitchen:['Двор поставок к кухням','Двор кухонных припасов','food','jar'],
 workshops:['Погрузочный двор мастерских','Двор ремесленников','timber','workbench'],
 'guards-west':['Караульный двор','Двор смены караула','bench','cargo'],
 'east-service':['Восточный двор поставок','Двор лекарских кладовых','jar','records'],
 attendants:['Двор дворцовых гонцов','Двор прислуги','bench','cart'],
 'east-service-small':['Двор женской прислуги','Двор малых кладовых','jar','cargo']
};
export const serviceCourts=Object.keys(spec);
export function fitService(id,b,{hall,track,galleries,lawn,trees,lanterns,keypoints},rows,props){
 const [front,back,first,second]=spec[id],w=b.x1-b.x0,d=b.z1-b.z0,x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5;
 const houseDepth=Math.min(11,d*.21),houseWidth=Math.min(23,w*.32);
 const north=b.z0+2.9,south=b.z1-2.9,left=x-w*.27,right=x+w*.27;
 // Put the buildings beside the service lane: never send the front
 // gate into a façade. The roofed verandas remain exterior spaces.
 hall(id+':store',rect(left-houseWidth*.5,north,left+houseWidth*.5,north+houseDepth),'service','s',true);
 hall(id+':work',rect(right-houseWidth*.5,south-houseDepth,right+houseWidth*.5,south),'service','n',true);
 const spawn=[x,b.z1-6.1];
 const q={id,b,front,back,x,z,entry:spawn};rows.push(q);
 track([[x,b.z0],[x,b.z1]],Math.min(w*.09,3.8),'service');
 track([[b.x0,b.z1-Math.min(11,d*.25)],[b.x1,b.z1-Math.min(11,d*.25)]],1.49,'service');
 for(const [a,s] of [[left,1],[right,-1]]){
  const k=a+(a<x?-1:1)*houseWidth*.42;
  const z0=s===1?((north+houseDepth)+3.3):b.z0+4.0;
  const z1=s===1?(b.z1-12):(south-houseDepth-3.3);
  if(z1-z0>6.1){
   track([[k,z0],[k,z1]],1.63,'service',true);
   track([[k,(z0+z1)/2],[x,(z0+z1)/2]],1.37,'service');
  }
 }
 const groups=[[left,z+d*.095,first],[right,z-d*.095,second]];
 for(const [u,v,k] of groups){
  const pad=rect(u-3.05,v-2.02,u+3.05,v+2.02);
  props.push({kind:k,x:u,z:v,b:pad});
  lanterns.push([u-3.47,v+2.2],[u+3.47,v-2.23]);
 }
 if(d>45)for(const step of [-1,1]){
  const tx=x+step*w*.12,tz=b.z0+d*.22;
  lawn(rect(tx-2.2,tz-2.05,tx+2.2,tz+2.05),0);
  trees.push({x:tx,z:tz,s:.73});
 }
 keypoints.push({id:id+':service-front',x,z:b.z1-6.1},{id:id+':service-back',x,z:b.z0+6.1});
}
export function identifyService(rows,x,z){
 const a=rows.find(p=>has(p.b,x,z));if(a)return {id:a.id+(z<a.z?':back':':front'),label:z<a.z?a.back:a.front,zone:a.id==='east-service-small'?'east-palaces':a.id};
 return null;
}
export function recoverServicePoint(rows,p,canWalk){
 if(!p||!rows.some(r=>has(r.b,p.x,p.z)))return null;
 for(let d=.25;d<13;d+=.25)for(let a=0;a<24;a++){
  const t=a*Math.PI/12,x=p.x+Math.cos(t)*d,z=p.z+Math.sin(t)*d;
  if(canWalk(x,z))return {...p,x,z};
 }
 const house=rows.find(r=>has(r.b,p.x,p.z));return {...p,x:house.entry[0],z:house.entry[1]};
}
