import {LADY_HALL_VISTA} from './hall-fronts-v1.mjs';
const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const has=(b,x,z)=>x>=b.x0&&x<=b.x1&&z>=b.z0&&z<=b.z1;
const themes=['Сад пионов','Каменный двор','Сад у пруда','Бамбуковый сад','Двор с беседкой','Сад с лотосами'];
export function ladiesCourt(id,name,b,{wall,edge,gate,hall,track,lawn,trees,lanterns,galleries,rockeries,water,keypoints},rows,decor){
 const n=+id.split('-').at(-1),east=id.startsWith('east'),[x,z]=[(b.x0+b.x1)*.5,(b.z0+b.z1)*.5];
 const entrance=n%2?'w':'e',back=n%2?'e':'w',sx=entrance==='w'?1:-1;
 const frontZ=b.z1-Math.min(11,(b.z1-b.z0)*.25),backZ=b.z0+10.2;
 const mid=z+.4, wx=back==='w'?b.x0:b.x1;
 const row={id,name,b,wing:east?'east-palaces':'west-palaces',frontZ,backZ,entryX:entrance==='w'?b.x0:b.x1,wx,mid,theme:themes[n]};
 rows.push(row);
 const w=b.x1-b.x0;
 hall(id+':main',rect(x-w*.255,b.z0+2.68,x+w*.255,b.z0+8.13),'ladies','s',true);
 const matched=id===LADY_HALL_VISTA.court;
 if(matched){
  hall(id+':chamber',rect(x-5.25,b.z1-5,x+5.25,b.z1-1.6),'ladies','n',false);
  for(const bed of LADY_HALL_VISTA.beds)lawn(bed,0);
 }else{
  hall(id+':chamber',rect(x+sx*w*.13-3.1,b.z1-5.0,x+sx*w*.13+3.1,b.z1-1.6),'ladies','n',false);
  edge(b.x0,mid,b.x1,mid,[{at:x,half:1.43}],2.19,.42);
  gate(id+':garden',name+' · проход в сад',x,mid,'z',1,false);
 }
 const frontPath=[[row.entryX,frontZ],[x,frontZ],[x,mid],[x,backZ],[wx,backZ]];
 track(frontPath,1.34,'residence');
 track([[x,b.z0+8.14],[x,backZ]],1.18,'residence');
 // A roofed walk runs beside each rear garden without interrupting the
 // street-facing entrance or the gap to the inner court.
 const gx=x-sx*w*.30, endZ=mid-1.44;
 track([[gx,b.z0+3.7],[gx,endZ]],1.35,'ladies',true);
 track([[gx,endZ],[x,endZ]],.98,'residence');
 const bedL=rect(x-w*.26,mid+.94,x-w*.10,frontZ-1.43);
 const bedR=rect(x+w*.10,mid+.94,x+w*.26,frontZ-1.43);
 for(const bed of [bedL,bedR])if(bed.z1-bed.z0>.55)lawn(bed,0);
 const fx=x+sx*w*.30, fz=mid-2.85, grows=rect(fx-3.3,fz-2.2,fx+3.3,fz+2.0);
 lawn(grows,0);
 decor.plots.push({x:fx,z:fz,kind:n===3?'bamboo':n===1?'rock':n===2||n===5?'pond':n===4?'pavilion':'peony',n,wing:row.wing});
 if(n===2||n===5){
  const pool=rect(fx-3.04,fz-1.84,fx+3.04,fz+1.57);
  water.push({id:id+':pond',b:pool});
 }else if(n===4){galleries.push({x:fx-2.2,z:fz,a:fx+2.2,b:fz,w:1.45,pavilion:true,carved:true});}
 else if(n===1){rockeries.push({x:fx+.7,z:fz,r:1.32,h:1.27},{x:fx-1.43,z:fz+.35,r:.61,h:.58});}
 else if(n===0){trees.push({x:fx+1.8,z:fz+.68,s:.68});}
 for(const s of [-1,1]){
  const bx=x+s*w*.25;
  decor.benches.push({x:bx,z:b.z1-2.0,w:1.9,d:.56});
  if(matched)lanterns.push([x+s*9.30,mid-1.2],[x+s*6.8,b.z0+8.8]);
  else lanterns.push([x+s*2.35,mid-1.55],[x+s*2.43,b.z0+8.8]);
 }
 keypoints.push({id:id+':forecourt',x,z:frontZ},{id:id+':back-garden',x,z:backZ});
 return row;
}
export function identifyLadies(rows,x,z){
 const q=rows.find(a=>has(a.b,x,z));
 if(!q)return null;
 const rear=z<q.mid;
 return {id:q.id+(rear?':garden':':courtyard'),zone:q.wing,label:q.name+' · '+(rear?q.theme.toLowerCase():'передний двор')};
}
export function recoverLadiesPoint(rows,p,canWalk){
 if(!p||!rows.some(r=>has(r.b,p.x,p.z)))return null;
 for(let d=.25;d<12;d+=.25)for(let a=0;a<24;a++){
  const t=a*Math.PI/12,x=p.x+Math.cos(t)*d,z=p.z+Math.sin(t)*d;
  if(canWalk(x,z))return {...p,x,z};
 }
 return null;
}
