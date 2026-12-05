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
