/* Native selection protection for every managed Elflympics game.
 * Runs in the game document BEFORE the game or tutorial code starts. */
(function(){
"use strict";
const q=new URLSearchParams(location.search);
if(q.get("elfManaged")!=="1"||q.get("elfDemo")==="1")return;
const root=document.documentElement;
if(!root||root.dataset.elfNativeSelectionGuard==="1")return;
root.dataset.elfNativeSelectionGuard="1";
const editable='textarea,input:not([type]),input[type="text"],input[type="search"],input[type="email"],input[type="url"],input[type="tel"],input[type="password"],input[type="number"],[contenteditable]:not([contenteditable="false"])';
const element=n=>n?.nodeType===1?n:n?.parentElement;
const canEdit=n=>!!element(n)?.closest(editable);
const style=document.createElement("style");style.id="elfNativeSelectionGuard";
style.textContent='html,body,body *,html::before,html::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important;}'+
'body :is('+editable+'),body :is('+editable+') *{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important;}';
(document.head||root).append(style);
function clearNativeSelection(){
 const selection=window.getSelection?.();
 if(!selection||selection.isCollapsed||canEdit(selection.anchorNode)||canEdit(selection.focusNode))return;
 selection.removeAllRanges();
 document.dispatchEvent(new Event("elf-native-selection-cleared"));
}
for(const type of ["selectstart","contextmenu"])document.addEventListener(type,e=>{if(!canEdit(e.target)){e.preventDefault();clearNativeSelection();}},true);
document.addEventListener("dragstart",e=>{const el=element(e.target);if(el?.matches("img,canvas,svg")&&!el.closest('[draggable="true"]')&&!canEdit(el))e.preventDefault();},true);
document.addEventListener("selectionchange",clearNativeSelection);
})();
/* Workshop instruction demo isolation. Loaded before game scripts. */
(function(){
"use strict";
const q=new URLSearchParams(location.search);
if(q.get("elfDemo")!=="1"||window.parent===window)return;
const token=q.get("demoToken")||"";
let targetStep=Math.max(1,Number(q.get("demoTarget"))||1),manualMode=q.get("demoManual")==="1",navigationGate=null,interruptCaption=null,prewarming=q.get("demoPrewarm")==="1",activateGate=null,held=false;
const seed=Number(q.get("demoSeed"))||1234567;let randomState=seed>>>0;Math.random=()=>{randomState=(randomState*1664525+1013904223)>>>0;return randomState/4294967296;};

const demoGame=location.pathname.split("/").filter(Boolean)[1]||"";
const chromeStyle=document.createElement("style");
chromeStyle.id="elf-demo-chrome";
const titleOnly=["jigsaw","block-breaker","festive-blocks","snowy-sweets","bridgebound","chimney-drop-in","christmas-potion-sort","fourfold","gift-bubble-shooter","present-stack","santa-letter-sort","santas-sorting-shift","snow-shoveller","snowball-knockdown","north-pole-pizzeria","word-salad"];
const hideHeader=titleOnly.includes(demoGame);
let chromeCSS=hideHeader?"body .app>header:first-child,body .shell>header:first-child,body main>header:first-child,body .gameFrame>header:first-child,body .game>header:first-child,body .gameShell>header:first-child,body .game-frame>header:first-child,body .game-app>header:first-child,body .app-shell>header:first-child,body header.topbar,body header.top,body header.headbar,body header.nav{display:none!important}":"";
if(["block-breaker","festive-blocks","snowy-sweets"].includes(demoGame))chromeCSS+="body .app{grid-template-rows:minmax(0,1fr)!important}body .app>header.hud{display:none!important}";
if(demoGame==="word-salad")chromeCSS+="body .shell>.title,body .shell>.difficultyRow,body .shell>.bottomNav,body .shell>footer{display:none!important}body .shell{padding:6px 14px!important}body .panel{padding:10px!important}body .board{max-width:min(100%,270px)!important}body .words{margin:5px 0 8px!important}body .subcontrols{margin-top:6px!important}";
if(demoGame==="shift-in-maze")chromeCSS+="body #shellHeader,body .gameHud>#menuBtn{display:none!important}body .gameHud{grid-template-columns:minmax(0,1fr) auto!important}";
if(["workshop-watch","santa-invaders","tiny-ski-run","snowy-crossing","christmas-dash","christmas-village-hunt","santas-arrow-escape"].includes(demoGame)){
 chromeCSS+="body header.hud>a,body header.hud>button,body header.hud>.brand,body header#hud>a,body header#hud>button{display:none!important}";
 const cols={"workshop-watch":4,"santa-invaders":3,"tiny-ski-run":3,"snowy-crossing":3,"christmas-village-hunt":4,"santas-arrow-escape":1};
 if(cols[demoGame])chromeCSS+="body header.hud,body header#hud{grid-template-columns:repeat("+cols[demoGame]+",minmax(0,1fr))!important;justify-content:center!important}";
 if(demoGame==="santas-arrow-escape")chromeCSS+="body header.hud .eyebrow,body header.hud .chapterName{display:none!important}";
}
// Remove only non-gameplay chrome; keep score, level, life and control displays.
if(demoGame==="festive-blocks")chromeCSS+="body .gameStage{min-height:0;min-width:0;padding:5px!important;grid-template-rows:minmax(0,1fr)!important;grid-template-columns:minmax(0,1fr)!important}body .playFrame{box-sizing:border-box;width:min(calc(100vw - 10px),calc((100dvh - 10px)*.6))!important;height:auto!important;max-height:calc(100dvh - 10px)!important;min-height:0!important;aspect-ratio:390/650!important}body #gameCanvas{width:100%!important;height:100%!important;min-height:0!important}";
if(demoGame==="fourfold")chromeCSS+="body .shell>.intro,body .shell>footer{display:none!important}body .shell{padding-top:8px!important;padding-bottom:8px!important}body .round{margin-top:2px!important}";
if(demoGame==="bridgebound")chromeCSS+="body .app>.rule,body .arenaBroadcast .liveMark,body .arenaFooter>span:first-child,body .microcopy{display:none!important}body .arenaBroadcast{justify-content:flex-end!important}body .arenaFooter{justify-content:center!important}";
if(demoGame==="santa-letter-sort")chromeCSS+="body .game-heading .eyebrow,body .game-heading #pauseButton{display:none!important}";
if(demoGame==="christmas-potion-sort")chromeCSS+="body .scene-title{display:none!important}";
chromeStyle.textContent=chromeCSS;
document.head.appendChild(chromeStyle);

const makeStore=()=>{const data=new Map();return {get length(){return data.size},key(i){return Array.from(data.keys())[i]??null},getItem(k){return data.has(String(k))?data.get(String(k)):null},setItem(k,v){data.set(String(k),String(v))},removeItem(k){data.delete(String(k))},clear(){data.clear()}}};
const local=makeStore(),session=makeStore();
try{Object.defineProperty(window,"localStorage",{value:local,configurable:false});Object.defineProperty(window,"sessionStorage",{value:session,configurable:false});}catch(e){throw Error("Cannot isolate demonstration storage");}
try{Object.defineProperty(navigator,"vibrate",{value:()=>false});}catch(e){}
try{HTMLMediaElement.prototype.play=function(){this.muted=true;return Promise.resolve()};}catch(e){}
for(const C of [window.AudioContext,window.webkitAudioContext])if(C){try{C.prototype.resume=function(){return Promise.resolve()};}catch(e){}}
const realFetch=window.fetch.bind(window);
window.fetch=(input,options={})=>{const method=String(options.method||input?.method||"GET").toUpperCase();if(!["GET","HEAD"].includes(method))return Promise.reject(Error("Demo write blocked"));return realFetch(input,{...options,credentials:"omit"});};
const open=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(method,...args){if(!["GET","HEAD"].includes(String(method).toUpperCase()))throw Error("Demo write blocked");return open.call(this,method,...args)};
try{navigator.sendBeacon=()=>false;}catch(e){}
for(const n of ["WebSocket","RTCPeerConnection","webkitRTCPeerConnection"]){try{if(window[n])window[n]=function(){throw Error("Demo multiplayer disabled")};}catch(e){}}
const notify=(type,data={})=>window.parent.postMessage({type,demoToken:token,...data},location.origin);
const realTimeout=window.setTimeout.bind(window),realClear=window.clearTimeout.bind(window),realInterval=window.setInterval.bind(window),realClearInterval=window.clearInterval.bind(window),realRAF=window.requestAnimationFrame.bind(window),realCancel=window.cancelAnimationFrame.bind(window),realNow=performance.now.bind(performance),realDate=Date.now.bind(Date);
const rawWait=ms=>new Promise(r=>realTimeout(r,ms));
const seekRate=3;
let rate=targetStep>1?seekRate:1;
async function wait(ms){
 let remaining=Math.max(0,Number(ms)||0),last=realNow();
 while(remaining>0){
  if(held){await rawWait(35);last=realNow();continue;}
  const speed=rate;await rawWait(Math.min(35,remaining/speed));
  const now=realNow();remaining-=Math.max(0,now-last)*speed;last=now;
 }
}
const guided=q.get("elfGuided")==="1",training=guided&&q.get("elfTraining")==="1";
if(guided){
 document.documentElement.style.visibility="hidden";
 // Synthetic tutorial pointers cannot acquire native capture. Only in a demo
 // document, ignore that specific exception; the normal game is untouched.
 const nativeCapture=Element.prototype.setPointerCapture;
 if(nativeCapture)Element.prototype.setPointerCapture=function(id){try{return nativeCapture.call(this,id)}catch(e){if(e.name!=="NotFoundError")throw e}};
}
let frozen=false,serial=0,pausedAnimations=[],gameTime=realNow(),clockReal=realNow();
const startVirtual=gameTime,epoch=1700000000000+seed;
const heldFrames=new Map(),resumedFrames=new Map(),timers=new Map();let nextTimer=1000000000;
const virtualNow=()=>gameTime+(frozen?0:(realNow()-clockReal)*rate);
function setRate(n){if(rate===n)return;gameTime=virtualNow();clockReal=realNow();rate=n;}
if(guided){
 try{Object.defineProperty(performance,"now",{value:virtualNow,configurable:true})}catch(e){}
 Date.now=()=>epoch+Math.round(virtualNow()-startVirtual);
 window.requestAnimationFrame=cb=>{let id=realRAF(()=>{if(frozen)heldFrames.set(id,cb);else cb(virtualNow())});return id};
 window.cancelAnimationFrame=id=>{heldFrames.delete(id);if(resumedFrames.has(id)){realCancel(resumedFrames.get(id));resumedFrames.delete(id)}realCancel(id)};
 const schedule=(fn,ms,repeat,args)=>{if(typeof fn!=="function")return repeat?realInterval(fn,ms,...args):realTimeout(fn,ms,...args);const id=nextTimer++;const delay=Math.max(repeat?4:0,Number(ms)||0);timers.set(id,{fn,args,delay,repeat,due:virtualNow()+delay});return id};
 window.setTimeout=(fn,ms,...args)=>schedule(fn,ms,false,args);window.setInterval=(fn,ms,...args)=>schedule(fn,ms,true,args);
 window.clearTimeout=window.clearInterval=id=>{timers.delete(id);realClear(id);realClearInterval(id)};
 realInterval(()=>{if(frozen)return;const now=virtualNow();for(const [id,t] of Array.from(timers)){if(t.due>now||!timers.has(id))continue;if(t.repeat)t.due=now+t.delay;else timers.delete(id);try{t.fn(...t.args)}catch(e){realTimeout(()=>{throw e},0)}}},8);
}
function pause(){
 if(!guided||frozen)return;
 gameTime=virtualNow();frozen=true;pausedAnimations=(document.getAnimations?.()||[]).filter(a=>a.playState==="running");
 for(const a of pausedAnimations)try{a.pause()}catch(e){}
}
function resume(){
 if(!frozen)return;
 clockReal=realNow();frozen=false;
 for(const a of pausedAnimations)try{a.play()}catch(e){}pausedAnimations=[];
 for(const [id,cb] of heldFrames){resumedFrames.set(id,realRAF(()=>{resumedFrames.delete(id);if(frozen)heldFrames.set(id,cb);else cb(virtualNow())}))}heldFrames.clear();
}
window.addEventListener("message",e=>{
 if(e.source!==parent||e.origin!==location.origin||e.data?.demoToken!==token)return;
 if(e.data.type==="elf-demo-hold"){held=true;pause();return;}
 if(e.data.type==="elf-demo-activate"){prewarming=false;manualMode=!!e.data.manual;if(e.data.play!==false){const wake=activateGate;activateGate=null;wake?.();}return;}
 if(e.data.type==="elf-demo-play"){manualMode=true;const wake=activateGate;activateGate=null;wake?.();return;}
 if(e.data.type!=="elf-demo-navigate")return;
 const t=Number(e.data.target);if(!Number.isInteger(t)||t<1)return;
 manualMode=!!e.data.manual;targetStep=t;
 if(t>serial){setRate(seekRate);interruptCaption?.();}
 if(navigationGate&&t>=serial){const wake=navigationGate;navigationGate=null;wake();}
});
const locate=target=>{
 const el=typeof target==="string"?document.querySelector(target):target;
 if(el?.getBoundingClientRect){const r=el.getBoundingClientRect();if(r.width&&r.height)return {x:r.left+r.width/2,y:r.top+r.height/2,r:Math.max(12,Math.min(32,Math.min(r.width,r.height)/2))};return null}
 if(el&&Number.isFinite(el.x)&&Number.isFinite(el.y))return el;return null;
};
function at(x,y,w,h,el=document.querySelector("canvas")){if(!el||!w||!h)return null;const r=el.getBoundingClientRect();return {x:r.left+r.width*x/w,y:r.top+r.height*y/h,r:18}}
let cue=null,cueTimer=0,cueDown=false;
function point(target){
 const p=locate(target);if(!p)return null;if(serial<targetStep){clearCue();return p;}
 if(!cue){
  cue=document.createElement("div");cue.setAttribute("aria-hidden","true");cue.style.cssText="position:fixed;inset:0;z-index:2147483646;pointer-events:none;";
  cue.innerHTML='<div style="position:absolute;width:36px;height:36px;border:3px solid #ffde76;border-radius:50%;box-shadow:0 0 0 4px #ffef8a55,0 0 12px #ffe28a;transform:translate(-50%,-50%)"></div><svg viewBox="0 0 60 76" width="40" height="51" style="position:absolute;filter:drop-shadow(1px 2px 2px #0008)" aria-hidden="true"><path d="M20 44V11C20 5 29 5 29 11V34V29C29 23 38 23 38 29V37V33C38 27 47 28 47 34V40V37C47 32 56 33 56 39V52C56 64 48 72 35 72H30C22 72 18 67 15 62L4 45C0 38 8 34 12 40L20 49Z" fill="#fff8e7" stroke="#20364a" stroke-width="2.8" stroke-linejoin="round"/></svg>';document.body.append(cue);
 }
 realClear(cueTimer);cue.hidden=false;
 const [halo,hand]=cue.children;halo.style.left=p.x+"px";halo.style.top=p.y+"px";halo.style.width=halo.style.height=(p.r||18)*2+"px";hand.style.left=(p.x-16)+"px";hand.style.top=(p.y-5)+"px";hand.style.transformOrigin="16px 5px";hand.style.transform=cueDown?"scale(.82)":"scale(1)";halo.style.background=cueDown?"#ffdb7660":"transparent";return p;
}
function clearCue(){realClear(cueTimer);cueDown=false;if(cue)cue.hidden=true}
function contact(target,down){cueDown=down;return point(target)}
const paint=()=>new Promise(resolve=>realRAF(()=>realRAF(resolve)));
// Training uses the same isolated, seeded game scenes as the demonstration,
 // but a real player action must unlock the next scripted gameplay action.
 // Never allow a trusted event to execute a second copy of that action.
 let trainingGate=null,trainingNext=null,trainingActions=new Set(),trainingStart=null,trainingDest=null;
 function trainingCaption(text){
  return /^(tap|hold|swipe|drag|touch|push|lift|choose|select|pour|grab|find four|enter a|fill in|decode|you can also (swipe|drag)|when the frosting|if sprinkles|watch the bake meter|watch the collection counter|a blocked arrow|keep hopping|keep your finger|let go|follow the dotted|return to the glowing|walk up|with super strength|gift crusher lasts|look out for glowing|a regular present|harder puzzles|start with your spare|watch: i tap|you must still shift|loose pieces|read the cookie order and)/i.test(text);
 }
 function trainingMark(p){
  if(!trainingDest){trainingDest=document.createElement('div');trainingDest.setAttribute('aria-hidden','true');trainingDest.style.cssText='position:fixed;z-index:2147483647;pointer-events:none;border:3px dashed #ffdf77;border-radius:50%;box-shadow:0 0 0 4px #102e3566;transform:translate(-50%,-50%);';document.body.append(trainingDest);}
  trainingDest.hidden=!p;if(p){trainingDest.style.left=p.x+'px';trainingDest.style.top=p.y+'px';trainingDest.style.width=Math.max(38,(p.r||18)*2)+'px';trainingDest.style.height=trainingDest.style.width;}
 }
 const nearTraining=(p,t)=>Math.hypot(p.x-t.x,p.y-t.y)<=Math.max(28,(t.r||18)+14,Math.min(44,Math.min(innerWidth,innerHeight)*.1));
 function trainingPrompt(kind,from,to,ms){
  if(!training||serial===0||!from)return Promise.resolve();
  const key=kind==='tap'?kind+':'+Math.round(from.x/8)+':'+Math.round(from.y/8):kind;
  if(trainingActions.has(key))return Promise.resolve();trainingActions.add(key);
  pause();point(from);trainingMark(to);
  const message=kind==='drag'?'Drag from the highlighted circle to the dashed circle, then release.':kind==='hold'?'Press and hold the highlighted control.':kind==='text'?'Type the highlighted answer.':'Tap the highlighted control.';
  notify('elf-training-action',{id:serial,message});
  return new Promise(resolve=>{trainingGate={kind,from,to,ms,resolve};trainingStart=null;document.documentElement.classList.add('elf-training-input');});
 }
 function finishTrainingInput(){
  const gate=trainingGate;if(!gate)return;trainingGate=null;trainingStart=null;trainingMark(null);clearCue();document.documentElement.classList.remove('elf-training-input');notify('elf-training-action',{id:serial,message:''});resume();gate.resolve();
 }
 if(training){
  const inputStyle=document.createElement('style');inputStyle.textContent='html.elf-training-input,html.elf-training-input body,html.elf-training-input body *{touch-action:none!important;user-select:none!important;-webkit-user-select:none!important}';document.head.append(inputStyle);
  for(const type of ['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','contextmenu'])window.addEventListener(type,e=>{
   if(!e.isTrusted)return;
   const gate=trainingGate;
   e.stopImmediatePropagation();if(e.cancelable)e.preventDefault();
   if(!gate)return;const p={x:e.clientX,y:e.clientY};
   if(type==='pointerdown'){
    if(nearTraining(p,gate.from)){trainingStart={...p,id:e.pointerId,time:realNow()};try{document.documentElement.setPointerCapture(e.pointerId);}catch{}contact(gate.from,true);}
    else notify('elf-training-action',{id:serial,message:'Start on the highlighted control.'});
   }else if(type==='pointermove'&&trainingStart?.id===e.pointerId&&gate.kind==='drag'){contact({...p,r:15},true);}
   else if(type==='pointercancel'){trainingStart=null;contact(gate.from,false);}
   else if(type==='pointerup'&&trainingStart?.id===e.pointerId){
    const start=trainingStart;trainingStart=null;try{document.documentElement.releasePointerCapture(e.pointerId);}catch{}
    const good=gate.kind==='drag'?nearTraining(p,gate.to)&&Math.hypot(p.x-start.x,p.y-start.y)>=Math.min(15,Math.hypot(gate.to.x-gate.from.x,gate.to.y-gate.from.y)*.35):nearTraining(p,gate.from)&&(gate.kind!=='hold'||realNow()-start.time>=Math.min(250,gate.ms*.55));
    if(good)finishTrainingInput();else{contact(gate.from,false);notify('elf-training-action',{id:serial,message:gate.kind==='drag'?'Follow the highlighted route and release at the dashed circle.':gate.kind==='hold'?'Hold a little longer, then release.':'Try tapping the highlighted control again.'});}
   }
  },{capture:true,passive:false});
  // A tutorial never allows normal gameplay keyboard input to run alongside the scripted scene.
  for(const type of ['keydown','keyup'])window.addEventListener(type,e=>{if(!e.isTrusted)return;e.stopImmediatePropagation();e.preventDefault();if(type==='keydown'&&!e.repeat&&trainingGate&&trainingGate.kind==='tap'&&['Enter',' '].includes(e.key))finishTrainingInput();},true);
  window.addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||e.data?.demoToken!==token)return;if(e.data.type==='elf-training-next'&&trainingNext){const next=trainingNext;trainingNext=null;next();}});
 }
 function requireTap(target,ms=0){return trainingPrompt(ms>=250?'hold':'tap',locate(target),null,ms);}
 function requireGesture(from,to){return trainingPrompt('drag',locate(from),locate(to),0);}
 function control(target){const el=typeof target==="string"?document.querySelector(target):target;if(!el||!el.getBoundingClientRect)throw Error("Tutorial control unavailable: "+target);return el}
function dispatch(el,type,p){
 el.dispatchEvent(new PointerEvent(type,{clientX:p.x,clientY:p.y,pointerId:777,pointerType:"touch",isPrimary:true,button:0,buttons:type==="pointerup"?0:1,bubbles:true,cancelable:true}));
}
async function press(target,ms=170,xy=null){
 const el=control(target),p=xy||locate(el);if(!p)throw Error("Tutorial control not visible");
 await requireTap(p,ms);contact(p,false);await wait(140);contact(p,true);dispatch(el,"pointerdown",p);
 await wait(ms);dispatch(el,"pointerup",p);contact(p,false);await wait(150);clearCue();
}
async function gesture(target,from,to,ms=450){
 const el=control(target),a=locate(from),b=locate(to);if(!a||!b)throw Error("Tutorial gesture unavailable");
 await requireGesture(a,b);contact(a,false);await wait(140);contact(a,true);dispatch(el,"pointerdown",a);
 const start=virtualNow(),duration=Math.max(1,ms);
 while(virtualNow()-start<duration){
  const n=Math.min(1,(virtualNow()-start)/duration),p={x:a.x+(b.x-a.x)*n,y:a.y+(b.y-a.y)*n,r:16};
  contact(p,true);dispatch(el,"pointermove",p);await wait(25);
 }
 contact(b,true);dispatch(el,"pointermove",b);await wait(100);dispatch(el,"pointerup",b);contact(b,false);await wait(150);clearCue();
}
async function tapAction(target,fn,ms=160){
 if(!locate(target)){fn();return}
 await requireTap(target);contact(target,false);await wait(140);contact(target,true);fn();await wait(ms);contact(target,false);await wait(150);clearCue();
}
async function trace(from,to,fn,ms=500){
 const a=locate(from),b=locate(to);if(!a||!b){fn(1);return}
 await requireGesture(a,b);contact(a,true);const start=virtualNow(),duration=Math.max(1,ms);
 while(virtualNow()-start<duration){const t=Math.min(1,(virtualNow()-start)/duration);contact({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,r:16},true);fn(t);await wait(25)}
 contact(b,true);fn(1);await wait(120);contact(b,false);clearCue();
}
async function say(text,target=null,hold=0){
 if(!guided)return;
 const id=++serial;
 if(training){
  trainingActions.clear();if(!signalled)await paint();
  const p=point(target);if(!p)clearCue();pause();window.ElfDemo.ready();
  const active=trainingCaption(text);
  notify('elf-training-caption',{id,text,advance:!active});
  if(!active)await new Promise(resolve=>{trainingNext=resolve});
  else await rawWait(180);
  clearCue();resume();return;
 }
 if(id<targetStep){setRate(seekRate);return;}
 if(manualMode&&id>targetStep){
  pause();clearCue();notify("elf-demo-step-complete",{id:id-1,nextId:id});
  await new Promise(resolve=>{navigationGate=resolve});
  if(id<targetStep){resume();setRate(seekRate);return;}
 }
 setRate(1);
 if(!signalled){await paint();}
 const p=point(target);if(!p)clearCue();
 pause();window.ElfDemo.ready();
 notify("elf-demo-step",{id,text,anchor:p?{x:p.x/innerWidth,y:p.y/innerHeight}:null});
 if(prewarming)await new Promise(resolve=>{activateGate=resolve});
 if(id>=targetStep)await Promise.race([rawWait(hold||Math.max(1400,Math.min(3200,850+text.length*25))),new Promise(resolve=>{interruptCaption=resolve})]);interruptCaption=null;
 while(held)await rawWait(35);
 notify("elf-demo-action",{id});resume();
 if(p)cueTimer=realTimeout(clearCue,850);
}

async function click(selector,timeout=18000){const until=realNow()+timeout;while(realNow()<until){const el=document.querySelector(selector);if(el&&!el.disabled){el.click();return el}await wait(100)}throw Error("Demo control unavailable: "+selector)}
function key(code,down=true){const key=code.startsWith("Key")?code.slice(3).toLowerCase():code==="Space"?" ":code;document.dispatchEvent(new KeyboardEvent(down?"keydown":"keyup",{key,code,bubbles:true,cancelable:true}))}
function pointer(el,type,x,y){const r=el.getBoundingClientRect();el.dispatchEvent(new PointerEvent(type,{clientX:r.left+r.width*x,clientY:r.top+r.height*y,pointerId:1,pointerType:"mouse",button:0,buttons:type==="pointerup"?0:1,bubbles:true,cancelable:true}))}
let signalled=false;
window.ElfDemo={training,requireTap,requireGesture,wait,click,key,pointer,say,point,at,clearCue,press,gesture,tapAction,trace,contact,ready(){if(!signalled){signalled=true;if(guided)document.documentElement.style.visibility="";notify("elf-demo-ready")}},run(fn){realTimeout(async()=>{try{await fn(window.ElfDemo);window.ElfDemo.ready();await wait(1000);clearCue();if(training){pause();trainingMark(null);notify("elf-training-complete",{id:serial});return;}if(guided){pause();if(manualMode&&serial>=targetStep){notify("elf-demo-step-complete",{id:serial,nextId:serial+1});await new Promise(resolve=>{navigationGate=resolve})}setRate(1);window.ElfDemo.ready();notify("elf-demo-replay",{id:serial+1})}else location.reload()}catch(e){resume();clearCue();console.error("Demo error",e);notify(training?"elf-training-error":"elf-demo-error",{error:String(e)})}},prewarming?0:350)}};
})();