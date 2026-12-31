"use strict";
(function(root){
function initial(){return {revision:0,visitors_seen:0,active_visitors:0,energy:0,mood:"dormant",memory:[]}}
function mood(s){return s.active_visitors===0&&s.energy<.2?"dormant":s.energy>.75?"volatile":s.active_visitors>1?"social":"aware"}
function reduce(state,type,payload,now=Date.now()){
 if(!["presence","motion","reset"].includes(type))throw Error("Unknown event");
 let s={...state,memory:[...state.memory],revision:state.revision+1};
 if(type==="presence"){let count=Number(payload.count);if(!Number.isInteger(count)||count<0||count>5)throw Error("Invalid simulated visitor count");if(count>s.active_visitors)s.visitors_seen+=count-s.active_visitors;s.active_visitors=count;s.energy=count?Math.min(1,.15+count*.2):Math.max(0,s.energy-.1)}
 else if(type==="motion"){let level=Number(payload.level);if(!Number.isFinite(level)||level<0||level>1)throw Error("Invalid simulated motion");s.energy=Math.max(s.energy*.75,level)}
 else s=initial();
 s.mood=mood(s);s.memory=[...s.memory,{type,payload:{...payload},t:now}].slice(-200);return s
}
const api={initial,mood,reduce};if(typeof module==="object"&&module.exports)module.exports=api;else root.SpatialCore=api;
})(globalThis);
