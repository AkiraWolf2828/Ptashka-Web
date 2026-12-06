'use strict';
(()=>{
 const walk=document.getElementById('walk'),ask=document.getElementById('enter'),goal=document.getElementById('lunch-directions');
 const dlg=document.getElementById('night-cinema'),p=window.PTASHKA_PROGRESS,story=window.PT_LUNCH_STORY;
 if(!walk||!ask||!goal||!dlg||!p||!story||!window.PT_FIRST_NIGHT)return;
 const q=new URLSearchParams(location.search);
 if(q.has('preview')||q.get('morning-visit')==='preview'||q.get('first-night')==='preview'||q.get('from')==='escort-preview')return;
 if(p.read().ladyHall?.done!==true)return;
 const label=ask.firstChild;
 const message=goal.querySelector('span');
 const keys=new Set(['KeyW','KeyA','KeyS','KeyD','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']);
 let playing=false,auto=q.get('lunch')==='resume';
 const cv=window.PT_FIRST_NIGHT.create({
  extra:{petition:story.petition},titles:{petition:story.title},finishLabels:{petition:'Остаться у дверей'},
  onStep(beat){p.saveLunch({phase:'petition',beat});},
  onEnd(){playing=false;p.saveLunch({phase:'pending',beat:0});refresh();document.getElementById('view')?.focus();}
 });
 function refresh(){
  const phase=p.read().lunch?.phase;
  // Do not hide exploration or navigate to the normal cabinet while the
  // story has Shin Hye waiting on the other side of the door.
  const awaiting=phase==='pending';
  const heading=awaiting?'Государь ещё не ответил':'Обед без приглашения';
  if(goal.firstElementChild.textContent!==heading)goal.firstElementChild.textContent=heading;
  const line=awaiting?'Шин Хе ждёт у дверей. Евнух уже передал её просьбу.':
   ['journey','petition'].includes(phase)?'Подойди к кабинету Ка Мина. Шин Хе попросит передать, что хочет разделить с ним обед.':
    'Вернись в покои Шин Хе, в крыло младших наложниц.';
  if(message.textContent!==line)message.textContent=line;
  const active=['journey','petition','pending'].includes(phase);
  const title=awaiting?'Ожидать у дверей ':active?'Передать просьбу ':'Войти в кабинет ';
  if(label.nodeValue!==title)label.nodeValue=title;
  if(awaiting)ask.setAttribute('aria-disabled','true');else ask.removeAttribute('aria-disabled');
  const userDialog=Boolean(document.querySelector('dialog[open]'))||window.PTPalaceMap?.isOpen===true;
  goal.hidden=playing||userDialog||awaiting&&ask.hidden;
  if(auto&&phase==='petition'&&!ask.hidden&&!userDialog){
   auto=false;queueMicrotask(()=>ask.click());
  }
 }
 function intercept(e){
  const row=p.read().lunch;
  if(ask.hidden||!row||!['journey','petition','pending'].includes(row.phase))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(playing||row.phase==='pending'||Boolean(document.querySelector('dialog[open]')))return;
  for(const code of keys)window.dispatchEvent(new KeyboardEvent('keyup',{code}));
  const beat=row.phase==='petition'?row.beat:0;
  if(!p.saveLunch({phase:'petition',beat}))return;
  playing=true;cv.start('petition',beat,true);refresh();
 }
 ask.addEventListener('click',intercept,true);
 document.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey)intercept(e);},true);
 dlg.addEventListener('keydown',e=>{if(keys.has(e.code)){e.preventDefault();e.stopPropagation();}});
 // The normal movement loop continues to own the portal's visibility.
 let portalHidden=ask.hidden;
 new MutationObserver(()=>{if(portalHidden!==ask.hidden){portalHidden=ask.hidden;refresh();}}).observe(ask,{attributes:true,attributeFilter:['hidden']});
 for(const d of document.querySelectorAll('dialog'))new MutationObserver(refresh).observe(d,{attributes:true,attributeFilter:['open']});
 addEventListener('storage',e=>{if(e.key===p.key)refresh();});
 refresh();
 if(['journey','petition'].includes(p.read().lunch?.phase))cv.prefetch('petition');
})();
