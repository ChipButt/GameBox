(()=>{
'use strict';

const canvas=document.getElementById('gameCanvas');
const ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;

const W=336,H=480,TILE=16;
const launch=new URLSearchParams(location.search);
const managed=launch.get('elfManaged')==='1'&&window.parent!==window;
const demo=launch.get('elfDemo')==='1';
const official=launch.get('elfMode')==='official'||launch.get('elfMode')==='preview';
if(managed)document.body.classList.add('elf-managed');
const FIRST_PREP=30,BETWEEN_PREP=20;
const timeHud=document.getElementById('timeHud'),countdownCard=document.getElementById('countdownCard'),countdownLabel=document.getElementById('countdownLabel'),countdownFill=document.getElementById('countdownFill');
const DIFFICULTIES=Object.freeze({easy:{hp:.8,speed:.92,multiplier:.8},medium:{hp:1,speed:1,multiplier:1},hard:{hp:1.3,speed:1.12,multiplier:1.3}});
const difficulty=Object.hasOwn(DIFFICULTIES,launch.get('difficulty'))?launch.get('difficulty'):'medium';
const challenge=DIFFICULTIES[difficulty];
const adjustedScore=base=>Math.round(base*challenge.multiplier);
const PATH_WIDTH=32;

const waveHud=document.getElementById('waveHud');
const moneyHud=document.getElementById('moneyHud');
const livesHud=document.getElementById('livesHud');
const scoreHud=document.getElementById('scoreHud');
const bestStart=document.getElementById('bestStart');
const waveBanner=document.getElementById('waveBanner');
const levelLabel=document.getElementById('levelLabel');
const levelName=document.getElementById('levelName');
const startWaveButton=document.getElementById('startWaveButton');
const towerChoices=[...document.querySelectorAll('.towerChoice')];
const buildHint=document.getElementById('buildHint');
const towerPanel=document.getElementById('towerPanel');
const towerPanelName=document.getElementById('towerPanelName');
const towerPanelStats=document.getElementById('towerPanelStats');
const upgradeButton=document.getElementById('upgradeButton');
const upgradeCostEl=document.getElementById('upgradeCost');
const sellButton=document.getElementById('sellButton');
const sellValueEl=document.getElementById('sellValue');
const startOverlay=document.getElementById('startOverlay');
const gameOverOverlay=document.getElementById('gameOverOverlay');
const playButton=document.getElementById('playButton');
const introHowButton=document.getElementById('introHowButton');
const finalScoreEl=document.getElementById('finalScore');
const finalBreakdown=document.getElementById('finalBreakdown');
const recordText=document.getElementById('recordText');
const resultEyebrow=document.getElementById('resultEyebrow');
const resultTitle=document.getElementById('resultTitle');
const againButton=document.getElementById('againButton');
const pauseButton=document.getElementById('pauseButton');
const pauseSheet=document.getElementById('pauseSheet');
const closePause=document.getElementById('closePause');
const pauseHowButton=document.getElementById('pauseHowButton');
const soundButton=document.getElementById('soundButton');
const howSheet=document.getElementById('howSheet');
const closeHow=document.getElementById('closeHow');
const closeHowButton=document.getElementById('closeHowButton');

const P82='assets/vendor/admurin/pack82/Monster%20Pack%2082%20(Event)/Snowmen/';
const P85='assets/vendor/admurin/pack85/Monster%20Pack%2085%20(Event%203)/Spritesheets/';
const RABBIT='assets/vendor/admurin/rabbits/Monster%20Pack%20(Free)/Spritesheets/Updated%20Rabbit%20Horned/';
const WINTER='assets/vendor/gherwit/winter/Winter-Download/Winter-tiles.png';

const ASSETS={
  winter:WINTER,
  giftRed:'../assets/gamebox/kenney/2d/Platformer%20Assets%20Holiday/present_small_red.png',
  giftGreen:'../assets/gamebox/kenney/2d/Platformer%20Assets%20Holiday/present_small_green.png',
  giftBlue:'../assets/gamebox/kenney/2d/Platformer%20Assets%20Holiday/present_small_lightBlue.png',
  snowA:P82+'Christmas_Snowman_A_Idle.png',
  snowC:P82+'Christmas_Snowman_C_Idle.png',
  snowD:P82+'Christmas_Snowman_D_Idle.png',
  snowE:P82+'Christmas_Snowman_E_Idle.png',
  snowF:P82+'Christmas_Snowman_F_Idle.png',
  snowG:P82+'Christmas_Snowman_G_Idle.png',
  ginger:P85+'Gingerbread/Christmas_Gingerbread_Move.png',
  slime:P85+'Slime/Christmas_Slime_Move.png',
  devil:P85+'Devil/Christmas_Devil_Move.png',
  rabbit:RABBIT+'Rabbit_Horned_Move.png'
};

// Exact labels/coordinates exported by the Workshop Watch Asset Organiser.
// pathFloor supplies the normal 9-slice. snowFloor supplies inverse/inside corners.
const GHERWIT={
  snowGround:{col:12,row:1},
  snowDetailSmall:{col:1,row:1},
  snowDetailLarge:{col:0,row:1},
  pathFloor:{
    top_left_corner:{col:6,row:0},top_edge:{col:7,row:0},top_right_corner:{col:8,row:0},
    left_edge:{col:6,row:1},centre:{col:7,row:1},right_edge:{col:8,row:1},
    bottom_left_corner:{col:6,row:2},bottom_edge:{col:7,row:2},bottom_right_corner:{col:8,row:2}
  },
  snowFloor:{
    top_left_corner:{col:9,row:0},top_edge:{col:7,row:2},top_right_corner:{col:10,row:0},
    left_edge:{col:8,row:1},centre:{col:12,row:1},right_edge:{col:6,row:1},
    bottom_left_corner:{col:9,row:1},bottom_edge:{col:7,row:0},bottom_right_corner:{col:10,row:1}
  },
  tree:{
    tiles:[
      {col:9,row:6,x:0,y:0},{col:10,row:6,x:1,y:0},{col:11,row:6,x:2,y:0},
      {col:9,row:7,x:0,y:1},{col:10,row:7,x:1,y:1},{col:11,row:7,x:2,y:1},
      {col:9,row:8,x:0,y:2},{col:10,row:8,x:1,y:2},{col:11,row:8,x:2,y:2}
    ]
  },
  workshopGate:{
    tiles:[
      {col:6,row:0,x:0,y:0},{col:7,row:0,x:1,y:0},{col:8,row:0,x:2,y:0},
      {col:3,row:5,x:0,y:1},{col:1,row:5,x:1,y:1},{col:5,row:5,x:2,y:1}
    ]
  }
};

const TOWERS={
  snowA:{name:'SNOWBALLER',asset:'snowA',cost:65,range:88,damage:10,rate:.55,shotSpeed:240,kind:'snow',slow:0,splash:0},
  // DOUBLE TOSS deliberately uses the former green-hat Cheer snowman artwork.
  snowB:{name:'DOUBLE TOSS',asset:'snowG',cost:90,range:88,damage:8,rate:.62,shotSpeed:255,kind:'double',slow:0,splash:0,shots:2},
  snowC:{name:'RAPID SNOW',asset:'snowC',cost:95,range:82,damage:6,rate:.25,shotSpeed:275,kind:'rapid',slow:0,splash:0},
  snowD:{name:'FROST THROW',asset:'snowD',cost:110,range:98,damage:8,rate:.72,shotSpeed:230,kind:'frost',slow:.42,splash:0},
  snowE:{name:'HEAVY SNOW',asset:'snowE',cost:145,range:112,damage:30,rate:1.22,shotSpeed:190,kind:'heavy',slow:0,splash:30},
  snowF:{name:'LONG SHOT',asset:'snowF',cost:130,range:142,damage:22,rate:1.02,shotSpeed:340,kind:'long',slow:0,splash:0}
};

const ENEMIES={
  ginger:{asset:'ginger',hp:50,speed:39,reward:7,leak:1,draw:128},
  slime:{asset:'slime',hp:34,speed:62,reward:6,leak:1,draw:128},
  rabbit:{asset:'rabbit',hp:26,speed:78,reward:7,leak:1,draw:144},
  devil:{asset:'devil',hp:135,speed:32,reward:13,leak:1,draw:136},
  boss:{asset:'devil',hp:520,speed:24,reward:45,leak:2,draw:190,boss:true}
};

const TOTAL_LEVELS=3;
const WAVES_PER_LEVEL=3;

// Twelve fixed orthogonal tracks. Each stage changes the route instead of exposing a
// player-facing left/right route toggle.
const LEVELS=[
  {name:'FROST GATE',pressure:1.00,route:[[168,472],[168,424],[88,424],[88,344],[248,344],[248,264],[120,264],[120,184],[216,184],[216,120],[168,120],[168,72]]},
  {name:'CANDY CANE',pressure:1.02,route:[[168,472],[280,472],[280,360],[216,360],[216,232],[72,232],[72,120],[168,120],[168,72]]},
  {name:'ICICLE RUN',pressure:1.04,route:[[168,472],[56,472],[56,392],[136,392],[136,296],[296,296],[296,184],[200,184],[200,104],[168,104],[168,72]]},
  {name:'TINSEL STEPS',pressure:1.06,route:[[168,472],[104,472],[104,424],[232,424],[232,376],[120,376],[120,328],[248,328],[248,280],[136,280],[136,232],[216,232],[216,184],[152,184],[152,136],[168,136],[168,72]]},
  {name:'NORTH LOOP',pressure:1.08,route:[[168,472],[40,472],[40,104],[120,104],[120,376],[280,376],[280,152],[200,152],[200,312],[152,312],[152,120],[168,120],[168,72]]},
  {name:'SLEIGH SPIRAL',pressure:1.10,route:[[168,472],[296,472],[296,88],[56,88],[56,408],[248,408],[248,152],[104,152],[104,344],[200,344],[200,216],[152,216],[152,120],[168,120],[168,72]]},
  {name:'HOLLY HOURGLASS',pressure:1.12,route:[[168,472],[56,472],[56,424],[280,424],[280,360],[88,360],[88,296],[248,296],[248,232],[120,232],[120,168],[216,168],[216,104],[168,104],[168,72]]},
  {name:'POLAR DETOUR',pressure:1.14,route:[[168,472],[168,424],[296,424],[296,264],[200,264],[200,344],[72,344],[72,184],[136,184],[136,104],[168,104],[168,72]]},
  {name:'MISTLETOE BOXES',pressure:1.16,route:[[168,472],[72,472],[72,392],[264,392],[264,136],[104,136],[104,312],[216,312],[216,200],[152,200],[152,104],[168,104],[168,72]]},
  {name:'BLIZZARD SERPENT',pressure:1.18,route:[[168,472],[296,472],[296,408],[40,408],[40,344],[280,344],[280,280],[56,280],[56,216],[264,216],[264,152],[88,152],[88,104],[168,104],[168,72]]},
  {name:'ELF PASS',pressure:1.20,route:[[168,472],[120,472],[120,408],[216,408],[216,344],[136,344],[136,280],[200,280],[200,216],[152,216],[152,152],[184,152],[184,104],[168,104],[168,72]]},
  {name:'WORKSHOP GAUNTLET',pressure:1.24,route:[[168,472],[40,472],[40,424],[296,424],[296,376],[56,376],[56,328],[280,328],[280,280],[72,280],[72,232],[264,232],[264,184],[88,184],[88,136],[248,136],[248,104],[168,104],[168,72]]}
]

const images={};
let terrainArtCache=null;
let routeOrder=[0,1,2],elapsed=0,wavesCleared=0,defeated=0,started=false;
let prepRemaining=FIRST_PREP,prepDuration=FIRST_PREP,courseVariant=0;
let terrainMaskCache={level:0,mask:null};
let money=190,lives=10,score=0,level=1,wave=1,levelsCleared=0,perfectWaves=0,trackEfficiency=0;
let waveActive=false,paused=false,gameEnded=false,soundOn=true;
let buildType=null,selectedTower=-1;
let enemies=[],towers=[],projectiles=[],particles=[],spawnQueue=[];
let spawnClock=0,leaksThisWave=0,last=0,raf=0,bannerTimer=0,audioCtx=null,howFromPause=false,animClock=0;
let objectiveHit=0;
let pointer={x:-99,y:-99,inside:false};
let dragBuild=null;

const BEST_KEY='elflympics.workshopWatch.event.v5.best';
let best=Number(localStorage.getItem(BEST_KEY)||0)||0;
bestStart.textContent=pad(best,4);

function pad(v,n=4){return String(Math.max(0,Math.floor(v))).padStart(n,'0')}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function pointDist(x1,y1,x2,y2){return Math.hypot(x1-x2,y1-y2)}
// Official competitors share a deterministic course for the event date; practice cycles
// through the same tested route pool without consuming an official attempt.
// Reserved official maps never appear in practice. Everyone sees the same
// official route sequence and enemy pattern for the event date.
const PRACTICE_ROUTES=[0,2,3,4,5,7,9,10,11],OFFICIAL_ROUTES=[1,6,8];
function courseOrder(){
  if(demo){courseVariant=0;return [0,2,3]}
  const pool=official?OFFICIAL_ROUTES:PRACTICE_ROUTES;
  let start=0;
  if(official){
    const day=launch.get('elfRaceDate')||'2026-12-08';
    start=[...day].reduce((v,c)=>(v*31+c.charCodeAt(0))>>>0,0)%pool.length;
    courseVariant=2;
  }else{
    const key='elflympics.workshopWatch.lastRoute.v5';
    try{const old=Number(localStorage.getItem(key)??-1);start=(Number.isInteger(old)&&old>=0?old+1:0)%pool.length;localStorage.setItem(key,String(start))}
    catch{start=Math.floor(Math.random()*pool.length)}
    courseVariant=start%2;
  }
  return [0,1,2].map(i=>pool[(start+i)%pool.length]);
}
function currentLevel(){return LEVELS[routeOrder[level-1]]}
function levelStartMoney(n){return 190+(n-1)*7}
function towerCost(type){
  const base=TOWERS[type].cost;
  const scaled=base*(1+(level-1)*.08);
  return Math.ceil(scaled/5)*5;
}
function levelWaveGroups(levelNo,waveNo){
  const l=levelNo,v=courseVariant;
  // Three wave recipes. Official variant 2 has a distinct composition;
  // practice alternates variants 0 and 1, at comparable total enemy counts.
  if(waveNo===1)return [['ginger',8+l*2-v],['slime',1+v+Math.floor(l/2)]];
  if(waveNo===2)return [['slime',7+l-v],['rabbit',3+Math.ceil(l*.75)+v]];
  return [['ginger',7+l-v],['rabbit',5+l+v],['devil',1+Math.ceil(l/3)],...(l===TOTAL_LEVELS?[['boss',1]]:[])];
}

function loadAssets(){
  const entries=Object.entries(ASSETS);
  Promise.all(entries.map(([key,url])=>new Promise((resolve,reject)=>{
    const im=new Image();
    im.decoding='async';
    im.onload=()=>{images[key]=im;resolve()};
    im.onerror=reject;
    im.src=url;
  }))).then(()=>{
    terrainArtCache=null;
    playButton.disabled=false;
    playButton.textContent='DEFEND THE WORKSHOP';
    draw();
  }).catch(err=>{
    console.error('Workshop Watch asset load failed',err);
    playButton.disabled=false;
    playButton.textContent='RETRY / PLAY';
    showBanner('ASSET LOAD ERROR');
  });
}

function tone(kind){
  if(!soundOn)return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    const spec={
      build:[520,.05],shot:[780,.025],heavy:[180,.06],hit:[260,.02],
      wave:[650,.08],leak:[115,.12],win:[900,.16],sell:[330,.045],upgrade:[720,.07]
    }[kind]||[440,.04];
    o.frequency.value=spec[0];
    o.type=kind==='leak'?'sawtooth':'square';
    g.gain.setValueAtTime(.032,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+spec[1]);
    o.connect(g).connect(audioCtx.destination);
    o.start();o.stop(audioCtx.currentTime+spec[1]);
  }catch{}
}

function showBanner(textValue){
  waveBanner.textContent=textValue;
  waveBanner.classList.add('show');
  bannerTimer=1.35;
}

function buildPathData(points){
  const segments=[];let total=0;
  for(let i=0;i<points.length-1;i++){
    const a=points[i],b=points[i+1];
    const dx=b[0]-a[0],dy=b[1]-a[1];
    const len=Math.hypot(dx,dy);
    let row=0;
    if(Math.abs(dx)>Math.abs(dy))row=dx>0?2:1;
    else row=dy>0?0:3;
    segments.push({a,b,dx,dy,len,start:total,row});
    total+=len;
  }
  return {points,segments,total};
}
const pathData=LEVELS.map(entry=>buildPathData(entry.route));

function pathPosition(path,travel){
  if(travel<=0){
    const s=path.segments[0];
    return{x:path.points[0][0],y:path.points[0][1],progress:0,row:s.row};
  }
  if(travel>=path.total){
    const p=path.points[path.points.length-1];
    const s=path.segments[path.segments.length-1];
    return{x:p[0],y:p[1],progress:1,row:s.row};
  }
  for(const seg of path.segments){
    if(travel<=seg.start+seg.len){
      const t=(travel-seg.start)/seg.len;
      return{
        x:seg.a[0]+seg.dx*t,
        y:seg.a[1]+seg.dy*t,
        progress:travel/path.total,
        row:seg.row
      };
    }
  }
  return{x:168,y:64,progress:1,row:3};
}

function distanceToSegment(px,py,a,b){
  const vx=b[0]-a[0],vy=b[1]-a[1];
  const wx=px-a[0],wy=py-a[1];
  const len2=vx*vx+vy*vy;
  const t=len2?clamp((wx*vx+wy*vy)/len2,0,1):0;
  return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t));
}

function distanceToActivePath(x,y){
  let best=Infinity;
  const pts=currentLevel().route;
  for(let i=0;i<pts.length-1;i++)best=Math.min(best,distanceToSegment(x,y,pts[i],pts[i+1]));
  return best;
}

function routeGridIndex(v){
  return Math.round((v-TILE/2)/TILE);
}

function activeRouteGrid(){
  return currentLevel().route.map(([x,y])=>[routeGridIndex(x),routeGridIndex(y)]);
}

function activeTerrainMask(){
  if(terrainMaskCache.level===level&&terrainMaskCache.mask)return terrainMaskCache.mask;
  const cols=W/TILE,rows=H/TILE;
  const mask=Array.from({length:rows},()=>Array(cols).fill(false));
  const grid=activeRouteGrid();

  const mark=(col,row)=>{
    if(col>=0&&col<cols&&row>=0&&row<rows)mask[row][col]=true;
  };

  for(let i=0;i<grid.length-1;i++){
    const [c1,r1]=grid[i],[c2,r2]=grid[i+1];
    if(c1===c2){
      for(let row=Math.min(r1,r2);row<=Math.max(r1,r2);row++)mark(c1,row);
    }else if(r1===r2){
      for(let col=Math.min(c1,c2);col<=Math.max(c1,c2);col++)mark(col,r1);
    }
  }

  terrainMaskCache={level,mask};
  return mask;
}

function maskHas(mask,col,row){
  return row>=0&&row<mask.length&&col>=0&&col<mask[0].length&&mask[row][col];
}

function terrainBorderTile(mask,col,row){
  if(maskHas(mask,col,row))return null;

  const up=maskHas(mask,col,row-1);
  const down=maskHas(mask,col,row+1);
  const left=maskHas(mask,col-1,row);
  const right=maskHas(mask,col+1,row);

  // A snow cell touching path on two perpendicular sides is a concave/inside
  // corner. The snow-floor sheet is specifically the inverse transition set.
  if(up&&left)return {set:'snowFloor',role:'top_left_corner'};
  if(up&&right)return {set:'snowFloor',role:'top_right_corner'};
  if(down&&left)return {set:'snowFloor',role:'bottom_left_corner'};
  if(down&&right)return {set:'snowFloor',role:'bottom_right_corner'};

  // Straight path borders live in the snow cell outside the brown centre fill.
  if(down)return {set:'pathFloor',role:'top_edge'};
  if(up)return {set:'pathFloor',role:'bottom_edge'};
  if(right)return {set:'pathFloor',role:'left_edge'};
  if(left)return {set:'pathFloor',role:'right_edge'};

  // Convex/outside corners are diagonal neighbours of the path with no
  // cardinal contact.
  const upLeft=maskHas(mask,col-1,row-1);
  const upRight=maskHas(mask,col+1,row-1);
  const downLeft=maskHas(mask,col-1,row+1);
  const downRight=maskHas(mask,col+1,row+1);

  if(downRight)return {set:'pathFloor',role:'top_left_corner'};
  if(downLeft)return {set:'pathFloor',role:'top_right_corner'};
  if(upRight)return {set:'pathFloor',role:'bottom_left_corner'};
  if(upLeft)return {set:'pathFloor',role:'bottom_right_corner'};

  return null;
}

function canPlaceTower(x,y){
  if(x<22||x>W-22||y<82||y>H-24)return false;
  if(distanceToActivePath(x,y)<PATH_WIDTH/2+13)return false;
  if(towers.some(t=>pointDist(x,y,t.x,t.y)<30))return false;
  return true;
}

function resetGame(){
  cancelBuildDrag();
  terrainArtCache=null;elapsed=0;wavesCleared=0;defeated=0;prepRemaining=prepDuration=FIRST_PREP;
  trackEfficiency=0;money=levelStartMoney(1);lives=10;score=0;level=1;wave=1;levelsCleared=0;perfectWaves=0;
  terrainMaskCache={level:0,mask:null};
  waveActive=false;paused=false;gameEnded=false;buildType=null;selectedTower=-1;
  enemies=[];towers=[];projectiles=[];particles=[];spawnQueue=[];
  spawnClock=0;leaksThisWave=0;animClock=0;objectiveHit=0;
  pointer={x:-99,y:-99,inside:false};
  gameOverOverlay.classList.remove('show');
  pauseSheet.classList.remove('show');
  howSheet.classList.remove('show');
  towerPanel.classList.remove('show');
  towerChoices.forEach(b=>b.classList.remove('selected'));
  buildHint.textContent='Choose a snowman, then tap clear snow to place it.';
  updateUI();draw();
}

function startGame(){
  if(managed&&started)return;
  started=true;routeOrder=courseOrder();
  resetGame();
  startOverlay.classList.remove('show');
  last=performance.now();
  if(raf)cancelAnimationFrame(raf);
  raf=requestAnimationFrame(loop);
  showBanner('LEVEL 1 · '+currentLevel().name);
}

function makeWaveQueue(){
  const q=[];
  for(const [kind,count] of levelWaveGroups(level,wave)){
    for(let i=0;i<count;i++)q.push(kind);
  }
  return q;
}

function startWave(){
  if(paused||waveActive||gameEnded||wave>WAVES_PER_LEVEL)return;
  selectedTower=-1;
  towerPanel.classList.remove('show');
  waveActive=true;prepRemaining=0;leaksThisWave=0;
  spawnQueue=makeWaveQueue();
  spawnClock=.12;
  showBanner('LEVEL '+level+' · WAVE '+wave);
  tone('wave');
  updateUI();
}

function spawnEnemy(kind){
  const def=ENEMIES[kind];
  const pressure=currentLevel().pressure||1;
  const hpScale=(1+(level-1)*.42+(wave-1)*.16)*pressure*challenge.hp;
  const speedScale=(1+(level-1)*.035+(wave-1)*.018)*(1+(pressure-1)*.45)*challenge.speed;
  enemies.push({
    kind,levelIndex:routeOrder[level-1],travel:0,
    hp:def.hp*hpScale,maxHp:def.hp*hpScale,
    speed:def.speed*speedScale,
    reward:Math.ceil(def.reward*(1+(level-1)*.025)),
    leak:def.leak,
    slow:0,flash:0,x:168,y:H+16,row:3,
    progress:0,dead:false,seed:Math.floor(Math.random()*6)
  });
}

function advanceLevel(){
  cancelBuildDrag();
  levelsCleared=level;
  trackEfficiency+=Math.max(0,Math.floor(money));score+=250+level*70;
  level++;
  wave=1;prepRemaining=prepDuration=FIRST_PREP;
  terrainMaskCache={level:0,mask:null};
  waveActive=false;
  buildType=null;selectedTower=-1;
  enemies=[];projectiles=[];particles=[];spawnQueue=[];towers=[];
  money=levelStartMoney(level);
  towerPanel.classList.remove('show');
  towerChoices.forEach(b=>b.classList.remove('selected'));
  buildHint.textContent='New track: rebuild your defence for '+currentLevel().name+'.';
  showBanner('LEVEL '+level+' · '+currentLevel().name);
  tone('wave');
  updateUI();draw();
}

function finishWave(){
  if(gameEnded)return;
  waveActive=false;wavesCleared++;
  const perfect=leaksThisWave===0;
  const waveBonus=90+level*28+wave*16;
  score+=waveBonus;
  money+=14+level*3+wave*2;
  if(perfect){
    perfectWaves++;
    score+=75+level*5;
    money+=6;
    showBanner('PERFECT WAVE');
  }else showBanner('WAVE CLEAR');

  if(wave>=WAVES_PER_LEVEL){
    if(level>=TOTAL_LEVELS){levelsCleared=TOTAL_LEVELS;score+=250+level*70;endGame(true);return}
    advanceLevel();
    return;
  }
  wave++;prepRemaining=prepDuration=BETWEEN_PREP;
  updateUI();
}

function endGame(victory){
  cancelBuildDrag();
  if(gameEnded)return;
  gameEnded=true;waveActive=false;buildType=null;
  const protectionBonus=wavesCleared>0?lives*75:0;
  const efficiencyBonus=victory?Math.floor(trackEfficiency+Math.max(0,money)):0;
  const final=adjustedScore(score+protectionBonus+efficiencyBonus);
  const isBest=final>best;
  if(isBest){best=final;localStorage.setItem(BEST_KEY,String(best))}
  resultEyebrow.textContent=victory?'ALL TRACKS SAFE':'PRESENTS STOLEN';
  resultEyebrow.classList.toggle('danger',!victory);
  resultTitle.textContent=victory?'CHRISTMAS SAVED!':'EVENT COMPLETE';
  finalScoreEl.textContent=final;
  const cleared=levelsCleared;
  finalBreakdown.textContent=wavesCleared+' waves cleared · '+perfectWaves+' perfect waves · '+lives+' presents safe · +'+protectionBonus+' protection bonus · ×'+challenge.multiplier;
  recordText.textContent=isBest?'NEW BEST SCORE '+best:'Best score: '+best;
  bestStart.textContent=pad(best,4);
  gameOverOverlay.classList.add('show');
  tone(victory?'win':'leak');
  if(managed&&!demo)window.parent.postMessage({type:"elflympics-finish",version:1,game:"workshop-watch",attemptId:launch.get("elfAttempt"),score:Number(final),details:{tracks:cleared,waves:wavesCleared,perfectWaves,defeated,presents:lives,defencePoints:score,protectionBonus,elapsed:Math.round(elapsed),difficulty,multiplier:challenge.multiplier,efficiencyBonus,baseScore:score+protectionBonus+efficiencyBonus}},location.origin);

}

function chooseBuildType(type){
  if(gameEnded)return;
  const def=TOWERS[type];
  const cost=towerCost(type);
  if(!def||money<cost){showBanner('NOT ENOUGH BAUBLES');return}
  buildType=buildType===type?null:type;
  selectedTower=-1;towerPanel.classList.remove('show');
  towerChoices.forEach(b=>b.classList.toggle('selected',b.dataset.tower===buildType));
  buildHint.textContent=buildType
    ? def.name+': tap clear snow to place.'
    : 'Choose a snowman, then tap any clear snow to place it.';
  draw();
}

function placeTower(x,y){
  if(!buildType)return false;
  const def=TOWERS[buildType];
  const cost=towerCost(buildType);
  if(money<cost){showBanner('NOT ENOUGH BAUBLES');buildType=null;updateUI();return false}
  const gx=Math.round(x/4)*4,gy=Math.round(y/4)*4;
  if(!canPlaceTower(gx,gy)){showBanner('PLACE ON CLEAR SNOW');return false}
  money-=cost;
  towers.push({
    type:buildType,x:gx,y:gy,level:1,cooldown:.15,
    spent:cost,pulse:0,row:0,seed:Math.floor(Math.random()*4)
  });
  tone('build');
  if(money<towerCost(buildType)){
    buildType=null;
    towerChoices.forEach(b=>b.classList.remove('selected'));
  }
  buildHint.textContent='Snowman placed. Build more or start the wave.';
  updateUI();return true;
}

function selectTower(index){
  selectedTower=index;buildType=null;
  towerChoices.forEach(b=>b.classList.remove('selected'));
  const t=towers[index],def=TOWERS[t.type];
  towerPanelName.textContent=def.name;
  towerPanelStats.textContent='LEVEL '+t.level+' · '+towerStatText(t);
  const cost=upgradeCost(t),sell=sellValue(t);
  upgradeCostEl.textContent=cost;sellValueEl.textContent=sell;
  upgradeButton.disabled=t.level>=3||money<cost;
  upgradeButton.textContent=t.level>=3?'MAX LEVEL':'UPGRADE '+cost;
  sellButton.textContent='SELL '+sell;
  towerPanel.classList.add('show');
  buildHint.textContent='Snowman selected.';
}

function towerStatText(t){
  const def=TOWERS[t.type];
  const damage=Math.round(def.damage*(1+(t.level-1)*.4));
  const range=Math.round(def.range*(1+(t.level-1)*.08));
  return damage+' DMG · '+range+' RANGE';
}
function upgradeCost(t){
  return Math.ceil((towerCost(t.type)*(.68+t.level*.42))/5)*5;
}
function sellValue(t){return Math.round(t.spent*.65)}

function upgradeSelected(){
  const t=towers[selectedTower];
  if(!t||t.level>=3)return;
  const cost=upgradeCost(t);
  if(money<cost){showBanner('NOT ENOUGH BAUBLES');return}
  money-=cost;t.spent+=cost;t.level++;t.pulse=.18;
  tone('upgrade');
  selectTower(selectedTower);updateUI();
}

function sellSelected(){
  const t=towers[selectedTower];
  if(!t)return;
  money+=sellValue(t);
  towers.splice(selectedTower,1);
  selectedTower=-1;towerPanel.classList.remove('show');
  buildHint.textContent='Snowman sold. Choose another defender to place.';
  tone('sell');updateUI();
}

function targetForTower(t){
  const def=TOWERS[t.type];
  const range=def.range*(1+(t.level-1)*.08);
  let target=null,best=-1;
  for(const e of enemies){
    if(e.dead)continue;
    if(pointDist(t.x,t.y,e.x,e.y)<=range && e.progress>best){
      target=e;best=e.progress;
    }
  }
  return target;
}

function rowForVector(dx,dy){
  if(Math.abs(dx)>Math.abs(dy))return dx>=0?1:2;
  return dy>=0?0:3;
}

function fireTower(t,target){
  const def=TOWERS[t.type];
  const levelScale=1+(t.level-1)*.4;
  const range=def.range*(1+(t.level-1)*.08);
  t.row=rowForVector(target.x-t.x,target.y-t.y);

  const targets=[target];
  if((def.shots||1)>1){
    let second=null,best=-1;
    for(const e of enemies){
      if(e===target||e.dead)continue;
      if(pointDist(t.x,t.y,e.x,e.y)<=range&&e.progress>best){
        second=e;best=e.progress;
      }
    }
    targets.push(second||target);
  }

  targets.forEach((shotTarget,i)=>{
    projectiles.push({
      x:t.x+(i===0?-2:2),y:t.y,
      target:shotTarget,
      damage:def.damage*levelScale,
      speed:def.shotSpeed,
      kind:def.kind,
      slow:def.slow,
      splash:def.splash+(def.splash?5*(t.level-1):0),
      dead:false
    });
  });

  t.cooldown=def.rate/(1+(t.level-1)*.15);
  t.pulse=.12;
  tone(def.kind==='heavy'?'heavy':'shot');
}

function updateTowers(dt){
  for(const t of towers){
    t.cooldown-=dt;t.pulse=Math.max(0,t.pulse-dt);
    const target=targetForTower(t);
    if(target)t.row=rowForVector(target.x-t.x,target.y-t.y);
    if(t.cooldown<=0&&target)fireTower(t,target);
  }
}

function hitEnemy(p,e){
  if(!e||e.dead)return;
  const hitOne=target=>{
    target.hp-=p.damage;
    target.flash=.07;
    if(p.slow)target.slow=Math.max(target.slow,1.8);
  };
  if(p.splash){
    for(const other of enemies){
      if(!other.dead&&pointDist(e.x,e.y,other.x,other.y)<=p.splash)hitOne(other);
    }
  }else hitOne(e);

  for(let i=0;i<5;i++)particles.push({
    x:e.x,y:e.y,
    vx:(Math.random()-.5)*38,vy:(Math.random()-.5)*38,
    life:.24,size:2
  });
  tone('hit');
}

function updateProjectiles(dt){
  for(const p of projectiles){
    if(p.dead)continue;
    const e=p.target;
    if(!e||e.dead||!enemies.includes(e)){p.dead=true;continue}
    const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);
    if(d<6){hitEnemy(p,e);p.dead=true;continue}
    const step=Math.min(d,p.speed*dt);
    p.x+=dx/d*step;p.y+=dy/d*step;
  }
  projectiles=projectiles.filter(p=>!p.dead);
}

function killEnemy(e){
  if(e.dead)return;
  e.dead=true;defeated++;money+=e.reward;score+=12+level*3+wave*2;
  for(let i=0;i<8;i++)particles.push({
    x:e.x,y:e.y,vx:(Math.random()-.5)*65,vy:(Math.random()-.5)*65,
    life:.4,size:2+Math.random()*2
  });
}

function updateEnemies(dt){
  for(const e of enemies){
    e.slow=Math.max(0,e.slow-dt);e.flash=Math.max(0,e.flash-dt);
    e.travel+=e.speed*(e.slow>0?.57:1)*dt;
    const p=pathPosition(pathData[e.levelIndex],e.travel);
    e.x=p.x;e.y=p.y;e.progress=p.progress;e.row=p.row;

    if(e.hp<=0){killEnemy(e);continue}
    if(e.progress>=1){
      e.dead=true;
      lives=Math.max(0,lives-e.leak);
      leaksThisWave+=e.leak;
      objectiveHit=.42;
      showBanner('-'+e.leak+' PRESENT'+(e.leak===1?'':'S'));
      tone('leak');
      if(lives<=0){endGame(false);return}
    }
  }
  enemies=enemies.filter(e=>!e.dead);
}

function updateSpawning(dt){
  if(!waveActive)return;
  if(spawnQueue.length){
    spawnClock-=dt;
    if(spawnClock<=0){
      spawnEnemy(spawnQueue.shift());
      spawnClock=Math.max(.16,.62-level*.026-wave*.035);
    }
  }else if(enemies.length===0&&projectiles.length===0)finishWave();
}

function updateParticles(dt){
  for(const p of particles){
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=15*dt;p.life-=dt;
  }
  particles=particles.filter(p=>p.life>0);
}

function update(dt){
  if(paused||gameEnded)return;
  animClock+=dt;
  objectiveHit=Math.max(0,objectiveHit-dt);
  if(bannerTimer>0){
    bannerTimer-=dt;
    if(bannerTimer<=0)waveBanner.classList.remove('show');
  }
  updateSpawning(dt);
  updateEnemies(dt);
  if(gameEnded)return;
  updateTowers(dt);
  updateProjectiles(dt);
  updateParticles(dt);
  updateUI();
}

function drawAtlasCell(col,row,x,y,scale=1){
  const im=images.winter;if(!im)return;
  const s=TILE*scale;
  ctx.drawImage(im,col*TILE,row*TILE,TILE,TILE,Math.round(x),Math.round(y),s,s);
}

function drawMappedTile(tile,x,y,scale=1){
  if(tile)drawAtlasCell(tile.col,tile.row,x,y,scale);
}

function drawMappedComposite(asset,x,y,scale=1){
  if(!asset)return;
  for(const tile of asset.tiles){
    drawAtlasCell(tile.col,tile.row,x+tile.x*TILE*scale,y+tile.y*TILE*scale,scale);
  }
}

function drawSnowGround(){
  for(let y=0;y<H;y+=TILE){
    for(let x=0;x<W;x+=TILE)drawMappedTile(GHERWIT.snowGround,x,y,1);
  }
}

function drawRoute(){
  const mask=activeTerrainMask();

  // The organiser's path sheet describes ONE route tile plus its eight
  // surrounding transition cells. The route mask must therefore stay one tile
  // wide: centre tile on the route, edging in the neighbouring snow cells.
  for(let row=0;row<mask.length;row++){
    for(let col=0;col<mask[row].length;col++){
      if(mask[row][col]){
        drawMappedTile(GHERWIT.pathFloor.centre,col*TILE,row*TILE,1);
      }
    }
  }

  // Then draw the eight surrounding transition pieces in the neighbouring
  // snow cells. Concave bends use the inverse snow-floor corner pieces.
  for(let row=0;row<mask.length;row++){
    for(let col=0;col<mask[row].length;col++){
      if(mask[row][col])continue;
      const border=terrainBorderTile(mask,col,row);
      if(!border)continue;
      drawMappedTile(GHERWIT[border.set][border.role],col*TILE,row*TILE,1);
    }
  }
}

function drawObjective(){
  // Keep the workshop and its saved presents visually distinct from buildable snow.
  ctx.save();
  const hit=objectiveHit>0;
  ctx.fillStyle='#b7d6e180';ctx.beginPath();ctx.ellipse(168,57,62,22,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f0f8f9';ctx.beginPath();ctx.ellipse(168,51,59,18,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#afcbd5';ctx.lineWidth=1;ctx.stroke();
  // Snow-capped gate tiles are drawn at their intended pixel scale.
  drawMappedComposite(GHERWIT.workshopGate,144,32,1);
  // Existing Christmas pack presents sit to either side of the gate.
  const presents=[['giftGreen',113,47,13],['giftRed',126,52,16],['giftBlue',198,50,16],['giftRed',212,45,12]];
  for(const [key,x,y,size] of presents){
    if(!images[key])continue;
    ctx.beginPath();ctx.ellipse(x,y+size/2,8,2.5,0,0,Math.PI*2);ctx.fillStyle='#426b8533';ctx.fill();
    ctx.drawImage(images[key],x-size/2,y-size/2,size,size);
  }
  // Festive garland, warm lights and gold star above the entrance.
  ctx.strokeStyle='#25684d';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(145,32);ctx.quadraticCurveTo(168,42,191,32);ctx.stroke();
  for(let i=0;i<5;i++){
    const x=149+i*9,y=32+5*(1-Math.pow((i-2)/2,2));
    ctx.fillStyle=i%2?'#efc65f':'#d95c58';ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill();
  }
  ctx.fillStyle='#d6a342';ctx.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?3.1:6.5;const x=168+rr*Math.cos(a),y=24+rr*Math.sin(a);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}
  ctx.closePath();ctx.fill();
  if(hit){ctx.strokeStyle='#e65055';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(168,51,61,21,0,0,Math.PI*2);ctx.stroke();}
  ctx.restore();
}

function drawTerrain(){
  if(terrainArtCache?.level===level){ctx.drawImage(terrainArtCache.canvas,0,0);drawObjective();return}
  drawSnowGround();
  // Subtle stable drifts and glints across the snow. No decoration on the path.
  for(let y=12;y<H;y+=19){
    for(let x=12;x<W;x+=23){
      const hash=((x*73+y*149+level*43)%97),px=x+(hash%7)-3,py=y+(hash%5)-2;
      if(py<82||distanceToActivePath(px,py)<PATH_WIDTH/2+15)continue;
      ctx.fillStyle=hash%3===0?'#d3e7ef':'#ffffffb0';
      ctx.fillRect(px,py,hash%3===0?3:2,1);
    }
  }
  drawRoute();

  const details=[
    [GHERWIT.snowDetailLarge,24,104],[GHERWIT.snowDetailSmall,296,136],
    [GHERWIT.snowDetailSmall,32,272],[GHERWIT.snowDetailLarge,288,256],
    [GHERWIT.snowDetailSmall,48,448],[GHERWIT.snowDetailLarge,272,432]
  ];
  for(const [tile,x,y] of details){
    if(distanceToActivePath(x+8,y+8)>PATH_WIDTH/2+12)drawMappedTile(tile,x,y,1);
  }

  // Exact 3x3 tree assembled in the organiser.
  const candidates=[
    [8,88],[280,96],[8,208],[280,216],
    [8,320],[280,328],[8,416],[280,416]
  ];
  let drawn=0;
  for(let i=0;i<candidates.length&&drawn<4;i++){
    const [x,y]=candidates[(i+level)%candidates.length];
    if(distanceToActivePath(x+24,y+24)<PATH_WIDTH/2+32)continue;
    drawMappedComposite(GHERWIT.tree,x,y,1);
    drawn++;
  }

  if(images.winter){
    // Terrain is static for a track. Cache once, not hundreds of atlas draws per frame.
    const surface=document.createElement('canvas');surface.width=W;surface.height=H;
    surface.getContext('2d').drawImage(canvas,0,0);
    terrainArtCache={level,canvas:surface};
  }
  drawObjective();
}

function drawSheetFrame(key,cols,row,frame,x,y,dest=128,alpha=1){
  const im=images[key];if(!im)return;
  const cell=128;
  const safeRow=clamp(row|0,0,3);
  const safeFrame=((frame%cols)+cols)%cols;
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(
    im,safeFrame*cell,safeRow*cell,cell,cell,
    Math.round(x-dest/2),Math.round(y-dest/2),dest,dest
  );
  ctx.restore();
}

function drawTower(t,index){
  const def=TOWERS[t.type];

  if(selectedTower===index){
    const range=def.range*(1+(t.level-1)*.08);
    ctx.save();
    ctx.beginPath();ctx.arc(t.x,t.y,range,0,Math.PI*2);
    ctx.fillStyle='rgba(112,196,226,.08)';ctx.fill();
    ctx.strokeStyle='rgba(70,153,184,.6)';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.stroke();
    ctx.restore();
  }

  const frame=(Math.floor(animClock*5)+t.seed)%4;
  const recoil=t.pulse>0?2:0;
  let ox=0,oy=0;
  if(recoil){
    if(t.row===1)ox=-recoil;
    else if(t.row===2)ox=recoil;
    else if(t.row===0)oy=-recoil;
    else oy=recoil;
  }
  ctx.save();
  ctx.beginPath();ctx.ellipse(t.x,t.y+12,15,6,0,0,Math.PI*2);ctx.fillStyle='#315a7038';ctx.fill();
  if(t.level>1){
    ctx.beginPath();ctx.ellipse(t.x,t.y+10,13,5,0,0,Math.PI*2);
    ctx.fillStyle=t.level===3?'#dbab4b':'#8cd4eb';ctx.fill();
    ctx.strokeStyle=t.level===3?'#936525':'#3b96b2';ctx.lineWidth=1.5;ctx.stroke();
  }
  ctx.restore();
  drawSheetFrame(def.asset,4,t.row,frame,t.x+ox,t.y+oy-(t.level-1)*2,128+(t.level-1)*12);
  ctx.save();
  const bx=t.x,by=t.y+18,w=8+t.level*6;
  ctx.beginPath();ctx.roundRect(bx-w/2,by-4,w,8,4);
  ctx.fillStyle=t.level===3?'#694819':t.level===2?'#225b71':'#284957';ctx.fill();
  ctx.strokeStyle=t.level===3?'#f5d78e':'#e6f8ff';ctx.lineWidth=.8;ctx.stroke();
  for(let i=0;i<t.level;i++){
    const x=bx+(i-(t.level-1)/2)*6;
    ctx.beginPath();ctx.moveTo(x-2.3,by+1);ctx.lineTo(x,by-1.7);ctx.lineTo(x+2.3,by+1);
    ctx.strokeStyle=t.level===3?'#ffe6a5':'#eafaff';ctx.lineWidth=1.5;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();
  }
  ctx.restore();
}

function drawEnemy(e){
  const def=ENEMIES[e.kind];
  const frame=(Math.floor(animClock*7)+e.seed)%6;
  drawSheetFrame(def.asset,6,e.row,frame,e.x,e.y,def.draw,e.flash>0?.55:1);

  const w=def.boss?42:25;
  const ratio=clamp(e.hp/e.maxHp,0,1);
  const barY=e.y-(def.boss?30:21);
  if(ratio<1||def.boss){
    ctx.fillStyle='#193746cc';ctx.beginPath();ctx.roundRect(e.x-w/2,barY,w,4,2);ctx.fill();
    if(ratio>0){ctx.fillStyle=ratio>.5?'#48bb82':ratio>.25?'#e8b75b':'#d9525d';ctx.beginPath();ctx.roundRect(e.x-w/2+.5,barY+.5,Math.max(.5,(w-1)*ratio),3,1.5);ctx.fill();}
  }

  if(e.slow>0){
    ctx.save();ctx.strokeStyle='#78d5ee';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(e.x,e.y+11,13,5,0,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
}

function drawProjectile(p){
  ctx.save();
  const x=p.x,y=p.y,r=p.kind==='heavy'?5.5:p.kind==='frost'?4.5:3.4;
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
  const g=ctx.createRadialGradient(x-r*.3,y-r*.4,.5,x,y,r);
  g.addColorStop(0,'#fff');g.addColorStop(.55,p.kind==='frost'?'#c6f8ff':'#f3fcff');g.addColorStop(1,p.kind==='frost'?'#3995c5':'#82b5cb');
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#6fabc677';ctx.lineWidth=.7;ctx.stroke();ctx.restore();
}

function drawPlacementGhost(){
  if(!buildType||!pointer.inside)return;
  const def=TOWERS[buildType];
  const gx=Math.round(pointer.x/4)*4,gy=Math.round(pointer.y/4)*4;
  const valid=money>=towerCost(buildType)&&canPlaceTower(gx,gy);

  ctx.save();
  ctx.globalAlpha=.18;
  ctx.fillStyle=valid?'#3dbb75':'#d65055';
  ctx.beginPath();ctx.arc(gx,gy,def.range,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=.75;
  ctx.strokeStyle=valid?'#2d9b60':'#bd3d42';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(gx,gy+11,15,6,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();

  const frame=Math.floor(animClock*5)%4;
  drawSheetFrame(def.asset,4,0,frame,gx,gy,128,valid?.85:.45);
}

function draw(){
  ctx.clearRect(0,0,W,H);
  ctx.imageSmoothingEnabled=false;
  drawTerrain();

  towers.forEach(drawTower);
  enemies.forEach(drawEnemy);
  projectiles.forEach(drawProjectile);

  ctx.save();
  for(const p of particles){
    ctx.globalAlpha=clamp(p.life*2.4,0,1);
    ctx.fillStyle='#f7fbff';
    ctx.fillRect(Math.round(p.x),Math.round(p.y),Math.ceil(p.size),Math.ceil(p.size));
  }
  ctx.restore();

  drawPlacementGhost();


}

function updateUI(){
  waveHud.textContent='TRACK '+level+'/'+TOTAL_LEVELS+' · WAVE '+wave+'/'+WAVES_PER_LEVEL;
  const seconds=Math.max(0,Math.ceil(prepRemaining));
  countdownCard.hidden=waveActive||gameEnded;
  countdownLabel.textContent=wave===1?'FIRST WAVE IN':'NEXT WAVE IN';
  timeHud.textContent=String(seconds);
  countdownCard.classList.toggle('urgent',seconds<=5);
  countdownFill.style.transform='scaleX('+Math.max(0,Math.min(1,prepRemaining/prepDuration))+')';
  [...document.getElementById('waveProgress').children].forEach((el,i)=>{el.classList.toggle('done',i<wave-1);el.classList.toggle('current',i===wave-1)});
  moneyHud.textContent=money;
  livesHud.textContent=lives;
  scoreHud.textContent=String(adjustedScore(score));
  levelLabel.textContent='LEVEL '+level+'/'+TOTAL_LEVELS;
  levelName.textContent=currentLevel().name;
  startWaveButton.textContent=waveActive
    ? 'DEFENDING…'
    : 'START NOW';
  startWaveButton.disabled=waveActive||gameEnded||paused;

  for(const b of towerChoices){
    const type=b.dataset.tower;
    const def=TOWERS[type];
    if(!def)continue;
    const cost=towerCost(type);
    const costEl=b.querySelector('small');
    if(costEl)costEl.textContent=cost;
    b.disabled=gameEnded||money<cost;
    b.setAttribute('aria-label',def.name+', '+cost+' baubles'+(money<cost?', unavailable':''));
    b.classList.toggle('selected',type===buildType);
  }

  if(selectedTower>=0&&towers[selectedTower]){
    const t=towers[selectedTower];
    const cost=upgradeCost(t);
    upgradeButton.disabled=t.level>=3||money<cost;
    upgradeButton.textContent=t.level>=3?'MAX LEVEL':'UPGRADE '+cost;
  }
}

function pointerToGame(e){
  const r=canvas.getBoundingClientRect();
  return{
    x:(e.clientX-r.left)*W/r.width,
    y:(e.clientY-r.top)*H/r.height
  };
}

function handleCanvasPointer(e){
  if(gameEnded||paused||dragBuild||(e.isTrusted&&e.isPrimary===false))return;
  if(e.pointerType==='touch'&&e.cancelable)e.preventDefault();
  const p=pointerToGame(e);
  pointer={x:p.x,y:p.y,inside:true};

  // Existing snowmen always take selection priority.
  let hit=-1,bestD=18;
  towers.forEach((t,i)=>{
    const d=pointDist(p.x,p.y,t.x,t.y);
    if(d<bestD){bestD=d;hit=i}
  });
  if(hit>=0){selectTower(hit);draw();return}

  if(buildType){
    if(placeTower(p.x,p.y))draw();
    return;
  }

  selectedTower=-1;towerPanel.classList.remove('show');
  buildHint.textContent='Choose a snowman, then tap any clear snow to place it.';
  draw();
}

function openPause(){
  cancelBuildDrag();
  if(gameEnded||startOverlay.classList.contains('show'))return;
  paused=true;
  pauseSheet.classList.add('show');
  pauseSheet.setAttribute('aria-hidden','false');
}
function closePauseSheet(){
  pauseSheet.classList.remove('show');
  pauseSheet.setAttribute('aria-hidden','true');
  paused=false;last=performance.now();
}
function openHow(fromPause=false){
  howFromPause=fromPause;
  howSheet.classList.add('show');
  howSheet.setAttribute('aria-hidden','false');
}
function closeHowSheet(){
  howSheet.classList.remove('show');
  howSheet.setAttribute('aria-hidden','true');
  if(howFromPause){
    howFromPause=false;
    pauseSheet.classList.add('show');
    pauseSheet.setAttribute('aria-hidden','false');
  }
}

function loop(now){
  const realDt=Math.max(0,(now-last)/1000||.016),dt=Math.min(.04,realDt);
  last=now;
  if(!paused&&!gameEnded&&!demo)elapsed+=realDt;
  // Take a snapshot before updating so clearing a wave starts a fresh full countdown.
  const preparing=!paused&&!gameEnded&&!waveActive;
  update(dt);
  if(preparing&&!demo&&!paused&&!gameEnded&&!waveActive){
    prepRemaining=Math.max(0,prepRemaining-realDt);
    if(prepRemaining<=0)startWave();
    else updateUI();
  }
  draw();
  if(!gameEnded)raf=requestAnimationFrame(loop);
}

canvas.addEventListener('pointerdown',handleCanvasPointer);
canvas.addEventListener('pointermove',e=>{
  const p=pointerToGame(e);pointer={x:p.x,y:p.y,inside:true};
  if(buildType)draw();
});
canvas.addEventListener('pointerleave',()=>{pointer.inside=false;if(buildType)draw()});

startWaveButton.addEventListener('click',startWave);
function cancelBuildDrag(){
  if(!dragBuild)return;
  const {button,id}=dragBuild;dragBuild=null;button.classList.remove('dragging');
  try{if(button.hasPointerCapture(id))button.releasePointerCapture(id)}catch{}
  buildType=null;pointer.inside=false;towerChoices.forEach(b=>b.classList.remove('selected'));
}
function updateDragPointer(e){
  if(!dragBuild||e.pointerId!==dragBuild.id)return;
  const rect=canvas.getBoundingClientRect(),p=pointerToGame(e);
  if(Math.hypot(e.clientX-dragBuild.x,e.clientY-dragBuild.y)>7)dragBuild.moved=true;
  pointer={x:p.x,y:p.y,inside:dragBuild.moved&&e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom};
}
let suppressShopClickUntil=0;
function recoverInterruptedBuild(){
 const active=!!dragBuild,wasInside=pointer.inside;
 if(active){suppressShopClickUntil=performance.now()+350;cancelBuildDrag();}
 pointer.inside=false;
 if(active)updateUI();
 if(active||wasInside)draw();
}
window.addEventListener('blur',recoverInterruptedBuild);
window.addEventListener('pagehide',recoverInterruptedBuild);
document.addEventListener('visibilitychange',()=>{if(document.hidden)recoverInterruptedBuild()});
document.addEventListener('elf-native-selection-cleared',recoverInterruptedBuild);
canvas.addEventListener('pointercancel',recoverInterruptedBuild);
towerChoices.forEach(b=>{
  b.addEventListener('pointerdown',e=>{
    if(b.disabled||paused||gameEnded||dragBuild||e.button!==0)return;
    e.preventDefault();const previous=buildType;
    buildType=b.dataset.tower;selectedTower=-1;towerPanel.classList.remove('show');
    dragBuild={button:b,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,previous};
    towerChoices.forEach(el=>el.classList.toggle('selected',el===b));
    b.classList.add('dragging');pointer.inside=false;
    try{b.setPointerCapture(e.pointerId)}catch{}
  });
  b.addEventListener('pointermove',e=>{updateDragPointer(e);if(dragBuild)draw()});
  b.addEventListener('pointerup',e=>{
    if(!dragBuild||dragBuild.id!==e.pointerId||dragBuild.button!==b)return;
    updateDragPointer(e);
    const {moved,previous}=dragBuild,inside=pointer.inside,p={...pointer};
    dragBuild=null;b.classList.remove('dragging');suppressShopClickUntil=performance.now()+350;
    try{if(b.hasPointerCapture(e.pointerId))b.releasePointerCapture(e.pointerId)}catch{}
    if(moved){if(inside&&!paused&&!gameEnded)placeTower(p.x,p.y);buildType=null;}
    else buildType=previous===b.dataset.tower?null:b.dataset.tower;
    pointer.inside=false;updateUI();draw();
  });
  b.addEventListener('pointercancel',e=>{if(dragBuild?.id===e.pointerId)recoverInterruptedBuild()});
  b.addEventListener('lostpointercapture',e=>{if(dragBuild?.id===e.pointerId)recoverInterruptedBuild()});
  b.addEventListener('click',e=>{if(!e.isTrusted||performance.now()>suppressShopClickUntil)chooseBuildType(b.dataset.tower)});
});
upgradeButton.addEventListener('click',upgradeSelected);
sellButton.addEventListener('click',sellSelected);
playButton.addEventListener('click',startGame);
againButton.addEventListener('click',startGame);
pauseButton.addEventListener('click',openPause);
closePause.addEventListener('click',closePauseSheet);
soundButton.addEventListener('click',()=>{
  soundOn=!soundOn;
  soundButton.textContent=soundOn?'SOUND ON':'SOUND OFF';soundButton.setAttribute('aria-pressed',String(soundOn));
});
introHowButton.addEventListener('click',()=>openHow(false));
pauseHowButton.addEventListener('click',()=>{
  pauseSheet.classList.remove('show');
  pauseSheet.setAttribute('aria-hidden','true');
  if(managed&&!demo){window.parent.postMessage({type:'elflympics-how-to',game:'workshop-watch'},location.origin);return;}
  openHow(true);
});
window.addEventListener('message',event=>{
  if(managed&&event.origin===location.origin&&event.source===window.parent&&event.data?.type==='elflympics-how-to-close'&&event.data.game==='workshop-watch'&&!gameEnded)closePauseSheet();
});
closeHow.addEventListener('click',closeHowSheet);
closeHowButton.addEventListener('click',closeHowSheet);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&!gameEnded&&!startOverlay.classList.contains('show'))openPause();
});

loadAssets();
updateUI();
draw();
if(window.ElfDemo)window.ElfDemo.run(async d=>{
 await d.click("#playButton");await d.wait(200);
 const btn=type=>document.querySelector('[data-tower="'+type+'"]');
 const pos=t=>d.at(t.x,t.y,W,H,canvas);
 const check=(ok,label)=>{if(!ok)throw Error("Workshop Watch tutorial: "+label)};
 function spot(yTarget){let best=null,dist=Infinity;for(let y=H-40;y>100;y-=8)for(let x=28;x<W-28;x+=8){if(!canPlaceTower(x,y))continue;const gx=Math.round(x/4)*4,gy=Math.round(y/4)*4;if(!canPlaceTower(gx,gy))continue;const v=distanceToActivePath(x,y)+Math.abs(y-yTarget)*.85;if(v<dist){dist=v;best={x:gx,y:gy}}}if(!best)throw Error("No clear snow");return best}
 async function choose(type,copy){await d.say(copy,btn(type));if(buildType!==type)await d.tapAction(btn(type),()=>btn(type).click());check(buildType===type,"defender selected")}
 async function build(y,copy){const p=spot(y),before=towers.length,coins=money;await d.say(copy,pos(p));await d.press(canvas,130,pos(p));await d.wait(300);check(towers.length===before+1&&money<coins,"placement and payment");return towers.at(-1)}
 async function select(t,copy){await d.say(copy,pos(t));await d.press(canvas,130,pos(t));check(towers[selectedTower]===t&&towerPanel.classList.contains("show"),"selected tower panel")}
 await d.say("These are your baubles. Each snowman costs baubles to build.",moneyHud);
 const firstSpot=spot(419),firstCash=money;
 await d.say("Drag BALLER from the tray onto clear snow beside the path.",btn("snowA"));
 await d.gesture(btn("snowA"),btn("snowA"),pos(firstSpot),650);
 check(towers.length===1&&money<firstCash,"drag purchase");
 const first=towers[0];
 await d.say("The snowman is built and its price has been taken from your baubles.",moneyHud);
 const secondSpot=spot(347),secondCash=money;
 await d.say("Drag another snowman into position. Unaffordable defenders are greyed out.",btn("snowA"));
 await d.gesture(btn("snowA"),btn("snowA"),pos(secondSpot),600);
 check(towers.length===2&&money<secondCash,"second drag purchase");
 const second=towers[1];
 await select(second,"Tap an existing snowman to view its level, damage, range and options.");
 await d.say("Tap SELL to remove this snowman and get some baubles back.",sellButton);
 let cash=money;await d.tapAction(sellButton,()=>sellButton.click());await d.wait(350);
 check(!towers.includes(second)&&money>cash,"sale removes tower and refunds baubles");
 await select(first,"Tap the remaining snowman to open its upgrade panel.");
 await d.say("Tap UPGRADE to spend baubles and increase its damage and range.",upgradeButton);
 cash=money;await d.tapAction(upgradeButton,()=>upgradeButton.click());await d.wait(450);
 check(first.level===2&&money<cash,"level two and upgrade payment");
 await d.say("Its icy base and two rank marks show the upgrade. Gold marks identify the highest tier.",towerPanelStats);
 await d.say("The countdown starts the wave automatically. Tap START NOW if your defenders are ready.",startWaveButton);
 await d.tapAction(startWaveButton,()=>startWaveButton.click());check(waveActive,"wave starts");
 await d.say("Snowmen attack automatically when an enemy enters their range.",pos(first));
 const startCash=money;for(let i=0;i<160&&money===startCash&&waveActive;i++)await d.wait(100);
 check(money>startCash,"enemy or wave reward earned");
 await d.say("Defeating enemies earns baubles and score. Spend your new baubles on more defenders.",moneyHud);
 for(let i=0;i<180&&money<towerCost("snowA")&&waveActive;i++)await d.wait(100);
 if(money>=towerCost("snowA")){
  await choose("snowA","Choose another snowman. You can build even while a wave is running.");
  await build(300,"Tap clear snow further along the path to reinforce your defence.");
 }
 // A later-stage practice example lets the player see the specialist controls.
 resetGame();money=900;updateUI();draw();
 await d.say("In this practice example you've saved more baubles. Different snowmen have different abilities.",moneyHud);
 const special=[["snowB","DOUBLE fires two snowballs."],["snowC","RAPID fires much faster."],["snowD","FROST slows enemies."],["snowE","HEAVY hits several nearby enemies."],["snowF","LONG can reach enemies from much further away."]];
 for(let i=0;i<special.length;i++){const [type,copy]=special[i],p=spot(420-i*67),n=towers.length;await d.say(copy+" Drag it onto clear snow.",btn(type));await d.gesture(btn(type),btn(type),pos(p),500);check(towers.length===n+1,"specialist placement");}
 await d.say("Start the wave to see your different defenders working together.",startWaveButton);
 await d.tapAction(startWaveButton,()=>startWaveButton.click());await d.wait(4300);
 await d.say("If an enemy reaches the workshop, you lose presents. They carry over between levels.",livesHud);
 await d.say("Three waves clear a track. There are 30 seconds to prepare a new track and 20 seconds between waves. Complete three tracks or defend until all presents are lost.",waveHud);
});
})();