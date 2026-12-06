'use strict';
window.PTASHKA_PROGRESS=(()=>{
 const key='ptashka-progress-v1',legacyKey='ptashka-web-v02';
 const owner=globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2);
 const parts=['prologue','cabinet','walk','quarters','ladyHall'];
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const cabinet=x=>object(x)&&typeof x.position==='string'&&Array.isArray(x.log)&&Array.isArray(x.seen);
 const valid={
  prologue:x=>object(x)&&Number.isFinite(x.time)&&x.time>=0&&['playing','complete','skipped'].includes(x.status),
  cabinet:x=>object(x)&&cabinet(x.state),
  quarters:x=>object(x)&&x.version===1&&typeof x.pose==='string'&&typeof x.outfit==='string',
  ladyHall:x=>object(x)&&x.version===1&&Number.isSafeInteger(x.beat)&&x.beat>=0&&typeof x.done==='boolean',
  walk:x=>object(x)&&[x.x,x.z,x.yaw,x.pitch].every(Number.isFinite)
 };
 const empty=()=>({version:1,active:null,owner:null});
 function read(){
  let existing;
  try{existing=JSON.parse(localStorage.getItem(key)||'null');}catch{}
  if(existing?.version===1){
   const out=empty();
   for(const p of parts)if(valid[p](existing[p]))out[p]=existing[p];
   if(parts.includes(existing.active)&&out[existing.active])out.active=existing.active;
   if(out.active&&typeof existing.owner==='string')out.owner=existing.owner;
   return out;
  }
  try{
   const state=JSON.parse(localStorage.getItem(legacyKey)||'null');
   if(cabinet(state))return {...empty(),active:'cabinet',cabinet:{state,labels:false}};
  }catch{}
  return empty();
 }
 function save(part,value,{claim=false}={}){
  if(!parts.includes(part)||!valid[part](value))return false;
  const before=read();
  if(!claim&&before.owner!==owner)return false;
  const writing={...before,active:part,owner,[part]:value};
  try{
   if(part==='prologue')writing.prologue={...value,watched:Math.max(Number.isFinite(before.prologue?.watched)?before.prologue.watched:0,Number.isFinite(value.watched)?value.watched:value.time),watchedAll:before.prologue?.watchedAll===true||value.status==='complete'};
   if(part==='walk')writing.walk={...value,visited:[...new Set([...(Array.isArray(before.walk?.visited)?before.walk.visited.filter(v=>typeof v==='string'):[]),value.label].filter(Boolean))].slice(-60)};
   if(before.active===part&&before.owner===owner&&JSON.stringify(before[part])===JSON.stringify(writing[part]))return true;
   localStorage.setItem(key,JSON.stringify(writing));return true;
  }catch{return false;}
 }
 function showMenuOnRefresh(){
  const script=document.currentScript;
  if(!script?.src||!/^https?:$/.test(location.protocol))return;
  if(performance.getEntriesByType?.('navigation')?.[0]?.type!=='reload')return;
  const home=new URL('.',script.src),url=new URL(location.href);
  if(!url.pathname.startsWith(home.pathname))return;
  const path=url.pathname.slice(home.pathname.length).replace(/index\.html$/,'');
  const sections={'cabinet.html':'cabinet','corridor/':'walk','junior-room/':'quarters','lady-hall/':'ladyHall'};
  const stage=sections[path];
  if(!stage||read().active!==stage)return;
  // Direct route/cinematic previews keep their own reload behavior.
  const q=url.searchParams;
  if(q.has('preview')||q.get('morning-visit')==='preview'||q.get('first-night')==='preview'||
    q.get('imperial-report')==='preview'||q.get('from')==='escort-preview')return;
  location.replace(home);
 }
 showMenuOnRefresh();
 return Object.freeze({key,read,save});
})();
