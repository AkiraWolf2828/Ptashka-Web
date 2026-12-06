import {createEscortRoute} from './escort-route-v1.mjs';
import {createEscortVista} from './escort-sights-v1.mjs';
// Keep turns centered in the real gallery openings. The small bend by the
// waiting-court gate skirts the trunk at (280.96, -123.64).
export const morningPath=Object.freeze([
 [254.48,-105.65],[249.34,-105.65],[249.34,-101.12],[259.8,-101.12],
 [274,-101.12],[274,-120.0],[274,-124],[278.2,-124],[279.9,-125.05],
 [282.28,-125.05],[283.78,-124],[291,-124],[292,-125],
 [292,-188.9],[291,-190.5],[282,-190.5],[263.1,-190.5],[262,-191.5],
 [262,-197.6],[262,-200.0],[262,-203.62]
]);
export const morningSteps=Object.freeze([
 {at:0,place:'У покоев Шин Хе',title:'Куда вы направляетесь, госпожа?',speaker:'Минь Минь',
  line:'Доброе утро, госпожа. Куда вы хотите пойти?',
  reply:'Шин Хе: Проводи меня, пожалуйста, в покои старшей жены. Я должна выразить ей своё почтение.',action:'Пойти за Минь Минь'},
 {at:5,place:'Двор сопровождения',title:'Дорога к восточным дворцам',speaker:'Минь Минь',
  line:'Пройдём через тот двор. За восточными воротами выйдем на Длинную восточную улицу.',action:'Идти дальше'},
 {at:14,place:'У Чэнцянь-гуна',title:'Ворота Чэнцянь-гуна',speaker:'Минь Минь',
  line:'Нам сюда, госпожа. Зал старшей жены за внутренним садом.',action:'Войти во двор'},
 {at:20,place:'У южных дверей зала',title:'У дверей церемониального зала',speaker:'Минь Минь',
  line:'Мы пришли, госпожа. Дальше вы войдёте сами, а я подожду здесь.',reply:'Шин Хе: Благодарю, Минь Минь.',action:'К дверям зала'}
]);
export const morningEscort=createEscortRoute(morningPath,morningSteps);
export const morningLook=createEscortVista([
 {id:'morning-waiting-court',s:morningEscort.escortProject(274,-116.5).s,look:[279.8,-124.9],pitch:-.04,line:'Утром здесь тише, чем на самой улице, госпожа.'},
 {id:'morning-pond',s:morningEscort.escortProject(262,-199.7).s,look:[250,-200.45],pitch:-.10,line:'За этим прудом уже видны двери зала.'}
]);
