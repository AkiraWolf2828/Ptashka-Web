/** Outdoor block-out only. Rooms are silhouettes, not walk-in interiors.
 * Coordinates are the existing district grid. Do not shift the perimeter. */
const designs={
 'princes':{names:['Наньсаньсо · дворы принцев','Наньсаньсо · внутренний двор'],gate:[-.23,0,.23],kind:'residence',split:.52},
 'north-east-princes':{names:['Северные покои принцев · передний двор','Северные покои принцев · задний двор'],gate:[-.21,.19],kind:'residence',split:.54},
 'retirement':{names:['Ниншоу · передний двор','Ниншоу · жилой двор','Ниншоу · проход к саду'],gate:[0],kind:'royal',split:.63,rear:.28},
 'queen-mother':{names:['Цынин · передний двор','Цынин · жилой двор'],gate:[0],kind:'residence',split:.50}
};
const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const includes=(b,x,z)=>x>=b.x0&&x<=b.x1&&z>=b.z0&&z<=b.z1;
export function fitResidential(id,b,io,data){
 const d=designs[id];if(!d)return false;
 const {track,edge,gate,hall,lawn,lanterns,keypoints}=io;
 const {x0,x1,z0,z1}=b,x=(x0+x1)/2,w=x1-x0,l=z1-z0;
 const split=z0+l*d.split,rear=d.rear?z0+l*d.rear:null;
 const divisions=rear?[rear,split]:[split];
 for(const [i,z] of divisions.entries()){
  const apertures=d.gate.map(k=>({at:x+k*w,half:1.43}));
  edge(x0,z,x1,z,apertures,2.7,.67);
  for(const [j,g] of apertures.entries()){
   gate(id+':division-'+i+'-'+j,d.names[0],g.at,z,'z',1,j===0);
   track([[g.at,z-6],[g.at,z+6]],1.37,'residential');
   keypoints.push({id:id+':crossing-'+i+'-'+j,x:g.at,z:z-4});
  }
 }
 const levels=[z0,...divisions,z1];
 for(let i=0;i<levels.length-1;i++){
  const n=levels[i],s=levels[i+1],m=(n+s)/2;
  const name=d.names[levels.length-2-i];
  if(id==='princes'&&i===1){
   const spans=[x0,x-w*.115,x+w*.115,x1];
   const directions=['Западный','Средний','Восточный'];
   for(let j=0;j<3;j++){
    const [a,b]=spans.slice(j,j+2),u=(a+b)/2;
    data.push({id,room:id+':south-'+j,name:directions[j]+' двор Наньсаньсо',b:rect(a,n,b,s),x:u,z:m});
    keypoints.push({id:id+':south-'+j,x:u,z:m});
    if(j){
     edge(a,n+.5,a,s-.5,[{at:m,half:1.43}],2.2,.58);
     gate(id+':side-'+j,'Переход между дворами Наньсаньсо',a,m,'x',j===1?1:-1);
    }
   }
  }else{
   data.push({id,room:id+':yard-'+i,name,b:rect(x0,n,x1,s),x,z:m});
   keypoints.push({id:id+':yard-'+i,x,z:m});
  }
  track([[x0+9,m],[x1-9,m]],1.6,'residential');
  const bays=d.gate.map(k=>x+k*w);
  for(const gx of bays)track([[gx,n],[gx,s]],1.68,'residential');
  track([[x,n+4],[x,s-4]],1.35,'residential');
  for(const side of [-1,1]){
   const gx=x+side*(w*.39);
   hall(id+':wing-'+i+'-'+side,rect(gx-3.1,m-8,gx+3.1,m-2),d.kind,'s',false);
   const cx=x+side*(w*.31);
   lawn(rect(cx-2.7,m+3,cx+2.7,s-5),2);
   lanterns.push([x+side*3.4,m+2]);
   const galleryX=x+side*(w*.44);
   track([[galleryX,m+5],[galleryX,s-4]],1.38,'residential',true);
  }
  // Two small building footprints leave the axial route open.
  if(i===0||d.kind==='royal'){
   for(const side of [-1,1]){
    const cx=x+side*w*.11;
    hall(id+':hall-'+i+'-'+side,rect(cx-3.1,m-12,cx+3.1,m-4),d.kind);
   }
  }
 }
 return true;
}
export function residenceAt(areas,x,z){
 const a=areas.find(a=>includes(a.b,x,z));return a?{id:a.room,zone:a.id,label:a.name}:null;
}
/** Only used when legacy location is no longer traversable. */
export function recoverResidential(areas,w,valid){
 if(!areas.some(a=>includes(a.b,w.x,w.z)))return null;
 for(let r=.5;r<=30;r+=.5){
  const n=Math.ceil(r*6);
  for(let i=0;i<n;i++){
   const k=i*Math.PI*2/n,x=w.x+r*Math.cos(k),z=w.z+r*Math.sin(k);
   if(valid(x,z))return {...w,x,z};
  }
 }
 return null;
}
