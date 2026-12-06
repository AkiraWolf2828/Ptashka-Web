'use strict';
(()=>{
 const art=(series,i)=>'first-night-art/'+series+'-'+i+'.webp';
 const evening=[
  ['action','В покоях','Умывшись холодной водой, Шин Хе наконец позволяет себе выдохнуть.',art('evening',1),5200],
  ['thought','Шин Хе','Вот где он меня достал…',art('evening',2),4800],
  ['action','В покоях','Она осматривает ушиб справа под нижними рёбрами и меняет повязку. Затем достаёт белое платье для сна.',art('evening',2),5700],
  ['action','В покоях','Чистая ткань мягко ложится на плечи. Теперь можно поужинать.',art('evening',3),5100]
 ];
 const wake=[
  ['action','До рассвета','Тихий стук в дверь.',art('morning',1),3700,'knock'],
  ['speech','Минь Минь · за дверью','Госпожа, мы принесли ваши вещи. Позволите войти?',art('morning',1),5300],
  ['speech','Шин Хе','Войдите.',art('morning',2),4000],
  ['action','В покоях','Служанки входят только после её ответа. Следом у двери появляется императорский лекарь.',art('morning',3),5600],
  ['speech','Лекарь','Прежде чем вас примут в гарем, я обязан провести осмотр.',art('morning',3),5300],
  ['speech','Шин Хе','Осмотр можно отложить? Мне ещё нужно явиться на утренний поклон.',art('morning',4),5700],
  ['speech','Минь Минь','Таков дворцовый порядок, госпожа.',art('morning',4),4300],
  ['speech','Лекарь','Давние шрамы… А правая сторона болит при вдохе? Возможно, пострадало ребро.',art('morning',4),6100],
  ['speech','Лекарь','Оставайтесь в покоях и ждите решения Его Величества.',art('morning',4),5300],
  ['action','Доклад лекаря','Старые шрамы, свежий ушиб и подозрение на трещину ребра. Лекарь считает, что Шин Хе не следует оставаться во дворце.','first-night-art/report.webp',8200]
 ];
 const scenes={evening,wake};
 const labels={speech:'Реплика',thought:'Мысль',action:'Действие'};
 function create({onStep,onEnd}){
  const dialog=document.getElementById('night-cinema');
  const reading=dialog.querySelector('.cine-reading'),kindLabel=dialog.querySelector('[data-cine-kind]');
  const pictures=[...dialog.querySelectorAll('img')],speaker=dialog.querySelector('[data-cine-speaker]'),caption=dialog.querySelector('[data-cine-caption]'),next=dialog.querySelector('[data-cine-next]'),pause=dialog.querySelector('[data-cine-pause]'),meter=dialog.querySelector('progress');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let sequence='',i=0,active=-1,timer,paused=false,token=0,audio,soundPlayed=false;
  const clear=()=>clearTimeout(timer);
  function knocks(){
   if(!audio||audio.state!=='running'||soundPlayed)return;
   soundPlayed=true;
   for(const at of [.19,.4,.69]){
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+at;
    osc.type='triangle';osc.frequency.setValueAtTime(165,t);osc.frequency.exponentialRampToValueAtTime(74,t+.09);
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.105,t+.009);gain.gain.exponentialRampToValueAtTime(.001,t+.15);
    osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.16);
   }
  }
  function loadAhead(nextPath){
   if(nextPath){const img=new Image();img.src=nextPath;}
  }
  function clock(ms){clear();if(!paused&&!document.hidden)timer=setTimeout(advance,ms);}
  function draw(){
   clear();const stamp=++token,[kind,name,line,path,ms,cue]=scenes[sequence][i];
   let visual;
   if(active<0||pictures[active].getAttribute('src')!==path){
    visual=pictures[(active+1)%2];visual.src=path;
   }
   function shown(){
    if(stamp!==token)return;
    if(visual?.naturalWidth){active=pictures.indexOf(visual);dialog.dataset.visual=String(active);dialog.dataset.beat=String(i);}
    reading.dataset.kind=kind;kindLabel.textContent=labels[kind];speaker.textContent=name;
    caption.textContent=kind==='speech'?'- '+line:line;
    meter.max=scenes[sequence].length;meter.value=i+1;
    next.textContent=i===scenes[sequence].length-1?'Завершить сцену':'Далее';
    loadAhead(scenes[sequence][i+1]?.[3]);if(cue==='knock')knocks();clock(ms);
   }
   if(visual){visual.decode().then(shown,shown);}else shown();
  }
  function advance(){
   if(!sequence)return;
   if(i+1<scenes[sequence].length){i++;onStep(i);draw();return;}
   const finished=sequence;sequence='';clear();token++;dialog.close();onEnd(finished);
  }
  pause.onclick=()=>{paused=!paused;pause.textContent=paused?'Автовоспроизведение':'Пауза';if(paused)clear();else draw();};
  next.onclick=advance;
  document.addEventListener('visibilitychange',()=>{if(!sequence)return;if(document.hidden)clear();else if(!paused)draw();});
  dialog.addEventListener('cancel',e=>{e.preventDefault();if(!paused)pause.click();});
  return {
   prefetch(mode){loadAhead(scenes[mode]?.[0]?.[3]);},
   start(mode,index=0,userGesture=false){
    index=Math.max(0,Math.min(scenes[mode].length-1,index));
    if(userGesture&&mode==='wake')try{audio??=new AudioContext();audio.resume().catch(()=>{});}catch{}
    sequence=mode;i=index;active=-1;soundPlayed=false;paused=motion.matches;
    delete dialog.dataset.visual;delete reading.dataset.kind;kindLabel.textContent='';speaker.textContent='';caption.textContent='';next.textContent='Далее';pause.textContent=paused?'Автовоспроизведение':'Пауза';
    dialog.dataset.sequence=mode;dialog.showModal();next.focus();draw();
   }
  };
 }
 window.PT_FIRST_NIGHT=Object.freeze({create});
})();
