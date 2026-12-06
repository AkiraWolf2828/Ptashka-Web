'use strict';
(()=>{
 const walk=document.getElementById('walk'),next=document.getElementById('story-next'),dialog=document.getElementById('night-cinema');
 if(!walk||!next||!dialog||!window.PT_FIRST_NIGHT)return;
 const art=name=>'../lady-hall/before-bow/'+name+'.webp?v=before-bow-67';
 const road=[
  ['thought','Шин Хе','Как они меня примут? Одни девушки во дворце вдруг заболевали и угасали. Другие просились в придворные дамы, умоляли отпустить их или старались не попадаться государю на глаза.',art('gallery'),12200,'steps'],
  ['thought','Шин Хе','Выдохнуть могла только та, кого старшие не считали соперницей. Да и то до первой вести о ребёнке.',art('gallery-close'),8200]
 ];
 const cv=window.PT_FIRST_NIGHT.create({
  extra:{road},titles:{road:'Перед поклоном'},finishLabels:{road:'Продолжить путь'},
  onStep(){},onEnd(){if(walk.dataset.escortKind==='morning'&&walk.dataset.escortStop==='1'&&walk.dataset.escortStage==='dialogue')next.onclick?.();}
 });
 const keys=new Set(['KeyW','KeyA','KeyS','KeyD','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']);
 dialog.addEventListener('keydown',e=>{if(keys.has(e.code)){e.preventDefault();e.stopPropagation();}});
 next.addEventListener('click',e=>{
  if(walk.dataset.escortKind!=='morning'||walk.dataset.escortStop!=='1'||walk.dataset.escortStage!=='dialogue'||!next.onclick)return;
  e.stopImmediatePropagation();
  if(dialog.open)return;
  for(const code of keys)window.dispatchEvent(new KeyboardEvent('keyup',{code}));
  cv.start('road',0,true);
 },true);
 new MutationObserver(()=>{
  if(walk.dataset.escortKind==='morning'&&walk.dataset.escortStop==='1')cv.prefetch('road');
 }).observe(walk,{attributes:true,attributeFilter:['data-escort-stop','data-escort-kind']});
})();
