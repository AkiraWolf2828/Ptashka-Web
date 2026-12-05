// Access is independent of animation. "connected" means the destination is built;
// named story milestones can further restrict a connected passage.
const hasMilestone=(story,key)=>{
 if(key==='audience-ended')return story?.cabinet?.state?.audience?.phase==='released'||story?.cabinet?.state?.ended===true;
 return Array.isArray(story?.milestones)&&story.milestones.includes(key);
};
// Exploration is open while the palace is being built. Set this false
// when story-level access rules are ready; never unlock unbuilt destinations.
export const FREE_EXPLORATION=true;
export function doorAccess(gate,story){
 if(gate.connected!==true)return 'unbuilt';
 if(!FREE_EXPLORATION&&!gate.requires.every(key=>hasMilestone(story,key)))return 'story';
 return gate.portal?'portal':'open';
}
export function doorSpec(anchor,{open=false,outer=false,id,label,requires=[]}={},original){
 const [x,z,angle]=anchor,axis=Math.abs(Math.sin(angle))>.5?'x':'z';
 return Object.freeze({...original,x,z,axis,
  id:original?.id??id??`gate:${x.toFixed(2)},${z.toFixed(2)}`,
  label:original?.label??(label||(outer?'Ворота':'Дверь')),
  connected:Boolean(original?.connected||open||original?.id==='cabinet'||original?.portal),
  requires:Object.freeze([...(original?.requires??requires)])});
}
