'use strict';
(() => {
const $=id=>document.getElementById(id);
const art=typeof PROLOGUE_ART==='object'?PROLOGUE_ART:{};
const back=$('back'), cast=$('cast'), scene=$('frame'), title=$('film-title'), captions=$('captions');
const pause=$('pause'), skip=$('skip'), end=$('end'), progress=document.querySelector('#progress i');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const PA='Канцлер Пак', KA='Ка Мин';
const p=(image,x,h,motion='hold',bottom=0)=>({image,x,h,motion,bottom});
const shots=[
 {d:4,bg:'doors',title:'Пташка',eyebrow:'Пролог · первая встреча',actors:[]},
 {d:5,bg:'doors',actors:[p('shinVeiled',52,80,'arrive',-4)],line:'Северный вход. За последними дверями канцлер оставляет дочь ждать разрешения.'},
 {d:5,bg:'hall',door:true,actors:[p('pakBow',40,74,'arrive',-5)],who:PA,line:'Ваше Величество.'},
 {d:7,bg:'hall',actors:[p('pakFirst',38,81,'offer',-7)],who:PA,line:'Первый свиток — доклад о победе. Но в списках награждаемых нет имени ещё одного человека.'},
 {d:8,bg:'throne',actors:[p('kaWrite',62,60,'hold',5),p('pakSecond',24,82,'offer',-8)],who:PA,line:'Под его руководством добыли карты и разведданные. За него я готов поручиться головой.'},
 {d:6,bg:'hall',actors:[p('pakSecond',34,78,'hold',-8),p('shinVeiled',67,77,'arrive',-5)],who:PA,line:'Позвольте представить вам мою дочь. Единственную дочь, Пак Шин Хе.'},
 {d:5,bg:'hall',actors:[p('pakFirst',33,80,'hold',-8),p('shinKneel',64,63,'lower',-7)],line:'Двери закрываются. Шин Хе опускается на одно колено, как офицер. Левая рука остаётся на рукояти.'},
 {d:9,bg:'hall',actors:[p('pakSecond',31,83,'offer',-8),p('shinKneel',64,63,'hold',-7)],who:PA,line:'Пусть она оберегает вас как личный телохранитель. Примите её под своё крыло и примите как свою жену.'},
 {d:5,bg:'hall',actors:[{...p('shinKneel',55,91,'hold',-20),hideAt:1200},{...p('shinReveal',55,91,'reveal',-20),after:1050}],line:'Она снимает вуаль и встречает его взгляд. Несмотря на боль в ребре, не произносит ни слова.'},
 {d:5,bg:'throne',actors:[p('kaGuard',54,69,'hold',1)],who:KA,line:'Это покажется странным и подозрительным.'},
 {d:8,bg:'throne',actors:[p('kaListen',53,71,'hold',1)],who:KA,line:'Пусть она останется при дворце. Я обещаю, что никто не причинит ей вреда. Отведите её в её покои.'},
 {d:5,bg:'hall',actors:[p('pakFirst',34,76,'hold',-9),p('shinSword',63,66,'lower',-9)],line:'Шин Хе кладёт катану к его ногам, низко кланяется и молча уходит.'},
 {d:7,bg:'hall',actors:[p('pakBow',42,82,'leave',-9)],who:PA,line:'Простите, если моя просьба была слишком большой. Просто позвольте мне защитить её.'},
 {d:3,bg:'hall',actors:[p('pakReach',56,60,'lower',-5)],line:'Канцлер подбирает катану.'},
 {d:4,bg:'throne',actors:[p('kaGuard',52,68,'hold',1)],line:'Двери закрываются. Ка Мин остаётся один.'},
];
const starts=shots.map((x,i)=>shots.slice(0,i).reduce((a,b)=>a+b.d,0)*1000),total=shots.reduce((a,b)=>a+b.d,0)*1000;
let elapsed=0,stamp=null,playing=false,finished=false,index=-1,frame=0,anims=[];
function stopAnims(){for(const a of anims)a.cancel();anims=[];}
function animate(el,frames,opts){
 if(!el.animate)return;
 const a=el.animate(frames,{fill:'both',...opts});anims.push(a);return a;
}
function actor(spec,d){
 const image=document.createElement('img');image.className='actor '+(spec.image.startsWith('ka')?'ka':spec.image.startsWith('pak')?'pak':'shin');
 image.alt='';image.src=art[spec.image];image.style.setProperty('--x',spec.x+'%');image.style.setProperty('--h',spec.h+'%');image.style.setProperty('--bottom',spec.bottom+'%');
 cast.append(image);
 const tracks={
   arrive:[{transform:'translate(-8vw, 2%) scale(.91)',opacity:0},{transform:'translate(-3vw, 0) scale(.96)',opacity:1,offset:.55},{transform:'none',opacity:1}],
   offer:[{transform:'translate(-.6vw, 0) rotate(-1.7deg)'},{transform:'translate(.5vw, .5%) rotate(.5deg)'},{transform:'none'}],
   lower:[{transform:'translateY(-5%)',opacity:0},{transform:'none',opacity:1}],
   reveal:[{opacity:0,transform:'translateY(1%)'},{opacity:1,transform:'none'}],
   leave:[{opacity:1,transform:'none'},{opacity:1,transform:'translateX(-1vw)',offset:.65},{opacity:0,transform:'translateX(-10vw)'}],
   hold:[{transform:'none'},{transform:'translateY(-.32%)'},{transform:'none'}],
 };
 if(reduce.matches){
   if(spec.after)animate(image,[{opacity:0},{opacity:1}],{duration:1,delay:spec.after});
   if(spec.hideAt)animate(image,[{opacity:1},{opacity:0}],{duration:1,delay:spec.hideAt});
   return;
 }
 const duration=spec.motion==='leave'?d*1000:spec.motion==='hold'?d*1000:spec.motion==='arrive'?Math.min(2400,d*700):Math.min(1100,d*1000);
 animate(image,tracks[spec.motion],{duration,delay:spec.after||0,easing:'ease-in-out'});
 if(spec.hideAt)animate(image,[{opacity:1},{opacity:0}],{duration:160,delay:spec.hideAt});
}
function render(i){
 stopAnims();index=i;
 const shot=shots[i],duration=shot.d*1000;scene.dataset.shot=String(i);
 back.className=shot.bg;back.style.backgroundImage='url("'+art[shot.bg]+'")';
 cast.replaceChildren();title.replaceChildren();
 if(shot.title){
   const small=document.createElement('small');small.textContent=shot.eyebrow;
   const line=document.createElement('strong');line.textContent=shot.title;
   title.append(small,line);
   if(!reduce.matches)animate(title,[{opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.76},{opacity:0}],{duration});
 }
 $('speaker').textContent=shot.who||'';$('subtitle').textContent=shot.line||'';
 for(const item of shot.actors)actor(item,shot.d);
 if(shot.door&&!reduce.matches){
   for(const [side,clip,dir] of [['left','inset(0 50% 0 0)',-1],['right','inset(0 0 0 50%)',1]]){
     const layer=document.createElement('div');Object.assign(layer.style,{position:'absolute',inset:'0',clipPath:clip,backgroundImage:'url("'+art.doors+'")',backgroundSize:'cover',backgroundPosition:'center',zIndex:'3',filter:'brightness(.73)'});
     layer.dataset.door=side;cast.append(layer);animate(layer,[{transform:'none'},{transform:'translateX('+(dir*55)+'%)'}],{duration:1650,easing:'ease-in'});
   }
 }
 if(!reduce.matches){
   animate(back,[{transform:'scale(1.015)'},{transform:'scale(1.065) translateX('+(i%2?.6:-.6)+'%)'}],{duration,easing:'ease-out'});
   animate($('curtain'),[{opacity:.85},{opacity:0,offset:Math.min(.25,420/duration)},{opacity:0,offset:Math.max(.75,1-320/duration)},{opacity:i===shots.length-1?1:.42}],{duration});
 }
}
function tick(now){
 frame=0;if(!playing||finished||document.hidden){stamp=null;return;}
 if(stamp!==null)elapsed+=now-stamp;
 stamp=now;
 if(elapsed>=total){finish();return;}
 let i=index;
 while(i+1<shots.length&&elapsed>=starts[i+1])i++;
 if(i!==index)render(i);
 progress.style.transform='scaleX('+(elapsed/total)+')';
 frame=requestAnimationFrame(tick);
}
function resume(){
 if(finished||playing)return;
 playing=true;stamp=null;pause.textContent='Пауза';
 for(const a of anims)a.play();
 if(!frame)frame=requestAnimationFrame(tick);
}
function suspend(){
 playing=false;stamp=null;cancelAnimationFrame(frame);frame=0;
 for(const a of anims)a.pause();
 pause.textContent='Продолжить';
}
function finish(){
 if(finished)return;
 const transfer=document.activeElement===pause||document.activeElement===skip;
 suspend();stopAnims();finished=true;captions.hidden=true;$('bar').hidden=true;end.hidden=false;
 if(transfer)$('replay').focus({preventScroll:true});
}
function begin(){
 finished=false;elapsed=0;index=-1;end.hidden=true;captions.hidden=false;$('bar').hidden=false;pause.disabled=false;
 render(0);resume();
}
pause.onclick=()=>playing?suspend():resume();
skip.onclick=finish;
$('replay').onclick=()=>{begin();pause.focus({preventScroll:true});};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){stamp=null;cancelAnimationFrame(frame);frame=0;if(playing)for(const a of anims)a.pause();}
 else if(playing&&!finished){for(const a of anims)a.play();if(!frame)frame=requestAnimationFrame(tick);}
});
const required=['doors','hall','throne','shinVeiled','shinKneel','shinReveal','shinSword','pakBow','pakFirst','pakSecond','pakReach','kaWrite','kaGuard','kaListen'];
(async()=>{
 try{
  await Promise.race([Promise.all(required.map(k=>{
    if(!art[k])throw Error(k);
    const im=new Image();im.src=art[k];return im.decode();
  })),new Promise((_,no)=>setTimeout(()=>no(Error('timeout')),12000))]);
  if(!finished)begin();
 }catch{
  if(!finished)$('subtitle').textContent='Не удалось загрузить кадры пролога. Обнови страницу или открой кабинет.';
  skip.textContent='В кабинет';skip.onclick=()=>location.assign('../?cabinet=1');
 }
})();
})();
