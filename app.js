"use strict";
const C=window.SpatialCore,el=id=>document.getElementById(id),storageKey="iconic-spatial-synthetic-v1";
let state=C.initial();try{const saved=JSON.parse(localStorage.getItem(storageKey));if(saved&&Array.isArray(saved.memory)&&Number.isInteger(saved.active_visitors)&&saved.active_visitors>=0&&saved.active_visitors<=5&&Number.isFinite(saved.energy)&&saved.energy>=0&&saved.energy<=1&&Number.isInteger(saved.revision))state=saved}catch{}
const canvas=el("map"),ctx=canvas.getContext("2d");
function draw(){
 const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.fillStyle="#112224";ctx.fillRect(0,0,w,h);
 ctx.strokeStyle="#253c3a";ctx.lineWidth=1;for(let x=0;x<w;x+=36){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}for(let y=0;y<h;y+=36){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
 ctx.fillStyle="#1b3231";ctx.fillRect(100,75,700,340);ctx.strokeStyle="#7c9f89";ctx.lineWidth=3;ctx.strokeRect(100,75,700,340);ctx.clearRect(405,410,90,8);ctx.fillStyle="#2c4743";ctx.fillRect(125,105,210,55);ctx.fillRect(570,105,205,55);ctx.fillRect(125,335,130,55);
 const grad=ctx.createRadialGradient(450,245,0,450,245,225);grad.addColorStop(0,"rgba(100,190,147,"+(.12+.55*state.energy)+")");grad.addColorStop(1,"rgba(100,190,147,0)");ctx.fillStyle=grad;ctx.beginPath();ctx.arc(450,245,225,0,Math.PI*2);ctx.fill();
 const spots=[[420,230],[565,260],[320,295],[680,335],[205,215]];
 for(let i=0;i<state.active_visitors;i++){const [x,y]=spots[i];ctx.beginPath();ctx.arc(x,y,13,0,Math.PI*2);ctx.fillStyle="#d0e3bb";ctx.fill();ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.strokeStyle="#76b497";ctx.lineWidth=2;ctx.stroke();ctx.font="13px system-ui";ctx.fillStyle="#d0e3bb";ctx.fillText("SIM "+(i+1),x+32,y+4)}
 ctx.fillStyle="#9aafa6";ctx.font="13px system-ui";ctx.fillText("SYNTHETIC ROOM · TOP VIEW",18,26);ctx.fillText("ENTRY",412,448)
}
function render(){
 el("present").textContent=state.active_visitors;el("visitors").textContent=state.visitors_seen;el("activity").textContent=Math.round(state.energy*100)+"%";el("revision").textContent=state.revision;el("mood").textContent=state.mood.toUpperCase();draw();
 const log=el("eventList");log.replaceChildren();el("historyCount").textContent=state.memory.length+" events retained";
 if(!state.memory.length){const p=document.createElement("p");p.textContent="No events yet. Apply a simulated observation above.";log.append(p)}
 for(const event of state.memory.slice(-10).reverse()){const row=document.createElement("div");row.className="eventrow";const strong=document.createElement("strong");strong.textContent=event.type;const value=document.createElement("span");value.textContent=event.type==="presence"?event.payload.count+" people present":event.type==="motion"?Math.round(event.payload.level*100)+"% motion":"Fictional world cleared";const time=document.createElement("time");time.textContent=new Date(event.t).toLocaleTimeString();row.append(strong,value,time);log.append(row)}
}
function apply(type,payload){state=C.reduce(state,type,payload);try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}render()}
el("count").addEventListener("input",()=>el("countOut").textContent=el("count").value);el("motion").addEventListener("input",()=>el("motionOut").textContent=el("motion").value+"%");el("presence").addEventListener("click",()=>apply("presence",{count:+el("count").value}));el("applyMotion").addEventListener("click",()=>apply("motion",{level:+el("motion").value/100}));el("reset").addEventListener("click",()=>apply("reset",{}));render();
