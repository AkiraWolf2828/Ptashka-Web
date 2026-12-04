'use strict';
(() => {
const $=id=>document.getElementById(id);
const art={...(typeof PROLOGUE_ART==='object'?PROLOGUE_ART:{}),...(typeof PROLOGUE_EMOTION_ART==='object'?PROLOGUE_EMOTION_ART:{}),...(typeof PROLOGUE_DINNER_ART==='object'?PROLOGUE_DINNER_ART:{})};
const back=$('back'), cast=$('cast'), scene=$('frame'), title=$('film-title'), captions=$('captions');
const pause=$('pause'), skip=$('skip'), end=$('end'), progress=document.querySelector('#progress i');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const PA='Канцлер Пак', KA='Ка Мин';
const p=(image,x,h,motion='hold',bottom=0)=>({image,x,h,motion,bottom});
const shots=[
 {d:4,bg:'doors',title:'Пташка',eyebrow:'Пролог · первая встреча',actors:[]},
 {d:7,bg:'embrace',actors:[],line:'Накануне. Шин Хе обнимает отца и шёпотом благодарит его за прощение.'},
 {d:7,bg:'dinner',focus:'father',actors:[],line:'Отец уговаривает её доесть и расспрашивает о том, что она видела на поле боя. Закончив ужин, Шин Хе кланяется ему.'},
 {d:7,bg:'dinner',focus:'father',actors:[],who:PA,line:'Шин Хе, прошу тебя, не забудь. Одень своё самое лучшее платье. Ты должна быть самой красивой!'},
 {d:7,bg:'dinner',focus:'daughter',actors:[],who:'Шин Хе',line:'Отец. Если я красивая, то мою красоту и в обносках не скрыть!'},
 {d:5,bg:'dinner',focus:'wide',actors:[],line:'Она улыбается. Пак хмурится, но только машет рукой: знает, что дочь всё равно сделает по-своему.'},
 {d:7,bg:'court',actors:[],line:'Накануне. Шин Хе задерживается во внутреннем дворе. Над крышей падает звезда.'},
 {d:7,bg:'court',actors:[],who:'Шин Хе · про себя',line:'Мира и безопасности близким. Завтра она уйдёт во дворец, а друзья ещё ничего не знают.'},
 {d:7,bg:'doors',actors:[p('shinVeiled',60,88,'arrive',-5)],line:'Северный вход. Чёрное ханфу вместо нарядного платья, любимая заколка и катана на поясе. Она готовилась к встрече как воин, не как невеста.'},
 {d:7,bg:'doors',actors:[p('shinVeiled',62,93,'hold',-8)],line:'У стражи отец отстоял её право оставить меч. Теперь он велит ждать у последних дверей и входит первым.'},
 {d:6,bg:'anxiety',actors:[],line:'Евнух и две служанки молчат. Под вуалью видны только глаза. Правая рука Шин Хе медленно сжимается в кулак.'},
 {d:6,bg:'hall',door:true,imperial:['write','listen',1400],actors:[p('pakBow',40,74,'arrive',-5)],who:PA,line:'Ваше Величество.'},
 {d:8,bg:'hall',imperial:['listen','write',3200],actors:[p('pakFirst',38,81,'offer',-7)],who:PA,line:'Первый свиток — доклад о победе. Почести получат генералы и офицеры, вернувшие гарнизоны в столицу.'},
 {d:8,bg:'throne',actors:[p('kaWrite',62,60,'hold',5),p('pakSecond',24,82,'offer',-8)],who:PA,line:'Но я хотел бы отметить работу ещё одного человека. Его имени нет ни в одном из списков в ваших руках.'},
 {d:8,bg:'hall',imperial:['write','listen',2200],actors:[p('pakSecond',38,82,'offer',-8)],who:PA,line:'Под его руководством добыли разведданные и карты, уничтожили склады и передали противнику ложные сведения. За него я готов поручиться головой.'},
 {d:7,bg:'hall',imperial:['listen','guard',2600],actors:[p('pakSecond',34,78,'hold',-8),p('shinVeiled',66,77,'arrive',-5)],who:PA,line:'Позвольте представить вам мою дочь. Единственную дочь, Пак Шин Хе.'},
 {d:7,bg:'hall',imperial:['guard','listen',2400],actors:[p('pakFirst',33,80,'hold',-8),p('shinKneel',64,63,'lower',-7)],line:'Она ждёт, пока двери за спиной закроются, останавливается на одном уровне с отцом и опускается на колено. Левая рука остаётся на рукояти.'},
 {d:8,bg:'hall',imperial:['listen'],actors:[p('pakSecond',31,83,'offer',-8),p('shinKneel',64,63,'hold',-7)],who:PA,line:'Она владеет мечом и луком, обучена каллиграфии, музыке и манерам. Я хотел бы, чтобы она сопровождала вас лично и оберегала как телохранитель.'},
 {d:9,bg:'hall',imperial:['listen','guard',2200],actors:[p('pakBow',32,82,'hold',-8),p('shinKneel',64,63,'hold',-7)],who:PA,line:'Примите её под своё крыло. Пусть это будет моей первой просьбой: примите как свою жену и не дайте злым языкам опорочить её имя.'},
 {d:6,bg:'throne',actors:[{...p('kaListen',53,69,'hold',1),hideAt:2200},{...p('kaGuard',53,69,'reveal',1),after:2050}],line:''},
 {d:7,bg:'hall',imperial:['guard'],actors:[p('shinKneel',55,94,'hold',-20)],line:'Правая ладонь, свободно свисающая с колена, чуть подрагивает. Ребро под повязками внезапно даёт о себе знать.'},
 {d:8,bg:'hall',imperial:['guard','listen',3900],actors:[{...p('shinKneel',55,91,'hold',-20),hideAt:1700},{...p('shinReveal',55,91,'reveal',-20),after:1550}],line:'Шин Хе снимает вуаль. Поднимает глаза и едва улыбается.'},
 {d:7,bg:'throne',actors:[p('kaListen',53,76,'hold',-3)],who:'Ка Мин · про себя',line:'Она не отводит взгляда. Вызов это или страх, который ей удаётся скрыть?'},
 {d:6,bg:'throne',actors:[p('kaGuard',54,69,'hold',1)],who:KA,line:'Это покажется странным и подозрительным.'},
 {d:8,bg:'throne',actors:[p('kaListen',53,71,'hold',1)],who:KA,line:'Пусть она останется при дворце. Я обещаю, что никто не причинит ей вреда. Девушка будет под моей защитой.'},
 {d:6,bg:'hall',imperial:['listen'],actors:[p('pakFirst',34,76,'hold',-9),p('shinSword',63,66,'lower',-9)],who:KA,line:'Отведите её в её покои. Пусть отдохнёт с дороги.'},
 {d:6,bg:'hall',imperial:['listen','guard',3700],actors:[p('shinSword',55,79,'leave',-12)],line:'Она кладёт катану к его ногам, низко кланяется и молча разворачивается на пятке.'},
 {d:10,bg:'hall',imperial:['guard'],actors:[p('pakBow',42,82,'hold',-9)],who:PA,line:'Я всегда был искренен с вами, мой господин. Простите, если моя просьба была слишком большой. Просто позвольте мне защитить её.'},
 {d:5,bg:'hall',imperial:['listen'],actors:[p('pakReach',56,60,'leave',-5)],line:'Пак подбирает её катану. Слуги закрывают двери.'},
 {d:7,bg:'throne',actors:[p('kaGuard',52,69,'hold',1)],who:'Ка Мин · про себя',line:'Он обещал защиту. Но прежде чем довериться ей, хотел узнать, сможет ли она стать его глазами там, куда не добираются даже верные слуги.'},
];
const starts=shots.map((x,i)=>shots.slice(0,i).reduce((a,b)=>a+b.d,0)*1000),total=shots.reduce((a,b)=>a+b.d,0)*1000;
let elapsed=0,stamp=null,playing=false,finished=false,index=-1,frame=0,anims=[],widePose=null;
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
// Coordinates match the exact wide artwork used in the interactive cabinet.
function mountHall(shot){
 const svg=(tag,attrs={})=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
 const stage=svg('svg',{viewBox:'0 0 836 470.5',preserveAspectRatio:'xMidYMid slice',class:'prologue-hall-layers','aria-hidden':'true'});
 const img=(x,y,width,height,href,more={})=>svg('image',{x,y,width,height,href,preserveAspectRatio:'none',...more});
 const defs=svg('defs'),mask=svg('mask',{id:'film-ka-clean',maskUnits:'userSpaceOnUse',x:437.5,y:102.5,width:142.5,height:107.5});
 const blur=svg('filter',{id:'film-clean-soft',x:'-20%',y:'-20%',width:'140%',height:'140%'});
 blur.append(svg('feGaussianBlur',{stdDeviation:1.55}));defs.append(blur);
 mask.append(svg('path',{d:'M462 204 Q460 194 476 177 Q483 167 494 161 L501 151 L501 137 Q501 125 508 122 L522 122 Q528 126 527 142 L528 154 Q529 158 538 164 Q545 170 552 185 Q557 193 555 204 Z',fill:'#fff',filter:'url(#film-clean-soft)'}));defs.append(mask);stage.append(defs);
 stage.append(img(0,0,836,470.5,art.hall),img(437.5,102.5,142.5,107.5,art.throne,{mask:'url(#film-ka-clean)'}));
 const poses={};
 for(const [k,id] of Object.entries({write:'kaWrite',listen:'kaListen',guard:'kaGuard'})){
   poses[k]=img(467,123,84,79,art[id],{class:'wide-ka-pose',opacity:0});stage.append(poses[k]);
 }
 stage.append(img(456,198.5,110,12,art.kaDeskFront));
 back.append(stage);
 let active='';
 function show(k){
   if(active===k||!poses[k])return;
   active=k;stage.dataset.kaPose=k;
   for(const [n,el] of Object.entries(poses))el.setAttribute('opacity',Number(n===k));
 }
 const cues=shot.imperial||['write'];
 show(cues[0]);
 return age=>show(cues[1]&&age>=cues[2]?cues[1]:cues[0]);
}

function render(i){
 stopAnims();index=i;
 const shot=shots[i],duration=shot.d*1000;scene.dataset.shot=String(i);
 back.replaceChildren();back.className=shot.bg;back.dataset.focus=shot.focus||'';back.style.backgroundImage=shot.bg==='hall'?'none':'url("'+art[shot.bg]+'")';widePose=shot.bg==='hall'?mountHall(shot):null;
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
   const close=shot.focus==='father'||shot.focus==='daughter';
   animate(back,[{transform:close?'scale(1.38)':'scale(1.015)'},{transform:close?'scale(1.47)':'scale(1.065) translateX('+(i%2?.6:-.6)+'%)'}],{duration,easing:'ease-out'});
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
 if(widePose)widePose(elapsed-starts[i]);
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
const required=['doors','dinner','embrace','court','anxiety','hall','throne','kaDeskFront','shinVeiled','shinKneel','shinReveal','shinSword','pakBow','pakFirst','pakSecond','pakReach','kaWrite','kaGuard','kaListen'];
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
