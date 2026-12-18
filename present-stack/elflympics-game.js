/* Santa's Present Stack — GameBox arcade presentation */
(function(){
'use strict';
const {Game,COLS,ROWS,W,H,POWERS}=window.PresentStackEngine;
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d',{alpha:false});
const WIDTH=360,HEIGHT=512,TILE=32,OX=20,OY=104;
const SCALE=3;canvas.width=WIDTH*SCALE;canvas.height=HEIGHT*SCALE;ctx.setTransform(SCALE,0,0,SCALE,0,0);ctx.imageSmoothingEnabled=true;
const $=id=>document.getElementById(id);
const game=new Game();
const input={left:false,right:false,jump:false};
let started=false,paused=false,last=0,anim=0,particles=[],floaters=[],flash=0,shake=0,sound=true;
let audio=null,clearEffects=[];const powerStyle={smash:{name:'GIFT CRUSHER',color:'#ff814c'},shield:{name:'STAR SHIELD',color:'#f9dc65'},strength:{name:'SUPER STRENGTH',color:'#71eab1'}};
const palettes=[['#ed7770','#ad243d','#ffe5a1'],['#71b9ec','#285995','#eaf7ff'],['#69c997','#23744c','#ffdf9d'],['#ffb65b','#bc6331','#fff2ca'],['#bb9be4','#7653a3','#fff0bd'],['#87dfdc','#248c9b','#fff1db']];
function getBest(){try{return Number(localStorage.getItem('gb-present-stack-best-competition-v2')||0)||0;}catch(_){return 0;}}
let best=getBest();
function storeBest(){if(game.score>best){best=game.score;try{localStorage.setItem('gb-present-stack-best-competition-v2',String(best));}catch(_){}}}
function tone(f=480,d=.07,type='square',gain=.035){
 if(!sound)return;
 try{
  const A=window.AudioContext||window.webkitAudioContext;
  if(!A)return;
  if(!audio)audio=new A();
  if(audio.state==='suspended')audio.resume();
  const o=audio.createOscillator(),v=audio.createGain(),n=audio.currentTime;
  o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(80,f*.64),n+d);
  v.gain.setValueAtTime(gain,n);v.gain.exponentialRampToValueAtTime(.0001,n+d);
  o.connect(v);v.connect(audio.destination);o.start(n);o.stop(n+d);
 }catch(_){}
}
function rect(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));}
function line(g,x,y,x2,y2,color,width=1){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x+.5,y+.5);g.lineTo(x2+.5,y2+.5);g.stroke();}
function write(g,text,x,y,size,color,align='left'){
 g.textAlign=align;g.fillStyle=color;g.font='900 '+size+'px system-ui, sans-serif';g.fillText(text,x,y);
}
function round(g,x,y,w,h,r,fill,stroke=null,lw=1){
 g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}
}
function ellipse(g,x,y,rx,ry,fill){g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=fill;g.fill();}
function gradient(g,x,y,x2,y2,a,b){const v=g.createLinearGradient(x,y,x2,y2);v.addColorStop(0,a);v.addColorStop(1,b);return v;}
function buildBackdrop(){
 const bg=document.createElement('canvas');bg.width=WIDTH*SCALE;bg.height=HEIGHT*SCALE;
 const g=bg.getContext('2d');g.scale(SCALE,SCALE);
 g.fillStyle=gradient(g,0,0,0,HEIGHT,'#325a5b','#112e37');g.fillRect(0,0,WIDTH,HEIGHT);
 // Warm wooden framing and frosted arched windows in the workshop loft.
 for(let x=0;x<WIDTH;x+=45){round(g,x,0,43,94,2,gradient(g,x,0,x+45,0,'#65463d','#795545'));g.fillStyle='#342d2b55';g.fillRect(x+42,0,3,94);}
 for(const x of [47,180,313]){
  round(g,x-24,5,48,59,21,'#422e2c','#a37b58',3);
  round(g,x-19,10,38,49,17,gradient(g,x,10,x,59,'#9cd2e0','#345f82'));
  g.strokeStyle='#f3d7a1';g.lineWidth=2;g.beginPath();g.moveTo(x,12);g.lineTo(x,58);g.moveTo(x-19,34);g.lineTo(x+19,34);g.stroke();
  for(let i=0;i<7;i++)ellipse(g,x-13+(i*11)%27,18+(i*17)%34,1,1,'#f4fbffb0');
  round(g,x-23,56,46,6,3,'#f1ece3');
 }
 // Evergreen garland, ribbon and small brass bells.
 g.strokeStyle='#123f38';g.lineWidth=9;g.beginPath();g.moveTo(0,66);g.quadraticCurveTo(90,86,180,66);g.quadraticCurveTo(270,86,360,66);g.stroke();
 for(let i=0;i<23;i++){let x=i*16,y=68+10*Math.sin(i*Math.PI/11);ellipse(g,x,y,8,4,'#3d8158');if(i%3===0)ellipse(g,x,y-2,3,3,'#d55756');}
 round(g,12,83,336,19,5,gradient(g,0,83,0,102,'#bb9463','#79583f'),'#e5c293',1);
 round(g,19,88,322,10,3,'#253e40');
 for(let i=0;i<COLS;i++)round(g,OX+i*TILE+11,91,10,4,2,'#bd9462');
 // Subtle grid lines for precise stacking, without a checkerboard.
 round(g,OX-3,OY-2,COLS*TILE+6,ROWS*TILE+4,5,'#142f37','#987a58',2);
 g.fillStyle=gradient(g,0,OY,0,OY+ROWS*TILE,'#315158','#213c43');g.fillRect(OX,OY,COLS*TILE,ROWS*TILE);
 g.strokeStyle='#9ac8c113';g.lineWidth=.8;
 for(let i=1;i<COLS;i++){g.beginPath();g.moveTo(OX+i*TILE,OY);g.lineTo(OX+i*TILE,OY+ROWS*TILE);g.stroke();}
 for(let i=1;i<ROWS;i++){g.beginPath();g.moveTo(OX,OY+i*TILE);g.lineTo(OX+COLS*TILE,OY+i*TILE);g.stroke();}
 for(let i=0;i<2;i++){let x=i?347:3;round(g,x,100,10,364,4,gradient(g,x,0,x+10,0,'#9e7850','#50382e'));for(let y=120;y<460;y+=42)ellipse(g,x+5,y,1.5,1.5,'#d6b67c');}
 const floor=OY+ROWS*TILE;
 round(g,6,floor,348,17,4,gradient(g,0,floor,0,floor+17,'#e2be86','#8e6144'),'#5b4034');
 round(g,8,floor+18,344,31,4,'#4f3933');
 for(let x=12;x<350;x+=43)round(g,x,floor+21,39,25,3,gradient(g,x,0,x+39,0,'#8b6045','#6b473a'),'#4c342e');
 return bg;
}
const backdrop=buildBackdrop();
function drawGift(x,y,kind,alpha=1){
 const [light,dark,ribbon]=palettes[(kind-1)%palettes.length];ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);
 round(ctx,2,6,28,25,4,'#10252b80');
 round(ctx,2,5,28,24,4,gradient(ctx,2,5,28,29,light,dark),'#163238',.7);
 round(ctx,3,6,26,5,2,light);
 round(ctx,13,5,6,24,1,ribbon);round(ctx,2,14,28,5,1,ribbon);
 ctx.fillStyle='#ffffff36';ctx.fillRect(4,7,2,20);
 for(const sign of [-1,1]){ctx.save();ctx.translate(16,6);ctx.scale(sign,1);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(3,-6,11,-6,9,-1);ctx.quadraticCurveTo(7,3,0,0);ctx.fillStyle=ribbon;ctx.fill();ctx.strokeStyle='#b28c54';ctx.lineWidth=.6;ctx.stroke();ctx.restore();}
 ellipse(ctx,16,5,3,2.4,ribbon);ctx.restore();
}
function drawPower(type,x,y,t,size=26){
 const s=powerStyle[type];ctx.save();ctx.translate(x,y);ctx.scale(size/26,size/26);ctx.shadowColor=s.color;ctx.shadowBlur=10+Math.sin(t*6)*3;
 round(ctx,-12,-12,24,24,7,gradient(ctx,-12,-12,12,12,'#fff9d3',s.color),'#fff7de',1.5);ctx.shadowBlur=0;ctx.fillStyle='#25383e';
 if(type==='shield'){ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?4:9;i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();}
 else if(type==='smash'){ctx.save();ctx.rotate(-.65);round(ctx,-2,-1,4,11,1,'#71432e');round(ctx,-8,-8,16,7,2,'#25383e');ctx.restore();}
 else{ctx.beginPath();ctx.moveTo(2,-10);ctx.lineTo(-7,2);ctx.lineTo(-1,2);ctx.lineTo(-3,10);ctx.lineTo(8,-3);ctx.lineTo(2,-3);ctx.closePath();ctx.fill();}ctx.restore();
}
function limb(g,x,y,angle,len,color,thickness,foot=false){
 g.save();g.translate(x,y);g.rotate(angle);g.lineCap='round';g.strokeStyle='#20382e';g.lineWidth=thickness+1.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,len);g.stroke();g.strokeStyle=color;g.lineWidth=thickness;g.stroke();
 if(foot){round(g,-2.8,len-1,9,4,2,'#254b3a','#19352f',.7);ellipse(g,5,len,.9,.9,'#f7d77e');}else ellipse(g,0,len,2.5,2.6,'#ffd1ab');g.restore();
}
function drawElf(p,px,py,t){
 const moving=p.moving&&p.grounded,phase=p.walk*Math.PI*2;
 const stride=moving?Math.sin(phase)*.68:0;
 const air=!p.grounded,up=p.vy<0;
 const bob=moving?Math.abs(Math.sin(phase))*.75:0;
 ctx.save();ctx.translate(px+W*TILE/2,py+H*TILE);ctx.scale(p.face<0?-1:1,.72);
 // Persistent silhouette, with a warm outline during recovery (never hide frames).
 if(game.powers.shield>0){ctx.filter='hue-rotate('+Math.floor(t*240%360)+'deg) saturate(1.8) brightness(1.25)';ctx.shadowColor='#fff5ae';ctx.shadowBlur=7;}
 else if(game.powers.smash>0){ctx.filter='sepia(.5) saturate(2.2) hue-rotate(330deg)';ctx.shadowColor='#ff784c';ctx.shadowBlur=5;}
 else if(game.powers.strength>0){ctx.filter='saturate(1.8) brightness(1.2)';ctx.scale(1.13,1);ctx.shadowColor='#78ffc2';ctx.shadowBlur=5;}
 if(p.invulnerable>0){ctx.shadowColor='#ffd47c';ctx.shadowBlur=4+2*Math.sin(t*7);}
 ctx.translate(0,-bob);
 limb(ctx,-4,-9,air?-.48:stride,7,'#e3efe2',4,true);
 limb(ctx,4,-9,air?.45:-stride,7,'#f3a3a0',4,true);
 limb(ctx,-7,-20,air?-.8:-stride*.75,8,'#367d51',5);
 round(ctx,-8,-23,16,15,5,gradient(ctx,-8,-23,8,-8,'#68bd78','#26774a'),'#1e4737',.8);
 round(ctx,-8,-13,16,3,1,'#493334');round(ctx,1,-14,4,5,1,'#edc16d');
 ctx.beginPath();ctx.moveTo(-6,-23);ctx.lineTo(0,-19);ctx.lineTo(6,-23);ctx.lineTo(0,-24);ctx.fillStyle='#fff1d6';ctx.fill();
 limb(ctx,6,-20,air?(up?-1.2:-.6):stride*.75,8,'#4c9e65',5);
 // Profile face and a curled felt hat.
 ellipse(ctx,-7,-27,3,3.3,'#e5a681');ellipse(ctx,1,-28,8,8,'#ffdab0');
 ellipse(ctx,-5,-29,2.5,4.6,'#83573c');ellipse(ctx,5,-29,.9,1.25,'#273838');ellipse(ctx,8,-26,2,1.7,'#f4b58d');
 ctx.strokeStyle='#9b5947';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(4,-25,2.2,.1,1.5);ctx.stroke();
 ctx.beginPath();ctx.moveTo(-9,-32);ctx.quadraticCurveTo(-11,-40,-2,-41);ctx.quadraticCurveTo(5,-41,7,-34);ctx.quadraticCurveTo(-1,-37,-7,-35);ctx.closePath();ctx.fillStyle=gradient(ctx,-9,-41,7,-32,'#e8756d','#af3144');ctx.fill();ctx.strokeStyle='#7e3541';ctx.lineWidth=.8;ctx.stroke();
 round(ctx,-9,-35,17,4,2,'#fff1d5');ellipse(ctx,-10,-39,2.7,2.7,'#ffde8c');
 ctx.restore();
}

function puff(x,y,color,n=8){
 for(let i=0;i<n;i++){
  const a=Math.PI*2*i/n+(Math.random()-.5)*.5,vel=30+Math.random()*70;
  particles.push({x,y,vx:Math.cos(a)*vel,vy:Math.sin(a)*vel-26,life:.35+Math.random()*.45,age:0,color,size:2+Math.random()*3});
 }
}
function feedback(events){
 for(const ev of events){
  if(ev.type==='land'){puff(OX+ev.x*TILE+16,OY+ev.y*TILE+26,'#e8c27e',4);tone(155,.06,'triangle',.011);}
  if(ev.type==='push'){puff(OX+ev.x*TILE+16,OY+ev.y*TILE+16,'#bce9d6',3);tone(310,.05,'triangle',.018);}
  if(ev.type==='smash'){puff(OX+ev.x*TILE+16,OY+ev.y*TILE+16,'#ffdf95',15);shake=3;tone(460,.12);}
  if(ev.type==='jump')tone(220,.06,'sine',.015);
  if(ev.type==='clear'){
   for(const row of ev.rows){clearEffects.push({...row,age:0});for(let x=OX+12;x<OX+COLS*TILE;x+=24)puff(x,OY+row.row*TILE+16,'#ffe69b',4);}
   addFloat('ROW COMPLETE! +'+ev.points,180,Math.max(135,OY+ev.rows[0].row*TILE));flash=.4;shake=3;tone(740,.20,'triangle',.065);
  }
  if(ev.type==='power'){const s=powerStyle[ev.power];puff(OX+ev.x*TILE,OY+ev.y*TILE,s.color,24);addFloat(s.name,180,135);tone(950,.25,'triangle',.06);}
  if(ev.type==='hurt'||ev.type==='hit'){shake=7;tone(130,.29,'sawtooth',.04);}
  if(ev.type==='over'){tone(120,.35,'triangle',.035);}
 }
}
function addFloat(text,x,y){floaters.push({text,x,y,age:0,life:.95});}
function updateFX(dt){
 clearEffects.forEach(e=>e.age+=dt);clearEffects=clearEffects.filter(e=>e.age<.7);
 flash=Math.max(0,flash-dt*2);shake=Math.max(0,shake-dt*15);
 for(const p of particles){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=140*dt;}
 particles=particles.filter(p=>p.age<p.life);
 for(const f of floaters){f.age+=dt;f.y-=22*dt;}
 floaters=floaters.filter(f=>f.age<f.life);
}
function draw(t){
 ctx.clearRect(0,0,WIDTH,HEIGHT);
 ctx.save();
 if(shake>0)ctx.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));
 ctx.drawImage(backdrop,0,0,WIDTH,HEIGHT);
 // A calm drop-lane indicator marks the current falling gifts.
 for(const b of game.incoming){const x=OX+b.col*TILE;round(ctx,x+9,92,14,4,2,'#ffe1a0');}

 // Under-canvas world glows, moving present shadow, rolling floor highlights.
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
  const kind=game.board[r][c];
  if(kind)drawGift(OX+c*TILE,OY+r*TILE,kind);
 }
 for(const box of game.incoming){
  const x=OX+box.col*TILE,y=OY+box.y*TILE;
  drawGift(x,y,box.kind);
 }
 for(const e of clearEffects){const f=e.age/.7;for(let c=0;c<COLS;c++){ctx.save();ctx.translate(OX+c*TILE+16,OY+e.row*TILE+16);ctx.rotate((c%2?1:-1)*f*.5);ctx.scale(1-f*.55,1-f*.55);drawGift(-16,-16-f*22,e.kinds[c],1-f);ctx.restore();}ctx.globalAlpha=(1-f)*.65;round(ctx,OX,OY+e.row*TILE+13,COLS*TILE,6,3,'#fff3b5');ctx.globalAlpha=1;}
 for(const b of game.pickups)drawPower(b.type,OX+(b.col+.5)*TILE,OY+(b.y+.36)*TILE,t);
 // Shadow only at the actual contact surface; keep the avatar visible in the air.
 const p=game.player,px=OX+p.x*TILE,py=OY+p.y*TILE;
 if(p.grounded)ellipse(ctx,px+W*TILE/2,py+H*TILE,10,2,'#10242d80');
 drawElf(p,px,py,t);
 Object.keys(game.powers).filter(k=>game.powers[k]>0).forEach((k,i)=>{const s=powerStyle[k],x=12+i*116,y=478;round(ctx,x,y,108,26,5,'#17383e','#dbc28a',1);drawPower(k,x+13,y+13,t,18);write(ctx,s.name,x+27,y+10,7,'#fff6dd');round(ctx,x+27,y+15,75,6,3,'#0e252c');round(ctx,x+27,y+15,75*game.powers[k]/POWERS[k],6,3,s.color);});

 // Controlled particles and crisp score sparks.
 for(const p of particles){
  ctx.globalAlpha=1-p.age/p.life;rect(ctx,p.x,p.y,p.size,p.size,p.color);
 }ctx.globalAlpha=1;
 for(const f of floaters){
  ctx.globalAlpha=1-f.age/f.life;
  ctx.strokeStyle='#19363f';ctx.lineWidth=3;
  ctx.textAlign='center';ctx.font='900 17px system-ui';ctx.strokeText(f.text,f.x,f.y);
  ctx.fillStyle='#fff0a2';ctx.fillText(f.text,f.x,f.y);
 }ctx.globalAlpha=1;
 if(flash>0){ctx.globalAlpha=flash*.22;rect(ctx,OX,OY,COLS*TILE,ROWS*TILE,'#fff6b9');ctx.globalAlpha=1;}
 ctx.restore();
}
function refreshHud(){
 $('score').textContent=String(game.score).padStart(5,'0');
 if($('best'))$('best').textContent=String(Math.max(best,game.score)).padStart(5,'0');
 $('shift').textContent=String(game.level).padStart(2,'0');
 $('lines').textContent=String(game.lines).padStart(2,'0');
 $('hearts').textContent=Array.from({length:3},(_,i)=>i<game.lives?'♥':'♡').join(' ');
}
function setOverlay(mode){
 const element=$('overlay');
 element.hidden=mode==='none';
 $('intro').hidden=mode!=='intro';$('paused').hidden=mode!=='pause';$('end').hidden=mode!=='end';
 if(mode==='end'){
  storeBest();$('finalScore').textContent=String(game.score).padStart(5,'0');
  $('finalLines').textContent=String(game.lines);$('finalBest').textContent=String(best).padStart(5,'0');
  $('endTitle').textContent=game.lines>0?'SHIFT COMPLETE':'END OF SHIFT';
{const launch=new URLSearchParams(location.search);if(launch.get("elfManaged")==="1"&&launch.get("elfDemo")!=="1"&&window.parent!==window)window.parent.postMessage({type:"elflympics-finish",version:1,game:"present-stack",attemptId:launch.get("elfAttempt"),score:Number(game.score),details:{lines:game.lines,level:game.level,elapsed:Math.round(game.elapsed*10)/10,survivalPoints:game.survivalPoints,linePoints:game.score-game.survivalPoints}},location.origin);}

 }
 refreshHud();
}
function start(){
 game.reset();particles=[];floaters=[];clearEffects=[];flash=0;shake=0;
 started=true;paused=false;input.left=false;input.right=false;input.jump=false;
 setOverlay('none');tone(650,.12,'triangle');
}
function pauseGame(){
 if(!started||game.status==='over')return;
 paused=!paused;input.left=false;input.right=false;input.jump=false;
 setOverlay(paused?'pause':'none');
}
function frame(now){
 if(!last)last=now;
 const dt=Math.min(.035,Math.max(0,(now-last)/1000));last=now;anim+=dt;
 if(started&&!paused&&game.status==='playing'){
  game.step(dt,input);input.jump=false;
  const events=game.drainEvents();feedback(events);
  if(game.status==='over'){started=false;setOverlay('end');}
  refreshHud();
 }
 updateFX(dt);draw(anim);requestAnimationFrame(frame);
}
for(const btn of document.querySelectorAll('[data-hold]')){
 const key=btn.dataset.hold;
 function down(e){e.preventDefault();if(!started||paused)return;btn.classList.add('held');if(key==='jump')input.jump=true;else input[key]=true;try{btn.setPointerCapture(e.pointerId);}catch(_){}}
 function up(e){e.preventDefault();btn.classList.remove('held');if(key!=='jump')input[key]=false;}
 btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);
 btn.addEventListener('pointercancel',up);btn.addEventListener('lostpointercapture',()=>{btn.classList.remove('held');if(key!=='jump')input[key]=false;});
}
document.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(['arrowleft','arrowright','arrowup',' ','a','d','w','p','escape'].includes(k))e.preventDefault();
 if(k==='arrowleft'||k==='a')input.left=true;
 if(k==='arrowright'||k==='d')input.right=true;
 if((k==='arrowup'||k==='w'||k===' ')&&!e.repeat)input.jump=true;
 if((k==='p'||k==='escape')&&!e.repeat)pauseGame();
});
document.addEventListener('keyup',e=>{
 const k=e.key.toLowerCase();
 if(k==='arrowleft'||k==='a')input.left=false;
 if(k==='arrowright'||k==='d')input.right=false;
});
window.addEventListener('blur',()=>{input.left=false;input.right=false;if(started&&!paused)pauseGame();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!paused)pauseGame();});
$('start').addEventListener('click',start);
$('again').addEventListener('click',start);
$('resume').addEventListener('click',pauseGame);
$('pauseButton').addEventListener('click',pauseGame);
$('soundButton').addEventListener('click',()=>{sound=!sound;$('soundButton').textContent=sound?'SOUND ON':'SOUND OFF';});
refreshHud();setOverlay('intro');requestAnimationFrame(frame);
if(window.ElfDemo)window.ElfDemo.run(async d=>{
 await d.click("#start");
 const left='[data-hold="left"]',right='[data-hold="right"]',jump='[data-hold="jump"]';
 const at=(x,y)=>d.at(x,y,WIDTH,HEIGHT,canvas);
 const quiet=()=>{game.spawnWait=1e6;game.powerWait=1e6;};
 const scene=()=>{quiet();game.incoming=[];game.pickups=[];game.board.forEach(row=>row.fill(0));for(const k of Object.keys(game.powers))game.powers[k]=0;
  Object.assign(game.player,{x:4.13,y:ROWS-H,vy:0,grounded:true,invulnerable:0});game.pushWait=0;game.lives=3;game.status='playing';draw(anim);};
 const until=async(test,label)=>{for(let n=0;n<24&&!test();n++)await d.wait(150);if(!test())throw Error(label);};
 const pickup=(type,y)=>{game.pickups=[{type,col:4,y,age:0}];draw(anim);};
 const powerAnchor=()=>at(OX+4.5*TILE,OY+(game.pickups[0].y+.36)*TILE);
 quiet();await d.wait(180);
 await d.say("Hold the left arrow to walk left and push presents.",left);await d.press(left,260);
 await d.say("Hold the right arrow to walk right.",right);await d.press(right,280);
 scene();game.board[ROWS-1][5]=2;draw(anim);
 await d.say("Tap Jump to climb onto presents. Landing on top of a falling present is safe. You can also break a box by jumping into it from underneath.",jump);
 await d.press(jump,160);await d.wait(650);
 scene();game.incoming=[{col:4,y:game.player.y-3.5,kind:1}];draw(anim);
 await d.say("A regular present hitting your head or body costs a heart. Move out of its way.",at(OX+4.5*TILE,OY+(game.incoming[0].y+.5)*TILE));
 await d.press(right,500);await d.wait(1100);
 scene();game.board[ROWS-1]=[1,2,3,4,5,0,2,3,4,5];game.player.y=ROWS-1-H;game.incoming=[{col:5,y:ROWS-3,kind:6}];draw(anim);
 const previousLines=game.lines;
 await d.say("Fill every gap in a row to clear it and earn points.",at(OX+5.5*TILE,OY+(ROWS-.5)*TILE));
 await until(()=>game.lines>previousLines,"Row clear not demonstrated");await d.wait(500);
 scene();game.board[ROWS-1][5]=3;pickup('smash',game.player.y-2);
 await d.say("Look out for glowing power-ups! Jump into one or stand beneath it to collect it. The orange hammer gives you Gift Crusher.",powerAnchor());
 await d.press(jump,160);await until(()=>game.powers.smash>0,"Gift Crusher not collected");await d.wait(650);
 await d.say("Gift Crusher lasts 15 seconds. Walk into presents to break them instead of pushing them.",right);
 await d.press(right,650);await until(()=>!game.board[ROWS-1][5],"Gift Crusher not demonstrated");
 scene();pickup('shield',game.player.y-1.5);
 await d.say("Collect the golden star for Star Shield. It makes you immune to damage from presents for 60 seconds.",powerAnchor());
 await until(()=>game.powers.shield>0,"Star Shield not collected");
 game.incoming=[{col:4,y:game.player.y-1.6,kind:1}];draw(anim);
 await d.say("While your elf flashes rainbow colours, falling presents cannot take your hearts. You can still lose if the stack fills up.",at(OX+4.5*TILE,OY+(game.player.y+.4)*TILE));
 await until(()=>!game.incoming.length,"Shield collision not demonstrated");if(game.lives!==3)throw Error("Star Shield lost a heart");
 scene();game.board[ROWS-1][5]=2;game.board[ROWS-1][6]=3;pickup('strength',game.player.y-1.5);
 await d.say("The green lightning bolt gives you Super Strength for 20 seconds.",powerAnchor());
 await until(()=>game.powers.strength>0,"Super Strength not collected");
 await d.say("With Super Strength, push two presents together to fill gaps more easily.",right);
 await d.press(right,650);await until(()=>game.board[ROWS-1][7]===3||game.board[ROWS-1][8]===3||game.board[ROWS-1][9]===3,"Double push not demonstrated");
 await d.say("Watch the bar below the playing area. It shrinks as your power-up runs out. When it empties, your elf returns to normal.",at(65,490));await d.wait(900);
});
})();