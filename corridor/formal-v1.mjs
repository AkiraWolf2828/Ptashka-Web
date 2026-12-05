const rect=(x0,z0,x1,z1)=>({x0,z0,x1,z1});
const has=(b,x,z,p=0)=>x>=b.x0-p&&x<=b.x1+p&&z>=b.z0-p&&z<=b.z1+p;
const details={
 'west-culture':{front:'Уин · передний двор',back:'Уин · двор мастерской печати',garden:'pine'},
 'east-culture':{front:'Вэньхуа · двор перед залом',back:'Вэньхуа · двор у книжной галереи',garden:'stone'},
 ancestral:{front:'Храм предков · передний двор',back:'Храм предков · двор у главного фасада',garden:'ritual'}
};
export function formalTerraces(terraces,x){
 const main=terraces.filter(t=>t.id.startsWith('outer')).sort((a,b)=>a.top.z0-b.top.z0);
 if(main.length!==3)throw Error('Three ceremonial terraces required');
 const links=[];
 for(let i=1;i<main.length;i++){
  const n=main[i-1],s=main[i];
  const b=rect(x-7.15,n.top.z1,x+7.15,s.top.z0),link={b,h0:n.h,h1:s.h,zone:s.id};
  links.push(link);
  n.ramps=n.ramps.filter(r=>r.face!=='s');s.ramps=s.ramps.filter(r=>r.face!=='n');
  (n.joins??=[]).push({face:'s',b});(s.joins??=[]).push({face:'n',b});
 }
 return links;
}
export function bridgeElevation(links,x,z){
 const a=links.find(o=>has(o.b,x,z));if(!a)return null;
 return a.h0+(a.h1-a.h0)*(z-a.b.z0)/(a.b.z1-a.b.z0);
}
export function bridgeAt(links,x,z){
 const a=links.find(o=>has(o.b,x,z,.22));if(!a)return null;
 const {b}=a;
 if(z>=b.z0-.075&&z<=b.z1+.075&&(x<b.x0+.22||x>b.x1-.22))return false;
 if(z<b.z0||z>b.z1)return null;
 return {id:'formal-link:'+a.zone,zone:a.zone,label:'Белокаменный переход между залами',surface:'stone'};
}
export function ritualExterior(id,b,kit,out){
 const d=details[id];if(!d)return false;
 const {track,edge,gate,hall,lawn,trees,rockeries,lanterns,keypoints,exits}=kit;
 const x=(b.x0+b.x1)*.5,z=(b.z0+b.z1)*.5,depth=b.z1-b.z0,w=b.x1-b.x0;
 const split=b.z0+depth*.615,fx=b.z0+depth*.49,west=id==='ancestral'?Math.max(x-w*.36,291.5):x-w*.36;
 out.ritual.push({id,b,x,z,split,...d});
 hall(id+':principal',rect(x-w*.305,b.z0+4.4,x+w*.305,b.z0+Math.min(18,depth*.252)),'royal','s',true);
 for(const k of [-1,1]){
  const X=x+k*w*.31,gx=k<0?west:x+w*.36;
  hall(id+':wing:'+k,rect(X-3.1,b.z1-depth*.24,X+3.1,b.z1-3.4),'ritual','n',false);
  // Align the passage to the actual opening in the division wall. The
  // covered segments end either side of the gate canopy instead of through it.
  track([[gx,b.z0+depth*.41],[gx,split-3.3]],1.25,'ceremony',true);
  track([[gx,split-3.3],[gx,split+3.3]],1.23,'ceremony');
  track([[gx,split+3.3],[gx,b.z1-depth*.24-1.6]],1.25,'ceremony',true);
  track([[gx,fx],[x,fx]],1.29,'ceremony');
  lanterns.push([x+k*5.1,split+3.46],[x+k*5.1,split-5.3]);
  if(id!=='ancestral'){
   const gx=x+k*w*.215;
   lawn(rect(gx-4.1,fx-5.2,gx+4.1,fx+3.1),0);
   if(d.garden==='pine')trees.push({x:gx+.12,z:fx-2.7,s:.92});
   else rockeries.push({x:gx+.21,z:fx-1.6,r:1.55,h:1.33});
  }else{
   const p={x:x+k*6.6,z:fx-2.4,r:.66};out.ritualObjects.push({...p,kind:'bronze'});
  }
 }
 {edge(b.x0,split,b.x1,split,[{at:x,half:1.43},{at:west,half:1.43},{at:x+w*.36,half:1.43}],2.24,.46);
 for(const [a,k] of [[x,'axis'],[west,'west'],[x+w*.36,'east']])gate(id+':inner:'+k,d.back,a,split,'z',1,false);}
 track([[x,b.z0+depth*.274],[x,b.z1]],2.62,'ceremony');
 const at=b.z1-(id==='ancestral'?5:Math.min(11,depth*.25));
 const bypass=b.z1-1.56;
 for(const k of [-1,1]){
  if(!exits.includes(k<0?'w':'e'))continue;
  const e=k<0?b.x0:b.x1,side=e-k*2.15;
  track([[e,at],[side,at],[side,bypass],[x,bypass]],1.13,'ceremony');
 }
 keypoints.push({id:id+':ritual-front',x,z:split+7},{id:id+':ritual-back',x,z:fx-3.1});
 return true;
}
export function ritualArea(data,x,z){
 const a=data.find(o=>has(o.b,x,z));return a?{id:a.id+(z<a.split?':inner':':forecourt'),zone:a.id,label:z<a.split?a.back:a.front}:null;
}
export function safeRitualPoint(rows,p,check){
 if(!p||!rows.some(r=>has(r.b,p.x,p.z)))return null;
 for(let d=.25;d<13;d+=.25)for(let a=0;a<24;a++){
  const t=a*Math.PI/12,x=p.x+Math.cos(t)*d,z=p.z+Math.sin(t)*d;
  if(check(x,z))return {...p,x,z};
 }
 return null;
}
