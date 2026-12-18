/* Santa's Sorting Shift — original pixel-art workshop, drag-and-drop arcade. */
(() => {
"use strict";
const {SortingShift,MAX_SHIFT,EVENT_SECONDS,activeBins}=window.SortingShiftEngine||{};
if(!SortingShift)throw Error("Sorting Shift engine missing");
const $=id=>document.getElementById(id);
const canvas=$("world"),ctx=canvas.getContext("2d",{alpha:false});
ctx.imageSmoothingEnabled=true;
const launch=new URLSearchParams(location.search);
const eventMode=launch.get("elfManaged")==="1"||launch.get("elfDemo")==="1";
const W=360,H=540,game=new SortingShift(Math.random,{event:eventMode,seed:launch.get("elfMode")==="practice"&&launch.get("elfDemo")!=="1"?Math.floor(Math.random()*4294967296):0x53414e54});
canvas.width=W*2;canvas.height=H*2;ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingEnabled=true;
let finishSent=false,lastMistake="",warningUntil=0;
function finishEvent(){
 if(!eventMode||finishSent||launch.get("elfDemo")==="1"||window.parent===window)return;
 finishSent=true;
 window.parent.postMessage({type:"elflympics-finish",version:1,game:"santas-sorting-shift",attemptId:launch.get("elfAttempt"),score:game.score,details:{sorted:game.sorted,bestStreak:game.bestStreak,stage:game.level,errors:game.errors,lives:game.lives,missed:game.missed,endReason:game.status==="cleared"?"time":lastMistake==="miss"?"miss":"wrong"}},location.origin);
}
// Local-only, read-only test telemetry keeps drag tests accurate as belt speed changes.
if(location.hostname==="127.0.0.1"||location.hostname==="localhost"){
 window.__sortingShiftTest=()=>({status:game.status,level:game.level,speed:game.rule?.speed,items:game.items.map(i=>({id:i.id,x:i.x,y:i.y,type:i.type,held:i.held}))});
}
const C={ink:"#102936",wood:"#79503a",woodDark:"#4a302c",woodLight:"#b98253",gold:"#ffd983",cream:"#ffefd0",light:"#c7ebdf",green:"#329978",red:"#d2534a",steel:"#829a9b",dark:"#071c2b"};
const legacyBins=[
 {id:"gift",x:13,w:106,color:"#54ba8c",dark:"#1a5d51",text:"PRESENTS"},
 {id:"coal",x:127,w:106,color:"#e27862",dark:"#843d40",text:"COAL"},
 {id:"express",x:241,w:106,color:"#f3c56a",dark:"#966532",text:"EXPRESS"}
];
const catalogue=[...legacyBins,{id:"fragile",color:"#82d8ef",dark:"#164a70",text:"FRAGILE"},{id:"oversize",color:"#d6a0f0",dark:"#603680",text:"LARGE"},{id:"returns",color:"#ff9d62",dark:"#783e29",text:"RETURNS"}];
let binList=legacyBins;
function layoutBins(){
 if(!eventMode)return;
 const ids=catalogue.map(b=>b.id);
 const order=ids.map(id=>catalogue.find(b=>b.id===id));
 // All six bays are visible in fixed positions from the first frame; engine still stages parcel types.
 binList=order.map((b,i)=>({...b,x:10+(i%3)*116,w:108,y:342+Math.floor(i/3)*85,h:77}));
}
const giftColors=["red","blue","green","orange","yellow","lightBlue"];
const giftImages=giftColors.map(name=>{const im=new Image();im.src="../assets/gamebox/kenney/2d/Platformer%20Assets%20Holiday/present_small_"+name+".png";return im;});
const ui={score:$("score"),shift:$("shift"),streak:$("streak"),lives:$("lives"),timer:$("timer"),mission:$("mission"),progressLabel:$("progressLabel"),progressTrack:$("progressTrack"),progressFill:$("progressFill"),toast:$("toast"),overlay:$("overlay"),kicker:$("menuKicker"),title:$("overlayTitle"),text:$("menuText"),stats:$("menuStats"),bestMenu:$("bestMenu"),primary:$("primaryButton"),secondary:$("secondaryButton"),sound:$("soundButton"),pause:$("pauseButton"),announce:$("announce")};
const STORAGE="gamebox.santasSortingShift.v1";
let save={best:0,unlocked:1,sound:true};
try{const loaded=JSON.parse(localStorage.getItem(STORAGE)||"null");if(loaded&&typeof loaded==="object"){save.best=Math.max(0,Number(loaded.best)||0);save.unlocked=Math.min(MAX_SHIFT,Math.max(1,Number(loaded.unlocked)||1));save.sound=loaded.sound!==false;}}catch(_){}
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(save));}catch(_){}}
let screen="home",helpFrom="home",drag=null,particles=[],floaters=[],glow=0,impact=0,last=0,phase=0,feedbackTimer=null,audio=null,scene;
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h));}
function line(g,x,y,xx,yy,col,width=1){g.strokeStyle=col;g.lineWidth=width;g.beginPath();g.moveTo(Math.round(x)+.5,Math.round(y)+.5);g.lineTo(Math.round(xx)+.5,Math.round(yy)+.5);g.stroke();}
function text(g,s,x,y,sz=13,col=C.cream,align="center",weight=900){g.fillStyle=col;g.textAlign=align;g.textBaseline="middle";g.font=weight+" "+sz+"px 'Barlow Condensed', 'Arial Narrow', sans-serif";g.fillText(s,x,y);}
function hash(x,y){let n=(Math.imul(x+13,374761393)+Math.imul(y+7,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;}
function circle(g,x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
function createCoal(){
 const c=document.createElement("canvas");c.width=46;c.height=46;
 const g=c.getContext("2d");g.imageSmoothingEnabled=false;
 const poly=(points,color)=>{g.fillStyle=color;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
 poly([[4,26],[10,15],[19,10],[25,6],[34,12],[41,20],[39,33],[28,40],[13,37],[6,32]],"#101c2b");
 poly([[8,27],[13,18],[21,14],[25,10],[33,15],[38,21],[36,31],[27,36],[15,34]],"#303747");
 poly([[10,24],[16,18],[23,13],[30,16],[27,23],[16,27]],"#4f5865");
 poly([[15,29],[24,26],[34,21],[36,29],[28,34],[18,32]],"#242e3d");
 poly([[21,13],[25,10],[31,15],[28,18]],"#828b91");
 poly([[9,27],[12,20],[17,19],[15,26]],"#6b7781");
 rect(g,27,24,3,2,"#b5b7ae");rect(g,17,31,4,2,"#455363");rect(g,11,31,3,2,"#1c2532");
 return c;
}
const coal=createCoal();
function tree(g,x,y,s=1){
 const p=(xx,yy,w,h,col)=>rect(g,x+xx*s,y+yy*s,w*s,h*s,col);
 p(13,34,8,9,"#593c33");
 [[11,2,14,12],[7,12,22,13],[3,22,30,14]].forEach(([a,b,w,h],idx)=>{
   p(a,b,w,h,"#143e38");p(a+3,b+3,w-5,h-4,idx%2?"#2c7959":"#245f4d");
   p(a+6,b+5,4,3,"#449c73");p(a+w-9,b+8,3,3,"#0e302f");
 });
 p(15,-2,4,5,"#efcc77");p(13,0,8,2,"#ffe5a0");
 p(7,28,3,3,"#d55055");p(23,18,3,3,"#eac56c");p(15,8,3,3,"#e7ece3");
}
function makeBackdrop(){
 const c=document.createElement("canvas");c.width=W;c.height=H;
 const g=c.getContext("2d");g.imageSmoothingEnabled=false;
 rect(g,0,0,W,H,"#193942");
 // Fir-green workshop wall; hand-timbered beams and fine grain.
 for(let y=0;y<230;y+=20){
   rect(g,0,y,W,19,(Math.floor(y/20)%2)?"#3a5c57":"#31534e");
   rect(g,0,y+18,W,2,"#183c3c");
   for(let i=0;i<28;i++){
     const x=(i*83+Math.floor(y*1.9))%359;
     rect(g,x,y+4,13+(i%3)*6,1,"#628579");
     if(i%4===0)rect(g,x+10,y+12,9,1,"#244844");
   }
 }
 for(let x of [0,117,257,350]){
   rect(g,x,0,10,231,"#77513d");rect(g,x+2,0,3,231,"#bd895c");
   for(let y=11;y<231;y+=29)rect(g,x+3,y,3,3,"#d5b27b");
 }
 // Snowfall beyond the workshop windows.
 for(const [wx,wy,ww,hh] of [[22,56,94,101],[275,58,65,91]]){
   rect(g,wx-6,wy-7,ww+12,hh+14,"#624737");
   rect(g,wx-3,wy-4,ww+6,hh+8,"#dfbd80");
   rect(g,wx,wy,ww,hh,"#37778b");
   rect(g,wx,wy+hh*.56,ww,hh*.44,"#a5ccd4");
   for(let i=0;i<16;i++){
     const sx=wx+4+hash(i,wx)*Math.max(1,ww-8),sy=wy+5+hash(i,wy)*Math.max(1,hh-13);
     rect(g,sx,sy,2+(i%2),2,i%3?"#e5f4ed":"#a4dee9");
   }
   for(let i=0;i<7;i++){
     const px=wx+(i*23)%ww,peak=wy+hh*.63-(i%3)*7;
     rect(g,px,peak,15,wy+hh-peak,"#bfd6cf");
     rect(g,px+2,peak-4,6,5,"#e8f4e7");
   }
   rect(g,wx+Math.floor(ww/2)-3,wy,6,hh,"#ad8058");rect(g,wx,wy+Math.floor(hh/2)-2,ww,5,"#a5764c");
   rect(g,wx-7,wy+hh-2,ww+14,9,"#b47c54");rect(g,wx-8,wy+hh+6,ww+16,3,"#493333");
 }
 // Workshop shelf with parcel stacks and hanging tools.
 rect(g,137,67,115,7,"#c29660");rect(g,135,74,119,5,"#392c29");
 for(let i=0;i<5;i++){const x=142+i*21;rect(g,x,49-(i%2)*8,16,19+(i%2)*8,["#c75c52","#c79750","#4a9e83"][i%3]);rect(g,x+6,49-(i%2)*8,4,19+(i%2)*8,"#f4d89f");rect(g,x,58-(i%2)*7,16,3,"#f4d89f");}
 rect(g,149,110,113,8,"#aa7b54");rect(g,149,118,113,4,"#4d3330");
 for(let i=0;i<4;i++){const x=154+i*27;rect(g,x,94,20,16,"#8a5a47");rect(g,x+3,97,14,9,["#b95b4c","#d6a960","#559e86"][i%3]);rect(g,x+9,97,3,10,"#f2e0ae");}
 // Mechanical pipes, braced press and flywheel.
 rect(g,284,160,42,61,"#365b5d");rect(g,291,163,28,48,"#638b83");rect(g,286,169,4,45,"#203c40");
 rect(g,304,157,16,9,"#c39c60");rect(g,316,127,9,40,"#658e8e");rect(g,318,129,4,30,"#b2c7b8");
 circle(g,305,189,21,"#1d3e44");circle(g,305,189,17,"#b5aaa0");circle(g,305,189,13,"#47666b");
 for(let a=0;a<6;a++){const ang=a*Math.PI/3;line(g,305+Math.cos(ang)*4,189+Math.sin(ang)*4,305+Math.cos(ang)*12,189+Math.sin(ang)*12,"#ced0b6",3);}
 circle(g,305,189,5,"#dfc584");
 rect(g,126,133,137,73,"#253f43");rect(g,130,136,129,66,"#8c6147");rect(g,134,139,121,57,"#d8b57e");rect(g,139,143,111,48,"#254c49");
 text(g,"SANTA'S",195,158,14,"#ffdf9c");text(g,"PACKING LINE",195,178,15,"#f6e5c4");
 rect(g,142,186,104,2,"#569380");
 // Hanging festive bunting, garland and light sockets.
 line(g,8,25,351,24,"#174c41",3);
 for(let x=12;x<356;x+=13){
   const y=27+Math.round(Math.sin(x*.018)*8);
   rect(g,x,y,7,5,x%3?"#206b4b":"#3c8d61");
   rect(g,x+2,y+3,3,5,x%4?"#51ab71":"#bd484c");
 }
 // Wooden factory floor behind bins.
 rect(g,0,318,W,H-318,"#6c4936");
 for(let y=318;y<H;y+=24){
   rect(g,0,y,W,2,"#442f2b");
   rect(g,0,y+3,W,1,"#9e6a4b");
   for(let i=0;i<6;i++){
     const x=((i*91+(y%48)*8)%378);
     rect(g,x,y+8,23,1,"#80553c");
     rect(g,x+21,y+14,12,1,"#b07a54");
   }
 }
 // Side trusses and details, to frame the play surface.
 rect(g,0,206,11,318,"#583b32");rect(g,3,207,4,318,"#bd8959");
 rect(g,349,206,11,318,"#583b32");rect(g,351,207,4,318,"#bd8959");
 for(let y=210;y<534;y+=31){rect(g,3,y,4,4,"#d4bc84");rect(g,351,y,4,4,"#d4bc84");}
 // Scene props and workshop's side sacks.
 tree(g,9,454,.82);tree(g,319,463,.72);
 rect(g,117,500,127,10,"#55372e");rect(g,115,495,131,6,"#d4a56e");text(g,"THE NORTH POLE  ·  EST. 1823",180,518,11,"#e1c89f");
 return c;
}
scene=eventMode?makeModernBackdrop():makeBackdrop();
function gradient(g,x,y,x2,y2,stops){const q=g.createLinearGradient(x,y,x2,y2);stops.forEach(([p,v])=>q.addColorStop(p,v));return q;}
function rounded(g,x,y,w,h,r,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=1.3;g.stroke();}}
function makeModernBackdrop(){
 const c=document.createElement("canvas");c.width=W*2;c.height=H*2;const g=c.getContext("2d");g.scale(2,2);
 g.fillStyle=gradient(g,0,0,0,340,[[0,"#102f38"],[.6,"#27594f"],[1,"#102e36"]]);g.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=45){g.fillStyle="#071e2855";g.fillRect(x,0,3,335);g.fillStyle="#a0d8bb15";g.fillRect(x+3,0,1,335);}
 for(const x of [19,244]){
  rounded(g,x,48,97,135,46,gradient(g,x,48,x+97,183,[[0,"#b47c3c"],[.45,"#ffe0a1"],[1,"#754a2c"]]));
  rounded(g,x+5,53,87,125,41,gradient(g,x,53,x,178,[[0,"#173d72"],[.65,"#77b9ce"],[1,"#e4f5f3"]]));
  g.save();g.beginPath();g.roundRect(x+5,53,87,125,41);g.clip();
  for(let i=0;i<7;i++){let a=x+i*15;g.fillStyle=i%2?"#315c70":"#416d80";g.beginPath();g.moveTo(a-12,162);g.lineTo(a+5,98+(i%3)*14);g.lineTo(a+22,162);g.fill();}
  for(let i=0;i<55;i++)circle(g,x+hash(i,x)*97,56+hash(i,71)*120,i%3===0?1.5:.65,"#ffffffb0");
  g.restore();g.fillStyle="#c29b63";g.fillRect(x+46,55,4,122);g.fillRect(x+6,117,85,4);
 }
 rounded(g,118,65,124,110,12,gradient(g,118,65,242,175,[[0,"#e0b373"],[.2,"#8f5834"],[.8,"#593622"],[1,"#d6a56a"]]));
 rounded(g,125,72,110,96,8,"#123c39","#e7bd79");text(g,"NORTH POLE",180,94,15,"#ffe4aa");text(g,"DISPATCH",180,119,25,"#fff6d8");text(g,"WORKSHOP",180,144,12,"#a6e5ce");
 g.strokeStyle="#1d5940";g.lineWidth=12;g.beginPath();g.moveTo(0,19);g.quadraticCurveTo(180,62,360,19);g.stroke();
 for(let i=0;i<28;i++){let x=i*13,y=19+36*Math.sin(x/360*Math.PI);circle(g,x,y,5,"#326a45");circle(g,x,y+2,2.8,["#ff655c","#fce6a2","#79e0ad"][i%3]);}
 g.fillStyle=gradient(g,0,325,0,540,[[0,"#835738"],[1,"#35281f"]]);g.fillRect(0,325,W,215);
 for(let i=0;i<10;i++){let y=325+i*i*2.5;line(g,0,y,W,y,"#271c1c88",2);line(g,0,y+2,W,y+2,"#d1a47044");}
 for(let i=-4;i<7;i++)line(g,180+i*22,325,180+i*90,540,"#2d201e88",1);
 return c;
}
// V4 approved parcel artwork. Draw once per type/colour, reuse on belt and bay.
// All geometry is code-drawn, with shallow matching top/right faces.
const modernParcelCache=new Map();
function makeModernParcel(type,variant){
 const c=document.createElement("canvas");c.width=c.height=224;
 const g=c.getContext("2d");g.translate(112,112);g.scale(2,2);g.lineJoin="round";g.lineCap="round";
 const p=(d,f,s,w=1.5)=>{const a=new Path2D(d);if(f){g.fillStyle=f;g.fill(a);}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(a);}};
 const r=(x,y,w,h,f,s,rad=1.5)=>{g.beginPath();g.roundRect(x,y,w,h,rad);g.fillStyle=f;g.fill();if(s){g.strokeStyle=s;g.lineWidth=1.4;g.stroke();}};
 const grad=(a,b,c,d,stops)=>{const q=g.createLinearGradient(a,b,c,d);stops.forEach(([n,col])=>q.addColorStop(n,col));return q;};
 const ribbon=grad(-9,-30,9,30,[[0,"#e5a637"],[.4,"#fff1b3"],[.65,"#ffdb75"],[1,"#c48a2e"]]);
 const star="M0 -12L5.3 -.4 18 1 8.6 9.5 11 22 0 16 -11 22 -8.6 9.5 -18 1 -5.3 -.4Z";
 if(type==="gift"){
  // Gold is reserved for Express. Six festive variations, same wrapping and silhouette.
  const palettes=[["#f8716c","#a71c36","#962239","#ffaba0","#ee6265","#b73242","#8a2535"],["#7cb9fc","#26559a","#234b85","#b1d7ff","#5595df","#3765a4","#254c83"],["#76dd9b","#14774e","#1c6846","#b0f3bd","#42bd78","#28895a","#205e43"],["#ff9876","#b84432","#a13b2e","#ffc4a1","#e87852","#b34b35","#8a3e30"],["#f78c9f","#a52d67","#872a56","#ffc3d1","#e16b96","#a84073","#80294d"],["#7ed7d4","#237c85","#286c75","#b7f0e6","#48b8ba","#318d96","#24656d"]];
  const [hi,lo,side,top,lid,lidside,edge]=palettes[((variant%6)+6)%6];
  p("M29 -18L38 -25V23L29 30Z",side,edge);
  r(-29,-18,58,48,grad(-28,-18,29,30,[[0,hi],[1,lo]]),edge);
  for(const [x,y] of [[-22,-4],[-18,22],[20,-2],[23,23]])p("M"+x+" "+(y-3)+"v6m-3 -3h6",null,top,1.2);
  p("M-29 7H29L38 0V9L29 16H-29Z",ribbon);
  r(-6,-18,12,48,ribbon,null,0);
  p("M-33 -26L-24 -33H42L33 -26Z",top,edge);
  p("M33 -26L42 -33V-19L33 -12Z",lidside,edge);
  r(-33,-26,66,14,lid,edge);
  p("M-30 -23H30",null,top,1.5);
  p("M-6 -26L3 -33H15L6 -26V-12H-6Z",ribbon);
  p("M4 -30C-6 -45 -21 -48 -23 -39C-26 -31 -9 -27 4 -30Z",ribbon,"#ac7526");
  p("M4 -30C14 -47 30 -47 30 -38C30 -30 13 -27 4 -30Z",ribbon,"#ac7526");
  p("M-16 -39Q-5 -39 1 -32M10 -32Q19 -40 24 -38",null,"#fff0b6",2);
  r(-1,-35,11,9,ribbon,"#c28e36",3);
 }else if(type==="coal"){
  p("M-37 14L-34 -7 -18 -27 0 -32 22 -24 37 -4 38 17 17 30 -13 30Z",grad(-30,-30,35,30,[[0,"#84909d"],[.45,"#414d5a"],[1,"#111c29"]]),"#101924",2);
  p("M-34 -7L-18 -27 0 -32 10 -11 -13 1Z","#8b96a1");
  p("M0 -32L22 -24 37 -4 10 -11Z","#606c7b");
  p("M10 -11L37 -4 38 17 19 10Z","#424d5e");
  p("M-13 1L10 -11 19 10 5 29 -13 30 -37 14Z","#303b49");
  p("M19 10L38 17 17 30 5 29Z","#1a2431");
  p("M-26 -12L-16 -23 -4 -26",null,"#adb7c0",2.4);
  p("M-11 3L-3 9 -7 19M21 -19L24 -11",null,"#202b37",1.6);
  p("M-29 11L-22 5M9 18L6 23",null,"#596573",1.6);
 }else if(type==="express"){
  const gold=grad(-26,-27,26,30,[[0,"#fff2a4"],[.35,"#ffcf49"],[1,"#d68b16"]]);
  p("M26 -27L35 -34V23L26 30Z",grad(26,-30,35,30,[[0,"#d69424"],[1,"#9a5218"]]),"#90501b");
  r(-26,-27,52,57,gold,"#90501b");
  r(-21,-19,42,43,"#9b5a22","#fff1ac",4);
  r(-17,-14,34,33,"#b77526",null,0);
  p(star,ribbon,"#75421c",1.8);
  p("M0 -8L4 2 12 3",null,"#fff9db",2);
  p("M-30 -30L-21 -37H39L30 -30Z","#fff1a1","#a76a20");
  p("M30 -30L39 -37V-23L30 -16Z","#cb8e23","#a76a20");
  r(-30,-30,60,14,gold,"#a76a20");
  p("M-5 -30L4 -37H14L5 -30V-16H-5Z","#fff7d9");
  p("M5 -34C-7 -48 -20 -48 -20 -41C-20 -34 -7 -30 5 -34ZM5 -34C17 -49 30 -48 29 -40C28 -33 15 -30 5 -34Z","#fff1bc","#b9842d");
  r(0,-38,11,8,"#fff9da","#d1a04d",3);
  p("M-39 -16L-36 -9 -29 -6 -36 -3 -39 4 -42 -3 -49 -6 -42 -9Z","#ffe999");
  p("M43 -24L45 -18 51 -16 45 -14 43 -8 41 -14 35 -16 41 -18Z","#fff3bc");
 }else if(type==="fragile"){
  p("M-24 -34L-15 -41H33L24 -34Z","#d8f7fb","#3e7896");
  p("M24 -34L33 -41V23L24 30Z","#397c9e","#255774");
  r(-24,-34,48,64,grad(-24,-34,24,30,[[0,"#c4f4fc"],[.6,"#85cede"],[1,"#4e99bf"]]),"#3e7896");
  p("M-20 -30H20V26H-20Z",null,"#d6f4fc",2);
  for(const x of [-24,16])for(const y of [-34,22]){r(x,y,8,8,"#3d7692","#2b5a75",1);g.beginPath();g.arc(x+4,y+4,1.4,0,Math.PI*2);g.fillStyle="#c6eaf5";g.fill();}
  r(-18,-23,36,44,"#174866","#e5f9ff",3);
  p("M-10 -16H10L8 -3Q6 4 0 4Q-6 4 -8 -3ZM0 4V14M-7 14H7",null,"#fff",2.8);
  p("M2 -16L-3 -9 3 -5 0 1",null,"#fff",2);
  p("M26 -23L31 -27M26 22L31 18",null,"#abd9eb",2);
 }else if(type==="oversize"){
  p("M-43 -19L-34 -26H52L43 -19Z","#ceafe8","#513772");
  p("M43 -19L52 -26V23L43 30Z","#523375","#422957");
  r(-43,-19,86,49,grad(-43,-19,43,30,[[0,"#a17bcc"],[1,"#69418f"]]),"#513772");
  p("M-40 -15H40M-40 25H40",null,"#c8a9e5",2);
  for(const x of [-35,26]){
   p("M"+x+" -19l9 -7h9l-9 7v49h-9Z","#dcb88a","#805a3e",1);
   p("M"+x+" -19l9 -7h9l-9 7Z","#f4d7ae");
   r(x+1,1,7,10,"#e9d1ac","#73563d",1);r(x+3,3,3,6,"#96714b",null,0);
  }
  r(-21,-8,42,29,"#402c5e","#b995df",4);
  p("M-14 6H14M-7 -1L-14 6 -7 13M7 -1L14 6 7 13",null,"#fff5dd",3.4);
 }else if(type==="returns"){
  p("M-30 -22L-21 -29H39L30 -22Z","#f4d8ae","#8a623d");
  p("M30 -22L39 -29V23L30 30Z","#997047","#795237");
  r(-30,-22,60,52,grad(-30,-22,30,30,[[0,"#f3d4a5"],[.5,"#d9ae78"],[1,"#b58450"]]),"#8a623d");
  p("M-7 -22L2 -29H16L7 -22V-11L3 -13 -1 -11 -7 -12Z","#e89c48");
  p("M-7 -22L2 -29H16L7 -22Z","#ffc077");
  p("M-26 -17H-12M12 -17H26",null,"#fce3be",1.5);
  r(-25,-6,50,29,"#fff4de","#b99567",3);
  p("M-14 3H8Q19 3 19 11Q19 18 8 18H0",null,"#c34822",5);
  p("M-7 -5L-20 3 -7 11Z","#c34822");
  p("M-25 27h11M19 27h7",null,"#946b47",1.4);
  p("M32 20L37 16M32 24L37 20",null,"#dbb283",1);
 }
 return c;
}
function drawModernParcel(g,type,x,y,size,variant=0){
 const v=type==="gift"?((variant%6)+6)%6:0,key=type+":"+v;
 if(!modernParcelCache.has(key))modernParcelCache.set(key,makeModernParcel(type,v));
 // Match the approved gameplay preview; the artwork fills roughly 80–100% of size.
 const d=size*1.15;
 g.drawImage(modernParcelCache.get(key),x-d/2,y-d/2,d,d);
}
function drawModernBins(g,time){
 const hovered=drag&&(binAt(drag.pointerX,drag.pointerY)||binAt(drag.x,drag.y));
 for(const b of binList){const {x,y,w,h}=b;const selected=hovered?.id===b.id;
  rounded(g,x+2,y+5,w,h,12,"#1b171db0");
  rounded(g,x,y,w,h,11,gradient(g,x,y,x+w,y+h,[[0,"#cfac75"],[.25,"#966139"],[1,"#4a3025"]]),selected?"#fff4b9":"#d8a66a");
  rounded(g,x+5,y+4,w-10,20,7,"#101e24",b.color);
  rounded(g,x+6,y+25,w-12,h-30,6,gradient(g,x,y+25,x,y+h,[[0,b.dark],[1,"#132b35"]]),b.color);
  drawModernParcel(g,b.id,x+24,y+43,36,0);text(g,b.text,x+68,y+43,b.text.length>7?11:13,"#fff8df");
  if(selected){g.strokeStyle="#fff4c6";g.lineWidth=3;g.beginPath();g.roundRect(x,y,w,h,11);g.stroke();}
 }
}
function showToast(s,colour="#fff4cf",warning=false){
 if(eventMode&&!warning&&performance.now()<warningUntil)return;
 const duration=eventMode&&warning?1450:720;
 if(eventMode&&warning)warningUntil=performance.now()+duration;
 ui.toast.textContent=s;ui.toast.style.color=colour;ui.toast.classList.add("visible");
 if(eventMode&&warning)ui.announce.textContent=s;
 clearTimeout(feedbackTimer);feedbackTimer=setTimeout(()=>ui.toast.classList.remove("visible"),duration);
}
function sound(kind){
 if(!save.sound)return;
 try{
   const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC)return;
   if(!audio)audio=new AC();
   if(audio.state==="suspended")audio.resume();
   const now=audio.currentTime;
   const notes=kind==="good"?[[620,.065],[830,.075]]:kind==="gold"?[[650,.07],[870,.08],[1060,.1]]:kind==="bad"?[[170,.13],[125,.18]]:kind==="clear"?[[520,.1],[660,.1],[820,.13],[1040,.21]]:[[240,.16]];
   notes.forEach(([freq,dur],i)=>{
     const o=audio.createOscillator(),v=audio.createGain(),start=now+i*.062;
     o.type=kind==="bad"?"sawtooth":"triangle";o.frequency.setValueAtTime(freq,start);o.frequency.exponentialRampToValueAtTime(Math.max(70,freq*.82),start+dur);
     v.gain.setValueAtTime(.0001,start);v.gain.exponentialRampToValueAtTime(kind==="bad"?.032:.052,start+.012);v.gain.exponentialRampToValueAtTime(.0001,start+dur);
     o.connect(v);v.connect(audio.destination);o.start(start);o.stop(start+dur+.005);
   });
 }catch(_){}
}
function uiUpdate(){
 ui.score.textContent=String(game.score).padStart(6,"0");
 ui.shift.textContent=String(game.level).padStart(2,"0")+" / 12";
 ui.streak.textContent="×"+(game.streak||0);
 const hearts=Math.max(0,Math.min(3,game.lives??3));
 ui.lives.textContent=eventMode?("♥ ".repeat(hearts)+"♡ ".repeat(3-hearts)).trim():("♥ ".repeat(hearts).trim()||"—");
 if(eventMode)ui.lives.setAttribute("aria-label",hearts+" of 3 hearts remaining");
 const sec=Math.ceil(game.timeLeft||0);ui.timer.textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
 ui.timer.style.color=sec<10?"#ff847c":"#ffdf9b";
 if(eventMode){
   const elapsed=Math.min(EVENT_SECONDS,Math.floor(game.elapsed||0));
   ui.progressLabel.textContent=(game.sorted||0)+" SORTED";
   ui.progressFill.style.width=(elapsed/EVENT_SECONDS*100)+"%";
   ui.progressTrack.setAttribute("aria-label","Shift time elapsed");
   ui.progressTrack.setAttribute("aria-valuemax",EVENT_SECONDS);
   ui.progressTrack.setAttribute("aria-valuenow",elapsed);
   ui.mission.textContent="STAGE "+String(game.level).padStart(2,"0")+" · "+binList.length+" SORTING BAYS";
   return;
 }
 const required=game.rule?.quota||11;
 ui.progressLabel.textContent=(game.sorted||0)+" / "+required;
 ui.progressFill.style.width=Math.min(100,(game.sorted/required)*100)+"%";
 ui.progressTrack.setAttribute("aria-valuemax",required);
 ui.progressTrack.setAttribute("aria-valuenow",game.sorted||0);
 ui.mission.textContent="SHIFT "+String(game.level).padStart(2,"0")+" · "+("PRESENTS · COAL · EXPRESS");
}
function menu(kind){
 screen=kind;ui.overlay.hidden=false;drag=null;
 ui.bestMenu.textContent=save.best.toLocaleString("en-GB");
 ui.primary.hidden=false;ui.stats.hidden=false;ui.secondary.hidden=false;ui.sound.hidden=false;
 ui.kicker.textContent="NORTH POLE WORKSHOP";
 const set=(title,desc,primary,secondary)=>{ui.title.innerHTML=title;ui.text.innerHTML=desc;ui.primary.innerHTML=primary+' <span>➜</span>';ui.secondary.textContent=secondary};
 if(kind==="home"&&eventMode){
   ui.kicker.textContent="ELFLYMPICS · EVENT 13";
   set("CHRISTMAS <em>RUSH!</em>","Sort every parcel by type, not colour. All six bays are ready. The belt speeds up every 10 seconds. You have two minutes and three hearts.","START EVENT","HOW TO PLAY");
   ui.stats.hidden=true;
 }else if(kind==="home"){
   ui.kicker.textContent="A NORTH POLE ORIGINAL";
   set("THE <em>CHRISTMAS</em><br>RUSH IS ON!","The belt starts fast! Sort presents, coal and glowing Express presents into the matching crates before they escape.",(save.unlocked>1?"CONTINUE SHIFT "+String(save.unlocked).padStart(2,"0"):"START SHIFT 01"),save.unlocked>1?"START FROM SHIFT 01":"HOW TO PLAY");
 }else if(kind==="pause"){
   ui.kicker.textContent="WORKSHOP BREAK";
   set("SHIFT <em>PAUSED</em>","Take a moment. The conveyor is stopped until you're ready to return.","RESUME SHIFT","HOW TO PLAY");
 }else if(eventMode&&(kind==="cleared"||kind==="failed")){
   ui.kicker.textContent="EVENT COMPLETE";
   set("SHIFT <em>FINISHED!</em>",(kind==="cleared"?"Time is up!":lastMistake==="miss"?"All hearts lost. A parcel escaped the belt.":"All hearts lost. A parcel went into the wrong bay.")+"<br>Sorted <b>"+game.sorted+"</b> parcels · stage <b>"+game.level+"</b> · best streak <b>×"+game.bestStreak+"</b><br>Score <b>"+game.score.toLocaleString("en-GB")+"</b>","EVENT COMPLETE","");
   ui.primary.hidden=true;ui.secondary.hidden=true;ui.sound.hidden=true;ui.stats.hidden=true;
 }else if(kind==="cleared"){
   ui.kicker.textContent=game.level===MAX_SHIFT?"ALL TWELVE SHIFTS COMPLETE":"SHIFT COMPLETE";
   set(game.level===MAX_SHIFT?"CHRISTMAS <em>SAVED!</em>":"VERY <em>ELF-ICIENT!</em>","Sorted <b>"+game.sorted+"</b> parcels · best streak <b>×"+game.bestStreak+"</b><br>Shift score <b>"+game.score.toLocaleString("en-GB")+"</b>",game.level===MAX_SHIFT?"PLAY FROM SHIFT 01":"NEXT SHIFT "+String(game.level+1).padStart(2,"0"),"REPLAY THIS SHIFT");
 }else if(kind==="failed"){
   ui.kicker.textContent="WORKSHOP EMERGENCY";
   set("THE BELT <em>WON!</em>","You sorted <b>"+game.sorted+" / "+game.rule.quota+"</b> parcels this shift.<br>Don't let the workshop fall behind!","RETRY SHIFT "+String(game.level).padStart(2,"0"),"BACK TO TITLE");
 }else if(kind==="help"){
   ui.kicker.textContent="HOW TO PLAY";
   ui.stats.hidden=true;ui.sound.hidden=true;ui.secondary.hidden=true;
   set("SORT <em>FAST!</em>",eventMode?"Drag each parcel into its matching bin.<br><b>Match the TYPE, not the colour.</b><br>All ribbon-wrapped gifts go in PRESENTS, except gold star gifts (EXPRESS).<br>Coal → COAL · glass → FRAGILE · wide purple box → LARGE · return arrow → RETURNS.<br><br>All six bins are ready. The belt speeds up every 10 seconds. New types appear as you progress.<br>Two minutes or three missed/wrong parcels ends the event.":"Drag each parcel into the correct bin. Ordinary gifts of any colour go in PRESENTS, coal in COAL and glowing gold gifts in EXPRESS. Three mistakes end your shift.","GOT IT","");
 }
 ui.sound.textContent=save.sound?"♪ SOUND ON":"♪ SOUND OFF";ui.sound.setAttribute("aria-pressed",String(save.sound));
 ui.pause.textContent="Ⅱ";uiUpdate();
}
function start(level){
 finishSent=false;lastMistake="";warningUntil=0;game.start(eventMode?1:level);layoutBins();particles=[];floaters=[];glow=0;impact=0;drag=null;
 screen="game";ui.overlay.hidden=true;ui.pause.textContent="Ⅱ";last=performance.now();uiUpdate();showToast("SHIFT "+String(game.level).padStart(2,"0")+" · GO!","#fff2c1");
 sound("clear");
}
function stop(){
 if(drag)game.release(drag.id);drag=null;game.pause();menu("pause");
}
function addParticles(x,y,col,n=12){
 for(let i=0;i<n;i++){
   const a=Math.random()*Math.PI*2,vel=35+Math.random()*95;
   particles.push({x,y,vx:Math.cos(a)*vel,vy:Math.sin(a)*vel-35,age:0,life:.4+Math.random()*.4,s:2+Math.random()*3,col});
 }
}
function floatText(s,x,y,col){floaters.push({s,x,y,col,age:0,life:1});}
function handle(events){
 for(const ev of events){
   if(ev.type==="correct"){
     const b=binList.find(x=>x.id===ev.itemType);
     const cx=b.x+b.w/2;
     addParticles(cx,eventMode?b.y+43:390,b.color,14);floatText("+"+ev.points,cx,eventMode?b.y+5:344,b.color);
     sound(ev.itemType==="express"?"gold":"good");
     if(ev.streak>2&&ev.streak%5===0)showToast(ev.streak+"× COMBO!","#ffe28a");
     glow=.4;
   }else if(ev.type==="stage"){
     layoutBins();showToast([3,5,7].includes(ev.level)?"NEW PARCEL TYPE!":"BELT FASTER!","#ffe28a");sound("gold");
   }else if(ev.type==="wrong"||ev.type==="miss"){
     impact=.6;addParticles(ev.type==="miss"?329:180,285,"#ff7868",16);
     lastMistake=ev.type;
      showToast(eventMode?(ev.type==="wrong"?"WRONG BAY":"PARCEL MISSED")+" · "+ev.lives+" / 3 HEARTS LEFT":(ev.type==="wrong"?"WRONG BIN! −1 CHANCE":"MISSED! −1 CHANCE"),"#ffa397",eventMode);
     sound("bad");
   }else if(ev.type==="cleared"){
     if(!eventMode){save.best=Math.max(save.best,game.score);save.unlocked=Math.max(save.unlocked,Math.min(MAX_SHIFT,game.level+1));persist();}
     sound("clear");warningUntil=0;showToast("SHIFT COMPLETE!","#ffe59a");menu("cleared");
     finishEvent();

   }else if(ev.type==="failed"){
     if(!eventMode){save.best=Math.max(save.best,game.score);persist();}sound("bad");menu("failed");
     finishEvent();

   }
 }
 uiUpdate();
}
ui.primary.addEventListener("click",()=>{
 if(screen==="home")start(eventMode?1:save.unlocked);
 else if(screen==="pause"){game.resume();screen="game";ui.overlay.hidden=true;last=performance.now();}
 else if(screen==="cleared")start(game.level===MAX_SHIFT?1:game.level+1);
 else if(screen==="failed")start(game.level);
 else if(screen==="help")menu(helpFrom);
});
ui.secondary.addEventListener("click",()=>{
 if(!eventMode&&screen==="home"&&save.unlocked>1)start(1);
 else if(screen==="home"||screen==="pause"){helpFrom=screen;menu("help");}
 else if(screen==="cleared")start(game.level);
 else if(screen==="failed")menu("home");
});
ui.sound.addEventListener("click",()=>{save.sound=!save.sound;persist();ui.sound.textContent=save.sound?"♪ SOUND ON":"♪ SOUND OFF";ui.sound.setAttribute("aria-pressed",String(save.sound));if(save.sound)sound("good");});
ui.pause.addEventListener("click",()=>{
 if(screen==="game")stop();
 else if(screen==="pause"){game.resume();screen="game";ui.overlay.hidden=true;last=performance.now();}
});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"||e.key.toLowerCase()==="p"){
   if(screen==="game")stop();
   else if(screen==="pause"){game.resume();screen="game";ui.overlay.hidden=true;last=performance.now();}
 }
});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&screen==="game")stop();});
function worldPoint(e){
 const b=canvas.getBoundingClientRect();
 return {x:(e.clientX-b.left)*(W/b.width),y:(e.clientY-b.top)*(H/b.height)};
}
// Match the visible crates, not only the centre of a parcel grabbed off-centre.
function binAt(x,y){
 // The clickable area follows the complete visible crate, including its opening
 // and base. Accept releases on the down arrow just above the rim as well.
 if(eventMode)return binList.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y-4&&y<=b.y+b.h)||null;
 if(y<339||y>481)return null;
 return binList.find(b=>x>=b.x-2&&x<=b.x+b.w+2)||null;
}
function beginDrag(e,kind="pointer"){
 if(screen!=="game"||drag)return false;
 if(e.pointerType==="mouse"&&e.button!==0)return false;
 if(kind==="mouse"&&e.button!==0)return false;
 const p=worldPoint(e);
 let best=null,distance=44;
 for(const item of game.items){
  const d=Math.hypot(p.x-item.x,p.y-item.y);
  if(d<distance){distance=d;best=item;}
 }
 if(!best||!game.hold(best.id))return false;
 drag={
  id:best.id,pointer:kind==="pointer"?e.pointerId:null,
  kind:kind==="mouse"||e.pointerType==="mouse"?"mouse":"touch",
  x:eventMode?best.x:p.x,y:eventMode?best.y:p.y,pointerX:p.x,pointerY:p.y,
  dx:p.x-best.x,dy:p.y-best.y
 };
 // A desktop browser can abandon pointer capture during a mouse drag.
 // Keep the drag state until mouseup/pointerup instead of resetting it.
 if(kind==="pointer"){
  try{canvas.setPointerCapture?.(e.pointerId);}catch(_){}
 }
 // On desktop, allow native mouse compatibility events to fire; the
 // mouseup fallback cannot help if pointerdown suppresses those events.
 if(kind!=="pointer"||e.pointerType!=="mouse")e.preventDefault();
 return true;
}
function moveDrag(e,mouseFallback=false){
 if(!drag)return;
 if(mouseFallback){if(drag.kind!=="mouse")return;}
 else if(drag.pointer!==e.pointerId)return;
 const p=worldPoint(e);
 drag.pointerX=p.x;drag.pointerY=p.y;
 drag.x=Math.max(8,Math.min(W-8,p.x-drag.dx));
 drag.y=Math.max(10,Math.min(H-8,p.y-drag.dy));
 if(drag.kind!=="mouse")e.preventDefault();
}
function drop(e,cancelled=false,mouseFallback=false){
 if(!drag)return;
 if(mouseFallback){if(drag.kind!=="mouse")return;}
 else if(drag.pointer!==e.pointerId)return;
 const d=drag;drag=null;
 const p=worldPoint(e);
 // Desktop release position takes precedence over the off-centre item.
 // Retain the item's centre as a fallback for touch and mouse grabs.
 // In managed events only the actual release can determine the drop; a stale
 // move event must never sort into a crate the player has moved away from.
 const b=!cancelled&&(binAt(p.x,p.y)||binAt(p.x-d.dx,p.y-d.dy)
   ||(!eventMode&&(binAt(d.pointerX,d.pointerY)||binAt(d.x,d.y))));
 if(d.pointer!==null){
  try{if(canvas.hasPointerCapture?.(d.pointer))canvas.releasePointerCapture(d.pointer);}catch(_){}
 }
 if(b){game.sort(d.id,b.id);handle(game.consume());}
 else game.release(d.id);
 e.preventDefault();
}
canvas.addEventListener("pointerdown",e=>beginDrag(e));
window.addEventListener("pointermove",e=>moveDrag(e));
window.addEventListener("pointerup",e=>drop(e));
window.addEventListener("pointercancel",e=>{if(drag?.kind!=="mouse")drop(e,true);});
// Mouse compatibility events cover desktop browsers that cancel or fail to
// deliver their pointerup when capture changes between canvas and window.
canvas.addEventListener("mousedown",e=>{if(!drag)beginDrag(e,"mouse");});
window.addEventListener("mousemove",e=>moveDrag(e,true));
window.addEventListener("mouseup",e=>{if(e.button===0)drop(e,false,true);});
// Losing pointer capture does not mean a mouse was released over no bin.
canvas.addEventListener("lostpointercapture",e=>{if(drag?.kind==="touch"&&drag.pointer===e.pointerId)drop(e,true);});
window.addEventListener("blur",()=>{
 if(!drag)return;
 game.release(drag.id);drag=null;
});
function drawWheel(g,x,y,r,angle){
 circle(g,x,y,r+4,"#243741");circle(g,x,y,r,"#acb5a9");circle(g,x,y,r-4,"#586d73");
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5+angle;line(g,x+Math.cos(a)*4,y+Math.sin(a)*4,x+Math.cos(a)*(r-4),y+Math.sin(a)*(r-4),"#d3c8a9",3);}
 circle(g,x,y,5,"#344752");circle(g,x,y,2,"#ffd48b");
}
function drawBelt(g,time){
 // Stand legs and shadows sit behind the sorting belt.
 rect(g,21,303,25,61,"#273b44");rect(g,25,309,7,51,"#7c9490");rect(g,318,303,23,61,"#273b44");rect(g,322,309,7,51,"#7c9490");
 rect(g,8,223,344,82,"#0e2733");rect(g,12,228,336,73,"#536975");
 rect(g,16,236,328,54,"#142f3a");
 const shift=(time*game.rule?.speed||time*70)%24;
 for(let x=-25+shift;x<370;x+=24){
   rect(g,x,241,13,47,"#4b6268");rect(g,x+3,243,3,44,"#607c80");rect(g,x+17,243,2,44,"#1e3e46");
 }
 rect(g,17,238,326,3,"#a8aaa0");rect(g,17,288,326,5,"#263e49");
 rect(g,10,224,340,9,"#203d45");rect(g,12,225,336,3,"#a9b9a5");
 for(let x=17;x<344;x+=31){rect(g,x,228,4,3,"#edce87");rect(g,x+1,229,1,1,"#253942");}
 // Repeating roller detail below the moving fabric.
 rect(g,15,294,328,23,"#273c49");
 for(let x=24;x<340;x+=29)drawWheel(g,x,306,9,time*2);
 rect(g,8,316,344,7,"#b48354");rect(g,8,322,344,4,"#493a35");
 rect(g,14,326,330,4,"#bda472");
 // Conveyor at right exits into a red warning chute.
 rect(g,335,231,14,69,"#8b4b43");rect(g,339,237,7,49,"#e28765");
 for(let j=0;j<5;j++)rect(g,337,242+j*10,11,4,j%2?"#e6c268":"#402e34");
 rect(g,336,286,14,9,"#30464b");
 // Direction emblem
 rect(g,46,217,75,15,"#3e706d");rect(g,50,219,68,10,"#183c41");
 text(g,"CONVEYOR →",84,224,11,"#ffd68f");
}
function gift(g,x,y,idx,size=49){
 const image=giftImages[((idx%6)+6)%6];
 if(image.complete&&image.naturalWidth){g.drawImage(image,Math.round(x-size/2),Math.round(y-size/2),size,size);return;}
 const c=["#d2524e","#3c8dbb","#43a37c","#dc9e48","#e7c86a","#5aafce"][idx%6];
 rect(g,x-size*.42,y-size*.33,size*.84,size*.77,"#102c38");
 rect(g,x-size*.37,y-size*.28,size*.74,size*.68,c);
 rect(g,x-size*.06,y-size*.28,size*.12,size*.68,"#fff1bc");
 rect(g,x-size*.37,y-size*.03,size*.74,size*.1,"#fff1bc");
 rect(g,x-size*.13,y-size*.43,size*.11,size*.17,"#ffe8a7");
 rect(g,x+size*.06,y-size*.43,size*.11,size*.17,"#ffe8a7");
}
// Express is recognised by its warm moving radiance, not an added label or badge.
function drawExpressPresent(g,x,y,size,clock){
 const pulse=(Math.sin(clock*5.3)+1)*.5;
 const radius=size*.77+pulse*size*.10;
 g.save();g.translate(Math.round(x),Math.round(y));
 const halo=g.createRadialGradient(0,0,size*.12,0,0,radius);
 halo.addColorStop(0,"rgba(255,253,218,0.55)");
 halo.addColorStop(.48,"rgba(255,215,102,0.30)");
 halo.addColorStop(1,"rgba(255,188,56,0)");
 g.fillStyle=halo;g.fillRect(-radius,-radius,radius*2,radius*2);
 g.shadowColor="#ffd45c";g.shadowBlur=9+pulse*10;
 gift(g,0,0,4,size);
 g.shadowBlur=0;
 // A handful of detached pinprick highlights accent the glow without a star sticker.
 for(let i=0;i<4;i++){
   const a=clock*.85+i*Math.PI/2;
   const d=size*(.60+.055*Math.sin(clock*3+i));
   const sx=Math.cos(a)*d,sy=Math.sin(a)*d;
   const r=i%2?2:3;
   rect(g,sx-r/2,sy-r/2,r,r,i%2?"#ffe096":"#fffbe3");
 }
 g.restore();
}
function drawItem(g,item,x,y,lift=false){
 if(eventMode){g.save();g.fillStyle="#071a276e";g.beginPath();g.ellipse(x,y+20,20,5,0,0,Math.PI*2);g.fill();drawModernParcel(g,item.type,x,y,lift?61:52,item.variant||0);g.restore();return;}
 const scale=lift?1.18:1;
 if(!lift){rect(g,x-18,y+19,37,5,"#071a276e");}
 else{circle(g,x+2,y+36,20,"#061a2455");}
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(scale,scale);
 if(item.type==="coal")g.drawImage(coal,-25,-25,50,50);
 else if(item.type==="express")drawExpressPresent(g,0,0,49,phase);
 else gift(g,0,0,item.variant,49);
 g.restore();
}
function drawBins(g,time){
 if(eventMode){drawModernBins(g,time);return;}
 const active=true;
 const hovered=drag&&(binAt(drag.pointerX,drag.pointerY)||binAt(drag.x,drag.y));
 for(const b of binList){
   const locked=b.id==="express"&&!active,selected=hovered?.id===b.id;
   const x=b.x,w=b.w;
   // Feet/shadow and reinforced wooden side pieces.
   rect(g,x+8,465,w-10,10,"#2e292d");rect(g,x+16,474,12,5,"#302d30");rect(g,x+w-28,474,12,5,"#302d30");
   rect(g,x+2,361,w-4,106,"#392f2f");
   rect(g,x+6,369,w-12,91,"#865942");
   rect(g,x+10,373,w-20,82,locked?"#745e52":"#b27b51");
   for(let k=0;k<3;k++){rect(g,x+12,382+k*24,w-24,2,"#81543f");rect(g,x+13,386+k*24,w-26,1,"#ca956b");}
   // Opening has real depth; a travelling item can disappear into it.
   rect(g,x+8,358,w-16,32,"#171e2c");rect(g,x+11,363,w-22,22,"#302f31");
   rect(g,x+4,354,w-8,10,locked?"#85817b":b.color);
   rect(g,x+6,355,w-12,3,"#ffe9bbaa");
   rect(g,x+3,359,9,100,"#593f36");rect(g,x+w-12,359,9,100,"#5a4037");
   rect(g,x+5,362,3,93,"#dba676");rect(g,x+w-10,362,3,93,"#be8760");
   // Painted identity plaque.
   rect(g,x+15,392,w-30,53,locked?"#53504d":b.dark);
   rect(g,x+18,395,w-36,46,locked?"#797b70":b.color);
   rect(g,x+21,398,w-42,41,locked?"#555d5c":b.dark);
   if(!locked){
     if(b.id==="gift")gift(g,x+w/2,412,0,34);
     if(b.id==="coal")g.drawImage(coal,x+w/2-21,391,42,39);
     if(b.id==="express")drawExpressPresent(g,x+w/2,412,34,time);
   }else{text(g,"III",x+w/2,408,25,"#d5c19c");}
   rect(g,x+14,442,w-28,20,locked?"#5f5c52":b.color);
   text(g,locked?"EXPRESS":b.text,x+w/2,452,b.id==="express"?15:16,locked?"#d6c5a5":"#132f36");
   for(const bx of [x+12,x+w-16])for(const by of [373,454])rect(g,bx,by,3,3,"#e9c588");
   if(selected&&!locked){
     g.strokeStyle="#fff0ab";g.lineWidth=4;g.strokeRect(x+3,354,w-6,111);
     rect(g,x+9,355,w-18,5,"#fff5cb");
   }
   if(locked){g.fillStyle="#081b2688";g.fillRect(x+4,362,w-8,101);}
 }
 // Item destination arrow guidance in normal gameplay, one per bin.
 for(const b of binList){
   if(!drag)continue;
   text(g,"↓",b.x+b.w/2,345,19,hovered?.id===b.id?"#ffe795":"#b8d9ca");
 }
}
let demoGuideParcels=null;
function drawScene(time){
 ctx.drawImage(scene,0,0,W,H);
 // Workshop lamps are glass with a moving amber halo.
 for(const x of [134,269]){
   circle(ctx,x,35,15,"#ffe4a00f");rect(ctx,x-3,18,7,9,"#293940");rect(ctx,x-9,28,18,9,"#c69f66");
   rect(ctx,x-6,37,12,3,"#fff2b4");rect(ctx,x-4,40,8,2,"#ffcf75");
 }
 // Animated festive bulbs connected along the north wall.
 for(let i=0;i<21;i++){
   const x=15+i*16,y=32+7*Math.sin(i*.34);
   circle(ctx,x,y,3,["#d76767","#f9d779","#8bd7b4"][i%3]);
   if(i%4===0)circle(ctx,x,y,5,"#ffe19b20");
 }
 // Steam from left-side pipes.
 for(let i=0;i<4;i++){
   const t=(time*.23+i*.27)%1;
   circle(ctx,318+Math.sin(i*4+t*4)*7,130-t*25,3+t*2,"#c9dbce"+(t>.65?"33":"66"));
 }
 if(eventMode){rounded(ctx,5,218,350,110,13,gradient(ctx,0,218,0,328,[[0,"#d5b37c"],[.15,"#596f75"],[.65,"#263a45"],[1,"#c39961"]]),"#f3cd8e");rounded(ctx,12,235,336,59,8,"#102b36");ctx.save();ctx.beginPath();ctx.roundRect(12,235,336,59,8);ctx.clip();for(let x=-24+(time*(game.rule?.speed||128))%24;x<370;x+=24){rounded(ctx,x,238,19,52,3,gradient(ctx,x,238,x,290,[[0,"#89a4a9"],[.45,"#4b6670"],[1,"#263e49"]]));}ctx.restore();for(let x=22;x<350;x+=31)circle(ctx,x,309,7,"#a6b9b4");rounded(ctx,337,232,13,65,4,"#bc4c46");}else drawBelt(ctx,time);
 let items=demoGuideParcels||game.items;
 if(screen==="home"){
   items=[{x:48+(time*50)%415-40,y:261,type:"gift",variant:0,phase:0},{x:130+(time*50)%415-40,y:261,type:"coal",variant:0,phase:2},{x:240+(time*50)%415-40,y:261,type:"express",variant:2,phase:3}];
 }
 for(const item of items){
   if(item.held)continue;
   drawItem(ctx,item,item.x,item.y+Math.sin(time*5+item.phase)*1.2,false);
 }
 // The front lip draws after parcels, making objects appear to sit on the belt.
 if(drag&&!game.items.some(i=>i.id===drag.id))drag=null;
 if(!eventMode){rect(ctx,13,285,320,4,"#233c48");rect(ctx,14,289,319,3,"#a3b7ae");
 for(let x=30;x<330;x+=37){rect(ctx,x,290,5,2,"#d2c69c");}}
 drawBins(ctx,time);
 if(drag){
   drawItem(ctx,{type:game.items.find(i=>i.id===drag.id)?.type||"gift",variant:game.items.find(i=>i.id===drag.id)?.variant||0},drag.x,drag.y,true);
 }
 // Ambient shining gear gauge / warning on the hopper.
 rect(ctx,309,213,34,12,"#2d4b4b");
 rect(ctx,311,215,30,8,game.status==="playing"&&game.timeLeft<10?"#d06253":"#437c66");
 text(ctx,"ON",326,220,9,"#fff1d2");
 if(glow>0){ctx.fillStyle="#f5d777"+Math.round(Math.min(1,glow)*20).toString(16).padStart(2,"0");ctx.fillRect(0,210,W,130);}
 if(impact>0){ctx.fillStyle="#df4e48"+Math.round(Math.min(1,impact)*50).toString(16).padStart(2,"0");ctx.fillRect(0,0,W,H);}
 for(const p of particles){ctx.globalAlpha=Math.min(1,Math.max(0,1-p.age/p.life));rect(ctx,p.x,p.y,p.s,p.s,p.col);}
 ctx.globalAlpha=1;
 for(const f of floaters){
   ctx.globalAlpha=Math.min(1,Math.max(0,1-f.age/f.life));
   text(ctx,f.s,f.x,f.y-f.age*30,20,f.col);ctx.globalAlpha=1;
 }
}
function animate(now){
 const dt=Math.min(.05,Math.max(0,(now-(last||now))/1000));last=now;phase+=dt;
 if(screen==="game"){
   const events=game.step(dt);if(events.length)handle(events);
 }
 for(const p of particles){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=175*dt;}
 particles=particles.filter(p=>p.age<p.life);
 for(const f of floaters)f.age+=dt;floaters=floaters.filter(f=>f.age<f.life);
 glow=Math.max(0,glow-dt*2.2);impact=Math.max(0,impact-dt*2.4);
 if(screen==="game")uiUpdate();
 drawScene(phase);
 requestAnimationFrame(animate);
}
game.start(1);layoutBins();menu("home");requestAnimationFrame(animate);
if(window.ElfDemo)window.ElfDemo.run(async d=>{await d.click("#primaryButton");await d.wait(150);let taught=false;const deadline=Date.now()+10000;while(Date.now()<deadline&&screen==="game"){const item=game.items.find(x=>!x.held&&x.x>60);if(!item){await d.wait(100);continue}const bin=binList.find(b=>b.id===item.type);if(!bin){await d.wait(100);continue}const pt=(x,y)=>d.at(x,y,W,H,canvas);if(!taught&&!d.training)await d.say("Touch a parcel on the moving belt and keep your finger down.",pt(item.x,item.y));game.hold(item.id);drag={id:item.id,x:item.x,y:item.y,pointer:777,kind:"touch",pointerX:item.x,pointerY:item.y,dx:0,dy:0};const sx=item.x,sy=item.y,ex=bin.x+bin.w/2,ey=eventMode?bin.y+bin.h/2:390;if(!taught)await d.say(d.training?"Drag the highlighted parcel into the matching bin by parcel TYPE, not colour, then release.":"Drag it to the matching parcel TYPE, not colour.",pt(ex,ey));await d.trace(pt(sx,sy),pt(ex,ey),t=>{drag.x=drag.pointerX=sx+(ex-sx)*t;drag.y=drag.pointerY=sy+(ey-sy)*t},650);if(!taught&&!d.training)await d.say("Lift your finger to drop it into the correct bin.",pt(ex,ey));const drop=()=>{game.sort(item.id,bin.id);drag=null;handle(game.consume())};if(d.training)drop();else await d.tapAction(pt(ex,ey),drop);await d.wait(250);if(!taught){
  // Guide-only display, never used by practice or official event gameplay.
  const sample=(type,x,variant=0)=>({type,x,y:261,variant,phase:0});
  const presents=binList.find(b=>b.id==="gift");
  demoGuideParcels=[sample("gift",65,0),sample("gift",140,1),sample("gift",215,2),sample("gift",290,4)];
  await d.wait(60);
  await d.say("These ordinary wrapped presents are different colours, but ALL go in PRESENTS.",pt(presents.x+presents.w/2,presents.y+presents.h/2));
  demoGuideParcels=[sample("express",65),sample("coal",140),sample("fragile",215),sample("oversize",290)];
  await d.wait(60);
  await d.say("Gold star gifts go in EXPRESS. Match coal, fragile glass and the wide purple parcel to their own bins.");
  demoGuideParcels=[sample("returns",180)];
  await d.wait(60);
  const returns=binList.find(b=>b.id==="returns");
  await d.say("The orange return arrow means RETURNS. All six bins are visible from the start.",pt(returns.x+returns.w/2,returns.y+returns.h/2));
  demoGuideParcels=null;
  await d.say("The belt speeds up every 10 seconds. New parcel types arrive as you progress. A wrong bin or missed parcel costs a heart.");
  return;
 }taught=true;}});
})();