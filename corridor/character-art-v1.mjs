// Outdoor character art presets. Geometry, collision and behavior remain
// separate from illustration detail so servants can use the same rendering.
const standard=kit=>`./textures/character-close-v2/${kit}/`;
export const characterCloseArt=Object.freeze({
 boundary:standard('boundary'),
 cabinet:standard('cabinet'),
 court:standard('court'),
 gate:standard('gate'),
 patrol:standard('patrol'),
 escort:'./textures/escort-close-v1/'
});
export const CHARACTER_DETAIL_IN=2.55;
export const CHARACTER_DETAIL_OUT=2.90;

// Speaking NPCs draw the same 32 foot-aligned angles from detail sheets only
// when nearby. The same one-frame rule applies at every distance.
export const STORY_CHARACTER_DETAIL=Object.freeze({enter:6.25,exit:7.45,prefetch:8.75,cache:2});
export function storyCharacterDetail(distance,alreadyNear=false){
 return Number.isFinite(distance)&&distance<=(alreadyNear?STORY_CHARACTER_DETAIL.exit:STORY_CHARACTER_DETAIL.enter);
}

// 32 stable hard-selected silhouettes. A narrow angular deadband prevents
// flicker at sector edges without ever drawing two faces in the same frame.
export function singleCharacterFrame(relative,last=-1,views=32){
 const step=Math.PI*2/views;
 const delta=relative-last*step;
 if(last>=0&&last<views&&Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)))<=step*.5+.0096)return last;
 return ((Math.round(relative/step)%views)+views)%views;
}
