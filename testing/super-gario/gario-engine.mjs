// Deterministic host-authoritative platformer; no networking, DOM, clock or random dependencies.
export const W=320,H=360,GROUND=240,OFFSET=90,TETHER=190,STEP=1/60;
export const CHARACTERS=['Gario','Luci'];
export const WORLDS=['The Woodland','The Forbidden Tunnel','Mount Climax','Baron’s Castle','The Final Ascent'];
export const STORY_LINES=['The Baron stole the Golden Key. Adventure begins!','Find the hidden hearts.','Get past the woodland guard.','The tunnel hides another path.','The floor switches reveal the way.','Past the tunnel guardian!','The mountain rises ahead.','Teamwork unlocks the route.','Escape the mountain’s eruption.','The Baron has locked the route.','Find the keep’s switches.','The last guard awaits.','The summit is within reach.','The final switches must be opened.','Reach Mount Climax!'];
export const TITLES=['Into the Woods','Mushroom Mischief','The Woodpecker','Slippery Passage','Deep Trouble','The Tunnel Guard','Stamina Test','Peak Performance','The Eruption','Locked Out','Baron’s Keep','Baron’s Last Stand','Together at Last','Finding the Sweet Spot','The Final Ascent'];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), overlap=(x,w,l,r)=>x+w>l&&x<r;
export const cleanInput=d=>d&&Object.keys(d).sort().join(',')==='action,jump,left,right'&&Object.values(d).every(v=>typeof v==='boolean')?{left:d.left,right:d.right,jump:d.jump,action:d.action}:null;
export const blankInput=()=>({left:false,right:false,jump:false,action:false});
export function levelSpec(n,mode){
 if(!Number.isInteger(n)||n<0||n>=15||!['solo','coop'].includes(mode))throw Error('Invalid stage');
 const floors=[],plats=[],coins=[],foes=[],gateType=n%3===1||n===14?'dual':n%3===2?'relay':'none';let x=0;
 for(let i=0;i<6+n%3;i++){
  const w=177+(i*13+n*7)%37;floors.push({x,y:GROUND,w,h:30});plats.push(floors.at(-1));
  if(i>0&&!(i===3&&gateType!=='none')){const y=168+(i*11+n*3)%30;plats.push({x:x+40,y,w:84,h:12});coins.push({x:x+76,y:y-12,on:true});
    if(i>1&&(i+n)%3!==0){foes.push({base:x+115,x:x+115,y:224,kind:(i+n)%2?'cat':'chicken',hits:1,on:true})}}
  x+=w+26+(i*7+n*3)%15;
 }
 // Gate and two switches sit on the same broad platform: no procedural unreachable switches.
 const bridge=floors[3];
 const challenge=gateType==='none'?null:{type:mode==='solo'?'single':gateType,plateA:bridge.x+24,plateB:bridge.x+100,gate:bridge.x+147,hold:0,open:false};
 const goal=floors.at(-1).x+floors.at(-1).w-42,world=floors.at(-1).x+floors.at(-1).w;
 if(n%3===2)foes.push({base:goal-70,x:goal-70,y:224,kind:'guard',hits:2,on:true});
 return {floors,plats,coins,foes,challenge,goal,world};
}
export function makeGame(mode='solo',characters=['Gario']){
 if(mode==='solo'&&characters.length!==1||mode==='coop'&&characters.length!==2||!['solo','coop'].includes(mode)||!characters.every(c=>CHARACTERS.includes(c))||new Set(characters).size!==characters.length)throw Error('Choose distinct characters');
 const game={v:1,mode,characters:[...characters],level:0,phase:'story',score:0,stageScore:0,tick:0,cam:0,players:[],lastInputs:[],inputs:[],jumpQueue:[],actionQueue:[],levelData:null,endingTick:0};
 resetStage(game);return game;
}
function resetStage(g){
 g.levelData=levelSpec(g.level,g.mode);g.players=g.characters.map((name,i)=>({name,x:30+i*27,y:GROUND-24,vy:0,ground:true,coyote:5,face:1,hp:3,inv:0,checkpoint:30+i*27}));
 g.lastInputs=g.players.map(blankInput);g.inputs=g.players.map(blankInput);g.jumpQueue=g.players.map(()=>0);g.actionQueue=g.players.map(()=>false);g.cam=0;g.phase='story';g.stageScore=g.score;
}
export function command(g,cmd){
 if(cmd!=='start')return false;
 if(g.phase==='story'){g.phase='play';return true}
 if(g.phase==='stage-complete'){g.level++;resetStage(g);g.phase='story';return true}
 if(g.phase==='lost'){g.score=g.stageScore;resetStage(g);g.phase='play';return true}
 if(g.phase==='finale'&&g.tick-g.endingTick>240){g.level=0;g.score=0;resetStage(g);return true}
 return false;
}
export function setInput(g,slot,value){
 const input=cleanInput(value);if(!input||!Number.isInteger(slot)||!g.inputs[slot])return false;
 if(input.jump&&!g.inputs[slot].jump)g.jumpQueue[slot]=7;
 if(input.action&&!g.inputs[slot].action)g.actionQueue[slot]=true;
 g.inputs[slot]=input;return true;
}
export function clearInputs(g){for(let i=0;i<g.inputs.length;i++){g.inputs[i]=blankInput();g.jumpQueue[i]=0;g.actionQueue[i]=false}}
const onPlate=(p,x)=>p.ground&&p.y+24>=GROUND-1&&Math.abs(p.x+8-x)<14;
function hurt(g,p,fall=false){
 if(!fall&&p.inv)return;
 p.hp--;p.inv=80;if(p.hp<=0){g.phase='lost';clearInputs(g);return}
 const floors=g.levelData.floors,partner=g.players.find(x=>x!==p);
 let checkpoint=p.checkpoint;
 if(partner&&Math.abs(checkpoint-partner.x)>TETHER-25){
  const safe=floors.find(f=>partner.x>=f.x&&partner.x<f.x+f.w)||floors.filter(f=>f.x<=partner.x).at(-1)||floors[0];
  checkpoint=clamp(partner.x-32,safe.x+16,safe.x+safe.w-45);
 }
 p.x=checkpoint;p.y=GROUND-24;p.vy=0;p.ground=true;p.coyote=5;
}
function updateChallenge(g,actions=[]){
 const ch=g.levelData.challenge;if(!ch||ch.open)return;
 if(ch.type==='single'){if(onPlate(g.players[0],ch.plateB))ch.hold+=actions[0]?6:1;else ch.hold=0;if(ch.hold>=18)ch.open=true}
 if(ch.type==='dual'){const [a,b]=g.players;const together=(onPlate(a,ch.plateA)&&onPlate(b,ch.plateB))||(onPlate(b,ch.plateA)&&onPlate(a,ch.plateB));ch.hold=together?ch.hold+(actions.some(Boolean)?5:1):0;if(ch.hold>=30)ch.open=true}
 if(ch.type==='relay'){const [a,b]=g.players;const held=onPlate(a,ch.plateA)||onPlate(b,ch.plateA);ch.hold=held?Math.min(30,ch.hold+1):0;if(held&&g.players.some(p=>p.x>=ch.gate+16)){ch.open=true;ch.hold=30}}
}
export function step(g){
 g.tick++;if(g.phase!=='play')return;
 const d=g.levelData,ch=d.challenge,actions=[...g.actionQueue];
 for(let i=0;i<g.players.length;i++){
  const p=g.players[i],inp=g.inputs[i],other=g.players[1-i];if(p.inv)p.inv--;
  const dx=(Number(inp.right)-Number(inp.left))*2.9,prevBottom=p.y+24,oldX=p.x;
  if(dx)p.face=Math.sign(dx);p.x=clamp(p.x+dx,0,d.world-16);
  if(other)p.x=clamp(p.x,other.x-TETHER,other.x+TETHER);
  if(ch&&!ch.open){
   let allowed=false;
   if(ch.type==='relay')allowed=g.players.some(q=>q!==p&&onPlate(q,ch.plateA));
   if(!allowed&&oldX<=ch.gate-16&&p.x>ch.gate-16)p.x=ch.gate-16;
   if(!allowed&&oldX>ch.gate-16&&oldX<ch.gate+12)p.x=ch.gate-16;
  }
  if(g.jumpQueue[i]>0&&(p.ground||p.coyote>0)){p.vy=-9.8;p.ground=false;p.coyote=0;g.jumpQueue[i]=0}
  else g.jumpQueue[i]=Math.max(0,g.jumpQueue[i]-1);g.actionQueue[i]=false;p.vy=Math.min(15,p.vy+.45);p.y+=p.vy;p.ground=false;
  for(const a of d.plats)if(overlap(p.x,16,a.x,a.x+a.w)&&prevBottom<=a.y+0.01&&p.y+24>=a.y&&p.vy>=0){p.y=a.y-24;p.vy=0;p.ground=true;if(a.y===GROUND)p.checkpoint=clamp(p.x,a.x+16,a.x+a.w-45)}
  p.coyote=p.ground?5:Math.max(0,p.coyote-1);
  if(p.y>GROUND+64){hurt(g,p,true);if(g.phase!=='play')return;continue}
  for(const c of d.coins)if(c.on&&Math.abs(p.x+8-c.x)<15&&Math.abs(p.y+12-c.y)<20){c.on=false;g.score+=100}
  for(const enemy of d.foes)if(enemy.on&&Math.abs(p.x+8-enemy.x)<15&&p.y+24>enemy.y&&p.y<enemy.y+16){
    if(p.vy>0&&prevBottom<=enemy.y+5){enemy.hits--;if(enemy.hits<=0){enemy.on=false;g.score+=200}p.vy=-6.8}
    else hurt(g,p);
  }
  if(g.phase!=='play')return;
 }
 for(const enemy of d.foes)enemy.x=enemy.base+Math.sin(g.tick/40+enemy.base)*18;
 updateChallenge(g,actions);
 if((!ch||ch.open)&&g.players.every(p=>p.x+8>=d.goal-12&&p.ground)){
  g.score+=500;clearInputs(g);
  if(g.level===14){g.phase='finale';g.endingTick=g.tick}else g.phase='stage-complete';
 }
 const center=g.players.reduce((n,p)=>n+p.x+8,0)/g.players.length;
 g.cam=clamp(center-W/2,0,Math.max(0,d.world-W));
}
export function snapshot(g){
 return {v:1,mode:g.mode,level:g.level,phase:g.phase,tick:g.tick,score:g.score,cam:g.cam,endingTick:g.endingTick,
  players:g.players.map(p=>({name:p.name,x:p.x,y:p.y,face:p.face,hp:p.hp,inv:p.inv,ground:p.ground})),
  coins:g.levelData.coins.map(c=>c.on),foes:g.levelData.foes.map(e=>({x:e.x,on:e.on,hits:e.hits})),challenge:g.levelData.challenge?{open:g.levelData.challenge.open,hold:g.levelData.challenge.hold}:null};
}
export function validateSnapshot(s,mode){
 if(!s||s.v!==1||s.mode!==mode||!['story','play','stage-complete','lost','finale'].includes(s.phase)||!Number.isInteger(s.level)||s.level<0||s.level>14||!Number.isSafeInteger(s.tick)||s.tick<0||!Number.isSafeInteger(s.score)||s.score<0||!Number.isFinite(s.cam)||s.cam<0||!Number.isFinite(s.endingTick))return false;
 const d=levelSpec(s.level,mode);if(s.cam>d.world-W+1||!Array.isArray(s.players)||s.players.length!==(mode==='coop'?2:1)||new Set(s.players.map(p=>p.name)).size!==s.players.length)return false;
 if(s.players.some(p=>!CHARACTERS.includes(p.name)||!Number.isFinite(p.x)||p.x<0||p.x>d.world||!Number.isFinite(p.y)||p.y<0-500||p.y>GROUND+100||!Number.isInteger(p.hp)||p.hp<0||p.hp>3||![-1,1].includes(p.face)||typeof p.ground!=='boolean'||!Number.isFinite(p.inv)))return false;
 return Array.isArray(s.coins)&&s.coins.length===d.coins.length&&s.coins.every(x=>typeof x==='boolean')&&Array.isArray(s.foes)&&s.foes.length===d.foes.length&&s.foes.every(e=>e&&Number.isFinite(e.x)&&e.x>=0&&e.x<=d.world&&typeof e.on==='boolean'&&Number.isInteger(e.hits))&&(d.challenge?typeof s.challenge?.open==='boolean'&&Number.isFinite(s.challenge.hold):s.challenge===null);
}
export function hint(s){
 const d=levelSpec(s.level,s.mode),c=d.challenge;if(!c||s.challenge.open)return s.level===14?(s.mode==='coop'?'Both climbers reach the summit!':'Reach the summit!'):(s.mode==='coop'?'Reach the flag together.':'Reach the flag.');
 return c.type==='single'?'Stand on the switch to open the gate.':c.type==='dual'?'Both players: stand on separate switches until the gate opens.':'One player holds the first switch; the other crosses the gate to latch it open.';
}
