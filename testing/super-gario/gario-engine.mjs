// Super Gario V4: individually authored, deterministic platform-adventure stages.
// Engine is shared by the host, solo player and guest; no clock, random, DOM or network I/O.
export const W=320,H=360,VIEW=224,GROUND=240,OFFSET=82,TETHER=190,STEP=1/60;
export const CHARACTERS=['Gario','Luci'];
export const WORLDS=['The Woodland','The Forbidden Tunnel','Mount Climax','Baron’s Castle','The Final Ascent'];
export const TITLES=['Into the Woods','Mushroom Mischief','Rooster’s Roost','Crystal Passage','Deep Trouble','The Mine Guard','The Pine Ridge','High Wire','The Eruption','Locked Out','Baron’s Keep','Baron’s Last Stand','Together at Last','The Star Pass','The Final Ascent'];
export const STORY_LINES=['Cross the willow glade and learn the leap.','Scale the mushroom steps to the forest lock.','Enter the canopy and evade the rooster patrol.','Jump the crystal terraces deep underground.','Cross the underground lake to the floodgate.','Get past the mine guardian and escape the cave.','Climb narrow mountain ledges above the valley.','Unlock the bridge and cross the mountain gorge.','Leap the lava and time the vent bursts.','Find the Golden Key to unlock Baron’s moat.','Climb the keep stairs and unlock its portcullis.','Outwit the crown-wearing guard in the towers.','Cross the cloud bridge and work together.','Reach the two star switches above the clouds.','The summit and the final gate await!'];
// Each tuple is [walkable width, top Y, gap after]. These are authored routes, not randomized variations.
// The routes are deliberately accessible to the same physics at both player counts.
const ROUTES=[
 {theme:'glade',sections:[[320,240,0],[200,224,0],[98,208,49],[254,240,45],[116,214,0],[90,190,39],[230,230,32],[210,240,0]],foes:[[2,55,'chicken'],[4,64,'cat'],[6,105,'cat']],decor:[[0,90,49,75],[0,176,83,61],[1,48,48,48],[3,55,52,72],[4,20,54,64],[6,34,43,76]],hazards:[]},
 {theme:'mushroom',sections:[[150,240,30],[72,213,38],[88,187,34],[230,190,35],[76,169,43],[105,206,32],[78,177,44],[98,150,42],[166,204,28],[210,240,0]],gate:[3,'dual'],foes:[[1,34,'cat'],[5,61,'chicken']],decor:[[0,54,46,54],[5,34,44,54],[8,24,38,68]],hazards:[[6,70,15,'thorn']]},
 {theme:'canopy',sections:[[172,240,0],[140,210,0],[95,180,47],[218,180,34],[72,205,0],[96,226,0],[206,240,41],[100,212,45],[110,184,33],[220,204,0]],gate:[3,'relay'],foes:[[2,32,'chicken'],[5,48,'chicken'],[6,80,'guard'],[8,49,'chicken']],decor:[[1,24,50,45],[2,18,47,40],[7,18,45,58],[8,22,52,55]],hazards:[[0,70,16,'thorn']]},
 {theme:'crystal',sections:[[302,208,0],[206,232,42],[70,202,0],[95,174,42],[265,216,0],[80,188,44],[155,220,0],[72,190,44],[242,228,0]],foes:[[1,102,'cat'],[4,70,'cat'],[6,80,'chicken']],decor:[[0,34,48,65],[4,96,42,72],[6,18,56,65],[8,42,44,74]],ceilings:[[0,120,40,146,91],[4,50,48,146,92],[8,48,65,110,76]],hazards:[[1,48,15,'crystal']]},
 {theme:'lake',sections:[[130,223,55],[65,233,50],[67,218,44],[224,204,42],[80,211,48],[72,189,48],[156,218,46],[70,223,48],[68,205,45],[214,221,0]],gate:[3,'dual'],foes:[[6,70,'cat']],decor:[[0,26,56,56],[6,18,44,60],[9,45,54,86]],hazards:[[4,41,12,'crystal']]},
 {theme:'mine',sections:[[215,228,0],[112,190,0],[140,210,40],[228,184,39],[78,218,50],[114,239,45],[184,216,0],[224,189,42],[172,216,0]],gate:[3,'relay'],foes:[[1,48,'cat'],[2,66,'chicken'],[6,77,'guard']],decor:[[0,40,47,50],[5,22,48,56],[7,52,51,69],[8,23,42,70]],ceilings:[[0,91,45,103,99],[7,89,51,94,70]],hazards:[[5,58,15,'spikes']]},
 {theme:'pines',sections:[[210,240,0],[90,210,0],[85,180,0],[95,160,47],[164,185,39],[92,224,43],[178,200,0],[94,168,0],[92,140,46],[190,164,0]],foes:[[1,42,'chicken'],[4,84,'cat']],decor:[[0,26,38,55],[4,22,42,52],[6,38,52,62]],hazards:[[5,41,12,'ice']]},
 {theme:'gorge',sections:[[118,222,48],[68,180,43],[92,207,38],[250,180,53],[61,176,50],[78,207,45],[156,222,50],[65,193,52],[63,178,44],[188,204,0]],gate:[3,'dual'],foes:[[2,44,'cat'],[6,64,'chicken']],decor:[[0,26,43,52],[6,14,37,49],[6,88,72,52]],hazards:[[5,42,12,'ice']]},
 {theme:'lava',sections:[[132,207,44],[75,232,48],[101,205,38],[226,198,43],[64,170,46],[97,206,52],[167,230,46],[78,208,47],[88,174,40],[201,207,0]],gate:[3,'relay'],foes:[[2,64,'cat'],[6,108,'chicken']],decor:[[0,22,38,58],[6,16,48,50],[9,24,50,55]],hazards:[[1,38,14,'vent'],[5,50,16,'vent'],[8,44,15,'vent']]},
 {theme:'moat',sections:[[324,240,38],[82,202,0],[88,232,46],[270,212,32],[84,181,0],[112,211,0],[260,240,42],[102,214,0],[230,240,0]],gate:[3,'key'],foes:[[1,41,'cat'],[5,69,'chicken']],decor:[[0,45,45,54],[0,145,75,65],[5,16,40,58],[6,60,50,72]],hazards:[[2,42,14,'spikes']]},
 {theme:'keep',sections:[[225,240,0],[106,211,0],[95,184,35],[244,165,38],[99,189,0],[114,216,0],[186,240,44],[104,209,0],[100,178,0],[255,154,0]],gate:[3,'dual'],foes:[[1,49,'chicken'],[4,45,'cat'],[6,75,'chicken']],decor:[[0,30,40,52],[0,125,76,56],[6,38,45,62],[9,40,44,75]],ceilings:[[0,90,42,94,96],[6,87,63,72,74]],hazards:[[5,52,16,'spikes']]},
 {theme:'towers',sections:[[113,220,43],[80,192,42],[71,162,49],[221,190,40],[87,218,45],[118,183,38],[187,207,42],[96,175,41],[80,205,44],[260,207,0]],gate:[3,'relay'],foes:[[1,44,'cat'],[4,46,'chicken'],[9,157,'guard']],decor:[[0,15,38,51],[5,18,42,56],[6,41,49,62],[9,30,42,61]],hazards:[[2,34,12,'spikes']]},
 {theme:'clouds',sections:[[118,230,49],[68,200,42],[84,165,47],[226,180,46],[79,215,48],[66,181,39],[102,214,37],[155,190,47],[65,158,50],[84,184,42],[192,205,0]],gate:[3,'relay'],foes:[[2,42,'chicken'],[7,85,'cat']],decor:[[0,28,39,52],[6,22,35,47],[7,35,58,62],[10,28,48,74]],hazards:[[5,34,12,'ice']]},
 {theme:'stars',sections:[[118,220,51],[68,190,45],[78,162,48],[238,182,49],[67,154,45],[88,186,48],[102,216,38],[165,189,47],[65,162,52],[72,134,44],[210,166,0]],gate:[3,'dual'],foes:[[2,40,'cat'],[6,56,'chicken']],decor:[[0,20,43,50],[7,23,43,50],[7,90,71,47],[10,34,40,72]],hazards:[[5,44,14,'crystal']]},
 {theme:'summit',sections:[[183,240,0],[107,206,0],[88,174,36],[252,156,43],[82,174,0],[100,146,42],[98,169,0],[215,146,47],[82,177,0],[86,143,0],[240,126,0]],gate:[3,'dual'],foes:[[1,48,'chicken'],[4,47,'cat'],[7,89,'guard'],[9,37,'chicken']],decor:[[0,29,48,57],[6,18,42,45],[7,58,36,62]],hazards:[[5,44,14,'ice']]}
];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), overlap=(x,w,l,r)=>x+w>l&&x<r;
export const cleanInput=d=>d&&Object.keys(d).sort().join(',')==='action,jump,left,right'&&Object.values(d).every(v=>typeof v==='boolean')?{left:d.left,right:d.right,jump:d.jump,action:d.action}:null;
export const blankInput=()=>({left:false,right:false,jump:false,action:false});
const geometry=new Map();
export function levelSpec(n,mode){
 if(!Number.isInteger(n)||n<0||n>=15||!['solo','coop'].includes(mode))throw Error('Invalid stage');
 const cacheKey=n+':'+mode;
 if(!geometry.has(cacheKey)){
  const route=ROUTES[n],floors=[],plats=[],coins=[],foes=[],hazards=[],ceilings=[];let x=0;
  for(let i=0;i<route.sections.length;i++){const [w,y,gap]=route.sections[i];const p={x,y,w,h:30,kind:'floor'};floors.push(p);plats.push(p);if(i>0){coins.push({x:x+w*.48,y:y-30,on:true});if(gap>43&&i<route.sections.length-1)coins.push({x:x+w+gap/2,y:Math.min(y,route.sections[i+1][1])-40,on:true})}x+=w+gap}
  for(const [i,at,dy,w] of route.decor){const f=floors[i],p={x:f.x+at,y:f.y-dy,w,h:12,kind:'ledge'};plats.push(p);coins.push({x:p.x+p.w/2,y:p.y-16,on:true})}
  for(const [i,at,y,w,h] of route.ceilings??[]){const f=floors[i];ceilings.push({x:f.x+at,y,w,h})}
  for(const [i,at,kind] of route.foes){const f=floors[i],base=f.x+at,amp=Math.min(kind==='guard'?15:12,at-15,f.w-at-15);foes.push({base,x:base,y:f.y-16,kind,hits:kind==='guard'?2:1,on:true,amp,speed:kind==='chicken'?24:kind==='guard'?46:35})}
  for(const [i,at,w,kind] of route.hazards){const f=floors[i];hazards.push({x:f.x+at-w/2,y:f.y,w,h:kind==='vent'?28:12,kind,phase:i*31+n*13})}
  const last=floors.at(-1),goal=last.x+last.w-42,world=last.x+last.w;
  let challenge=null;
  if(route.gate){const [i,type]=route.gate,f=floors[i];challenge={type:type==='key'?'key':mode==='solo'?'single':type,plateA:f.x+25,plateB:f.x+94,gate:f.x+145,y:f.y,hold:0,open:false,keyX:f.x+72,keyY:f.y-20}}
  geometry.set(cacheKey,{theme:route.theme,floors,plats,coins,foes,hazards,ceilings,challenge,goal,goalY:last.y,world});
 }
 // Snapshot consumers cannot mutate shared authoritative geometry.
 // Deep-clone this small authored spec; each game owns independent state.
 const d=geometry.get(cacheKey);return {theme:d.theme,floors:d.floors.map(x=>({...x})),plats:d.plats.map(x=>({...x})),coins:d.coins.map(x=>({...x})),foes:d.foes.map(x=>({...x})),hazards:d.hazards.map(x=>({...x})),ceilings:d.ceilings.map(x=>({...x})),challenge:d.challenge&&{...d.challenge},goal:d.goal,goalY:d.goalY,world:d.world};
}
export function hazardActive(h,tick){return h.kind!=='vent'||(tick+h.phase)%144<86}
export function makeGame(mode='solo',characters=['Gario']){
 if(mode==='solo'&&characters.length!==1||mode==='coop'&&characters.length!==2||!['solo','coop'].includes(mode)||!characters.every(c=>CHARACTERS.includes(c))||new Set(characters).size!==characters.length)throw Error('Choose distinct characters');
 const g={v:2,mode,characters:[...characters],level:0,phase:'story',score:0,stageScore:0,tick:0,cam:0,players:[],lastInputs:[],inputs:[],jumpQueue:[],actionQueue:[],levelData:null,endingTick:0};
 resetStage(g);return g;
}
function resetStage(g){
 g.levelData=levelSpec(g.level,g.mode);const y=g.levelData.floors[0].y;
 g.players=g.characters.map((name,i)=>({name,x:30+i*27,y:y-24,vy:0,ground:true,coyote:5,face:1,moving:false,hp:3,inv:0,checkpoint:30+i*27,checkpointY:y}));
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
export function clearInputs(g){for(let i=0;i<g.inputs.length;i++){g.inputs[i]=blankInput();g.jumpQueue[i]=0;g.actionQueue[i]=false;if(g.players?.[i])g.players[i].moving=false}}
const onPlate=(p,x,y)=>p.ground&&Math.abs(p.y+24-y)<1&&Math.abs(p.x+8-x)<14;
function nearestSafe(d,f,x){
 let q=clamp(x,f.x+10,f.x+f.w-18);for(const h of d.hazards)if(h.y===f.y&&q+24>h.x&&q-8<h.x+h.w)q=clamp(h.x-24,f.x+10,f.x+f.w-18);return q;
}
function hurt(g,p,fall=false){
 if(!fall&&p.inv)return;
 p.hp--;p.inv=100;if(p.hp<=0){g.phase='lost';clearInputs(g);return}
 const d=g.levelData,floors=d.floors,partner=g.players.find(x=>x!==p);
 let checkpoint=p.checkpoint,cy=p.checkpointY??floors[0].y;
 if(partner&&Math.abs(checkpoint-partner.x)>TETHER-25){
  const safe=floors.find(f=>partner.x>=f.x&&partner.x<f.x+f.w)||floors.filter(f=>f.x<=partner.x).at(-1)||floors[0];
  checkpoint=nearestSafe(d,safe,partner.x-32);cy=safe.y;
 }
 p.moving=false;p.x=checkpoint;p.y=cy-24;p.vy=0;p.ground=true;p.coyote=5;
}
function updateChallenge(g,actions=[]){
 const ch=g.levelData.challenge;if(!ch||ch.open)return;
 if(ch.type==='key'){if(g.players.some(p=>Math.abs(p.x+8-ch.keyX)<14&&Math.abs(p.y+12-ch.keyY)<20)){ch.open=true;ch.hold=30;g.score+=300}return}
 if(ch.type==='single'){if(onPlate(g.players[0],ch.plateB,ch.y))ch.hold+=actions[0]?6:1;else ch.hold=0;if(ch.hold>=18)ch.open=true}
 if(ch.type==='dual'){const [a,b]=g.players;const together=(onPlate(a,ch.plateA,ch.y)&&onPlate(b,ch.plateB,ch.y))||(onPlate(b,ch.plateA,ch.y)&&onPlate(a,ch.plateB,ch.y));ch.hold=together?ch.hold+(actions.some(Boolean)?5:1):0;if(ch.hold>=30)ch.open=true}
 if(ch.type==='relay'){const [a,b]=g.players;const held=onPlate(a,ch.plateA,ch.y)||onPlate(b,ch.plateA,ch.y);ch.hold=held?Math.min(30,ch.hold+1):0;if(held&&g.players.some(p=>p.x>=ch.gate+16)){ch.open=true;ch.hold=30}}
}
export function step(g){
 g.tick++;if(g.phase!=='play')return;
 const d=g.levelData,ch=d.challenge,actions=[...g.actionQueue];
 for(let i=0;i<g.players.length;i++){
  const p=g.players[i],inp=g.inputs[i],other=g.players[1-i];if(p.inv)p.inv--;
  const dx=(Number(inp.right)-Number(inp.left))*2.9,prevBottom=p.y+24,prevTop=p.y,oldX=p.x;
  if(dx)p.face=Math.sign(dx);p.x=clamp(p.x+dx,0,d.world-16);
  if(other)p.x=clamp(p.x,other.x-TETHER,other.x+TETHER);
  if(ch&&!ch.open){
   let allowed=false;
   if(ch.type==='relay')allowed=g.players.some(q=>q!==p&&onPlate(q,ch.plateA,ch.y));
   if(!allowed&&oldX<=ch.gate-16&&p.x>ch.gate-16)p.x=ch.gate-16;
   if(!allowed&&oldX>ch.gate-16&&oldX<ch.gate+12)p.x=ch.gate-16;
  }
  p.moving=Math.abs(p.x-oldX)>.1;
  if(g.jumpQueue[i]>0&&(p.ground||p.coyote>0)){p.vy=-9.8;p.ground=false;p.coyote=0;g.jumpQueue[i]=0}
  else g.jumpQueue[i]=Math.max(0,g.jumpQueue[i]-1);g.actionQueue[i]=false;p.vy=Math.min(15,p.vy+.45);p.y+=p.vy;p.ground=false;
  for(const c of d.ceilings)if(p.vy<0&&overlap(p.x,16,c.x,c.x+c.w)&&prevTop>=c.y+c.h&&p.y<c.y+c.h){p.y=c.y+c.h;p.vy=0;break}
  // Land on the uppermost crossed platform, including raised terrain and ledges.
  const landing=d.plats.filter(a=>overlap(p.x,16,a.x,a.x+a.w)&&prevBottom<=a.y+0.01&&p.y+24>=a.y&&p.vy>=0).sort((a,b)=>a.y-b.y)[0];
  if(landing){p.y=landing.y-24;p.vy=0;p.ground=true;if(landing.kind==='floor'){p.checkpoint=nearestSafe(d,landing,p.x);p.checkpointY=landing.y}}
  p.coyote=p.ground?5:Math.max(0,p.coyote-1);
  if(p.y>GROUND+70){hurt(g,p,true);if(g.phase!=='play')return;continue}
  for(const c of d.coins)if(c.on&&Math.abs(p.x+8-c.x)<15&&Math.abs(p.y+12-c.y)<20){c.on=false;g.score+=100}
  for(const h of d.hazards)if(hazardActive(h,g.tick)&&overlap(p.x+3,10,h.x,h.x+h.w)&&p.y+24>h.y-h.h&&p.y<h.y)hurt(g,p);
  for(const enemy of d.foes)if(enemy.on&&Math.abs(p.x+8-enemy.x)<15&&p.y+24>enemy.y&&p.y<enemy.y+16){
   if(p.vy>0&&prevBottom<=enemy.y+5){enemy.hits--;if(enemy.hits<=0){enemy.on=false;g.score+=200}p.vy=-6.8}
   else hurt(g,p);
  }
  if(g.phase!=='play')return;
 }
 for(const enemy of d.foes)enemy.x=enemy.base+Math.sin(g.tick/enemy.speed+enemy.base)*enemy.amp;
 updateChallenge(g,actions);
 if((!ch||ch.open)&&(g.level!==11||!d.foes.some(f=>f.kind==='guard'&&f.on))&&g.players.every(p=>p.x+8>=d.goal-12&&p.ground&&Math.abs(p.y+24-d.goalY)<1)){
  g.score+=500;clearInputs(g);
  if(g.level===14){g.phase='finale';g.endingTick=g.tick}else g.phase='stage-complete';
 }
 const center=g.players.reduce((n,p)=>n+p.x+8,0)/g.players.length;
 g.cam=clamp(center-VIEW/2,0,Math.max(0,d.world-VIEW));
}
export function snapshot(g){
 return {v:2,mode:g.mode,level:g.level,phase:g.phase,tick:g.tick,score:g.score,cam:g.cam,endingTick:g.endingTick,
  players:g.players.map(p=>({name:p.name,x:p.x,y:p.y,face:p.face,hp:p.hp,inv:p.inv,ground:p.ground,moving:!!p.moving})),
  coins:g.levelData.coins.map(c=>c.on),foes:g.levelData.foes.map(e=>({x:e.x,on:e.on,hits:e.hits})),challenge:g.levelData.challenge?{open:g.levelData.challenge.open,hold:g.levelData.challenge.hold}:null};
}
export function validateSnapshot(s,mode){
 if(!s||s.v!==2||s.mode!==mode||!['story','play','stage-complete','lost','finale'].includes(s.phase)||!Number.isInteger(s.level)||s.level<0||s.level>14||!Number.isSafeInteger(s.tick)||s.tick<0||!Number.isSafeInteger(s.score)||s.score<0||!Number.isFinite(s.cam)||s.cam<0||!Number.isFinite(s.endingTick))return false;
 const d=levelSpec(s.level,mode);if(s.cam>d.world-VIEW+1||!Array.isArray(s.players)||s.players.length!==(mode==='coop'?2:1)||new Set(s.players.map(p=>p.name)).size!==s.players.length)return false;
 if(s.players.some(p=>!CHARACTERS.includes(p.name)||!Number.isFinite(p.x)||p.x<0||p.x>d.world||!Number.isFinite(p.y)||p.y<0-500||p.y>GROUND+100||!Number.isInteger(p.hp)||p.hp<0||p.hp>3||![-1,1].includes(p.face)||typeof p.ground!=='boolean'||(p.moving!==undefined&&typeof p.moving!=='boolean')||!Number.isFinite(p.inv)))return false;
 return Array.isArray(s.coins)&&s.coins.length===d.coins.length&&s.coins.every(x=>typeof x==='boolean')&&Array.isArray(s.foes)&&s.foes.length===d.foes.length&&s.foes.every(e=>e&&Number.isFinite(e.x)&&e.x>=0&&e.x<=d.world&&typeof e.on==='boolean'&&Number.isInteger(e.hits))&&(d.challenge?typeof s.challenge?.open==='boolean'&&Number.isFinite(s.challenge.hold):s.challenge===null);
}
export function hint(s){
 const d=levelSpec(s.level,s.mode),c=d.challenge;if(!c||s.challenge.open)return s.level===11&&s.foes.some((f,i)=>f.on&&d.foes[i].kind==='guard')?'Stomp the Baron’s guard twice!':s.level===14?(s.mode==='coop'?'Both climbers reach the summit!':'Reach the summit!'):(s.mode==='coop'?'Reach the flag together.':'Reach the flag.');
 if(c.type==='key')return 'Collect the Golden Key to unlock the gate.';
 return c.type==='single'?'Stand on the switch to open the gate.':c.type==='dual'?'Both players: stand on separate switches until the gate opens.':'One holds the first switch while their partner crosses the gate.';
}
