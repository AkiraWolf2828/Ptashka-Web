// The same jamb/sill envelope used by door() in walk.mjs. Put the solid
// board a little behind that envelope instead of widening the doorway.
export const DOOR_FRAME=Object.freeze({
 jamb:{lateral:1.41,width:.20,bottom:0,top:3.54,depth:.34},
 sill:{halfWidth:1.32,bottom:.005,top:.125,depth:.43},
 head:{halfWidth:1.515,bottom:3.27,top:3.49,depth:.41},
 hinge:1.28,
 wallReturn:1.42
});
export const LEAF_SEAL=Object.freeze({
 pivotOffset:.610, width:1.322, bottom:.116,top:3.281,depth:.119,
 // The narrow astragal is part of the + leaf and swings away with it.
 astragalOffset:1.275,astragalWidth:.070,astragalDepth:.142
});
