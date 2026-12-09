'use strict';
(()=>{
 const art=(series,i)=>'first-night-art/'+series+'-'+i+'.webp?v='+(series==='exam'&&i>=7?'exam-flow-61':'sharp-49');
 const evening=[
  ['action','В покоях','Умывшись холодной водой, Шин Хе наконец позволяет себе выдохнуть.',art('evening',1),5200],
  ['speech','Шин Хе','Вот жеж гад, прибить надо было',art('evening',2),4800],
  ['action','В покоях','Она осматривает ушиб справа под нижними рёбрами и меняет повязку. Затем достаёт белое платье для сна.',art('evening',2),5700],
  ['thought','Шин Хе','Теперь можно поужинать.',art('evening',3),5100]
 ];
 const wake=[
  ['action','До рассвета','Тихий стук в дверь.',art('morning',1),3700,'knock'],
  ['speech','Минь Минь · за дверью','Госпожа, мы принесли ваши вещи. Позволите войти?',art('morning',1),5300],
  ['speech','Шин Хе','Войдите.',art('morning',2),4000],
  ['action','В покоях','Служанки входят только после её ответа. Следом у двери появляется императорский лекарь.',art('morning',3),5600],
  ['speech','Лекарь','Я пришёл для осмотра. Без него вас не могут принять в гарем.',art('morning',3),5100],
  ['speech','Шин Хе','Я вас не звала. Придите позже.',art('exam',1),4400],
  ['speech','Лекарь','Это дворцовое правило, госпожа. Я не могу его обойти.',art('exam',1),4900],
  ['speech','Шин Хе','Я не согласна. Меня ждут на утреннем поклоне.',art('exam',1),4900],
  ['speech','Лекарь','Поклон подождёт. Снимите верхнее платье.',art('exam',1),4900],
  ['speech','Шин Хе','Нет. Я не стану раздеваться перед вами.',art('exam',1),5000],
  ['speech','Минь Минь','Госпожа, таков порядок. Я останусь рядом.',art('exam',1),4900],
  ['action','У ширмы','Шин Хе сама снимает ночное платье за ширмой. Грудь закрыта плотным светлым бельём.',art('exam',2),6000],
  ['action','Осмотр','От левой ключицы тянется тёмная полоска, уходя под ткань. У плеча со стороны спины лекарь замечает и другие старые следы.',art('exam',2),7200],
  ['action','Лекарь','Лекарь слегка наклоняется. Заметив рубцы на животе Шин Хе, он удивлённо приподнимает брови.',art('exam',7),5200],
  ['action','Осмотр','Чуть ниже пупка виден круглый рубец, левее него тянется длинный глубокий шрам. Справа, у нижних рёбер, свежий ушиб.',art('exam',5),7400],
  ['action','Лекарь','Он выпрямляется, берёт кисть и записывает увиденное.',art('exam',8),4700],
  ['speech','Лекарь','Справа больно при вдохе? Возможно, в ребре трещина.',art('exam',8),5500],
  ['speech','Лекарь','С такими шрамами вам не место во дворце. Я доложу Его Величеству, и вас отсюда выгонят. До тех пор оставайтесь в покоях.',art('exam',6),8800],
  ['action','Шин Хе','Она снова надела платье. Стоит лекарю отвернуться за шкатулкой, как Шин Хе закатывает глаза.',art('exam',4),6500],
  ['speech','Шин Хе','Как скажете. Буду ждать здесь.',art('exam',4),4400],
  ['thought','Шин Хе','Лишь бы он уже вышел.',art('exam',4),4400],
  ['action','Доклад лекаря','Старые шрамы, свежий ушиб и подозрение на трещину ребра. Лекарь настаивает, что Шин Хе не следует оставаться во дворце.','first-night-art/report.webp?v=sharp-49',8200]
 ];
 const reportArt=i=>'imperial-report-art/shot-'+String(i).padStart(2,'0')+'.webp?v=sharp-49';
 const report=[
  ['action','Большой зал','Утреннее собрание окончено. Последние сановники выходят из зала.',reportArt(1),4500],
  ['speech','Придворный','Ваше Величество, доклад лекаря о Пак Шин Хе.',reportArt(2),4200],
  ['action','Ка Мин','Он разворачивает свиток: старые шрамы, свежий ушиб, возможная трещина ребра.',reportArt(3),5200],
  ['action','Доклад лекаря','Лекарь ссылается на правила гарема и настаивает, что ей не место во дворце.',reportArt(4),5350],
  ['action','Ка Мин','Уголок его губ едва заметно дрогнул. Написанное его не удивило.',reportArt(5),4900],
  ['thought','Ка Мин','Возможно, потому она и держалась вчера так спокойно.',reportArt(6),4750],
  ['speech','Ка Мин','Это было ожидаемо.',reportArt(7),3300],
  ['speech','Ка Мин','Прикажите лекарю осмотреть её. Я хочу, чтобы раны не причиняли ей дискомфорта. Если потребуется, пусть применит лучшие мази и отвары.',reportArt(8),8300],
  ['action','У лекаря','Придворный передаёт приказ. Лекарь на миг замирает: он ждал совсем другого ответа.',reportArt(9),5350],
  ['speech','Лекарь','Однако… следует ли скрыть эти отметины? Есть способы сгладить их, сделать менее заметными…',reportArt(10),6400],
  ['speech','Придворный','Ты не ослышался. Император велел облегчить ей страдания, а не стирать следы её прошлого.',reportArt(11),5900],
  ['thought','Ка Мин','Ну и удружил ты, Пак. Хотел скрыть, чья она дочь. Теперь стоит им начать расспрашивать о шрамах, и всё всплывёт.',reportArt(12),7400],
  ['action','Ка Мин','',reportArt(13),4100],
  ['action','Большой зал','Ка Мин возвращается к государственным делам. Но к имени Шин Хе он ещё не раз вернётся мыслями.',reportArt(14),5900]
 ];
 const builtIn={evening,wake,report};
 const labels={speech:'Реплика',thought:'Мысль',action:'Действие'};
 function create({onStep,onEnd,extra={},titles={},finishLabels={},manualFinish=[]}){
  const scenes={...builtIn,...extra};
  const dialog=document.getElementById('night-cinema');
  const reading=dialog.querySelector('.cine-reading'),kindLabel=dialog.querySelector('[data-cine-kind]');
  const chapterLabel=dialog.querySelector('.cine-chapter'),pictures=[...dialog.querySelectorAll('img')],speaker=dialog.querySelector('[data-cine-speaker]'),caption=dialog.querySelector('[data-cine-caption]'),next=dialog.querySelector('[data-cine-next]'),pause=dialog.querySelector('[data-cine-pause]'),meter=dialog.querySelector('progress');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let sequence='',i=0,active=-1,timer,paused=false,token=0,audio,soundBeat=-1;
  let memoryImage,memoryBeat=-1;
  function clearMemory(){memoryImage?.remove();memoryImage=null;}
  function showMemory(path,stamp){
   if(!path||memoryBeat===i||document.hidden)return;
   const overlay=new Image();
   overlay.alt='';overlay.className='cine-memory';
   Object.assign(overlay.style,{zIndex:'1',opacity:'0',transition:'none'});
   overlay.src=path;
   overlay.decode().then(()=>{
    if(stamp!==token||!dialog.open||document.hidden)return;
    memoryBeat=i;memoryImage=overlay;pictures[0].parentElement.append(overlay);
    const drift=pictures[active]?.getAnimations().find(animation=>animation.animationName==='cine-drift');
    if(drift){
     const follow=overlay.animate(drift.effect.getKeyframes(),drift.effect.getTiming());
     follow.startTime=drift.startTime;
    }
    overlay.animate([
     {opacity:0,offset:0},{opacity:0,offset:.20},
     {opacity:.85,offset:.28},{opacity:.85,offset:.36},{opacity:0,offset:.45},
     {opacity:0,offset:.54},{opacity:1,offset:.63},{opacity:1,offset:.84},{opacity:0,offset:1}
    ],{duration:2700}).onfinish=()=>{if(memoryImage===overlay)clearMemory();};
   },()=>{});
  }
  const clear=()=>clearTimeout(timer);
  function armAudio(){
   try{audio??=new AudioContext();if(audio.state!=='running')audio.resume().catch(()=>{});}catch{}
  }
  function sound(cue){
   if(!cue||!audio||audio.state!=='running'||soundBeat===i)return;
   soundBeat=i;
   const tone=(at,hi,lo,level,tail)=>{
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+at;
    osc.frequency.setValueAtTime(hi,t);osc.frequency.exponentialRampToValueAtTime(lo,t+.085);
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(level,t+.009);
    gain.gain.exponentialRampToValueAtTime(.001,t+tail);
    osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+tail+.01);
   };
   if(cue==='knock')for(const at of [.19,.4,.69])tone(at,165,74,.105,.15);
   if(cue==='latch'){tone(.04,660,290,.034,.105);tone(.145,235,105,.037,.13);}
   if(cue==='steps')for(const [j,at] of [.16,.60,1.08].entries())tone(at,j%2?108:95,49,.028,.14);
  }
  function loadAhead(nextPath){
   if(nextPath){const img=new Image();img.src=nextPath;}
  }
  function clock(ms){clear();if(!paused&&!document.hidden)timer=setTimeout(advance,ms);}
  function draw(){
   clear();const stamp=++token,[kind,name,line,base,ms,cue,chapter,memory]=scenes[sequence][i];
   const reduced=motion.matches,path=(reduced&&memory)||base;
   next.setAttribute('aria-disabled','true');
   let visual;
   if(active<0||pictures[active].getAttribute('src')!==path){
    visual=pictures[(active+1)%2];visual.src=path;
   }
   function shown(){
    if(stamp!==token)return;
    if(visual?.naturalWidth){active=pictures.indexOf(visual);dialog.dataset.visual=String(active);}
    dialog.dataset.beat=String(i);next.removeAttribute('aria-disabled');
    if(titles[sequence]||chapter)chapterLabel.textContent='ПТАШКА · '+(chapter??titles[sequence]).toUpperCase();
    reading.hidden=!line;reading.dataset.kind=kind;kindLabel.textContent=labels[kind];speaker.textContent=name;
    caption.textContent=kind==='speech'?'- '+line:line;
    meter.max=scenes[sequence].length;meter.value=i+1;
    next.textContent=i===scenes[sequence].length-1?(finishLabels[sequence]??(sequence==='report'?'Вернуться к Шин Хе':'Завершить сцену')):'Далее';
    if(!reduced)showMemory(memory,stamp);loadAhead(scenes[sequence][i+1]?.[7]);loadAhead(scenes[sequence][i+1]?.[3]||(sequence==='wake'?report[0][3]:null));sound(cue);if(i+1<scenes[sequence].length||!manualFinish.includes(sequence))clock(ms);
   }
   if(visual){visual.decode().then(shown,shown);}else shown();
  }
  function advance(){
   if(!sequence||next.getAttribute('aria-disabled')==='true')return;
   clearMemory();
   if(i+1<scenes[sequence].length){i++;onStep(i,sequence);draw();return;}
   const finished=sequence;sequence='';clear();token++;dialog.close();onEnd(finished);
  }
  pause.onclick=()=>{paused=!paused;pause.textContent=paused?'Автовоспроизведение':'Пауза';if(paused)clear();else draw();};
  next.onclick=()=>{if(sequence&&scenes[sequence][i+1]?.[5])armAudio();advance();};
  document.addEventListener('visibilitychange',()=>{if(!sequence)return;if(document.hidden){clear();clearMemory();}else if(!paused)draw();});
  dialog.addEventListener('cancel',e=>{e.preventDefault();if(!paused)pause.click();});
  return {
   prefetch(mode){loadAhead(scenes[mode]?.[0]?.[3]);},
   start(mode,index=0,userGesture=false){
    index=Math.max(0,Math.min(scenes[mode].length-1,index));
    if(userGesture&&scenes[mode].some(frame=>frame[5]))armAudio();
    clearMemory();memoryBeat=-1;sequence=mode;i=index;active=-1;soundBeat=-1;paused=motion.matches;
    delete dialog.dataset.visual;delete reading.dataset.kind;reading.hidden=true;kindLabel.textContent='';speaker.textContent='';caption.textContent='';next.textContent='Далее';pause.textContent=paused?'Автовоспроизведение':'Пауза';
    chapterLabel.textContent=titles[mode]?'ПТАШКА · '+titles[mode].toUpperCase():mode==='report'?'ПТАШКА · ДОКЛАД ИМПЕРАТОРУ':'ПТАШКА · ПОКОИ ШИН ХЕ';
   dialog.setAttribute('aria-label',titles[mode]??(mode==='report'?'Доклад императору':'Сюжетная сцена'));
   dialog.dataset.sequence=mode;dialog.showModal();next.focus();draw();
   }
  };
 }
 window.PT_FIRST_NIGHT=Object.freeze({create});
})();
