'use strict';
(()=>{
 const source=document.getElementById('walk'),button=document.getElementById('enter-quarters');
 const wing=window.PT_PALACE_PLAN?.playable?.shinWing;
 if(!source||!button||!wing)return;
 const gate=wing.gates.find(g=>g.id==='shinRoom');
 if(!gate)return;
 let traveling=false,near=false;
 function enter(){
  if(traveling||!near||document.querySelector('dialog[open]'))return;
  traveling=true;
  try{sessionStorage.setItem('ptashka-quarters-entry','1');}catch{}
  location.assign('../junior-room/?from=corridor');
 }
 function check(){
  const raw=source.dataset.position;if(!raw)return;
  const [x,z,yaw]=raw.split(',').map(Number);
  const ahead=Math.abs(x-gate.x)<1.02&&z>=gate.z-.17&&z<gate.z+1.57&&Math.cos(yaw)>.25;
  const crossed=source.dataset.district==='shinRoom'&&z<gate.z-.29;
  near=ahead||crossed;
  button.hidden=!ahead||traveling||Boolean(document.querySelector('dialog[open]'));
  if(crossed)enter();
 }
 button.onclick=enter;
 document.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!button.hidden){e.preventDefault();enter();}});
 new MutationObserver(check).observe(source,{attributes:true,attributeFilter:['data-position']});
 addEventListener('pageshow',e=>{
  if(e.persisted&&traveling){location.replace('./?resume=1');}
  else check();
 });
})();
