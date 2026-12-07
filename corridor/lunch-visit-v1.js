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
 let playing=false,auto=q.get('lunch')==='resume'||p.read().lunch?.phase==='garden';
 const revis=mode=>mode==='meal'?3:2;
 const playable=['journey','petition','pending','meal','truth','garden'];
 const cv=window.PT_FIRST_NIGHT.create({
  extra:{petition:story.petition,meal:story.meal,truth:story.truth,garden:story.garden},
  titles:{petition:story.title,meal:story.mealTitle,truth:story.truthTitle,garden:story.gardenTitle},
  finishLabels:{petition:'Войти в личные покои',meal:'Выслушать Шин Хе',truth:'Продолжить в саду',garden:'Остаться у покоев'},
  onStep(beat,mode){p.saveLunch({phase:mode,beat,revision:revis(mode)});},
  async onEnd(mode){
   const next={petition:'meal',meal:'truth',truth:'garden'}[mode];
   if(next&&p.saveLunch({phase:next,beat:0,revision:revis(next)})){
    if(next==='garden')await window.PTFastTravel?.go('emperor','emperor:garden');
    cv.start(next,0);return;
   }
   if(mode==='garden'){
    p.saveLunch({phase:'afterWalk',beat:0,revision:2});
    await window.PTFastTravel?.go('east-palaces','east-palaces');
   }
   playing=false;refresh();document.getElementById('view')?.focus();
  }
 });
 function refresh(){
  const phase=p.read().lunch?.phase;
  const heading=phase==='afterWalk'?'После прогулки':phase==='garden'?story.gardenTitle:['meal','truth'].includes(phase)?story.mealTitle:story.title;
  if(goal.firstElementChild.textContent!==heading)goal.firstElementChild.textContent=heading;
  const line=phase==='afterWalk'?'Войди в свои покои.':phase==='garden'?'Шин Хе и Ка Мин вышли в сад.':['meal','truth'].includes(phase)?'Ка Мин принял Шин Хе в личных покоях. Продолжи сцену обеда.':
   ['journey','petition','pending'].includes(phase)?'Подойди к кабинету Ка Мина. Шин Хе попросит передать, что хочет разделить с ним обед.':
    'Из двора Чэнцянь-гуна: пройди под павильоном и поверни налево к Длинной восточной улице. Дальше — в крыло младших наложниц.';
  if(message.textContent!==line)message.textContent=line;
  const title=phase==='garden'?'Продолжить прогулку ':['meal','truth'].includes(phase)?'Продолжить обед ':phase==='pending'?'Узнать ответ Ка Мина ':playable.includes(phase)?'Передать просьбу ':'Войти в кабинет ';
  if(label.nodeValue!==title)label.nodeValue=title;
  ask.removeAttribute('aria-disabled');
  const userDialog=Boolean(document.querySelector('dialog[open]'))||window.PTPalaceMap?.isOpen===true;
  goal.hidden=playing||userDialog||phase==='complete';
  if(auto&&phase==='garden'&&window.PTFastTravel&&walk.dataset.position&&!userDialog){
   auto=false;queueMicrotask(()=>start(p.read().lunch));
  }
  if(auto&&['petition','meal','truth','pending'].includes(phase)&&!ask.hidden&&!userDialog){
   auto=false;queueMicrotask(()=>ask.click());
  }
 }
 function intercept(e){
  const row=p.read().lunch;
  if(ask.hidden||!row||!playable.includes(row.phase))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(playing||Boolean(document.querySelector('dialog[open]')))return;
  start(row);
 }
 function start(row){
  if(!row||!playable.includes(row.phase)||playing)return;
  for(const code of keys)window.dispatchEvent(new KeyboardEvent('keyup',{code}));
  const mode=['meal','truth','garden'].includes(row.phase)?row.phase:'petition';
  const oldMeal=mode==='meal'&&row.revision!==3;
  const carried=oldMeal?row.beat+(row.beat>25?2:0)+(row.beat>27?1:0):
   (mode!=='petition'||row.phase==='petition'&&row.revision===2)?row.beat:0;
  if(!p.saveLunch({phase:mode,beat:carried,revision:revis(mode)}))return;
  playing=true;cv.start(mode,carried,true);refresh();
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
 const startPhase=p.read().lunch?.phase;
 if(auto&&startPhase==='garden'){
  const ready=new MutationObserver(()=>{
   if(window.PTFastTravel&&walk.dataset.position){ready.disconnect();refresh();}
  });
  ready.observe(walk,{attributes:true,attributeFilter:['data-position']});
 }
 if(playable.includes(startPhase))cv.prefetch(['meal','truth','garden'].includes(startPhase)?startPhase:'petition');
})();
