'use strict';
(()=>{
 const source=document.getElementById('walk'),button=document.getElementById('enter-lady-hall'),goal=document.getElementById('morning-directions');
 if(!source||!button||!goal)return;
 const q=new URLSearchParams(location.search),preview=q.get('morning-visit')==='preview',exitPreview=preview&&q.get('from')==='hall';
 let ready=false,previewDone=false;
 if(preview)try{ready=sessionStorage.getItem('ptashka-morning-preview-ready')==='1';previewDone=JSON.parse(sessionStorage.getItem('ptashka-lady-hall-preview-v1')||'null')?.done===true;}catch{}
 let traveling=false,canOpen=false;
 const progress=window.PTASHKA_PROGRESS,initial=progress?.read(),visited=preview?(previewDone||exitPreview):initial?.ladyHall?.done===true,
   allowed=preview?(ready||exitPreview):initial?.quarters?.firstNight?.phase==='complete'&&(initial?.quarters?.outfit==='visit'||visited);
 const xHall=262,zHall=-204.87;
 function refresh(){
  const raw=source.dataset.position;if(!raw)return;
  const [x,z,yaw]=raw.split(',').map(Number);
  const blocked=Boolean(document.querySelector('dialog[open]'))||window.PTPalaceMap?.isOpen===true;
  const escorted=visited||window.PTMorningEscort?.canEnter()===true;
  canOpen=allowed&&escorted&&!traveling&&!blocked&&Math.abs(x-xHall)<1.17&&z>zHall+.18&&z<zHall+2.18&&Math.cos(yaw)>.25;
  button.hidden=!canOpen;
  goal.hidden=!allowed||visited||blocked||traveling||canOpen||window.PTMorningEscort?.active()===true;
  if(goal.hidden)return;
  const note=!escorted?'Минь Минь ждёт у двери покоев Шин Хе.':z>-110?'Через двор младших наложниц и боковой проход — во двор сопровождения.':
     z>-141&&x<289?'Через восточные ворота двора сопровождения — на Длинную восточную улицу.':
     x>=282&&z>-187?'По Длинной восточной улице на север, до ворот Чэнцянь-гуна.':
     x>=282?'Чэнцянь-гун — слева от улицы. Войди в его передний двор.':
     'Через проход к пруду. Зал прямо за садом.';
  const caption=goal.querySelector('span');if(caption.textContent!==note)caption.textContent=note;
 }
 async function enter(e){
  refresh();if(!canOpen)return;
  e?.preventDefault();traveling=true;refresh();
  const opened=await window.PTLadyHallDoor?.open();
  if(!opened){traveling=false;refresh();return;}
  if(!preview)try{sessionStorage.setItem('ptashka-lady-hall-entry','1');}catch{}
  location.assign(preview?'../lady-hall/?preview=1&v=recognition-65':'../lady-hall/?from=corridor&v=recognition-65');
 }
 button.addEventListener('click',enter);
 addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey)enter(e);});
 new MutationObserver(refresh).observe(source,{attributes:true,attributeFilter:['data-position','data-escort-stage']});
 addEventListener('pageshow',()=>{traveling=false;window.PTLadyHallDoor?.reset();refresh();});
 refresh();
})();
