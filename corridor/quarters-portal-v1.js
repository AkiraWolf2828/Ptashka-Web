'use strict';
(()=>{
 const source=document.getElementById('walk'),button=document.getElementById('enter-quarters');
 const gate=window.PT_PALACE_PLAN?.playable?.shinWing?.gates.find(g=>g.id==='shinRoom');
 if(!source||!button||!gate)return;
 let traveling=false,near=false;
 function check(){
  const raw=source.dataset.position;if(!raw)return;
  const [x,z,yaw]=raw.split(',').map(Number);
  let usable=false;
  try{const doors=JSON.parse(source.dataset.routeDoors||'[]');usable=doors.some(d=>d[0]===gate.id&&d[3]==='portal');}catch{}
  near=(window.PTStoryEscort?.canEnter()??true)&&usable&&Math.abs(x-gate.x)<1.17&&z>gate.z+.11&&z<gate.z+1.86&&(window.PTStoryEscort?.canEnter()||Math.cos(yaw)>.25);
  button.hidden=!near||traveling||Boolean(document.querySelector('dialog[open]'));
 }
 function enter(){
  check();
  if(traveling||!near||button.hidden)return;
  traveling=true;button.hidden=true;
  if(window.PTStoryEscort?.preview){location.assign('../junior-room/?preview=1&from=escort-preview');return;}
  try{sessionStorage.setItem('ptashka-quarters-entry','1');}catch{}
  location.assign('../junior-room/?from=corridor&v=lunch-68');
 }
 button.onclick=enter;
 document.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!button.hidden){e.preventDefault();enter();}});
 new MutationObserver(check).observe(source,{attributes:true,attributeFilter:['data-position','data-escort-stage']});
 addEventListener('pageshow',e=>{
  if(e.persisted&&traveling){location.replace('./?resume=1');}
  else check();
 });
})();
