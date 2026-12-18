(function(){
'use strict';

const W=390,H=650,SCALE=2;
const launch=new URLSearchParams(location.search);
const demo=launch.get('elfDemo')==='1'&&window.parent!==window;
const tutorial=launch.get('elfTutorial')==='1'&&!demo&&window.parent!==window&&launch.get('elfManaged')!=='1';
let tutorialStep=0;
const managed=launch.get('elfManaged')==='1'&&!demo&&!tutorial&&window.parent!==window;
const official=managed&&launch.get('elfMode')==='official';
const viewTop=demo?86:0,viewHeight=demo?519:H;
const canvas=document.getElementById('gameCanvas');
if(demo){document.body.classList.add('festive-demo');canvas.height=viewHeight*SCALE;}
if(official)document.body.classList.add('festive-official');
const ctx=canvas.getContext('2d');
ctx.setTransform(SCALE,0,0,SCALE,0,-viewTop*SCALE);
ctx.imageSmoothingEnabled=true;

const settingsSheet=document.getElementById('settingsSheet');
const howToSheet=document.getElementById('howToSheet');
const resultSheet=document.getElementById('resultSheet');
const settingsHighScore=document.getElementById('settingsHighScore');
const soundState=document.getElementById('soundState');
const resultScore=document.getElementById('resultScore');
const resultBest=document.getElementById('resultBest');
const toastEl=document.getElementById('toast');

const ASSET={
 green:'../assets/gamebox/kenney/2d/Puzzle Pack 1/element_green_square_glossy.png',
 red:'../assets/gamebox/kenney/2d/Puzzle Pack 1/element_red_square_glossy.png',
 yellow:'../assets/gamebox/kenney/2d/Puzzle Pack 1/element_yellow_square_glossy.png',
 blue:'../assets/gamebox/kenney/2d/Puzzle Pack 1/element_blue_square_glossy.png',
 lollipop:'../assets/gamebox/kenney/2d/Platformer Assets Candy/lollipopWhiteRed.png',
 candyRed:'../assets/gamebox/kenney/2d/Platformer Assets Candy/candyRed.png',
 candyGreen:'../assets/gamebox/kenney/2d/Platformer Assets Candy/candyGreen.png',
 candyYellow:'../assets/gamebox/kenney/2d/Platformer Assets Candy/candyYellow.png'
};
const img={};let assetsReady=false;
Promise.all(Object.keys(ASSET).map(function(k){return new Promise(function(resolve){const im=new Image();img[k]=im;im.onload=resolve;im.onerror=resolve;im.src=ASSET[k];});})).then(function(){assetsReady=true;draw();});

const BOARD_N=10,CELL=27,GAP=3,STEP=CELL+GAP;
const BOARD_X=(W-(BOARD_N*CELL+(BOARD_N-1)*GAP))/2;
const BOARD_Y=105;
const BOARD_SIZE=BOARD_N*CELL+(BOARD_N-1)*GAP;
const TRAY_Y=477;
const SLOT_X=[14,140,266],SLOT_W=110,SLOT_H=120;
const COLORS=['red','green','yellow','blue'];

const SHAPES=[
 [[0,0]],
 [[0,0],[1,0]],[[0,0],[0,1]],
 [[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],
 [[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[1,1]],[[1,0],[0,1],[1,1]],
 [[0,0],[1,0],[0,1],[1,1]],
 [[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[0,2],[0,3]],
 [[0,0],[1,0],[2,0],[1,1]],[[1,0],[0,1],[1,1],[2,1]],
 [[0,0],[1,0],[1,1],[2,1]],[[1,0],[2,0],[0,1],[1,1]],
 [[0,0],[0,1],[0,2],[1,2]],[[1,0],[1,1],[0,2],[1,2]],
 [[0,0],[1,0],[2,0],[0,1],[0,2]],[[0,0],[1,0],[2,0],[2,1],[2,2]],
 [[1,0],[0,1],[1,1],[2,1],[1,2]],
 [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]
];

let board=[],tray=[],score=0,high=readHigh(),sound=true,gameOver=false,finishSent=false;
let active=null,hover=null,pointer={x:0,y:0},particles=[],clearFlash=[],lastTime=performance.now(),toastTimer=0;
const snow=Array.from({length:36},function(_,i){return{x:(i*47)%W,y:(i*83)%H,r:1+(i%3)*.45,s:7+(i%5)*2,phase:i*.7};});

function emptyBoard(){return Array.from({length:BOARD_N},function(){return Array(BOARD_N).fill(null);});}
function readHigh(){if(tutorial)return 0;try{return Math.max(0,Number(localStorage.getItem('gamebox-festive-blocks-high'))||0);}catch(_){return 0;}}
function saveHigh(){if(tutorial)return;if(score>high){high=score;try{localStorage.setItem('gamebox-festive-blocks-high',String(high));}catch(_){}}settingsHighScore.textContent=String(high);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function bounds(cells){
 let maxX=0,maxY=0;cells.forEach(function(p){maxX=Math.max(maxX,p[0]);maxY=Math.max(maxY,p[1]);});
 return{w:maxX+1,h:maxY+1};
}
function randomPiece(){
 const cells=SHAPES[Math.floor(Math.random()*SHAPES.length)].map(function(p){return[p[0],p[1]];});
 return{cells:cells,color:COLORS[Math.floor(Math.random()*COLORS.length)],used:false};
}
function refillTray(){tray=[randomPiece(),randomPiece(),randomPiece()];}
function newGame(){
 if(official||tutorial)return;
 finishSent=false;board=emptyBoard();score=0;gameOver=false;particles=[];clearFlash=[];active=null;hover=null;refillTray();resultSheet.classList.remove('show');saveHigh();showToast('MERRY CHRISTMAS!');draw();
}
function canPlace(piece,row,col){
 if(!piece||piece.used)return false;
 if(tutorial&&(tutorialStep>=2||piece!==tray[tutorialStep]||row!==0||col!==(tutorialStep===0?0:7)))return false;
 for(let i=0;i<piece.cells.length;i++){
  const x=col+piece.cells[i][0],y=row+piece.cells[i][1];
  if(x<0||x>=BOARD_N||y<0||y>=BOARD_N||board[y][x])return false;
 }
 return true;
}
function anyFit(piece){
 const b=bounds(piece.cells);
 for(let r=0;r<=BOARD_N-b.h;r++)for(let c=0;c<=BOARD_N-b.w;c++)if(canPlace(piece,r,c))return true;
 return false;
}
function availableMove(){return tray.some(function(p){return !p.used&&anyFit(p);});}
function placePiece(index,row,col){
 const piece=tray[index];if(!canPlace(piece,row,col))return false;
 piece.cells.forEach(function(p){board[row+p[1]][col+p[0]]=piece.color;});
 piece.used=true;score+=piece.cells.length*10;tone(440,.045,'sine',.025,620);
 clearCompleted();
 if(tutorial){tutorialStep++;window.parent.postMessage({type:'elf-guide-festive-progress',step:tutorialStep},location.origin);if(tutorialStep===2)gameOver=true;return true;}
 if(tray.every(function(p){return p.used;}))refillTray();
 saveHigh();
 if(!availableMove())finishGame();
 return true;
}
function clearCompleted(){
 const rows=[],cols=[];
 for(let r=0;r<BOARD_N;r++)if(board[r].every(Boolean))rows.push(r);
 for(let c=0;c<BOARD_N;c++){let full=true;for(let r=0;r<BOARD_N;r++)if(!board[r][c]){full=false;break;}if(full)cols.push(c);}
 if(!rows.length&&!cols.length)return;
 const cells=new Set();
 rows.forEach(function(r){for(let c=0;c<BOARD_N;c++)cells.add(r+','+c);});
 cols.forEach(function(c){for(let r=0;r<BOARD_N;r++)cells.add(r+','+c);});
 clearFlash=[...cells].map(function(k){const p=k.split(',');return{r:+p[0],c:+p[1],life:.28};});
 cells.forEach(function(k){const p=k.split(','),r=+p[0],c=+p[1];spawnBurst(BOARD_X+c*STEP+CELL/2,BOARD_Y+r*STEP+CELL/2,board[r][c]);board[r][c]=null;});
 const lines=rows.length+cols.length;score+=lines*120+(lines>1?(lines-1)*80:0);
 showToast(lines>1?lines+' LINES!':'LINE CLEAR!');tone(lines>1?760:620,.13,'triangle',.04,lines>1?1120:860);
}
function finishGame(){
 if(gameOver)return;
 gameOver=true;saveHigh();resultScore.textContent=String(score);resultBest.textContent=String(high);
 if(managed&&!finishSent&&Number.isSafeInteger(score)&&score>=0&&(!official||launch.get('elfAttempt'))){
  finishSent=true;
  window.parent.postMessage({type:'elflympics-finish',version:1,game:'festive-blocks',attemptId:launch.get('elfAttempt'),score:score},location.origin);
 }else if(!managed){
  setTimeout(function(){if(gameOver)resultSheet.classList.add('show');},220);
 }
 tone(180,.28,'sawtooth',.03,90);
}
function showToast(text){clearTimeout(toastTimer);toastEl.textContent=text;toastEl.classList.add('show');toastTimer=setTimeout(function(){toastEl.classList.remove('show');},900);}
function spawnBurst(x,y,color){for(let i=0;i<7;i++){const a=Math.random()*Math.PI*2,s=30+Math.random()*65;particles.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.45+Math.random()*.25,max:.7,color:color});}if(particles.length>150)particles.splice(0,particles.length-150);}
function ensureAudio(){if(!sound)return null;try{window.AudioContext=window.AudioContext||window.webkitAudioContext;if(!window._festiveAudio)window._festiveAudio=new AudioContext();if(window._festiveAudio.state==='suspended')window._festiveAudio.resume();return window._festiveAudio;}catch(_){return null;}}
function tone(freq,dur,type,vol,endFreq){if(!sound)return;const ac=ensureAudio();if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(freq,ac.currentTime);if(endFreq)o.frequency.exponentialRampToValueAtTime(endFreq,ac.currentTime+dur);g.gain.setValueAtTime(vol||.02,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+dur);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+dur);}catch(_){}}

function roundRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function drawImage(key,x,y,w,h,alpha){
 const im=img[key];if(!(im&&im.complete&&im.naturalWidth))return false;
 ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;ctx.drawImage(im,x,y,w,h);ctx.restore();return true;
}
// Static, cached Christmas workshop scene. Gameplay remains on top.
const backdrop=document.createElement('canvas');backdrop.width=W*SCALE;backdrop.height=H*SCALE;
function buildBackdrop(){
 const c=backdrop.getContext('2d');c.scale(SCALE,SCALE);
 const wall=c.createLinearGradient(0,0,W,H);wall.addColorStop(0,'#244c3b');wall.addColorStop(.52,'#102d26');wall.addColorStop(1,'#081e1e');c.fillStyle=wall;c.fillRect(0,0,W,H);
 for(let x=0;x<W;x+=39){c.fillStyle='rgba(0,0,0,.16)';c.fillRect(x,0,2,H);c.fillStyle='rgba(255,255,255,.035)';c.fillRect(x+2,0,1,H);}
 // Warm woodwork and snowy window behind the game board.
 const wood=c.createLinearGradient(0,0,0,H);wood.addColorStop(0,'#865333');wood.addColorStop(.5,'#4d2b21');wood.addColorStop(1,'#301b18');
 c.fillStyle=wood;c.fillRect(0,0,13,H);c.fillRect(W-13,0,13,H);c.fillRect(0,79,W,8);
 const glow=c.createRadialGradient(195,42,4,195,42,235);glow.addColorStop(0,'rgba(255,196,105,.25)');glow.addColorStop(1,'rgba(255,196,105,0)');c.fillStyle=glow;c.fillRect(0,0,W,240);
 // Evergreen garland: layered needles, red berries, tiny gold lights.
 for(let x=4;x<W;x+=7){
  const y=76+6*Math.sin(x/39);
  for(let j=0;j<3;j++){c.save();c.translate(x,y+j*3);c.rotate(Math.sin(x*.23+j)*.9);c.strokeStyle=['#315c3c','#49734a','#759265'][j];c.lineWidth=2;c.beginPath();c.moveTo(-8,-7);c.lineTo(7,8);c.moveTo(-8,7);c.lineTo(7,-8);c.stroke();c.restore();}
 }
 for(let x=15,i=0;x<W;x+=26,i++){const y=77+6*Math.sin(x/39);c.fillStyle=i%2?'#d94c43':'#ffcb71';c.shadowColor=c.fillStyle;c.shadowBlur=i%2?0:9;c.beginPath();c.arc(x,y,2.6,0,Math.PI*2);c.fill();}c.shadowBlur=0;
 // Snow-dusted evergreens along the sides, mostly behind the playing area.
 function tree(x,y,h){c.fillStyle='#3e2821';c.fillRect(x-3,y+h*.73,6,h*.27);for(let i=0;i<4;i++){const top=y+i*h*.16,base=top+h*.40,half=h*(.12+i*.042);c.fillStyle=['#2b664d','#22543f','#194633','#153b30'][i];c.beginPath();c.moveTo(x,top);c.lineTo(x-half,base);c.quadraticCurveTo(x,base-6,x+half,base);c.closePath();c.fill();c.strokeStyle='rgba(222,242,230,.68)';c.lineWidth=2;c.beginPath();c.moveTo(x-half+3,base-2);c.quadraticCurveTo(x-5,base-7,x+half-3,base-2);c.stroke();}}
 tree(20,186,128);tree(371,199,123);tree(17,320,112);tree(374,329,116);
 // Warm wooden shelf beneath the board and behind the piece tray.
 c.fillStyle='#65402c';c.fillRect(0,421,W,9);c.fillStyle='#b17846';c.fillRect(0,421,W,2);
 const bottom=c.createLinearGradient(0,425,0,H);bottom.addColorStop(0,'#573827');bottom.addColorStop(1,'#271c1b');c.fillStyle=bottom;c.fillRect(0,430,W,H-430);
 for(let x=0;x<W;x+=52){c.fillStyle='rgba(0,0,0,.14)';c.fillRect(x,430,2,H-430);}
 function gift(x,y,w,h,color,ribbon){c.fillStyle='rgba(0,0,0,.2)';c.fillRect(x+3,y+4,w,h);c.fillStyle=color;c.fillRect(x,y,w,h);c.fillStyle=ribbon;c.fillRect(x+w*.43,y,w*.14,h);c.fillRect(x,y+h*.36,w,h*.14);c.strokeStyle=ribbon;c.lineWidth=2;c.beginPath();c.moveTo(x+w/2,y);c.bezierCurveTo(x+w*.1,y-14,x+w*.12,y-5,x+w/2,y);c.bezierCurveTo(x+w*.88,y-14,x+w*.9,y-5,x+w/2,y);c.stroke();}
 gift(13,609,31,26,'#af3338','#f3c974');gift(41,620,24,19,'#387450','#e9d49d');gift(337,609,37,29,'#2b6c4f','#e9c165');gift(316,622,24,20,'#9e3038','#f4d289');
}
buildBackdrop();
function drawSky(){ctx.drawImage(backdrop,0,0,W,H);}
function drawSnow(now){
 ctx.fillStyle='#fff';snow.forEach(function(s){const y=(s.y+(now*.001*s.s))%H;ctx.globalAlpha=.34+.22*Math.sin(now*.0015+s.phase);ctx.beginPath();ctx.arc(s.x,y,s.r,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
}
function drawScore(){
 ctx.save();
 ctx.fillStyle='rgba(17,25,30,.84)';roundRect(ctx,18,17,150,55,13);ctx.fill();roundRect(ctx,222,17,150,55,13);ctx.fill();
 ctx.fillStyle='#a9bac3';ctx.font='800 7px Inter, sans-serif';ctx.textAlign='center';ctx.fillText('SCORE',93,34);ctx.fillText('BEST',297,34);
 ctx.fillStyle='#fff';ctx.font='700 23px Fredoka, sans-serif';ctx.fillText(String(score),93,58);ctx.fillStyle='#ffd86a';ctx.fillText(String(high),297,58);
 ctx.restore();
}
function drawBoard(){
 ctx.save();
 ctx.shadowColor='rgba(24,68,92,.25)';ctx.shadowBlur=12;ctx.fillStyle='rgba(236,250,255,.90)';roundRect(ctx,BOARD_X-13,BOARD_Y-13,BOARD_SIZE+26,BOARD_SIZE+26,20);ctx.fill();ctx.shadowBlur=0;
 ctx.strokeStyle='rgba(77,149,180,.38)';ctx.lineWidth=2;roundRect(ctx,BOARD_X-13,BOARD_Y-13,BOARD_SIZE+26,BOARD_SIZE+26,20);ctx.stroke();
 for(let r=0;r<BOARD_N;r++)for(let c=0;c<BOARD_N;c++){
  const x=BOARD_X+c*STEP,y=BOARD_Y+r*STEP;
  ctx.fillStyle='rgba(88,171,206,.16)';roundRect(ctx,x,y,CELL,CELL,6);ctx.fill();
  ctx.strokeStyle='rgba(74,149,182,.14)';ctx.lineWidth=1;ctx.stroke();
  if(board[r][c])drawBlock(board[r][c],x,y,CELL,1);
 }
 if(hover&&active){
  const piece=tray[active.index],valid=canPlace(piece,hover.row,hover.col);
  piece.cells.forEach(function(p){
   const c=hover.col+p[0],r=hover.row+p[1];if(c<0||c>=BOARD_N||r<0||r>=BOARD_N)return;
   const x=BOARD_X+c*STEP,y=BOARD_Y+r*STEP;
   if(valid)drawBlock(piece.color,x,y,CELL,.43);
   else{ctx.fillStyle='rgba(218,55,66,.34)';roundRect(ctx,x,y,CELL,CELL,6);ctx.fill();}
  });
 }
 if(tutorial&&tutorialStep<2){ctx.save();ctx.strokeStyle='#d49b18';ctx.lineWidth=3;ctx.setLineDash([5,4]);const col=tutorialStep===0?0:7;for(let i=0;i<3;i++){const r=tutorialStep===0?0:i,c=tutorialStep===0?i:col;roundRect(ctx,BOARD_X+c*STEP+1,BOARD_Y+r*STEP+1,CELL-2,CELL-2,5);ctx.stroke();}ctx.restore();}
 clearFlash.forEach(function(f){ctx.fillStyle='rgba(255,255,255,'+(f.life/.28*.8)+')';roundRect(ctx,BOARD_X+f.c*STEP,BOARD_Y+f.r*STEP,CELL,CELL,6);ctx.fill();});
 ctx.restore();
}
function drawBlock(color,x,y,size,alpha){
 if(drawImage(color,x,y,size,size,alpha))return;
 const fall={red:'#e54b52',green:'#55b66c',yellow:'#f1c538',blue:'#48a9d5'};
 ctx.save();ctx.globalAlpha=alpha===undefined?1:alpha;ctx.fillStyle=fall[color]||'#fff';roundRect(ctx,x,y,size,size,5);ctx.fill();ctx.restore();
}
function drawDivider(){
 const y=439;ctx.save();ctx.fillStyle='#f7e9ef';roundRect(ctx,34,y,322,17,8);ctx.fill();
 ctx.save();roundRect(ctx,34,y,322,17,8);ctx.clip();
 for(let x=18;x<370;x+=28){ctx.fillStyle='#df6689';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+12,y);ctx.lineTo(x+24,y+17);ctx.lineTo(x+12,y+17);ctx.closePath();ctx.fill();}
 ctx.restore();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;roundRect(ctx,34,y,322,17,8);ctx.stroke();ctx.restore();
}
function trayPiecePosition(index,piece){
 const b=bounds(piece.cells),preview=20,g=3,w=b.w*preview+(b.w-1)*g,h=b.h*preview+(b.h-1)*g;
 return{x:SLOT_X[index]+(SLOT_W-w)/2,y:TRAY_Y+46+(55-h)/2,size:preview,gap:g};
}
function drawTray(){
 ctx.textAlign='center';ctx.font='800 7px Inter, sans-serif';ctx.fillStyle='#ffe6b2';ctx.fillText('DRAG A PIECE INTO THE BOARD',W/2,471);
 tray.forEach(function(piece,i){
  const x=SLOT_X[i],y=TRAY_Y+9;
  ctx.fillStyle=piece.used?'rgba(255,255,255,.22)':'rgba(255,255,255,.72)';roundRect(ctx,x,y,SLOT_W,SLOT_H-12,16);ctx.fill();
  ctx.strokeStyle=piece.used?'rgba(80,130,150,.12)':'rgba(255,255,255,.84)';ctx.lineWidth=2;ctx.stroke();
  if(tutorial&&i===tutorialStep){ctx.strokeStyle='#e8af36';ctx.lineWidth=4;roundRect(ctx,x,y,SLOT_W,SLOT_H-12,16);ctx.stroke();}
  if(piece.used)return;
  if(active&&active.index===i)return;
  const pos=trayPiecePosition(i,piece);
  piece.cells.forEach(function(p){drawBlock(piece.color,pos.x+p[0]*(pos.size+pos.gap),pos.y+p[1]*(pos.size+pos.gap),pos.size,1);});
 });
 if(active){
  const piece=tray[active.index],b=bounds(piece.cells),size=24,g=3,w=b.w*size+(b.w-1)*g,h=b.h*size+(b.h-1)*g;
  const x=pointer.x-w/2,y=pointer.y-66-h/2;
  ctx.save();ctx.shadowColor='rgba(0,0,0,.24)';ctx.shadowBlur=12;piece.cells.forEach(function(p){drawBlock(piece.color,x+p[0]*(size+g),y+p[1]*(size+g),size,1);});ctx.restore();
 }
}
function drawParticles(){
 particles.forEach(function(p){ctx.globalAlpha=clamp(p.life/p.max,0,1);ctx.fillStyle=p.color==='yellow'?'#ffe274':p.color==='red'?'#ff8690':p.color==='green'?'#91e0aa':'#9bdcf2';ctx.beginPath();ctx.arc(p.x,p.y,2.2,0,Math.PI*2);ctx.fill();});ctx.globalAlpha=1;
}
function draw(now){
 ctx.clearRect(0,0,W,H);drawSky();drawSnow(now||performance.now());if(!demo)drawScore();drawBoard();drawDivider();drawTray();drawParticles();
}

function logicalPoint(ev){
 const r=canvas.getBoundingClientRect();return{x:(ev.clientX-r.left)*W/r.width,y:viewTop+(ev.clientY-r.top)*viewHeight/r.height};
}
function slotAt(x,y){if(y<TRAY_Y||y>TRAY_Y+SLOT_H)return -1;for(let i=0;i<3;i++)if(x>=SLOT_X[i]&&x<=SLOT_X[i]+SLOT_W)return i;return -1;}
function updateHover(){
 if(!active){hover=null;return;}
 const piece=tray[active.index],b=bounds(piece.cells);
 const liftedY=pointer.y-66;
 const col=Math.round((pointer.x-BOARD_X-(b.w*STEP-STEP)/2-CELL/2)/STEP);
 const row=Math.round((liftedY-BOARD_Y-(b.h*STEP-STEP)/2-CELL/2)/STEP);
 hover={row:row,col:col};
}
canvas.addEventListener('pointerdown',function(ev){
 if(gameOver||active||ev.isPrimary===false||(ev.pointerType==='mouse'&&ev.button!==0))return;ensureAudio();const p=logicalPoint(ev),i=slotAt(p.x,p.y);if(i<0||tray[i].used||(tutorial&&i!==tutorialStep))return;
 active={index:i,id:ev.pointerId};pointer=p;updateHover();canvas.classList.add('dragging');try{canvas.setPointerCapture(ev.pointerId);}catch(_){}draw();
});
window.addEventListener('pointermove',function(ev){if(!active||active.id!==ev.pointerId)return;pointer=logicalPoint(ev);updateHover();draw();},true);
function release(ev){
 if(!active||active.id!==ev.pointerId)return;
 if(Number.isFinite(ev.clientX)&&Number.isFinite(ev.clientY)){pointer=logicalPoint(ev);updateHover();}
 if(hover)placePiece(active.index,hover.row,hover.col);
 active=null;hover=null;canvas.classList.remove('dragging');draw();
}
window.addEventListener('pointerup',release,true);
function cancelDrag(ev){if(active&&(!ev||active.id===ev.pointerId)){active=null;hover=null;canvas.classList.remove('dragging');draw();}}
window.addEventListener('pointercancel',cancelDrag,true);canvas.addEventListener('lostpointercapture',cancelDrag);window.addEventListener('blur',()=>cancelDrag());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelDrag();});

function update(dt,now){
 particles=particles.filter(function(p){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=55*dt;return p.life>0;});
 clearFlash=clearFlash.filter(function(f){f.life-=dt;return f.life>0;});
 draw(now);
}
function loop(now){const dt=Math.min(.035,(now-lastTime)/1000);lastTime=now;update(dt,now);requestAnimationFrame(loop);}

document.getElementById('menuButton').addEventListener('click',function(){settingsHighScore.textContent=String(high);settingsSheet.classList.add('show');});
document.getElementById('closeSettings').addEventListener('click',function(){settingsSheet.classList.remove('show');});
document.getElementById('soundButton').addEventListener('click',function(){sound=!sound;soundState.textContent=sound?'On':'Off';if(sound)tone(520,.06,'sine',.025,700);});
document.getElementById('howToButton').addEventListener('click',function(){settingsSheet.classList.remove('show');howToSheet.classList.add('show');});
document.getElementById('closeHowTo').addEventListener('click',function(){howToSheet.classList.remove('show');});
document.getElementById('howToDone').addEventListener('click',function(){howToSheet.classList.remove('show');});
document.getElementById('restartButton').addEventListener('click',function(){settingsSheet.classList.remove('show');newGame();});
document.getElementById('playAgainButton').addEventListener('click',newGame);

board=emptyBoard();refillTray();settingsHighScore.textContent=String(high);
if(tutorial){sound=false;document.body.classList.add('festive-tutorial');document.querySelector('.hud').hidden=true;document.querySelector('.hud').style.display='none';tray=[{cells:[[0,0],[1,0],[2,0]],color:'red',used:false},{cells:[[0,0],[0,1],[0,2]],color:'blue',used:false},{cells:[[0,0]],color:'green',used:false}];for(let c=3;c<BOARD_N;c++)board[0][c]=COLORS[(c-3)%COLORS.length];for(let r=3;r<BOARD_N;r++)board[r][7]=COLORS[(r-2)%COLORS.length];}
requestAnimationFrame(loop);
if(demo&&window.ElfDemo)window.ElfDemo.run(async d=>{
 await d.wait(180);
 // A mixed-colour row and column, using the actual drag and clear engine.
 board=emptyBoard();
 tray=[
  {cells:[[0,0],[1,0],[2,0]],color:'red',used:false},
  {cells:[[0,0],[0,1],[0,2]],color:'blue',used:false},
  {cells:[[0,0],[1,0],[0,1],[1,1]],color:'green',used:false}
 ];
 for(let c=3;c<BOARD_N;c++)board[0][c]=COLORS[(c-3)%COLORS.length];
 for(let r=3;r<BOARD_N;r++)board[r][7]=COLORS[(r-2)%COLORS.length];
 const pt=(x,y)=>d.at(x,y-viewTop,W,viewHeight,canvas);
 const source=i=>pt(SLOT_X[i]+SLOT_W/2,TRAY_Y+SLOT_H/2);
 const target=(i,r,c)=>{const b=bounds(tray[i].cells);return pt(BOARD_X+c*STEP+(b.w*STEP-STEP)/2+CELL/2,BOARD_Y+r*STEP+(b.h*STEP-STEP)/2+CELL/2+66);};
 draw();
 await d.say("Touch a block in the tray and keep your finger down.",source(0));
 await d.say("Drag it into the gap to complete the row. Colours do not need to match!",target(0,0,0));
 await d.gesture(canvas,source(0),target(0,0,0),700);
 await d.wait(650);
 if(board[0].some(Boolean))throw Error("Mixed-colour row clear not demonstrated");
 await d.say("The whole row clears, even with different colours.");
 await d.say("Fill a column with any colours in exactly the same way.",target(1,0,7));
 await d.gesture(canvas,source(1),target(1,0,7),700);
 await d.wait(650);
 if(board.some(row=>row[7]))throw Error("Mixed-colour column clear not demonstrated");
 await d.say("Complete rows or columns to earn points. No colour matching needed!");
});
})();
