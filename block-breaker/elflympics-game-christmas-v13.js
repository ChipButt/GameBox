(function(){
'use strict';

const W=390,H=650,COLS=18,ROWS=18,BRICK_W=17,BRICK_H=11,GAP_X=3,GAP_Y=3,BRICK_X=17,BRICK_Y=82;
const canvas=document.getElementById('gameCanvas');
const ctx=canvas.getContext('2d');
const levelNameEl=document.getElementById('levelName');
const settingsSheet=document.getElementById('settingsSheet');
const howToSheet=document.getElementById('howToSheet');
const resultSheet=document.getElementById('resultSheet');
const soundState=document.getElementById('soundState');
const soundIcon=document.getElementById('soundIcon');
const soundCheck=document.getElementById('soundCheck');
const settingsHighScore=document.getElementById('settingsHighScore');
const powerToast=document.getElementById('powerToast');
const resultTitle=document.getElementById('resultTitle');
const resultKicker=document.getElementById('resultKicker');
const resultScore=document.getElementById('resultScore');
const resultBest=document.getElementById('resultBest');
const resultMessage=document.getElementById('resultMessage');

const ASSET={
  iceClean:'../assets/gamebox/kenney/2d/Physics Assets/Glass elements/elementGlass013.png',
  iceCracked:'../assets/gamebox/kenney/2d/Physics Assets/Glass elements/elementGlass048.png',
  explosive:'../assets/gamebox/kenney/2d/Brick Pack/Double/Special/extra_crate_explosive.png',
  powerBrick:'../assets/gamebox/kenney/2d/Brick Pack/Double/Special/extra_box_exclamation.png',
  ball:'../assets/gamebox/kenney/2d/Rolling Ball Assets/Retina/ball_blue_large.png',
  star:'../assets/gamebox/kenney/2d/Rolling Ball Assets/Retina/star.png',
  particle0:'../assets/gamebox/kenney/2d/Rolling Ball Assets/Retina/particle_0.png',
  particle1:'../assets/gamebox/kenney/2d/Rolling Ball Assets/Retina/particle_1.png',
  particle2:'../assets/gamebox/kenney/2d/Rolling Ball Assets/Retina/particle_2.png',
  particle3:'../assets/gamebox/kenney/2d/Rolling Ball Assets/Retina/particle_3.png',
  paddle:'../assets/gamebox/kenney/ui/UI Pack/Grey/Double/button_rectangle_depth_gradient.png',
  wood:'../assets/gamebox/kenney/2d/Retro Textures Fantasy/floor_wood_planks_wide.png',
  treeSnow:'../assets/gamebox/kenney/2d/Background Elements Remastered/treePineSnow.png',
  holidayCluster:'../assets/gamebox/kenney/2d/Holiday Pack 2016/RTS pack/Retina/RTSobject_15.png',
  giftRed:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_red.png',
  giftGreen:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_green.png',
  giftBlue:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_blue.png',
  giftYellow:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_yellow.png',
  giftOrange:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_orange.png',
  giftIce:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_lightBlue.png',
  baublesBlue:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/balls_blue.png',
  baubleIce:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/ball_lightBlue.png',
  larger:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_green.png',
  smaller:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_lightBlue.png',
  fast:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_yellow.png',
  plus:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_blue.png',
  power:'../assets/gamebox/kenney/2d/Platformer Assets Holiday/present_small_orange.png',
  target:'../assets/gamebox/kenney/icons/Game Icons/White/2x/target.png'
};
const img={};
const POWER={
  multi:{label:'MULTIBALL',pickup:'baublesBlue',icon:null},
  wide:{label:'WIDE PADDLE',pickup:'giftGreen',icon:'larger'},
  slow:{label:'SLOW BALL',pickup:'baubleIce',icon:'smaller'},
  boost:{label:'SPEED x2',pickup:'giftYellow',icon:'fast'},
  life:{label:'EXTRA LIFE',pickup:'giftRed',icon:'plus'},
  fire:{label:'FIREBALL',pickup:'giftOrange',icon:'power'},
  laser:{label:'SNOW SHOT',pickup:'giftBlue',icon:'snowShot'},
  catch:{label:'CATCH',pickup:'giftIce',icon:'target'}
};
// V15: one collectible at a time, earned through direct ball play.
const POWER_BALANCE=Object.freeze({chance:.045,rally:16,earlyCooldown:5500,lateCooldown:7500,fireHits:6,fireMs:6000,maxBalls:3,maxLives:5,maxTimed:2,blastRadius:46,laserInterval:650});
const POWER_WEIGHT={multi:13,wide:19,slow:15,boost:14,life:7,fire:7,laser:9,catch:16};
const COLORS=['blue','green','red','yellow'];

const LEVEL_ART=window.BLOCK_BREAKER_LEVEL_ART||[];
const LEVELS=LEVEL_ART.map(function(a){
  return {name:a.name,pattern:a.key,speed:a.speed,armor:a.armor,solid:a.solid,bombs:a.bombs,powers:a.powers};
});

let assetsReady=false,audioCtx=null,sound=true,paused=true,pausedAt=0,lastTime=performance.now();
let state='ready',levelIndex=0,score=0,highScore=readHighScore(),lives=3,combo=0,comboBest=0;
let bricks=[],balls=[],powerups=[],particles=[],lasers=[];
let brickGrid=Array.from({length:ROWS},function(){return Array(COLS).fill(null);});
let breakableRemaining=0;
let pointerId=null,keyLeft=false,keyRight=false,lastLaserShot=0,levelTransitionAt=0,message='',messageUntil=0,toastTimer=0;
let speedFactorApplied=1,fireHits=0,nextPowerAt=0,rallyBreaks=0,laserSide=1;
let pendingGifts=[];
const iceSpriteCache=new Map();
const snowballSpriteCache=new Map();
let backgroundCache=null,backgroundLevel=-1;
const visualBursts=[];
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const paddle={x:W/2,y:602,baseWidth:82,height:18,vx:0,lastX:W/2};
const effects={wide:0,slow:0,boost:0,fire:0,laser:0,catch:0};
let woodPattern=null;

function readHighScore(){
  try{return Math.max(0,Number(localStorage.getItem('gamebox-block-breaker-high'))||0);}catch(_){return 0;}
}
function saveHighScore(){
  if(score<=highScore)return;
  highScore=score;
  try{localStorage.setItem('gamebox-block-breaker-high',String(highScore));}catch(_){}
  settingsHighScore.textContent=String(highScore);
}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function roundRectPath(c,x,y,w,h,r){
  r=Math.min(r,w/2,h/2);
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
}
function makeSurface(w,h){
  const canvas=document.createElement('canvas');
  const scale=2;
  canvas.width=Math.max(1,Math.ceil(w*scale));
  canvas.height=Math.max(1,Math.ceil(h*scale));
  const c=canvas.getContext('2d');
  c.scale(scale,scale);
  c.imageSmoothingEnabled=true;
  return {canvas:canvas,ctx:c,scale:scale};
}
function getSnowballSprite(r){
  const key=(Math.round(r*10)/10).toFixed(1);
  if(snowballSpriteCache.has(key))return snowballSpriteCache.get(key);
  const pad=Math.max(3,r*.7),size=r*2+pad*2,s=makeSurface(size,size),c=s.ctx,cx=size/2,cy=size/2;
  c.save();c.translate(cx,cy);
  c.shadowColor='rgba(12,30,42,.36)';c.shadowBlur=Math.max(2,r*.45);c.shadowOffsetY=Math.max(1,r*.18);
  const g=c.createRadialGradient(-r*.34,-r*.38,r*.08,0,0,r*1.05);
  g.addColorStop(0,'#ffffff');g.addColorStop(.48,'#effbff');g.addColorStop(.78,'#cce9f8');g.addColorStop(1,'#7aafce');
  c.fillStyle=g;c.beginPath();
  const bumps=12;
  for(let i=0;i<=bumps;i++){
    const a=(i/bumps)*Math.PI*2,jitter=1+Math.sin(i*2.71+1.2)*.055+Math.cos(i*4.13)*.025;
    const px=Math.cos(a)*r*jitter,py=Math.sin(a)*r*jitter;
    if(i===0)c.moveTo(px,py);else c.lineTo(px,py);
  }
  c.closePath();c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
  c.strokeStyle='rgba(68,129,163,.85)';c.lineWidth=Math.max(.7,r*.1);c.stroke();
  c.fillStyle='rgba(255,255,255,.78)';c.beginPath();c.arc(-r*.3,-r*.32,r*.2,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(150,181,198,.34)';
  [[.33,.14,.09],[-.18,.34,.07],[.05,-.18,.06]].forEach(function(p){c.beginPath();c.arc(r*p[0],r*p[1],Math.max(.7,r*p[2]),0,Math.PI*2);c.fill();});
  c.restore();
  const sprite={canvas:s.canvas,size:size};
  snowballSpriteCache.set(key,sprite);
  return sprite;
}
function drawSnowball(x,y,r,alpha){
  const sprite=getSnowballSprite(r);
  ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;
  ctx.drawImage(sprite.canvas,x-sprite.size/2,y-sprite.size/2,sprite.size,sprite.size);
  ctx.restore();
}
function drawSnowShot(x,y,r){drawSnowball(x,y,r===undefined?4:r,1);}
function seeded(seed){
  let a=seed>>>0;
  return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
}
function loadAssets(){
  return Promise.all(Object.keys(ASSET).map(function(key){
    return new Promise(function(resolve){
      const im=new Image();img[key]=im;im.onload=resolve;im.onerror=resolve;im.src=ASSET[key];
    });
  })).then(function(){
    assetsReady=true;
    iceSpriteCache.clear();
    backgroundCache=null;
  });
}
function drawImg(key,x,y,w,h,alpha){
  const im=img[key];
  if(!im||!im.complete||!im.naturalWidth)return false;
  if(alpha!==undefined){ctx.save();ctx.globalAlpha=alpha;ctx.drawImage(im,x,y,w,h);ctx.restore();}
  else ctx.drawImage(im,x,y,w,h);
  return true;
}
function ensureAudio(){
  if(!sound)return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended')audioCtx.resume();
  }catch(_){}
}
function tone(freq,dur,type,vol,endFreq){
  if(!sound)return;
  ensureAudio();
  if(!audioCtx)return;
  try{
    const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime;
    o.type=type||'sine';o.frequency.setValueAtTime(freq,t);
    if(endFreq)o.frequency.exponentialRampToValueAtTime(endFreq,t+dur);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.035,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+dur+.01);
  }catch(_){}
}
function buzz(){
  if(!sound)return;
  ensureAudio();
  if(!audioCtx)return;
  try{
    const len=Math.floor(audioCtx.sampleRate*.11),buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    const s=audioCtx.createBufferSource(),g=audioCtx.createGain();s.buffer=buf;g.gain.value=.035;s.connect(g);g.connect(audioCtx.destination);s.start();
  }catch(_){}
}
function vibrate(pattern){try{if(navigator.vibrate)navigator.vibrate(pattern);}catch(_){}}

const PATTERN_MASKS={};
LEVEL_ART.forEach(function(a){PATTERN_MASKS[a.key]=a.rows;});
const COLOR_CODE={R:'red',G:'green',Y:'yellow',W:'white',B:'blue',O:'orange',K:'black',N:'skin',P:'pink'};
function makePattern(type){
  const rows=PATTERN_MASKS[type]||PATTERN_MASKS.santa;
  return rows.map(function(row){
    return row.split('').map(function(ch){return ch==='.'?null:{color:COLOR_CODE[ch]||'blue'};});
  });
}
function shuffledIndices(n,seed){
  const a=[];for(let i=0;i<n;i++)a.push(i);
  const rnd=seeded(seed);
  for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}
  return a;
}
function buildLevel(index){
  const cfg=LEVELS[index],matrix=makePattern(cfg.pattern),list=[];
  const grid=Array.from({length:ROWS},function(){return Array(COLS).fill(null);});
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
    const cell=matrix[r][c];if(!cell)continue;
    const color=cell.color||COLORS[(r+c+index)%COLORS.length];
    const brick={r:r,c:c,x:BRICK_X+c*(BRICK_W+GAP_X),y:BRICK_Y+r*(BRICK_H+GAP_Y),w:BRICK_W,h:BRICK_H,kind:'normal',color:color,hp:1,maxHp:1,alive:true,unbreakable:false};
    list.push(brick);grid[r][c]=brick;
  }
  const order=shuffledIndices(list.length,9137+index*971);
  let cursor=0;
  function apply(count,kind){
    let done=0,guard=0;
    while(done<count&&guard<order.length*3){
      const b=list[order[cursor%order.length]];cursor++;guard++;
      if(!b||b.kind!=='normal')continue;
      if(kind==='armor'){b.kind='armor';b.hp=2;b.maxHp=2;}
      else if(kind==='solid'){b.kind='solid';b.unbreakable=true;b.hp=999;b.maxHp=999;}
      else if(kind==='explosive'){b.kind='explosive';}
      else if(kind==='power'){b.kind='power';}
      done++;
    }
  }
  apply(cfg.armor,'armor');apply(cfg.solid,'solid');apply(cfg.bombs,'explosive');apply(cfg.powers,'power');
  brickGrid=grid;
  breakableRemaining=list.reduce(function(n,b){return n+(b.unbreakable?0:1);},0);
  return list;
}
function nearbyBricks(x,y,radius){
  const cellW=BRICK_W+GAP_X,cellH=BRICK_H+GAP_Y;
  const c0=clamp(Math.floor((x-radius-BRICK_X)/cellW)-1,0,COLS-1);
  const c1=clamp(Math.floor((x+radius-BRICK_X)/cellW)+1,0,COLS-1);
  const r0=clamp(Math.floor((y-radius-BRICK_Y)/cellH)-1,0,ROWS-1);
  const r1=clamp(Math.floor((y+radius-BRICK_Y)/cellH)+1,0,ROWS-1);
  const out=[];
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
    const b=brickGrid[r]&&brickGrid[r][c];
    if(b&&b.alive)out.push(b);
  }
  return out;
}

function currentPaddleWidth(now){return paddle.baseWidth+(now<effects.wide?38:0);}
function effectSpeedFactor(now){
  let f=1;if(now<effects.boost)f*=1.22;if(now<effects.slow)f*=.80;return f;
}
function currentTargetSpeed(ball,now){return ball.baseSpeed*effectSpeedFactor(now);}
function rescaleBall(ball,now){
  if(ball.stuck)return;
  const m=Math.hypot(ball.vx,ball.vy)||1,s=currentTargetSpeed(ball,now);ball.vx=ball.vx/m*s;ball.vy=ball.vy/m*s;
}
function syncSpeedEffects(now){
  const f=effectSpeedFactor(now);
  if(Math.abs(f-speedFactorApplied)<.001)return;
  speedFactorApplied=f;balls.forEach(function(b){rescaleBall(b,now);});
}
function makeBall(x,y,angle,stuck){
  const cfg=LEVELS[levelIndex],speed=cfg.speed;
  return {x:x,y:y,r:9,vx:Math.sin(angle||0)*speed,vy:-Math.cos(angle||0)*speed,baseSpeed:speed,stuck:!!stuck,stuckOffset:0,trail:[]};
}
function resetServe(){
  balls=[makeBall(paddle.x,paddle.y-14,0,true)];balls[0].stuckOffset=0;state='ready';combo=0;
  message='TAP / SPACE TO LAUNCH';messageUntil=Infinity;
}
function launchStuck(){
  const stuck=balls.filter(function(b){return b.stuck;});
  if(!stuck.length)return;
  ensureAudio();
  stuck.forEach(function(b,i){
    const angle=((i-(stuck.length-1)/2)*.18)+(Math.random()-.5)*.08;
    b.stuck=false;b.vx=Math.sin(angle)*b.baseSpeed;b.vy=-Math.cos(angle)*b.baseSpeed;rescaleBall(b,performance.now());
  });
  state='playing';message='';messageUntil=0;tone(520,.08,'sine',.035,700);
}
function newRun(){
  score=0;lives=3;combo=0;comboBest=0;levelIndex=0;powerups=[];particles=[];lasers=[];visualBursts.length=0;
  Object.keys(effects).forEach(function(k){effects[k]=0;});speedFactorApplied=1;
  paddle.x=W/2;paddle.lastX=paddle.x;paddle.vx=0;
  loadCurrentLevel(true);
}
function loadCurrentLevel(first){
  const cfg=LEVELS[levelIndex];visualBursts.length=0;bricks=buildLevel(levelIndex);levelNameEl.textContent=cfg.name;
  powerups=[];lasers=[];pendingGifts=[];fireHits=0;rallyBreaks=0;nextPowerAt=performance.now()+2500;lastLaserShot=0;laserSide=1;Object.keys(effects).forEach(function(k){effects[k]=0;});speedFactorApplied=1;
  resetServe();
  message=(first?'LEVEL 1 · ':'LEVEL '+(levelIndex+1)+' · ')+cfg.name;messageUntil=performance.now()+1300;
}
function nextLevel(){
  levelIndex++;
  if(levelIndex>=LEVELS.length){finishRun(true);return;}
  loadCurrentLevel(false);
  state='ready';
}
function scoreForBrick(b,now){
  const base=b.kind==='armor'?220:b.kind==='explosive'?180:b.kind==='power'?160:100;
  const comboMul=1+Math.min(2,Math.floor(combo/5)*.25);
  const boost=now<effects.boost?2:1;
  return Math.round(base*comboMul*boost);
}
function addScore(v){score+=v;if(score>highScore)saveHighScore();}
function showToast(text){
  clearTimeout(toastTimer);powerToast.textContent=text;powerToast.classList.add('show');
  toastTimer=setTimeout(function(){powerToast.classList.remove('show');},1150);
}
function spawnParticles(x,y,count){
  const rnd=Math.random;
  if(particles.length>140)particles.splice(0,particles.length-140);
  for(let i=0;i<count;i++){
    const a=rnd()*Math.PI*2,s=35+rnd()*115;
    particles.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.42+rnd()*.38,max:.8,size:5+rnd()*7,img:'particle'+Math.floor(rnd()*4)});
  }
}
function offensiveActive(now){return (now<effects.fire&&fireHits>0)||now<effects.laser;}
function giftCooldown(){return Math.round(POWER_BALANCE.earlyCooldown+(POWER_BALANCE.lateCooldown-POWER_BALANCE.earlyCooldown)*levelIndex/Math.max(1,LEVELS.length-1));}
function choosePower(now){
  const choices=Object.keys(POWER_WEIGHT).filter(k=>{
    if(k==='life')return lives<POWER_BALANCE.maxLives;
    if(k==='multi')return balls.length<POWER_BALANCE.maxBalls;
    if(k==='fire'||k==='laser')return !offensiveActive(now);
    return !(now<effects[k]);
  });
  if(!choices.length)return 'wide';
  let roll=Math.random()*choices.reduce((n,k)=>n+POWER_WEIGHT[k],0);
  for(const k of choices){roll-=POWER_WEIGHT[k];if(roll<0)return k;}
  return choices[choices.length-1];
}
function canReleaseGift(now){
  return state==='playing'&&powerups.length===0&&now>=nextPowerAt&&!offensiveActive(now)&&breakableRemaining>0;
}
function spawnGift(pos,now){
  const type=choosePower(now),y=pos.y,vy=144+Math.min(25,levelIndex*2)+Math.random()*12;
  // A visible diagonal drift creates a real choice: chase the gift or guard the ball.
  const landIn=Math.max(.4,(paddle.y-y)/vy);
  const left=clamp(pos.x-85-Math.random()*55,18,W-18);
  const right=clamp(pos.x+85+Math.random()*55,18,W-18);
  const target=Math.abs(left-paddle.x)>Math.abs(right-paddle.x)?left:right;
  const vx=clamp((target-pos.x)/landIn,-52,52);
  powerups.push({type,x:pos.x,y,vy,vx,size:30,spin:Math.random()*6.28,phase:Math.random()*6.28});
  rallyBreaks=0;
}
function releaseQueuedGift(now){
  if(pendingGifts.length&&canReleaseGift(now))spawnGift(pendingGifts.shift(),now);
}
function maybeDropPower(b,now,source){
  // A normal direct ball hit is the only way to earn gifts. A blast, fireball
  // or snow shot never creates another gift, including marked power ice.
  if(source!=='ball'||offensiveActive(now))return;
  const pos={x:b.x+b.w/2,y:b.y+b.h/2};
  if(b.kind==='power'){
    if(canReleaseGift(now)&&!pendingGifts.length)spawnGift(pos,now);
    else pendingGifts.push(pos);
    return;
  }
  rallyBreaks=Math.min(POWER_BALANCE.rally,rallyBreaks+1);
  if(pendingGifts.length||!canReleaseGift(now))return;
  if(rallyBreaks>=POWER_BALANCE.rally||Math.random()<POWER_BALANCE.chance)spawnGift(pos,now);
}
function destroyBrick(b,now,source){
  if(!b.alive||b.unbreakable)return;
  b.alive=false;breakableRemaining=Math.max(0,breakableRemaining-1);combo++;comboBest=Math.max(comboBest,combo);addScore(scoreForBrick(b,now));
  spawnParticles(b.x+b.w/2,b.y+b.h/2,b.kind==='explosive'?14:6);
  maybeDropPower(b,now,source);
  if(b.kind==='explosive'&&source!=='blast')triggerExplosion(b,now);
  tone(520+Math.min(360,combo*8),.045,'square',.018);
  if(breakableRemaining===0&&state!=='levelClear'){
    state='levelClear';levelTransitionAt=now+1300;message='LEVEL CLEAR';messageUntil=levelTransitionAt;addScore(500+(levelIndex+1)*100);tone(740,.22,'sine',.05,1120);vibrate([14,35,22]);
  }
}
function triggerExplosion(source,now){
  buzz();vibrate(18);
  const sx=source.x+source.w/2,sy=source.y+source.h/2;
  if(visualBursts.length<24)visualBursts.push({x:sx,y:sy,at:now});
  bricks.forEach(function(b){
    if(!b.alive||b.unbreakable||b===source)return;
    const dx=(b.x+b.w/2)-sx,dy=(b.y+b.h/2)-sy;
    if(Math.hypot(dx,dy)<=POWER_BALANCE.blastRadius)hitBrick(b,now,false,'blast');
  });
}
function hitBrick(b,now,fire,source='ball'){
  if(!b.alive)return;
  if(b.unbreakable){tone(210,.04,'square',.012);return;}
  // Reinforced ice still needs two hits, even with an offensive upgrade.
  b.hp--;
  if(b.hp<=0)destroyBrick(b,now,fire?'fire':source);
  else{addScore(45*(now<effects.boost?2:1));spawnParticles(b.x+b.w/2,b.y+b.h/2,3);tone(360,.045,'square',.015);}
}
function splitBalls(now){
  const originals=balls.filter(function(b){return !b.stuck;});
  if(!originals.length){if(balls.some(b=>b.stuck)){launchStuck();return splitBalls(now);}return;}
  const fresh=[];
  originals.forEach(function(b){
    if(balls.length+fresh.length>=POWER_BALANCE.maxBalls)return;
    const speed=currentTargetSpeed(b,now),baseAngle=Math.atan2(b.vx,-b.vy);
    [-.34,.34].forEach(function(delta){
      if(balls.length+fresh.length>=POWER_BALANCE.maxBalls)return;
      const ang=baseAngle+delta;
      fresh.push({x:b.x,y:b.y,r:b.r,vx:Math.sin(ang)*speed,vy:-Math.cos(ang)*speed,baseSpeed:b.baseSpeed,stuck:false,stuckOffset:0,trail:[]});
    });
  });
  balls=balls.concat(fresh);tone(720,.13,'sine',.045,1040);vibrate(12);
}
function applyPower(type,now){
  const def=POWER[type];if(!def)return;
  if(type==='multi')splitBalls(now);
  else if(type==='life'){lives=Math.min(POWER_BALANCE.maxLives,lives+1);tone(940,.18,'sine',.05,1250);}
  else{
    const durations={wide:8500,slow:6500,boost:6500,fire:POWER_BALANCE.fireMs,laser:6000,catch:6500};
    // Related powers replace one another. Repeats refresh, never add time.
    if(type==='fire'){effects.laser=0;lasers=[];fireHits=POWER_BALANCE.fireHits;}
    if(type==='laser'){effects.fire=0;fireHits=0;lastLaserShot=now-POWER_BALANCE.laserInterval;}
    if(type==='slow')effects.boost=0;
    if(type==='boost')effects.slow=0;
    const other=Object.keys(effects).filter(k=>k!==type&&now<effects[k]).sort((a,b)=>effects[a]-effects[b]);
    while(other.length>=POWER_BALANCE.maxTimed){const expired=other.shift();effects[expired]=0;if(expired==='fire')fireHits=0;if(expired==='laser')lasers=[];}
    effects[type]=now+durations[type];
    syncSpeedEffects(now);
    tone(760,.12,'sine',.04,980);
  }
  showToast(type==='fire'?'FIREBALL · '+POWER_BALANCE.fireHits+' HITS':def.label);vibrate(10);
}
function updatePaddle(dt,now){
  const before=paddle.x;
  const keyboard=(keyRight?1:0)-(keyLeft?1:0);
  if(keyboard)paddle.x+=keyboard*330*dt;
  const pw=currentPaddleWidth(now);paddle.x=clamp(paddle.x,pw/2+7,W-pw/2-7);
  paddle.vx=(paddle.x-before)/Math.max(dt,.001);paddle.lastX=before;
  balls.forEach(function(b){if(b.stuck){b.x=clamp(paddle.x+b.stuckOffset,pw/2?10:10,W-10);b.y=paddle.y-b.r-3;}});
}
function circleRectHit(b,r){
  const nx=clamp(b.x,r.x,r.x+r.w),ny=clamp(b.y,r.y,r.y+r.h),dx=b.x-nx,dy=b.y-ny;
  return dx*dx+dy*dy<=b.r*b.r;
}
function bounceFromRect(ball,r){
  const cx=clamp(ball.x,r.x,r.x+r.w),cy=clamp(ball.y,r.y,r.y+r.h);
  let dx=ball.x-cx,dy=ball.y-cy;
  if(Math.abs(dx)>Math.abs(dy)){ball.vx=dx<0?-Math.abs(ball.vx):Math.abs(ball.vx);ball.x+=dx<0?-1:1;}
  else{ball.vy=dy<0?-Math.abs(ball.vy):Math.abs(ball.vy);ball.y+=dy<0?-1:1;}
}
function paddleBounce(ball,now){
  const pw=currentPaddleWidth(now);
  if(ball.vy<=0)return;
  const rect={x:paddle.x-pw/2,y:paddle.y,w:pw,h:paddle.height};
  if(!circleRectHit(ball,rect))return;
  ball.y=paddle.y-ball.r-1;
  if(now<effects.catch){
    ball.stuck=true;ball.stuckOffset=clamp(ball.x-paddle.x,-pw*.4,pw*.4);ball.vx=0;ball.vy=0;message='TAP / SPACE TO RELEASE';messageUntil=Infinity;
  }else{
    const hit=clamp((ball.x-paddle.x)/(pw/2),-.96,.96);
    const angle=hit*1.12;
    const speed=currentTargetSpeed(ball,now);
    ball.vx=Math.sin(angle)*speed+paddle.vx*.08;ball.vy=-Math.abs(Math.cos(angle)*speed);rescaleBall(ball,now);
  }
  combo=0;tone(430,.045,'sine',.02,540);
}
function updateBall(ball,dt,now){
  if(ball.stuck)return true;
  const speed=Math.hypot(ball.vx,ball.vy),steps=clamp(Math.ceil(speed*dt/(ball.r*.65)),1,8),step=dt/steps;
  for(let s=0;s<steps;s++){
    ball.x+=ball.vx*step;ball.y+=ball.vy*step;
    if(ball.x-ball.r<5){ball.x=5+ball.r;ball.vx=Math.abs(ball.vx);tone(250,.025,'sine',.008);}
    if(ball.x+ball.r>W-5){ball.x=W-5-ball.r;ball.vx=-Math.abs(ball.vx);tone(250,.025,'sine',.008);}
    if(ball.y-ball.r<58){ball.y=58+ball.r;ball.vy=Math.abs(ball.vy);tone(280,.025,'sine',.008);}
    paddleBounce(ball,now);
    const candidates=nearbyBricks(ball.x,ball.y,ball.r+3);
    for(let i=0;i<candidates.length;i++){
      const b=candidates[i];if(!circleRectHit(ball,b))continue;
      if(b.unbreakable){bounceFromRect(ball,b);hitBrick(b,now,false);break;}
      const fire=now<effects.fire&&fireHits>0;
      const pierce=fire&&b.hp===1;
      if(fire){fireHits--;if(fireHits===0)effects.fire=0;}
      hitBrick(b,now,fire);
      if(!pierce){bounceFromRect(ball,b);break;}
    }
    if(ball.y-ball.r>H+14)return false;
  }
  ball.trail.unshift({x:ball.x,y:ball.y});if(ball.trail.length>7)ball.trail.pop();
  return true;
}
function updatePowerups(dt,now){
  const pw=currentPaddleWidth(now),left=paddle.x-pw/2,right=paddle.x+pw/2;
  powerups=powerups.filter(function(p){
    p.y+=p.vy*dt;p.spin+=dt*3.2;
    p.x+=p.vx*dt;if(p.x<18||p.x>W-18){p.x=clamp(p.x,18,W-18);p.vx*=-1;}
    if(p.y+p.size/2>=paddle.y&&p.y-p.size/2<=paddle.y+paddle.height&&p.x>=left-5&&p.x<=right+5){
      applyPower(p.type,now);nextPowerAt=now+giftCooldown();return false;
    }
    if(p.y>=H+25){nextPowerAt=now+giftCooldown();return false;}
    return true;
  });
  releaseQueuedGift(now);
}
function fireLasers(now){
  if(now>=effects.laser||state!=='playing'||now-lastLaserShot<POWER_BALANCE.laserInterval)return;
  lastLaserShot=now;const pw=currentPaddleWidth(now);
  laserSide*=-1;
  lasers.push({x:paddle.x+laserSide*pw*.32,y:paddle.y-8,vy:-455,r:4.3});
  tone(560,.04,'sine',.012,430);
}
function updateLasers(dt,now){
  fireLasers(now);
  lasers=lasers.filter(function(l){
    l.y+=l.vy*dt;
    const candidates=nearbyBricks(l.x,l.y,l.r+2);
    for(let i=0;i<candidates.length;i++){
      const b=candidates[i],nx=clamp(l.x,b.x,b.x+b.w),ny=clamp(l.y,b.y,b.y+b.h),dx=l.x-nx,dy=l.y-ny;
      if(dx*dx+dy*dy<=l.r*l.r){hitBrick(b,now,false,'laser');spawnParticles(l.x,l.y,2);return false;}
    }
    return l.y>-12;
  });
}
function updateParticles(dt){
  particles=particles.filter(function(p){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt;return p.life>0;});
}
function loseLife(now){
  lives--;combo=0;powerups=[];lasers=[];pendingGifts=[];fireHits=0;rallyBreaks=0;nextPowerAt=now+giftCooldown();Object.keys(effects).forEach(k=>effects[k]=0);speedFactorApplied=1;
  if(lives<=0){finishRun(false);return;}
  tone(230,.28,'sawtooth',.035,115);vibrate([25,40,25]);resetServe();message='LIFE LOST · '+lives+' LEFT';messageUntil=now+1100;
}
function finishRun(victory){
  state=victory?'victory':'gameOver';paused=true;saveHighScore();
  resultKicker.textContent=victory?'ALL 12 DAYS CLEARED':'RUN OVER';
  resultTitle.textContent=victory?'12 Days Complete!':'Game Over';
  resultScore.textContent=String(score);resultBest.textContent=String(highScore);
  resultMessage.textContent=victory?'You cleared all 12 Days of Christmas. Best combo: '+comboBest+'.':'You reached level '+(levelIndex+1)+' of '+LEVELS.length+'. Best combo: '+comboBest+'.';
  // Elflympics owns the results screen. Keep the final playfield visible during its review.
  const launch=new URLSearchParams(location.search);
  const managed=launch.get("elfManaged")==="1"&&launch.get("elfDemo")!=="1"&&window.parent!==window;
  if(managed){
    resultSheet.classList.remove('show');
    settingsSheet.classList.remove('show');
    howToSheet.classList.remove('show');
    window.parent.postMessage({type:"elflympics-finish",version:1,game:"block-breaker",attemptId:launch.get("elfAttempt"),score:Number(score)},location.origin);
  }else resultSheet.classList.add('show');

  if(victory){tone(660,.32,'sine',.05,1320);vibrate([20,40,20,40,35]);}else tone(200,.3,'sawtooth',.035,90);
}
function update(dt,now){
  updatePaddle(dt,now);syncSpeedEffects(now);
  if(state==='playing'){
    const kept=[];balls.forEach(function(b){if(updateBall(b,dt,now))kept.push(b);});balls=kept;
    if(!balls.length){loseLife(now);return;}
    updatePowerups(dt,now);updateLasers(dt,now);
  }else if(state==='ready'){
    balls.forEach(function(b){if(b.stuck){b.x=paddle.x+b.stuckOffset;b.y=paddle.y-b.r-3;}});
  }else if(state==='levelClear'&&now>=levelTransitionAt){
    nextLevel();
  }
  updateParticles(dt);
}

const ARENAS=[
  ['#07192e','#123e59','#3a9fa5','Aurora'],
  ['#10233e','#244e6e','#95cbea','Glacier'],
  ['#201935','#493052','#d48bb1','Twilight'],
  ['#102a30','#285758','#8dd9bc','Winter forest'],
  ['#192942','#355478','#a7d9fa','Moonlit peaks'],
  ['#271d3a','#4e406c','#c8a1ed','Frozen dusk'],
  ['#102539','#235c72','#87dedf','Ice cavern'],
  ['#19273d','#45436d','#f6b3a2','Polar sunrise'],
  ['#0c2431','#29605c','#a7efd0','Evergreen'],
  ['#151b38','#3b4170','#a5a9ff','Starfall'],
  ['#102239','#315d78','#a7e8ff','Crystal ridge'],
  ['#241a33','#584465','#f0c2a0','Christmas night']
];
function buildBackgroundCache(){
  const s=makeSurface(W,H),c=s.ctx,p=ARENAS[Math.min(levelIndex,ARENAS.length-1)],rand=seeded(90210+levelIndex*113);
  const sky=c.createLinearGradient(0,58,0,H);
  sky.addColorStop(0,p[0]);sky.addColorStop(.6,p[1]);sky.addColorStop(1,p[0]);
  c.fillStyle=sky;c.fillRect(0,0,W,H);
  // Soft aurora curtains, each generated once per level.
  for(let j=0;j<4;j++){
    c.save();c.globalAlpha=.08+j*.015;
    const g=c.createLinearGradient(0,90,0,370);
    g.addColorStop(0,'transparent');g.addColorStop(.45,p[2]);g.addColorStop(1,'transparent');
    c.fillStyle=g;c.beginPath();c.moveTo(-50,105+j*18);
    c.bezierCurveTo(65,205-j*9,245,-5+j*28,445,125+j*34);
    c.lineTo(445,220+j*26);c.bezierCurveTo(235,130+j*32,90,280+j*14,-50,210+j*25);c.closePath();c.fill();c.restore();
  }
  for(let i=0;i<105;i++){
    const x=rand()*W,y=60+rand()*470,r=.35+rand()*.8;
    c.globalAlpha=.15+rand()*.35;c.fillStyle='#d8f4ff';c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
  // Layered silhouettes stay below the Christmas picture and out of the way of the ball.
  for(let layer=0;layer<3;layer++){
    const base=470+layer*44;c.beginPath();c.moveTo(0,H);c.lineTo(0,base);
    for(let x=0;x<=W+50;x+=45){c.lineTo(x,base-20-rand()*(55-layer*10));c.lineTo(x+24,base-10-rand()*23);}
    c.lineTo(W,H);c.closePath();c.fillStyle=layer===0?'#1c4259':layer===1?'#122e43':'#0a2033';c.globalAlpha=.75;c.fill();
  }
  c.globalAlpha=1;
  if([2,3,8,11].includes(levelIndex)){
    for(let i=0;i<14;i++){
      const x=i*31-6+rand()*12,base=560+rand()*34,h=40+rand()*65;
      c.fillStyle='#091d2d';c.fillRect(x-2,base-h*.4,4,h*.45);
      for(let k=0;k<4;k++){const y=base-h+k*h*.17,w=h*(.13+k*.055);c.beginPath();c.moveTo(x,y);c.lineTo(x-w,y+h*.36);c.lineTo(x+w,y+h*.36);c.closePath();c.fill();c.strokeStyle='rgba(175,223,242,.20)';c.lineWidth=1.2;c.beginPath();c.moveTo(x-w*.76,y+h*.30);c.lineTo(x,y+h*.12);c.stroke();}
    }
  }else{
    for(let i=0;i<6;i++){
      const side=i%2===0?1:-1,x=side===1?0:W,y=420+rand()*130;
      c.fillStyle='rgba(126,202,234,.12)';c.beginPath();c.moveTo(x,y+72);c.lineTo(x+side*(8+rand()*13),y);c.lineTo(x+side*25,y+45);c.lineTo(x+side*36,y+72);c.closePath();c.fill();
    }
  }
  const veil=c.createLinearGradient(0,58,0,H);
  veil.addColorStop(0,'rgba(3,12,27,.23)');veil.addColorStop(.72,'rgba(4,15,27,.18)');veil.addColorStop(1,'rgba(3,12,24,.48)');c.fillStyle=veil;c.fillRect(0,58,W,H-58);
  // Icy rails mark the existing collision boundaries.
  for(const x of [0,W-5]){
    const rail=c.createLinearGradient(x,0,x+5,0);rail.addColorStop(0,'#316785');rail.addColorStop(.45,'#a5d9ef');rail.addColorStop(1,'#28516c');c.fillStyle=rail;c.fillRect(x,58,5,H-58);
  }
  c.fillStyle='rgba(171,223,246,.22)';c.fillRect(5,58,W-10,1);
  // Subtle frosted danger zone; no new obstacles.
  const floor=c.createLinearGradient(0,H-35,0,H);floor.addColorStop(0,'transparent');floor.addColorStop(1,'rgba(237,119,119,.15)');c.fillStyle=floor;c.fillRect(5,H-35,W-10,35);
  c.setLineDash([5,7]);c.strokeStyle='rgba(255,168,172,.28)';c.beginPath();c.moveTo(5,H-6);c.lineTo(W-5,H-6);c.stroke();c.setLineDash([]);
  return s.canvas;
}
function drawBackground(){
  if(!backgroundCache||backgroundLevel!==levelIndex){backgroundCache=buildBackgroundCache();backgroundLevel=levelIndex;}
  ctx.drawImage(backgroundCache,0,0,W,H);
}
function drawHud(now){
  const g=ctx.createLinearGradient(0,0,0,58);g.addColorStop(0,'#18415a');g.addColorStop(1,'#081c2d');ctx.fillStyle=g;ctx.fillRect(0,0,W,58);
  ctx.fillStyle='#9ad9f1';ctx.fillRect(0,57,W,1);
  const cards=[[8,115],[132,126],[267,115]];
  cards.forEach(([x,w])=>{
    roundRectPath(ctx,x,6,w,44,9);ctx.fillStyle='rgba(6,22,38,.72)';ctx.fill();ctx.strokeStyle='rgba(158,218,242,.29)';ctx.lineWidth=1;ctx.stroke();
    ctx.fillStyle='rgba(223,248,255,.10)';ctx.fillRect(x+8,7,w-16,1);
  });
  ctx.textBaseline='middle';ctx.textAlign='left';
  drawImg('star',15,17,21,21);
  ctx.font='800 8px Inter,sans-serif';ctx.fillStyle='#a8d8ed';ctx.fillText('SCORE',41,17);
  ctx.font='700 18px Fredoka,sans-serif';ctx.fillStyle='#fff';ctx.fillText(String(score),41,34);
  ctx.textAlign='center';ctx.font='800 8px Inter,sans-serif';ctx.fillStyle='#a8d8ed';ctx.fillText('LEVEL',W/2,16);
  ctx.font='700 17px Fredoka,sans-serif';ctx.fillStyle='#ffe0a0';ctx.fillText(String(Math.min(levelIndex+1,LEVELS.length))+' / '+LEVELS.length,W/2,32);
  const px=147,pw=96;roundRectPath(ctx,px,42,pw,3,1.5);ctx.fillStyle='#244155';ctx.fill();
  roundRectPath(ctx,px,42,pw*Math.min(1,(levelIndex+1)/LEVELS.length),3,1.5);ctx.fillStyle='#7be1e2';ctx.fill();
  ctx.font='800 8px Inter,sans-serif';ctx.fillStyle='#a8d8ed';ctx.fillText('LIVES',324,16);
  const shown=Math.min(lives,5);
  for(let i=0;i<shown;i++)drawSnowball(324+(i-(shown-1)/2)*16,33,6.5,1);
  if(lives>5){ctx.textAlign='right';ctx.font='700 9px Inter,sans-serif';ctx.fillStyle='#fff';ctx.fillText('+'+(lives-5),377,44);}
  ctx.textAlign='left';
  const active=[];
  if(now<effects.wide)active.push(['WIDE','#3b9864',effects.wide]);
  if(now<effects.slow)active.push(['SLOW','#587a9b',effects.slow]);
  if(now<effects.boost)active.push(['x2 SPEED','#a46b13',effects.boost]);
  if(now<effects.fire&&fireHits>0)active.push(['FIRE '+fireHits+' HITS','#b34c28',effects.fire]);
  if(now<effects.laser)active.push(['SNOW SHOT','#267aab',effects.laser]);
  if(now<effects.catch)active.push(['CATCH','#277e78',effects.catch]);
  let x=8;
  active.slice(0,4).forEach(function(a){
    ctx.font='800 8px Inter,sans-serif';const label=a[0]+' · '+Math.max(1,Math.ceil((a[2]-now)/1000))+'s',w=ctx.measureText(label).width+16;
    roundRectPath(ctx,x,62,w,15,6);ctx.fillStyle=a[1];ctx.fill();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.stroke();ctx.fillStyle='#fff';ctx.fillText(label,x+8,70);x+=w+4;
  });
}
const ICE_COLORS={
  blue:['#c4f0ff','#58b9ee','#21619e'],green:['#b8f5d1','#46c78d','#176b52'],
  red:['#ffd1d3','#ec5967','#96233e'],yellow:['#fff2b7','#f5c259','#a96b21'],
  orange:['#ffe0b4','#f99a46','#a94d22'],skin:['#fff4e2','#e7b99e','#9f716b'],
  pink:['#ffe1ee','#ef9bc8','#a04f8a'],white:['#ffffff','#c9e8f4','#6c9fb8'],
  black:['#7792ab','#3d526b','#17283e']
};
function getIceSprite(b){
  const cracked=b.kind==='armor'&&b.hp===1,key=[b.color,b.kind,cracked].join('|');
  if(iceSpriteCache.has(key))return iceSpriteCache.get(key);
  const pad=2,w=BRICK_W+pad*2,h=BRICK_H+pad*2,s=makeSurface(w,h),c=s.ctx,x=pad,y=pad,bw=BRICK_W,bh=BRICK_H;
  const p=ICE_COLORS[b.color]||ICE_COLORS.blue;
  c.fillStyle='rgba(0,8,20,.55)';roundRectPath(c,x+.6,y+1.4,bw,bh,2.5);c.fill();
  const g=c.createLinearGradient(x,y,x+bw*.25,y+bh);g.addColorStop(0,p[0]);g.addColorStop(.34,p[1]);g.addColorStop(1,p[2]);
  roundRectPath(c,x,y,bw,bh,2);c.fillStyle=g;c.fill();c.save();c.clip();
  c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.moveTo(x+1,y+1);c.lineTo(x+bw-1,y+1);c.lineTo(x+bw-4,y+3.5);c.lineTo(x+4,y+3.5);c.lineTo(x+1,y+bh-2);c.closePath();c.fill();
  c.fillStyle='rgba(3,22,48,.18)';c.beginPath();c.moveTo(x+bw-1,y+1);c.lineTo(x+bw-1,y+bh-1);c.lineTo(x+1,y+bh-1);c.lineTo(x+4,y+bh-3);c.lineTo(x+bw-3,y+bh-3);c.closePath();c.fill();
  c.strokeStyle='rgba(240,253,255,.38)';c.lineWidth=.55;c.beginPath();c.moveTo(x+4,y+bh-2);c.lineTo(x+9,y+3);c.lineTo(x+12,y+3);c.stroke();
  c.fillStyle='rgba(255,255,255,.73)';c.fillRect(x+2,y+1,bw-6,.7);
  // Preserve the original image colors; use a tiny distinct mark for special ice.
  if(b.kind==='armor'){
    c.strokeStyle='rgba(255,255,255,.80)';c.lineWidth=.75;roundRectPath(c,x+1.8,y+1.8,bw-3.6,bh-3.6,1.4);c.stroke();
  }
  if(cracked){
    c.strokeStyle='#163c57';c.lineWidth=1.15;c.beginPath();c.moveTo(x+bw*.53,y);c.lineTo(x+bw*.38,y+4);c.lineTo(x+bw*.65,y+6);c.lineTo(x+bw*.45,y+bh);c.moveTo(x+bw*.65,y+6);c.lineTo(x+bw,y+4);c.stroke();
    c.strokeStyle='#f1fcff';c.lineWidth=.5;c.beginPath();c.moveTo(x+bw*.53+.7,y);c.lineTo(x+bw*.38+.7,y+4);c.lineTo(x+bw*.65+.7,y+6);c.lineTo(x+bw*.45+.7,y+bh);c.stroke();
  }else if(b.kind==='solid'){
    c.fillStyle='rgba(9,18,34,.36)';c.fillRect(x,y,bw,bh);
    c.strokeStyle='#cfdeed';c.lineWidth=.9;c.beginPath();c.arc(x+bw/2,y+4,1.7,Math.PI,0);c.stroke();c.fillStyle='#cfdeed';c.fillRect(x+bw/2-2.5,y+4,5,3.5);
  }else if(b.kind==='explosive'||b.kind==='power'){
    c.fillStyle=b.kind==='explosive'?'#782c3b':'#174c61';c.beginPath();c.arc(x+bw/2,y+bh/2,3.5,0,Math.PI*2);c.fill();
    c.strokeStyle=b.kind==='explosive'?'#ffe0a2':'#d9ffff';c.lineWidth=.85;c.beginPath();c.moveTo(x+bw/2-2,y+bh/2);c.lineTo(x+bw/2+2,y+bh/2);c.moveTo(x+bw/2,y+bh/2-2);c.lineTo(x+bw/2,y+bh/2+2);if(b.kind==='explosive'){c.moveTo(x+bw/2-1.5,y+bh/2-1.5);c.lineTo(x+bw/2+1.5,y+bh/2+1.5);}c.stroke();
  }
  c.restore();c.strokeStyle='rgba(227,248,255,.55)';c.lineWidth=.65;roundRectPath(c,x+.35,y+.35,bw-.7,bh-.7,2);c.stroke();
  const sprite={canvas:s.canvas,w,h,pad};iceSpriteCache.set(key,sprite);return sprite;
}
function drawIceSlab(b){
  const sprite=getIceSprite(b);
  ctx.drawImage(sprite.canvas,b.x-sprite.pad,b.y-sprite.pad,sprite.w,sprite.h);
}
function drawBricks(){
  for(let i=0;i<bricks.length;i++){
    const b=bricks[i];if(b.alive)drawIceSlab(b);
  }
}
function drawPaddle(now){
  const pw=currentPaddleWidth(now),x=paddle.x-pw/2,y=paddle.y,h=paddle.height;
  ctx.save();
  ctx.shadowColor='rgba(91,207,244,.42)';ctx.shadowBlur=9;ctx.shadowOffsetY=2;
  roundRectPath(ctx,x,y,pw,h,7);const g=ctx.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,'#ffb1ad');g.addColorStop(.23,'#e84d55');g.addColorStop(.67,'#b5223d');g.addColorStop(1,'#73152e');ctx.fillStyle=g;ctx.fill();
  ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#f1c17b';ctx.lineWidth=1.5;ctx.stroke();
  ctx.save();roundRectPath(ctx,x+1,y+1,pw-2,h-2,6);ctx.clip();
  ctx.fillStyle='#edfdff';ctx.fillRect(x,y,pw,3.5);
  ctx.fillStyle='#b6e9f8';ctx.fillRect(x,y+3,pw,1);
  ctx.fillStyle='rgba(255,243,223,.9)';
  for(let i=8;i<pw-5;i+=17){ctx.beginPath();ctx.moveTo(x+i,y+6);ctx.lineTo(x+i+4,y+6);ctx.lineTo(x+i-1,y+h-3);ctx.lineTo(x+i-5,y+h-3);ctx.closePath();ctx.fill();}
  ctx.restore();
  ctx.strokeStyle='#ffda91';ctx.lineWidth=1.6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+8,y+h-1);ctx.lineTo(x+pw-8,y+h-1);ctx.stroke();
  if(now<effects.catch){ctx.strokeStyle='#76ffe1';ctx.lineWidth=2;roundRectPath(ctx,x-1,y-1,pw+2,h+2,8);ctx.stroke();}
  if(now<effects.laser){
    ctx.shadowColor='#c6f5ff';ctx.shadowBlur=7;drawSnowShot(x+10,y-5,4.2);drawSnowShot(x+pw-10,y-5,4.2);
  }
  ctx.restore();
}
function drawBalls(now){
  balls.forEach(function(b){
    if((now<effects.boost||now<effects.fire)&&!b.stuck){
      b.trail.slice().reverse().forEach(function(t,i){
        ctx.globalAlpha=(i+1)/b.trail.length*.12;
        ctx.fillStyle=now<effects.fire?'#ffd0a3':'#dff5ff';
        ctx.beginPath();ctx.arc(t.x,t.y,b.r*(.32+i*.05),0,Math.PI*2);ctx.fill();
      });
      ctx.globalAlpha=1;
    }
    if(now<effects.fire){
      ctx.save();ctx.shadowColor='#ff9a4b';ctx.shadowBlur=14;drawSnowball(b.x,b.y,b.r,1);ctx.restore();
      ctx.strokeStyle='#ffc06c';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(b.x,b.y,b.r+1.2,0,Math.PI*2);ctx.stroke();
    }else{
      drawSnowball(b.x,b.y,b.r,1);
    }
  });
}
const PICKUP_STYLE={multi:['#2365b5','×3'],wide:['#238655','↔'],slow:['#486d9d','−'],boost:['#b68216','×2'],life:['#b62d4b','+'],fire:['#c24d1e','F'],laser:['#237fbc','S'],catch:['#237f78','C']};
function drawPowerIcon(p){
  const def=POWER[p.type],s=p.size,style=PICKUP_STYLE[p.type]||PICKUP_STYLE.multi,asset=img[def.pickup];
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(reducedMotion?0:Math.sin(p.spin)*.09);
  ctx.shadowColor=style[0];ctx.shadowBlur=9;ctx.fillStyle=style[0];roundRectPath(ctx,-s/2,-s/2,s,s,7);ctx.fill();
  ctx.shadowBlur=0;ctx.strokeStyle='#d9f4ff';ctx.lineWidth=1.2;ctx.stroke();
  if(asset&&asset.complete&&asset.naturalWidth)ctx.drawImage(asset,-s*.40,-s*.43,s*.80,s*.80);
  ctx.fillStyle='rgba(7,20,38,.94)';roundRectPath(ctx,-s*.37,s*.08,s*.74,s*.34,4);ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.font='700 11px Fredoka,sans-serif';ctx.fillText(style[1],0,s*.25);
  ctx.restore();
}
function drawPowerups(){powerups.forEach(drawPowerIcon);}
function drawLasers(){lasers.forEach(function(l){drawSnowShot(l.x,l.y,l.r||4.3);});}
function drawParticles(){
  ctx.save();
  particles.forEach(function(p){
    const t=clamp(p.life/p.max,0,1),r=p.size*.36;
    ctx.globalAlpha=t;ctx.translate(p.x,p.y);ctx.rotate((p.vx+p.vy)*.013+(1-t)*2);
    ctx.fillStyle='#bcecff';ctx.beginPath();ctx.moveTo(-r,-r*.2);ctx.lineTo(r*.3,-r);ctx.lineTo(r,r*.6);ctx.lineTo(-r*.4,r);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#f1fdff';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(-r,-r*.2);ctx.lineTo(r*.3,-r);ctx.lineTo(r,r*.6);ctx.stroke();
    ctx.setTransform(2,0,0,2,0,0);
  });
  ctx.restore();
}
function drawBursts(now){
  for(let i=visualBursts.length-1;i>=0;i--){
    const b=visualBursts[i],t=(now-b.at)/390;if(t>=1){visualBursts.splice(i,1);continue;}if(reducedMotion)continue;
    ctx.save();ctx.globalAlpha=(1-t)*.72;ctx.strokeStyle='#ffdda6';ctx.lineWidth=2.6*(1-t)+.5;ctx.beginPath();ctx.arc(b.x,b.y,6+(POWER_BALANCE.blastRadius-6)*t,0,Math.PI*2);ctx.stroke();
    ctx.globalAlpha=(1-t)*.22;ctx.fillStyle='#ffe4b2';ctx.beginPath();ctx.arc(b.x,b.y,10+34*t,0,Math.PI*2);ctx.fill();ctx.restore();
  }
}
function drawOverlayText(now){
  if(combo>=3&&state==='playing'){
    ctx.textAlign='center';ctx.fillStyle='rgba(255,216,106,.92)';ctx.font='700 13px Fredoka, sans-serif';ctx.fillText('COMBO x'+combo,W/2,334);ctx.textAlign='left';
  }
  if(state==='levelClear'&&now<levelTransitionAt){
    const t=clamp(1-(levelTransitionAt-now)/1300,0,1);ctx.save();ctx.globalAlpha=reducedMotion?1:Math.min(1,t*7);ctx.textAlign='center';
    roundRectPath(ctx,45,338,W-90,78,14);ctx.fillStyle='#09283d';ctx.fill();ctx.strokeStyle='#b7ecf9';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#ffe1a0';ctx.font='700 23px Fredoka,sans-serif';ctx.fillText('LEVEL CLEAR!',W/2,365);ctx.fillStyle='#e3f7ff';ctx.font='600 12px Fredoka,sans-serif';ctx.fillText('DAY '+(levelIndex+1)+' COMPLETE',W/2,391);
    if(!reducedMotion){for(let i=0;i<14;i++){const a=i*Math.PI*2/14,r=40+t*110;ctx.globalAlpha=(1-t)*.8;ctx.fillStyle=i%2?'#d9f7ff':'#ffe1a0';ctx.beginPath();ctx.arc(W/2+Math.cos(a)*r,377+Math.sin(a)*r,2,0,Math.PI*2);ctx.fill();}}ctx.restore();return;
  }
  if(message&&now<messageUntil){
    ctx.textAlign='center';ctx.font='700 17px Fredoka, sans-serif';
    const tw=Math.min(W-44,ctx.measureText(message).width+30);roundRectPath(ctx,(W-tw)/2,355,tw,42,14);ctx.fillStyle='rgba(7,14,18,.84)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.16)';ctx.stroke();ctx.fillStyle='#fff';ctx.fillText(message,W/2,376);ctx.textAlign='left';
  }
  if(state==='ready'&&!message){
    ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,.88)';ctx.font='700 14px Fredoka, sans-serif';ctx.fillText('TAP / SPACE TO LAUNCH',W/2,376);ctx.textAlign='left';
  }
}
function render(now){
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,W,H);ctx.imageSmoothingEnabled=true;
  drawBackground();drawHud(now);drawBricks();drawLasers();drawParticles();drawBursts(now);drawPowerups();drawPaddle(now);drawBalls(now);drawOverlayText(now);
}
function loop(now){
  const raw=(now-lastTime)/1000;lastTime=now;const dt=clamp(raw,0,.033);
  if(!paused)update(dt,now);render(paused&&pausedAt?pausedAt:now);requestAnimationFrame(loop);
}

function canvasPos(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
function movePaddleTo(x,now){
  const pw=currentPaddleWidth(now);paddle.x=clamp(x,pw/2+7,W-pw/2-7);
  balls.forEach(function(b){if(b.stuck){b.x=clamp(paddle.x+b.stuckOffset,10,W-10);b.y=paddle.y-b.r-3;}});
}
// Relative drag: each new contact starts from the paddle's existing position.
let lastPointerX=null;
function endPaddleDrag(e){
  if(e.pointerId===pointerId){pointerId=null;lastPointerX=null;}
}
canvas.addEventListener('pointerdown',function(e){
  if(pointerId!==null||e.button!==0||paused)return;
  e.preventDefault();ensureAudio();pointerId=e.pointerId;lastPointerX=canvasPos(e).x;
  try{canvas.setPointerCapture(e.pointerId);}catch(_){}
  if(state==='ready'||balls.some(function(b){return b.stuck;}))launchStuck();
});
canvas.addEventListener('pointermove',function(e){
  if(e.pointerId!==pointerId||lastPointerX===null)return;
  const x=canvasPos(e).x,dx=x-lastPointerX;lastPointerX=x;
  if(!paused&&Number.isFinite(dx))movePaddleTo(paddle.x+dx,performance.now());
});
canvas.addEventListener('pointerup',endPaddleDrag);
canvas.addEventListener('pointercancel',endPaddleDrag);
canvas.addEventListener('lostpointercapture',endPaddleDrag);
document.addEventListener('keydown',function(e){
  if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){keyLeft=true;e.preventDefault();}
  if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){keyRight=true;e.preventDefault();}
  if(e.code==='Space'){ensureAudio();if(!paused&&(state==='ready'||balls.some(function(b){return b.stuck;})))launchStuck();e.preventDefault();}
  if(e.key==='Escape'){if(howToSheet.classList.contains('show'))closeHowTo();else if(settingsSheet.classList.contains('show'))closeSettings();else if(state!=='victory'&&state!=='gameOver'&&!resultSheet.classList.contains('show'))openSettings();}
});
document.addEventListener('keyup',function(e){if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A')keyLeft=false;if(e.key==='ArrowRight'||e.key==='d'||e.key==='D')keyRight=false;});

function shiftTimers(delta){
  Object.keys(effects).forEach(function(k){if(effects[k]>0)effects[k]+=delta;});
  if(nextPowerAt>0)nextPowerAt+=delta;if(lastLaserShot>0)lastLaserShot+=delta;
  if(levelTransitionAt>0)levelTransitionAt+=delta;if(messageUntil!==Infinity&&messageUntil>0)messageUntil+=delta;
}
function setPaused(v){
  const now=performance.now();
  if(v&&!paused){paused=true;pausedAt=now;}
  else if(!v&&paused){if(pausedAt)shiftTimers(now-pausedAt);paused=false;pausedAt=0;lastTime=now;}
}
function openSettings(){setPaused(true);settingsHighScore.textContent=String(highScore);settingsSheet.classList.add('show');}
function closeSettings(){settingsSheet.classList.remove('show');if(!howToSheet.classList.contains('show')&&!resultSheet.classList.contains('show'))setPaused(false);}
function openHowTo(){settingsSheet.classList.remove('show');setPaused(true);howToSheet.classList.add('show');}
function closeHowTo(){howToSheet.classList.remove('show');if(!settingsSheet.classList.contains('show')&&!resultSheet.classList.contains('show'))setPaused(false);}
function updateSoundUi(){
  soundState.textContent=sound?'On':'Off';soundIcon.src='../assets/gamebox/kenney/icons/Game Icons/White/2x/'+(sound?'audioOn.png':'audioOff.png');
  soundCheck.src='../assets/gamebox/kenney/ui/UI Pack/'+(sound?'Green/Double/check_square_color_checkmark.png':'Grey/Double/check_square_grey.png');
}
document.getElementById('menuButton').addEventListener('click',openSettings);
document.getElementById('closeSettings').addEventListener('click',closeSettings);
document.getElementById('resumeButton').addEventListener('click',closeSettings);
document.getElementById('howToButton').addEventListener('click',openHowTo);
document.getElementById('closeHowTo').addEventListener('click',closeHowTo);
document.getElementById('startGameButton').addEventListener('click',function(){ensureAudio();closeHowTo();});
document.getElementById('soundButton').addEventListener('click',function(){sound=!sound;ensureAudio();updateSoundUi();});
document.getElementById('restartRunButton').addEventListener('click',function(){settingsSheet.classList.remove('show');resultSheet.classList.remove('show');newRun();setPaused(false);});
document.getElementById('playAgainButton').addEventListener('click',function(){resultSheet.classList.remove('show');newRun();setPaused(false);});
settingsSheet.addEventListener('click',function(e){if(e.target===settingsSheet)closeSettings();});
howToSheet.addEventListener('click',function(e){if(e.target===howToSheet)closeHowTo();});
document.addEventListener('visibilitychange',function(){if(document.hidden&&state!=='victory'&&state!=='gameOver'&&!resultSheet.classList.contains('show'))openSettings();});

settingsHighScore.textContent=String(highScore);updateSoundUi();
newRun();paused=true;pausedAt=performance.now();lastTime=performance.now();requestAnimationFrame(loop);
loadAssets().then(function(){assetsReady=true;}).catch(function(){assetsReady=false;});
if(window.ElfDemo)window.ElfDemo.run(async d=>{await d.click("#startGameButton");await d.wait(180);const pt=(x)=>d.at(x,paddle.y,W,H,canvas);await d.say("Tap anywhere on the playfield to launch your snowball.",pt(paddle.x));await d.press(canvas,100,pt(paddle.x));await d.wait(300);await d.say("Swipe left anywhere to move the paddle left.",pt(paddle.x));let x=paddle.x;await d.gesture(canvas,pt(x),pt(x-75),350);if(paddle.x>=x)throw Error("Paddle left not demonstrated");await d.say("Lift your finger and swipe right anywhere to move right.",pt(paddle.x));x=paddle.x;await d.gesture(canvas,pt(x),pt(x+100),350);if(paddle.x<=x)throw Error("Paddle right not demonstrated");await d.say("Follow the falling ball to bounce it back into the ice.",pt(paddle.x));for(let i=0;i<55;i++){const b=balls.find(b=>!b.stuck&&b.vy>0);if(b){movePaddleTo(b.x,performance.now());d.contact(pt(b.x),true)}else if(balls.some(b=>b.stuck))launchStuck();await d.wait(100)}d.clearCue();await d.say("Break all the ice without losing your snowballs.");});
})();