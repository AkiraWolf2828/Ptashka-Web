// Reviewed post locations in world metres. Exact nominal position isolates
// exceptions from other sides/doors that reuse the same guard role.
const perPost=new Map([
 ['cabinet/-1/-1.93/8.52',[-1.48,8.52]],
 ['cabinet/1/1.93/8.52',[1.48,8.52]],
 ['yard/1/10.93/-14.88',[12.28,-14.88]],
 ['southCourt:s:33.1/-1/31.17/18.70',[31.17,16.10]],
 ['southCourt:s:33.1/1/35.03/18.70',[35.03,16.10]],
 ['archiveCourt:n:31.1/-1/33.03/-44.74',[33.03,-42.64]],
 ['archiveCourt:n:31.1/1/29.17/-44.74',[29.17,-42.64]],
 // Stand inside the open yard at the north jamb, not on the bridge approach.
 ['chamberCourt/1/67.44/-15.51',[69.65,-19.48]],
 ['upperCourt:n:75.24/-1/77.17/-95.54',[77.17,-92.94]],
 ['upperCourt:n:75.24/1/73.31/-95.54',[73.31,-92.94]],
 ['cross/1/139.04/-22.33',[138.51,-21.80]],
 ['screen/1/242.77/-53.90',[243.30,-54.43]],
 ['shinCourt/-1/242.77/-90.57',[243.30,-90.04]],
 ['shinCourt/1/246.63/-90.57',[246.10,-90.04]],
 ['waitingGarden:e:-131.2/-1/285.78/-129.27',[288.38,-129.27]],
 ['waitingGarden:e:-131.2/1/285.78/-133.13',[288.38,-133.13]],
 ['waitingCourt:e:-124/-1/285.78/-122.07',[287.13,-122.07]],
 ['waitingCourt:e:-124/1/285.78/-125.93',[287.13,-125.93]],
 ['formal-162:-32.900000000000006/-1/160.07/-32.12',[161.55,-33.60]],
 ['formal-162:-32.900000000000006/1/163.93/-32.12',[165.41,-33.60]],
 ['inner-gate/-1/160.07/7.22',[160.07,6.47]],
 ['inner-gate/1/163.93/7.22',[163.93,6.47]],
 ['taihe-gate/-1/160.07/397.22',[160.07,396.47]],
 ['taihe-gate/1/163.93/397.22',[163.93,396.47]],
 ['princes:side-1/1/412.59/111.15',[413.34,111.15]],
 ['princes:side-2/1/435.41/111.15',[434.66,111.15]],
]);
export function guardPostPosition(role,side,x,z){
 return perPost.get(`${role}/${side}/${x.toFixed(2)}/${z.toFixed(2)}`)??[x,z];
}
