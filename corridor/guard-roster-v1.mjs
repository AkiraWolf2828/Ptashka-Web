export const profiles=[
 {name:'Первый',height:1.88,width:1.00,shade:[1,1,1]},
 {name:'Второй',height:1.77,width:1.07,shade:[.94,.97,.99]},
 {name:'Третий',height:1.96,width:.95,shade:[1.04,1.02,.99]},
 {name:'Четвёртый',height:1.84,width:1.10,shade:[.97,.94,.92]},
 {name:'Пятый',height:1.91,width:.97,shade:[1.01,1.02,1.06]}
];
export const kits={
 boundary:{name:'Караул у входа в женское крыло',family:'Сливовые'},
 patrol:{name:'Караул прогулочных и служебных дворов',family:'Сливовые'},
 gate:{name:'Стража внешних ворот и стены',family:'Сливовые'},
 cabinet:{name:'Караул у кабинета',family:'Чернильные'},
 escort:{name:'Императорское сопровождение',family:'Чернильные'},
 court:{name:'Парадный караул',family:'Чернильные'}
};
export function postKit(g={}){
 const id=g.id||'';
 if(g.perimeter||g.monument==='umen'||id.startsWith('wall-'))return 'gate';
 if(/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(id)||g.privateFacade)return null;
 if(/^(west|east)-palaces-\d+:(garden|back)/.test(id))return null;
 if(/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(id))return 'boundary';
 if(/^(cabinet|inner-gate|chamberCourt)/.test(id))return 'cabinet';
 if(/^(taihe-gate|formal|main-hall|grand-)/.test(id))return 'court';
 if(/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(id))return 'escort';
 return 'patrol';
}
export function postProfile(key,side){
 let h=2166136261;
 for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619);
 return ((h>>>0)+(side===-1?0:2))%profiles.length;
}
export function guardFrame(relative,last=-1){
 const step=Math.PI/16,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 return last>=0&&Math.abs(wrap(relative-last*step))<=step*.5+.0096?
  last:((Math.round(relative/step)%32)+32)%32;
}
