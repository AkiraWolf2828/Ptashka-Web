import {grounds} from './grounds-v1.mjs';
import {escortProject} from './escort-route-v1.mjs';
import {waitingCourt} from './shin-wing-v1.mjs';

const PI=Math.PI;
// Exact metre-grid staging pins, set aside from the doorway and centre of the
// lane. The role is intentionally anonymous until its own story is written.
const pins=[
 ['pond-north','attendant',17.95,-18.48,1.05],['first-court','maid',52.4,-16.49,-.65],
 ['north-residence','attendant',55.76,-40.85,PI],['chamber-garden','maid',55.95,-56.59,PI],
 ['east-garden','worker',70.82,-66.49,-.68],['reading-court','attendant',24.22,-37.15,.84],
 ['south-court','attendant',32.01,4.76,.49],['private-court','attendant',76.73,-25.23,1.01],
 ['junior-west','maid',247.98,-96.25,PI*.7],['junior-east','attendant',252.38,-99.36,-.94],
 ['waiting-west','maid',270.58,-122.96,-1.31],['waiting-east','maid',276.35,-124.64,.40],
 ['grand-west','attendant',60.5,327,1.22],['grand-east','attendant',262.77,327,-1.58],
 ['supreme-side','attendant',105.0,247.0,2.4],['middle-side','attendant',219.5,175.0,1.5],
 ['palace-inner','attendant',181.5,18.05,2.3],['ancestral-court','attendant',291.57,-29.79,1.38],
 ['retirement-court','attendant',426.3,-77.7,.67],['princes','attendant',397.2,116.6,-.62],
 ['queen-mother','maid',-149.7,-77.6,1.52],['north-garden','worker',162.91,-318.01,1.9],
 ['cining','maid',-122.05,58.4,PI*.92],['ningshou','attendant',436.44,-206.36,2.0],
 ['kitchen-east','worker',-122.52,162.2,-.54],['kitchen-west','worker',-115.05,185.9,1.12],
 ['workshops','worker',-117.26,302.03,-.51],['archives','attendant',-132.6,-196.57,-.78],
 ['staff-east','worker',441.23,277.8,-1.05],['staff-south','worker',392.67,407.9,.63],
 ['gate-outer','attendant',151.35,498.9,-1.51],['east-garden-court','maid',358.2,-192.10,.83]
];
const privateSites=grounds.ladies.flatMap(({b,id,mid,entryX,frontZ,backZ,wx})=>{
 const cx=(b.x0+b.x1)*.5,sign=Math.sign(entryX-cx);
 return [[id+'-front','maid',cx+sign*3.06,frontZ-1.08,-sign*.82],
         [id+'-rear','attendant',cx-sign*3.8,Math.min(backZ+3.09,mid-2.25),Math.PI+sign*.71]];
});
export const STAFF_PINS=Object.freeze([...pins,...privateSites].map(([id,role,x,z,heading])=>({id,role,x,z,heading})));
export function siteStaff(canStand,gates=[]){
 const out=[];
 for(const a of STAFF_PINS){
  outer:for(const d of [0,.38,.72,1.14,1.55,1.95])for(let i=0;i<(d?12:1);i++){
   const k=i*Math.PI/6,x=a.x+Math.sin(k)*d,z=a.z+Math.cos(k)*d;
   if(escortProject(x,z).distance<1.88||!canStand(x,z)||
      gates.some(g=>Math.hypot(g.x-x,g.z-z)<2.50)||out.some(p=>Math.hypot(p.x-x,p.z-z)<2.2))continue;
   if(a.id.startsWith('waiting-')&&(x<=waitingCourt.bounds.x0+.45||x>=waitingCourt.bounds.x1-.45))continue;
   out.push({...a,x,z});break outer;
  }
 }
 return out;
}
