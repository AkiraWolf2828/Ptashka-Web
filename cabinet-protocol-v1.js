'use strict';
window.PTASHKA_PROTOCOL=(()=>{
 const details={
  emperor:['Ка Мин','С порога ты видишь, как Ка Мин ведёт кистью по бумаге. Когда он поворачивает голову, свет ложится на тонкий шрам на щеке. Ты замечаешь, как легко принять его неторопливость за равнодушие.'],
  window:['Окна','С порога видно, как свет дробится о деревянную решётку. Сам двор отсюда не разглядеть.'],
  screen:['Ширма','Издали видны золотые силуэты драконов вокруг солнечного диска. Ширма скрывает часть комнаты: зачем её поставили именно так, отсюда не понять.'],
  desk:['Письменный стол','На столе лежат кисти и бумаги. С порога виден их порядок, но не написанное на них.'],
  books:['Книги','С корешков виден золотой блеск, но названий с порога не прочесть. Интересно, какие из этих книг он открывает для себя.'],
  scrolls:['Свитки','На боковом столике сложены перевязанные свитки. Не твоё дело читать их без приглашения.'],
  flowers:['Цветущие ветви','В строгом кабинете светлые ветви бросаются в глаза. На миг ты перестаёшь думать о том, куда девать руки.'],
  incense:['Курильница','Над бронзовой чашей вьётся дым. По знакомому древесному запаху ты узнаёшь благовония, но резьбу отсюда не разглядеть.'],
  rug:['Ковёр','Золотой узор ведёт к возвышению. Ты удерживаешься у порога: перейти эту границу без приглашения было бы неуместно.'],
  exit:['Дверь','Дверь у тебя за спиной. Ты сможешь выйти, когда Ка Мин завершит аудиенцию.']
 };
 const first={speaker:'Шин Хе',text:'Ты остаёшься у порога. Ка Мин занят бумагами. Пока он не обратился к тебе, можно поклониться, рассмотреть его издали или перевести взгляд на убранство кабинета.'};
 const stages=['waiting','listening','dismissal','released'];
 const finite=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(v)?v:0));
 function normalize(s){
  if(!s.audience||s.audience.version!==1){
   const released=s.ended===true;
   s.audience={version:1,phase:released?'released':'waiting',gaze:{x:0,y:0},noticed:[],observedByKa:[],spoke:[],
    content:released?{speaker:'Шин Хе',text:'Аудиенция окончена. За дверью начинается дворцовая галерея.'}:{...first}};
  }
  const a=s.audience;
  if(!stages.includes(a.phase))a.phase='waiting';
  if(s.ended)a.phase='released';
  s.ended=a.phase==='released';
  // This is a fixed point in the room. Camera direction is a separate state.
  s.position='entry';s.mode=s.ended?'end':'audience';s.held=null;s.posture='стоит';
  if(!a.gaze||typeof a.gaze!=='object')a.gaze={x:0,y:0};
  a.gaze.x=finite(a.gaze.x,-4.1,4.1);a.gaze.y=finite(a.gaze.y,-3.3,3.3);
  for(const field of ['noticed','observedByKa','spoke'])if(!Array.isArray(a[field]))a[field]=[];
  if(!a.content||typeof a.content.text!=='string')a.content={...first};
  return a;
 }
 function bind({get,stage,caption,speaker,choices,show,hide,draw,save,cue,log,openMenu,openJournal}){
  let drag=null,suppress=0;
  const st=()=>get(),state=()=>normalize(st());
  const only=(id,field='observedByKa')=>{
   const a=state();if(a[field].includes(id))return false;
   a[field].push(id);st().turn=(Number(st().turn)||0)+1;return true;
  };
  function line(text,who='Шин Хе',pose,redraw=true){
   const a=state();a.content={speaker:who,text};st().text=text;st().speaker=who;
   if(pose)cue(pose);
   if(redraw)draw();
  }
  function greet(formal){
   const a=state();if(a.phase!=='waiting')return;
   if(formal){st().bowed=true;if(only('bow'))log('Ка Мин ответил на поклон Шин Хе.');}
   else if(only('wait'))log('Шин Хе дождалась, пока Ка Мин сам заговорит.');
   a.phase='listening';st().met=true;st().noticed=true;
   const reply=formal?'Ка Мин отвечает коротким кивком. «Я выслушал вашего отца, госпожа Пак».':'Ка Мин заканчивает строку и откладывает кисть. «Я выслушал вашего отца, госпожа Пак».';
   line(reply,'Ка Мин',formal?'nod':'listen');
  }
  function lookBack(){
   const a=state();if(a.phase==='dismissal'||a.phase==='released')return;
   if(!only('glance'))return;
   st().noticed=true;log('Ка Мин заметил, что Шин Хе чуть дольше обычного не отвела взгляд.');
   line('Ты встречаешь его взгляд и отводишь глаза лишь через миг. Ка Мин чуть медлит, прежде чем снова заговорить. Было ли это удивление, с порога не понять.','Шин Хе','notice');
  }
  function thanks(){
   const a=state();if(a.phase!=='listening'||!only('thanks','spoke'))return;
   log('Шин Хе поблагодарила Ка Мина за то, что он выслушал её отца.');
   line('«Благодарность оставим на потом. Во дворце важнее терпение», — говорит он. В его голосе нет ни отказа, ни обещания большего.','Ка Мин','listen');
  }
  function askLeave(){
   const a=state();if(a.phase!=='listening')return;
   a.phase='dismissal';
   if(only('leaveRequest','spoke'))log('Шин Хе попросила позволения откланяться.');
   const intro=a.observedByKa.includes('glance')?'Ка Мин ещё мгновение смотрит на тебя, затем кивает. ':'Ка Мин кивает. ';
   line('«Если у Вашего Величества больше нет ко мне вопросов, позвольте откланяться». '+intro+'«Вы останетесь при дворце под моей защитой. Вам отведут покои. Ступайте».','Аудиенция','dismiss');
  }
  function closeAudience(){
   const a=state();if(a.phase!=='dismissal')return;
   if(only('dismissed'))log('Аудиенция закончена. Шин Хе позволено уйти.');
   a.phase='released';st().ended=true;st().mode='end';st().position='entry';
   line('Ты склоняешь голову, делаешь шаг назад и только у двери поворачиваешься. За порогом начинается галерея.','Шин Хе','dismiss');
  }
  function moveGaze(x,y){const a=state();a.gaze.x=finite(x,-4.1,4.1);a.gaze.y=finite(y,-3.3,3.3);paintGaze();}
  function paintGaze(){
   const g=state().gaze;
   stage.style.setProperty('--pt-gaze-x',g.x.toFixed(2)+'%');
   stage.style.setProperty('--pt-gaze-y',g.y.toFixed(2)+'%');
   stage.dataset.gaze=[g.x.toFixed(2),g.y.toFixed(2)].join(',');
  }
  const perspectives={window:[3.25,.25],flowers:[3.6,.24],scrolls:[2.8,-1.2],emperor:[-1.6,.23],desk:[-1.7,-.85],screen:[-2.7,.74],books:[-3.52,.62],incense:[-3.48,-.78],rug:[-.85,-1.7],exit:[0,-.8]};
  function inspect(id){
   const a=state();if(a.phase==='released'){if(id==='exit')paint();return;}
   if(!Object.hasOwn(details,id))return;
   const d=details[id],v=perspectives[id];if(v)moveGaze(v[0],v[1]);
   if(only(id,'noticed')&&id!=='exit'){
    if(!st().seen.includes(id))st().seen.push(id);
    log('Замечено издали: '+d[0].toLowerCase()+'.');
   }
   line(d[1],d[0]);
  }
  function pick(text,action,minor=false){
   const b=document.createElement('button');b.type='button';b.textContent=text;
   if(minor)b.className='protocol-quiet';
   // Handle touchend itself: after a stage drag Chromium can omit the
   // synthesized click. Prevent a second, retargeted click after repaint.
   let start=null;
   b.addEventListener('touchstart',e=>{
    if(e.touches.length!==1){start=null;return;}
    const t=e.changedTouches[0];start={id:t.identifier,x:t.clientX,y:t.clientY};
   },{passive:true});
   b.addEventListener('touchcancel',()=>{start=null;});
   b.addEventListener('touchend',e=>{
    const p=start,t=e.changedTouches[0];start=null;
    if(!p||!t||t.identifier!==p.id||Math.hypot(t.clientX-p.x,t.clientY-p.y)>11||
       !b.contains(document.elementFromPoint(t.clientX,t.clientY)))return;
    if(e.cancelable)e.preventDefault();
    action();
   },{passive:false});
   b.onclick=action;
   choices.append(b);
  }
  function paint(){
   const a=state();stage.dataset.audiencePhase=a.phase;paintGaze();
   stage.setAttribute('aria-label','Первая аудиенция, вид с порога. Проведи по сцене или нажми стрелки, чтобы осмотреться.');
   caption.textContent=a.content.text;speaker.textContent=a.content.speaker;
   choices.replaceChildren();
   if(a.phase==='waiting'){
    pick('Поклониться',()=>greet(true));
    pick('Дождаться, когда он заговорит',()=>greet(false));
    if(!a.noticed.includes('emperor'))pick('Рассмотреть Ка Мина',()=>inspect('emperor'),true);
   }else if(a.phase==='listening'){
    if(!a.observedByKa.includes('glance'))pick('На миг задержать взгляд',lookBack);
    if(!a.spoke.includes('thanks'))pick('Поблагодарить',thanks);
    pick('Попросить позволения откланяться',askLeave);
   }else if(a.phase==='dismissal'){
    pick('Откланяться',closeAudience);
   }else{
    pick('Выйти из кабинета',openMenu.exit);
   }
   if(a.phase!=='released')pick('Посмотреть по сторонам',hide,true);
   const more=document.createElement('details');more.className='protocol-tools';
   const title=document.createElement('summary');title.textContent='Дневник и меню';more.append(title);
   const row=document.createElement('div');row.className='protocol-secondary';more.append(row);
   for(const [text,fn] of [['Дневник',openJournal],['Меню игры',openMenu.menu]]){
    const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;row.append(b);
   }
   choices.append(more);show();
  }
  stage.addEventListener('pointerdown',e=>{
   if(e.button!==0||drag||state().phase==='released')return;
   suppress=0;
   if(e.target.closest?.('#panel,button,input,summary'))return;
   const g=state().gaze;drag={id:e.pointerId,x:e.clientX,y:e.clientY,gx:g.x,gy:g.y,moved:false};
  });
  stage.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&Math.hypot(dx,dy)<7)return;
   if(!drag.moved){drag.moved=true;try{stage.setPointerCapture(e.pointerId);}catch{}}
   moveGaze(drag.gx+dx*.034,drag.gy+dy*.031);
  });
  function drop(e){
   if(drag?.id!==e.pointerId)return;
   if(drag.moved){suppress=performance.now()+240;save();}
   drag=null;
  }
  for(const e of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(e,drop);
  stage.addEventListener('pointerleave',e=>{if(!drag?.moved)drop(e);});
  stage.addEventListener('click',e=>{if(performance.now()<suppress){e.preventDefault();e.stopImmediatePropagation();}},true);
  addEventListener('keydown',e=>{
   const steps={ArrowLeft:[1.35,0],ArrowRight:[-1.35,0],ArrowUp:[0,1.1],ArrowDown:[0,-1.1]};
   if(!Object.hasOwn(steps,e.key)||state().phase==='released'||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('dialog[open]')||e.target.matches?.('input,textarea,select'))return;
   e.preventDefault();const [x,y]=steps[e.key],g=state().gaze;moveGaze(g.x+x,g.y+y);save();
  });
  return {paint,inspect};
 }
 return Object.freeze({normalize,bind});
})();
