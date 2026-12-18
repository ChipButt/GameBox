import {shapes,names,colors,gridSize,roundSeconds,frostRadius,frostCorners,icingInset,bakeScore,bakeZones,standards,weights,roundPoints,coverage,makeOrder,createOfficialOrderStream,createOrderStream,orderSignature,newCookie,cells,brush,place,inside,evaluate} from './elflympics-engine.mjs?v=cookie13';
function portrait(kind){
  const skin=kind==='santa'?'#f3bf9e':kind==='reindeer'?'#c99065':kind==='snow'?'#fff2e4':'#f2bb93';
  const hat=kind==='santa'?'#bb433e':kind==='snow'?'#3d6a68':'#268367';
  const outfit=kind==='santa'?'#bd514b':kind==='snow'?'#77b4ad':kind==='reindeer'?'#99674d':'#398a68';
  const ears=kind==='elf'?'<path d="M31 65 4 48 17 83 40 87M115 65 143 48 130 83 106 87" fill="#e6ac85" stroke="#ac7358" stroke-width="2"/>':'';
  const antlers=kind==='reindeer'?'<path d="M38 50 24 12M24 12 11 23M24 12 41 9M106 50 122 12M122 12 135 23M122 12 105 9" stroke="#785136" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':'';
  const beard=kind==='santa'?'<path d="M36 99Q35 137 73 142Q115 136 108 98L94 107Q78 117 72 113Q62 115 49 108Z" fill="#fff9e9"/><path d="M61 105Q71 97 81 105" stroke="#dcd8c9" stroke-width="4" fill="none"/>':'';
  const snowNose=kind==='snow'?'<path d="M73 80 106 86 74 89Z" fill="#e1844f"/>':'<ellipse cx="73" cy="85" rx="6" ry="4" fill="#c78165"/>';
  return `<svg viewBox="0 0 148 158" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="73" cy="165" rx="69" ry="61" fill="${outfit}"/><path d="M72 110v49" stroke="#ffe1a5" stroke-width="8"/>
    ${antlers}${ears}<ellipse cx="73" cy="77" rx="45" ry="48" fill="${skin}"/>
    <circle cx="56" cy="77" r="4.5" fill="#363b32"/><circle cx="89" cy="77" r="4.5" fill="#363b32"/>
    <circle cx="53" cy="92" r="7" fill="#d8757860"/><circle cx="93" cy="92" r="7" fill="#d8757860"/>
    ${snowNose}<path d="M65 100Q73 109 81 100" fill="none" stroke="#8d554e" stroke-width="2.7" stroke-linecap="round"/>
    ${beard}<path d="M27 53Q31 7 79 8Q112 11 116 55L99 51Q75 33 48 53Z" fill="${hat}"/>
    <path d="M28 53Q71 41 115 52" stroke="#f9eacb" stroke-width="12" stroke-linecap="round"/>
    <circle cx="104" cy="13" r="11" fill="#fff9e9"/>
    <path d="M26 139Q47 122 69 129Q102 123 123 139" fill="none" stroke="#e8dba8" stroke-width="5"/>
  </svg>`;
}

import {createElfAudio} from '../shared/elf-audio.mjs?v=1';
import {createCookieFX} from './elflympics-cookie-fx.mjs?v=1';

(function boot(){
 const $=id=>document.getElementById(id),q=new URLSearchParams(location.search),demo=!!window.ElfDemo,managed=q.get("elfManaged")==="1",official=["official","preview"].includes(q.get("elfMode"));
 document.body.classList.toggle("managed",managed||demo);
 const canvas=$("pizzaCanvas"),ctx=canvas.getContext("2d"),W=canvas.width,H=canvas.height;
 const makeLayer=()=>{const layer=document.createElement('canvas');layer.width=W;layer.height=H;return layer;};
 const icingLayer=makeLayer(),icing=icingLayer.getContext('2d'),edgeLayer=makeLayer(),edge=edgeLayer.getContext('2d');
 let orderStream=null,ovenDing=false,shownBake=null,pressedBake=null;
 const audio=createElfAudio(['select','cut','oven-close','oven-open','sweet','error','success','counter-bell','oven-timer','bell','victory','collect'],{disabled:demo});
 const fx=createCookieFX({disabled:demo,muted:()=>audio.muted()});
 const soundButton=$('cookieSound'),settingsButton=$('cookieSettings'),menu=$('cookieMenu'),replayFrame=$('cookieReplayFrame');
 let replayToken="";
 const soundIcon=()=>{const muted=audio.muted();soundButton.setAttribute('aria-pressed',String(!muted));soundButton.textContent=muted?'Sound: Off':'Sound: On';};
 settingsButton.hidden=demo;soundButton.onclick=()=>{audio.toggle();soundIcon();fx.sync();};soundIcon();
 function stopReplay(){replayToken="";if(replayFrame.getAttribute("src")!=="about:blank")replayFrame.src="about:blank";}
 function menuView(view){if(view!=="replay")stopReplay();$("cookieMenuOptions").hidden=view!=="settings";$("cookieHelp").hidden=view!=="help";$("cookieReplay").hidden=view!=="replay";menu.classList.toggle("show-replay",view==="replay");$("cookieMenuTitle").textContent=view==="settings"?"Settings":"How to play";}
 let menuPausedAt=null;
 function releaseMenuClock(){if(menuPausedAt===null)return;const delta=performance.now()-menuPausedAt;menuPausedAt=null;if(running&&!done){deadline+=delta;if(stage==="oven"){bakeStart+=delta;shownBake=null;pressedBake=null;}}}
 function closeMenu(){stopReplay();releaseMenuClock();if(menu.open)menu.close();}
 settingsButton.onclick=()=>{if(demo||!running||done||menu.open)return;fx.stop("icing");menuView("settings");$("cookieMenuTime").textContent=$("dayLabel").textContent;soundIcon();if(managed)menuPausedAt=performance.now();menu.showModal();};
 $("cookieResume").onclick=closeMenu;$("cookieMenuClose").onclick=closeMenu;
 menu.addEventListener("cancel",e=>{e.preventDefault();closeMenu();});
 menu.addEventListener("close",()=>{releaseMenuClock();stopReplay();if(running&&!done)settingsButton.focus({preventScroll:true});});
 $("cookieHow").onclick=()=>menuView("help");$("cookieHelpBack").onclick=()=>menuView("settings");$("cookieReplayBack").onclick=()=>menuView("help");
 $("cookieWatch").onclick=()=>{if(!menu.open||done)return;menuView("replay");replayToken="cookie-"+Date.now()+"-"+Math.random().toString(36).slice(2);$("cookieReplayCaption").textContent="Loading demonstration…";const url=new URL("index.html",location.href);url.search=new URLSearchParams({elfDemo:"1",elfGuided:"1",elfMode:"practice",demoToken:replayToken,demoSeed:"1234567"});replayFrame.src=url.href;};
 window.addEventListener("message",e=>{if(!menu.open||!replayToken||e.origin!==location.origin||e.source!==replayFrame.contentWindow||e.data?.demoToken!==replayToken)return;if(e.data.type==="elf-demo-step")$("cookieReplayCaption").textContent=e.data.text;else if(e.data.type==="elf-demo-replay")$("cookieReplayCaption").textContent="Ready to bake!";else if(e.data.type==="elf-demo-error"){$("cookieReplayCaption").textContent="Demonstration unavailable. Return to the instructions.";}});
 let cookie=newCookie(),order=makeOrder(0),stage="cut",selected=null,index=0,score=0,perfect=0,results=[],last=null,deadline=0,bakeStart=0,running=false,done=false,history=[],stroke=null;
 const people=[["Holly","elf"],["Santa","santa"],["Rudy","reindeer"],["Frosty","snow"]];
 const stageNames={cut:"Cut",oven:"Bake",frost:"Frost",decorate:"Decorate"};
 function shapePath(shape,scale=1){
  const p=shapes[shape];ctx.beginPath();p.forEach(([x,y],i)=>{const a=(.5+(x-.5)*scale)*W,b=(.5+(y-.5)*scale)*H;i?ctx.lineTo(a,b):ctx.moveTo(a,b)});ctx.closePath();
 }
 function disk(x,y,r,fill){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
 function previewIcon(kind){
  if(shapes[kind]){const pts=shapes[kind].map(([x,y])=>`${x*36},${y*36}`).join(" ");return `<svg viewBox="0 0 36 36" aria-hidden="true"><polygon points="${pts}" fill="#e8bd86" stroke="#855234" stroke-width="2.4" stroke-linejoin="round"/></svg>`;}
  if(colors[kind])return `<span class="frost-swatch" style="--swatch:${colors[kind]}"></span>`;
  if(kind==="sprinkles")return '<svg viewBox="0 0 36 36"><g stroke-width="4" stroke-linecap="round"><path d="M5 9l7 4m12 12 6 4" stroke="#eb5668"/><path d="M20 4l-3 7M7 26l6-5" stroke="#64bd88"/><path d="M22 16l7-5" stroke="#efb747"/><path d="M15 29l2-6" stroke="#699de9"/></g></svg>';
  if(kind==="chocolate")return '<svg viewBox="0 0 36 36"><path d="M4 27Q5 16 13 14Q18 11 18 4Q21 13 28 17Q33 21 32 27Q18 35 4 27Z" fill="#6b3828" stroke="#47271e" stroke-width="2"/><path d="M8 24q3-7 10-10" stroke="#a46c48" stroke-width="3" fill="none"/></svg>';
  if(kind==="gummy")return '<svg viewBox="0 0 36 36"><g fill="#e85d69" stroke="#512941" stroke-width="1.8"><circle cx="12" cy="7" r="4"/><circle cx="24" cy="7" r="4"/><circle cx="18" cy="13" r="9"/><ellipse cx="18" cy="24" rx="9" ry="10"/><circle cx="8" cy="21" r="4"/><circle cx="28" cy="21" r="4"/><circle cx="12" cy="31" r="4"/><circle cx="24" cy="31" r="4"/></g><ellipse cx="15" cy="12" rx="3" ry="4" fill="#ffb0ab"/></svg>';
  return '<svg viewBox="0 0 36 36"><path d="M18 2l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="#ffd261" stroke="#c68b36" stroke-width="2"/></svg>';
 }
 function orderDescription(o){
  return `${names[o.shape]} · ${names[o.frost].toLowerCase()} frosting · ${[...(o.sprinkles?["sprinkles"]:["no sprinkles"]),...Object.entries(o.toppings).map(([k,n])=>`${n} ${names[k].toLowerCase()}`)].join(" + ")}`;
 }
 function refreshTicket(){
  const p=people[index%people.length];$("customerName").textContent=p[0].toUpperCase();$("customerPortrait").innerHTML=portrait(p[1]);const portraitEl=$("customerPortrait");portraitEl.classList.remove("customer-arrival");void portraitEl.offsetWidth;portraitEl.classList.add("customer-arrival");$("orderText").textContent=orderDescription(order);
  const shapeLabel=order.shape==="gingerbread"?"Gingerbread":names[order.shape];
  const sweets=Object.entries(order.toppings);
  const tile=(kind,label,extra="",quantity=0)=>`<div class="recipe-tile ${extra}" data-recipe="${kind}"><span class="recipe-visual">${previewIcon(kind)}${quantity?`<b class="recipe-quantity">×${quantity}</b>`:""}</span><span class="recipe-label">${label}</span></div>`;
  const preview=$("orderPreview");
  preview.style.setProperty("--recipe-count",String(3+sweets.length));
  preview.innerHTML=tile(order.shape,shapeLabel,"recipe-shape")+tile(order.frost,names[order.frost]+" frosting","recipe-frost")+tile("sprinkles",order.sprinkles?"Sprinkles":"No sprinkles","recipe-sprinkles"+(order.sprinkles?"":" recipe-none"))+sweets.map(([k,n])=>tile(k,names[k],"recipe-sweet"+(sweets.length===1?" recipe-only-sweet":""),n)).join("");
  $("orderLabel").textContent=String(index+1).padStart(2,"0");$("cashLabel").textContent=String(score);$("bestLabel").textContent=String(perfect);
 }
 function choices(){
  const keys=stage==="cut"?Object.keys(shapes):stage==="frost"?Object.keys(colors):stage==="decorate"?["sprinkles","chocolate","gummy","stars"]:[];
  $("ingredients").replaceChildren();
  for(const k of keys){const b=document.createElement("button");b.type="button";b.className="ingredientBtn";b.dataset.ingredient=k;b.setAttribute("aria-pressed",String(selected===k));b.classList.toggle("selected",selected===k);
   b.innerHTML=`<span class="foodIcon">${previewIcon(k)}</span><span>${names[k]}</span>`;b.onclick=()=>{if(!canAct())return;selected=k;audio.play('select',{volume:.14});for(const el of $("ingredients").children){el.classList.toggle("selected",el.dataset.ingredient===k);el.setAttribute("aria-pressed",String(el.dataset.ingredient===k));}draw();hint();};$("ingredients").append(b);}
 }
 function canAct(){return running&&!done&&!menu.open&&performance.now()<deadline}
 function hint(){
  const cov=coverage(order,cookie),sprinkle=stage==="decorate"&&selected==="sprinkles";
  $("readoutName").textContent=stage==="cut"?"SHAPE":stage==="oven"?"STATUS":stage==="frost"?"CORRECT ICING":sprinkle?"SPRINKLES":"SWEETS";
  $("ingredientCost").textContent=stage==="cut"?(cookie.shape?names[cookie.shape]:"Not cut"):stage==="oven"?"Baking":stage==="frost"?Math.floor(cov.correct*100)+"%":sprinkle?Math.floor(cov.sprinkles*100)+"%":String(cookie.toppings.length);
 }
 function refresh(){
  const n=["cut","oven","frost","decorate"].indexOf(stage)+1;
  $("phaseCount").textContent=`0${n} / 04`;$("phaseCount").setAttribute("aria-label","Stage "+n+" of 4");$("stepTitle").textContent=stageNames[stage];
  $("ingredients").hidden=stage==="oven";$("ovenPanel").hidden=stage!=="oven";$("prepActions").hidden=!["frost","decorate"].includes(stage);
  $("mainBtn").dataset.stage=stage;
  $("mainBtn").textContent={cut:"BAKE COOKIE",oven:"PULL FROM OVEN",frost:"DECORATE COOKIE",decorate:"SERVE COOKIE"}[stage];$("mainBtn").disabled=stage==="cut"&&!cookie.shape;
  if(stage==="oven"){const z=bakeZones(order.bake),track=$("ovenSweetspot");for(const k of ["amberStart","greenStart","greenEnd","amberEnd"])track.style.setProperty("--"+k,(z[k]/z.range*100)+"%");$("ovenFill").style.left="0%";$("heatLabel").textContent="BAKING";$("heatLabel").dataset.quality="low";$("bakePercent").textContent="0/25";}
  choices();hint();draw();requestAnimationFrame(fitBoard);
 }
 function newOrder(){cookie=newCookie();order=demo?makeOrder(index):orderStream();if(!demo&&!official&&index===0){try{sessionStorage.setItem("elf-cookie-previous-opening",orderSignature(order));}catch{}}stage="cut";selected=null;history=[];stroke=null;refreshTicket();refresh();}
 function start(){
  if(running||done)return;
  // The demonstration retains its known example. Daily official runs are
  // reproducible; practice generates independent random orders.
  if(!demo){
   if(official){
    const ukDate=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/London",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
    const part=k=>ukDate.find(x=>x.type===k)?.value;
    orderStream=createOfficialOrderStream(q.get("elfRaceDate")||[part("year"),part("month"),part("day")].join("-"));
   }else{
    let seed,avoidFirst="";
    try{seed=crypto.getRandomValues(new Uint32Array(1))[0];}catch{seed=(Date.now()^Math.floor(Math.random()*4294967296))>>>0;}
    try{avoidFirst=sessionStorage.getItem("elf-cookie-previous-opening")||"";}catch{}
    orderStream=createOrderStream(seed,{avoidFirst});
   }
   audio.unlock();fx.unlock();
  }
  $("welcome").classList.remove("show");index=0;score=0;perfect=0;results=[];last=null;running=true;deadline=performance.now()+roundSeconds*1000;renderReceipts();newOrder();
 }
 function finish(){
  if(done)return;done=true;running=false;stroke=null;closeMenu();audio.stopAll();fx.stopAll();$("dayLabel").textContent="0:00";$("mainBtn").disabled=true;
  const details={served:index,perfect,accepted:index,rejected:0,accuracy:index?roundPoints(score/index):0,best:results.reduce((a,r)=>Math.max(a,r.points),0)};
  $("finalScore").textContent=String(score);$("finalPerfect").textContent=String(perfect);$("finalServed").textContent=String(index);$("finalAccuracy").textContent=details.accuracy+"%";$("finalBest").textContent=String(details.best);$("endDay").classList.add("show");
  if(!demo&&window.parent!==window)window.parent.postMessage({type:"elflympics-finish",version:1,game:"north-pole-pizzeria",attemptId:q.get("elfAttempt"),score,details},location.origin);
 }
 function receiptCard(r,number,customer,front){
  const card=document.createElement("article");
  card.className="completedReceipt"+(front?" receiptFront":" receiptBehind");
  if(!front){card.setAttribute("aria-hidden","true");return card;}
  const pct=n=>Math.floor(n*100)+"%";
  const rows=[["Shape",r.shape+"/"+weights.shape],["Bake",r.bake+"/"+weights.bake],["Frost "+pct(r.coverage.correct),r.frost+"/"+weights.frost],[r.sprinklesRequested?"Sprinkles "+pct(r.coverage.sprinkles):"No sprinkles · "+pct(r.coverage.sprinkles),r.sprinkle+"/"+weights.sprinkle],["Sweets",r.sweets+"/"+weights.sweets]];
  card.innerHTML='<div class="completedReceiptHead"><b>ORDER #'+String(number).padStart(2,"0")+'</b><span>'+customer+'</span></div>'+
   '<div class="completedReceiptScore"><strong>'+r.points+'<small> PTS</small></strong>'+(r.quality===100?'<div><span>PERFECT</span></div>':'')+'</div>'+
   '<div class="completedReceiptMarks">'+rows.map(([label,value])=>'<div><span>'+label+'</span><b>'+value+'</b></div>').join("")+'</div>'+
   '<div class="completedReceiptNote">'+(r.improvement?"Next time: "+r.improvement:"Great cookie!")+'</div>';
  card.setAttribute("aria-label","Order "+number+", "+r.points+" points, "+(r.quality===100?"perfect":"completed"));
  return card;
 }
 function renderReceipts(){
  const stack=$("receiptStack");
  stack.dataset.count=String(Math.min(results.length,5));
  if(!results.length){stack.innerHTML='<div class="receiptEmpty">No receipts yet</div>';return;}
  const cards=results.slice(-5).map((r,i,a)=>{
   const number=results.length-a.length+i+1;
   return receiptCard(r,number,people[(number-1)%people.length][0],i===a.length-1);
  });
  stack.replaceChildren(...cards);
  const r=results.at(-1);$("receiptAnnouncement").textContent="Order "+results.length+": "+r.points+" points. "+(r.quality===100?"Perfect cookie.":"Order completed.");
 }
 function serveReward(r){
  if(demo)return;
  const receipt=$("receiptStack").querySelector(".receiptFront");
  if(receipt)receipt.classList.add(r.quality===100?"receiptPerfect":"receiptEarned");
  audio.play(r.quality===100?'counter-bell':'success',{volume:r.quality===100?.30:.22,duration:r.quality===100?.65:.30});
 }
 function serve(){
  const r=evaluate(order,cookie);results.push(r);score=roundPoints(score+r.points);if(r.quality===100)perfect++;index++;last=r;
  renderReceipts();
  newOrder();
  serveReward(r);
 }
 $("playBtn").onclick=start;
 $("mainBtn").addEventListener("pointerdown",()=>{if(stage==="oven"&&canAct()){const now=performance.now();pressedBake=shownBake&&now-shownBake.at<=100?shownBake.seconds:(now-bakeStart)/1000;}});
 $("mainBtn").addEventListener("pointercancel",()=>{pressedBake=null;});
 $("mainBtn").onclick=e=>{
  if(!canAct()){if(running&&performance.now()>=deadline)finish();return}
  if(stage==="cut"){if(!cookie.shape)return;stage="oven";bakeStart=performance.now();shownBake=null;pressedBake=null;ovenDing=false;selected=null;history=[];audio.play('oven-close',{volume:.19});fx.start("oven");}
  else if(stage==="oven"){const now=performance.now();cookie.bake=e?.detail>0&&pressedBake!==null?pressedBake:shownBake&&now-shownBake.at<=100?shownBake.seconds:(now-bakeStart)/1000;pressedBake=null;fx.stop("oven");audio.play('oven-open',{volume:.17});stage="frost";selected=null;history=[];}
  else if(stage==="frost"){stage="decorate";selected=null;history=[];audio.play('select',{volume:.14});}
  else {serve();return;}
  fx.stop("icing");stroke=null;refresh();
 };
 $("undoBtn").onclick=()=>{if(canAct()&&history.length){cookie=history.pop();hint();draw()}};
 $("resetBtn").onclick=()=>{if(!canAct())return;history.push(structuredClone(cookie));if(stage==="frost"){cookie.frost={};cookie.frostMarks=[];}if(stage==="decorate"){cookie.sprinkles={};cookie.sprinklePieces=[];cookie.sprinkleMarks=[];cookie.toppings=[];}hint();draw()};
 $("retryBtn").hidden=managed||official||demo;$("retryBtn").onclick=()=>location.reload();
 function pointer(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
 function apply(p){return stage==="frost"||selected==="sprinkles"?brush(cookie,selected,p.x,p.y):place(cookie,selected,p.x,p.y)}
 canvas.addEventListener("pointerdown",e=>{
  if(!canAct()||!selected||stroke||stage==="oven")return;
  e.preventDefault();const p=pointer(e);
  if(stage==="cut"){if(Math.hypot(p.x-.5,p.y-.5)<.45){cookie.shape=selected;audio.play('cut',{volume:.22});refresh();}return;}
  const before=structuredClone(cookie),isBrush=stage==="frost"||selected==="sprinkles";
  if(isBrush){if(selected==="sprinkles")audio.play('collect',{volume:.10,duration:.18});else fx.start("icing");const count=cookie.frostMarks.length;stroke={id:e.pointerId,last:p,before,changed:apply(p),fresh:stage==="frost"&&cookie.frostMarks.length===count};if(stage==="frost"&&cookie.frostMarks.length>count)cookie.frostMarks.at(-1).start=true;try{canvas.setPointerCapture(e.pointerId)}catch{}}
  else if(apply(p)){history.push(before);audio.play('sweet',{volume:.13});}
  hint();draw();
 });
 canvas.addEventListener("pointermove",e=>{
  if(!canAct()||!stroke||stroke.id!==e.pointerId)return;
  e.preventDefault();const p=pointer(e),a=stroke.last,dist=Math.hypot(p.x-a.x,p.y-a.y),n=Math.max(1,Math.min(80,Math.ceil(dist/(stage==='frost'?.016:.025))));
  for(let i=1;i<=n;i++){const count=cookie.frostMarks.length;stroke.changed=apply({x:a.x+(p.x-a.x)*i/n,y:a.y+(p.y-a.y)*i/n})||stroke.changed;if(stroke.fresh&&cookie.frostMarks.length>count){cookie.frostMarks.at(-1).start=true;stroke.fresh=false;}}
  if(stage==="frost")fx.pulse();stroke.last=p;hint();draw();
 });
 function endStroke(e){if(stroke?.id!==e.pointerId)return;if(stroke.changed)history.push(stroke.before);fx.stop("icing");stroke=null;hint();draw();}
 canvas.addEventListener("pointerup",endStroke);canvas.addEventListener("pointercancel",endStroke);canvas.addEventListener("lostpointercapture",endStroke);
 function sweet(t,i){
  const x=t.x*W,y=t.y*H,r=W*.027;
  if(t.kind==="chocolate"){ctx.fillStyle="#693b29";ctx.beginPath();ctx.moveTo(x-r,y+r*.7);ctx.quadraticCurveTo(x-r,y-r*.5,x,y-r*1.2);ctx.quadraticCurveTo(x+r,y-r*.4,x+r,y+r*.7);ctx.quadraticCurveTo(x,y+r*1.3,x-r,y+r*.7);ctx.fill();disk(x-r*.24,y-r*.25,r*.24,"#a16a49");}
  else if(t.kind==="gummy"){const palette=["#f66d79","#ffbf56","#7cc86f","#b58bdf"],c=palette[i%4];
   const parts=[[-.43,-.77,.38],[.43,-.77,.38],[0,-.25,.64],[0,.45,.75],[-.65,.35,.31],[.65,.35,.31],[-.36,1.02,.34],[.36,1.02,.34]];
   // Light rim and dark outline separate every bear from all icing colours.
   ctx.save();ctx.beginPath();for(const [dx,dy,rr] of parts){ctx.moveTo(x+(dx+rr)*r,y+dy*r);ctx.arc(x+dx*r,y+dy*r,rr*r,0,Math.PI*2);}
   ctx.strokeStyle="#fff7d9";ctx.lineWidth=r*.32;ctx.stroke();ctx.strokeStyle="#512941";ctx.lineWidth=r*.18;ctx.stroke();ctx.fillStyle=c;ctx.fill();
   disk(x-r*.2,y-r*.44,r*.19,"#ffffffbb");disk(x-r*.22,y-r*.17,r*.065,"#512941");disk(x+r*.22,y-r*.17,r*.065,"#512941");ctx.restore();}
  else {ctx.fillStyle="#ffd45f";ctx.strokeStyle="#b67d30";ctx.lineWidth=2;ctx.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r2=k%2?r*.48:r*1.12;const px=x+Math.cos(a)*r2,py=y+Math.sin(a)*r2;k?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fill();ctx.stroke();}
 }
 function shapePathOn(target,shape){
  target.beginPath();shapes[shape].forEach(([x,y],i)=>i?target.lineTo(x*W,y*H):target.moveTo(x*W,y*H));target.closePath();
 }
 function icingContour(target){
  const corners=frostCorners(cookie.shape);target.beginPath();if(!corners.length)return;
  target.moveTo(corners[0].entry[0]*W,corners[0].entry[1]*H);
  for(const {entry:a,vertex:v,exit:b} of corners){target.lineTo(a[0]*W,a[1]*H);target.quadraticCurveTo(v[0]*W,v[1]*H,b[0]*W,b[1]*H);}
  target.closePath();
 }
 function drawIcing(){
  if(!cookie.frostMarks.length)return;
  // Build one continuous icing surface in a separate layer, never square tiles
  // or individual shaded dabs. Rounded clipping prevents sharp cookie corners
  // from becoming sharp icing corners.
  icing.clearRect(0,0,W,H);icing.save();shapePathOn(icing,cookie.shape);icing.clip();icingContour(icing);icing.clip();
  icing.lineWidth=W*frostRadius*2;icing.lineCap="round";icing.lineJoin="round";
  let group=[];
  function pipe(){
   if(!group.length)return;
   const first=group[0];icing.fillStyle=icing.strokeStyle=colors[first.kind];
   icing.beginPath();
   if(group.length===1){icing.arc(first.x*W,first.y*H,W*frostRadius,0,Math.PI*2);icing.fill();}
   else{icing.moveTo(first.x*W,first.y*H);for(let i=1;i<group.length;i++){const p=group[i];icing.lineTo(p.x*W,p.y*H);}icing.stroke();}
   group=[];
  }
  for(const m of cookie.frostMarks){const prev=group.at(-1);if(prev&&(m.start||m.kind!==prev.kind||Math.hypot(m.x-prev.x,m.y-prev.y)>.045))pipe();group.push(m);}pipe();
  icing.restore();
  // Erode every actual cookie edge, including concave corners, to match coverage.
  icing.save();icing.globalCompositeOperation="destination-out";icing.strokeStyle="#000";icing.lineWidth=2*icingInset*W;icing.lineJoin="round";shapePathOn(icing,cookie.shape);icing.stroke();icing.restore();
  // A single, gentle satin gradient across the entire icing surface. Subtle
  // raised edges are derived from the actual alpha silhouette, not the grid.
  icing.save();icing.globalCompositeOperation="source-atop";
  const sheen=icing.createLinearGradient(W*.22,H*.14,W*.78,H*.85);sheen.addColorStop(0,"rgba(255,255,255,.25)");sheen.addColorStop(.36,"rgba(255,255,255,.11)");sheen.addColorStop(.65,"rgba(255,255,255,.02)");sheen.addColorStop(1,"rgba(91,47,36,.12)");
  icing.fillStyle=sheen;icing.fillRect(0,0,W,H);icing.restore();
  function rim(dx,dy,tint,opacity){
   edge.clearRect(0,0,W,H);edge.save();edge.drawImage(icingLayer,0,0);
   edge.globalCompositeOperation="destination-out";edge.filter="blur(1.5px)";edge.drawImage(icingLayer,dx,dy);
   edge.filter="none";edge.globalCompositeOperation="source-in";edge.fillStyle=tint;edge.fillRect(0,0,W,H);edge.restore();
   ctx.save();ctx.globalAlpha=opacity;ctx.drawImage(edgeLayer,0,0);ctx.restore();
  }
  ctx.save();ctx.shadowColor="rgba(87,44,26,.32)";ctx.shadowBlur=4;ctx.shadowOffsetY=2.5;ctx.drawImage(icingLayer,0,0);ctx.restore();
  rim(2.2,2.7,"#fff8e8",.45);rim(-2.4,-3.0,"#754a3f",.29);
 }
 function draw(){
  ctx.clearRect(0,0,W,H);
  if(!cookie.shape||(stage==="cut"&&selected&&selected!==cookie.shape)){const g=ctx.createRadialGradient(W*.38,H*.32,4,W*.5,H*.5,W*.46);g.addColorStop(0,"#fff0c6");g.addColorStop(1,"#dcb47e");ctx.save();ctx.shadowColor="#73503666";ctx.shadowBlur=13;ctx.shadowOffsetY=9;disk(W*.5,H*.5,W*.43,g);ctx.restore();if(selected&&shapes[selected]){shapePath(selected);ctx.lineJoin="round";ctx.strokeStyle="#78563c";ctx.lineWidth=11;ctx.stroke();ctx.strokeStyle="#d8dce0";ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle="#fff9eb";ctx.lineWidth=2;ctx.stroke();}return;}
  let baking=stage==="oven",time=baking?(performance.now()-bakeStart)/1000:cookie.bake,raw=time===null||time<order.bake-.8,burnt=time!==null&&time>order.bake+1.05;
  const g=ctx.createRadialGradient(W*.36,H*.28,5,W*.5,H*.5,W*.51);g.addColorStop(0,raw?"#ffeac1":burnt?"#ae744a":"#f1c78b");g.addColorStop(1,raw?"#d4ac79":burnt?"#5d3224":"#b97942");
  ctx.save();ctx.shadowColor="#68452780";ctx.shadowBlur=11;ctx.shadowOffsetY=8;shapePath(cookie.shape);ctx.fillStyle=g;ctx.fill();ctx.restore();
  shapePath(cookie.shape);ctx.strokeStyle=raw?"#c39666":burnt?"#48271d":"#aa6a3d";ctx.lineWidth=5;ctx.stroke();
  ctx.save();shapePath(cookie.shape,.95);ctx.clip();for(let i=0;i<100;i++){const x=((i*97+13)%503)/503*W,y=((i*173+19)%509)/509*H;if(inside(cookie.shape,x/W,y/H,.95))disk(x,y,1.4+i%3*.4,"#8f54262d");}
  ctx.restore();ctx.save();shapePath(cookie.shape);ctx.clip();drawIcing();ctx.restore();ctx.save();shapePath(cookie.shape);ctx.clip();
  const palette=["#ef5269","#ffd25b","#5d9de6","#b47be5","#fff6e1","#48bc85"];
  for(const p of cookie.sprinklePieces){const x=p.x*W,y=p.y*H,dx=Math.cos(p.angle)*p.length*W/2,dy=Math.sin(p.angle)*p.length*W/2;
   ctx.lineCap="round";ctx.lineWidth=5;ctx.strokeStyle="#5f412b40";ctx.beginPath();ctx.moveTo(x-dx,y-dy+1.5);ctx.lineTo(x+dx,y+dy+1.5);ctx.stroke();
   ctx.lineWidth=3.8;ctx.strokeStyle=palette[p.color];ctx.beginPath();ctx.moveTo(x-dx,y-dy);ctx.lineTo(x+dx,y+dy);ctx.stroke();
  }
  cookie.toppings.forEach(sweet);ctx.restore();
 }
 function tick(){
  if(menuPausedAt!==null){requestAnimationFrame(tick);return;}
  if(running&&!done){const left=Math.max(0,Math.ceil((deadline-performance.now())/1000));$("dayLabel").textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;$("dayLabel").classList.toggle("urgent",left<=15);if(menu.open)$("cookieMenuTime").textContent=$("dayLabel").textContent;
   if(left<=0){finish();return;}
   if(stage==="oven"){const now=performance.now(),t=(now-bakeStart)/1000,z=bakeZones(order.bake),mark=bakeScore(order.bake,t);shownBake={seconds:t,at:now};const green=t>=z.greenStart&&t<=z.greenEnd;if(!ovenDing&&green){ovenDing=true;audio.play('oven-timer',{volume:.12,offset:.2,duration:.38});} $("ovenFill").style.left=`${Math.min(100,t/z.range*100)}%`; $("bakePercent").textContent=mark+"/25";const label=$("heatLabel");label.dataset.quality=green?"perfect":mark>=standards.bakeMinimum?"close":"low";label.textContent=green?"READY · REMOVE":mark>=standards.bakeMinimum?(t<order.bake?"NEARLY READY":"SLIGHTLY OVER"):(t<order.bake?"UNDERBAKED":"OVERBAKED");draw();}
  }
  requestAnimationFrame(tick);
 }
 function fitBoard(){
  const p=document.querySelector(".prepArea"),f=p.querySelector(".costBar"),s=getComputedStyle(p),num=v=>parseFloat(v)||0;
  const w=p.clientWidth-num(s.paddingLeft)-num(s.paddingRight),height=p.clientHeight-num(s.paddingTop)-num(s.paddingBottom)-f.getBoundingClientRect().height-4;
  const size=Math.max(24,Math.floor(Math.min(w,height)));$("boardWrap").style.setProperty("--pizza-size",`${size}px`);
 }
 if(typeof ResizeObserver!=="undefined")new ResizeObserver(fitBoard).observe(document.querySelector(".prepArea"));window.addEventListener("resize",fitBoard);
 refreshTicket();refresh();requestAnimationFrame(tick);
 if(demo)window.ElfDemo.run(async d=>{
  await d.click("#playBtn");await d.wait(180);
  const pt=(x,y)=>d.at(x,y,1,1,canvas);
  const select=async k=>{const s=`[data-ingredient="${k}"]`;await d.tapAction(s,()=>document.querySelector(s).click());};
  await d.say("Read the cookie order. It tells you the shape, frosting colour and decorations.","#orderPreview");
  await d.say("Choose the requested cutter, then press it into the dough.",'[data-ingredient="star"]');await select("star");await d.press(canvas,160,pt(.5,.5));
  await d.say("Tap Bake Cookie to put it in the oven.","#mainBtn");await d.tapAction("#mainBtn",()=>$("mainBtn").click());
  await d.say("Watch the bake meter and take the cookie out in the green zone.","#ovenSweetspot");
  while(stage==="oven"&&(performance.now()-bakeStart)/1000<order.bake-.10)await d.wait(25);
  await d.tapAction("#mainBtn",()=>$("mainBtn").click(),45);
  await d.say("Select the requested frosting and drag to cover the cookie.",'[data-ingredient="green"]');await select("green");
  for(const y of [.17,.25,.33,.41,.49,.57,.65,.73,.81])await d.gesture(canvas,pt(.17,y),pt(.83,y),200);
  await d.say("When the frosting is ready, move to the decoration station.","#mainBtn");await d.tapAction("#mainBtn",()=>$("mainBtn").click());
  await d.say("If sprinkles are ordered, drag across the cookie to scatter them.",'[data-ingredient="sprinkles"]');await select("sprinkles");
  for(const y of [.17,.25,.33,.41,.49,.57,.65,.73,.81])await d.gesture(canvas,pt(.17,y),pt(.83,y),200);
  await d.say("Choose the requested sweets and tap to add the right amount.",'[data-ingredient="chocolate"]');await select("chocolate");
  for(const [x,y] of [[.5,.25],[.37,.51],[.63,.51]])await d.press(canvas,100,pt(x,y));
  await d.say("Tap Serve Cookie. Accuracy earns more points than rushing imperfect cookies.","#mainBtn");await d.tapAction("#mainBtn",()=>$("mainBtn").click());await d.wait(180);
  await d.say("Your receipt rewards accuracy. Every completed order earns its five marks out of 100; the closer you match the order, the higher your score.","#receiptStack");
  await d.say("Keep checking the next order: different cookies need different cutters, colours and sweets.","#orderPreview");
 });
})();
