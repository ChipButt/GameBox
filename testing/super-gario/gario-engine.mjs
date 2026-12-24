// Super Gario V5: individually authored, deterministic platform-adventure stages.
// Engine is shared by the host, solo player and guest; no clock, random, DOM or network I/O.
export const W=320,H=360,VIEW=224,GROUND=240,OFFSET=82,TETHER=190,STEP=1/60;
export const CHARACTERS=['Gario','Luci'];
export const WORLDS=['The Woodland','The Forbidden Tunnel','Mount Climax','Baron’s Castle','The Final Ascent'];
export const TITLES=['Into the Woods','Mushroom Mischief','Rooster’s Roost','Crystal Passage','Deep Trouble','The Mine Guard','The Pine Ridge','High Wire','The Eruption','Locked Out','Baron’s Keep','Baron’s Last Stand','Together at Last','The Star Pass','The Final Ascent'];
export const STORY_LINES=['Cross the willow glade and learn the leap.','Scale the mushroom steps to the forest lock.','Enter the canopy and evade the rooster patrol.','Jump the crystal terraces deep underground.','Cross the underground lake to the floodgate.','Get past the mine guardian and escape the cave.','Climb narrow mountain ledges above the valley.','Unlock the bridge and cross the mountain gorge.','Leap the lava and time the vent bursts.','Find the Golden Key to unlock Baron’s moat.','Climb the keep stairs and unlock its portcullis.','Outwit the crown-wearing guard in the towers.','Cross the cloud bridge and work together.','Reach the two star switches above the clouds.','The summit and the final gate await!'];
// Each tuple is [walkable width, top Y, gap after]. These are authored routes, not randomized variations.
// The routes are deliberately accessible to the same physics at both player counts.
const ROUTES=[{"theme":"glade","sections":[[230,240,0],[138,224,0],[82,192,45],[64,222,58],[137,238,0],[72,208,49],[80,177,52],[69,210,0],[192,240,65],[100,226,62],[71,191,0],[61,155,48],[105,194,60],[160,240,0],[90,204,0],[168,240,0]],"foes":[[2,40,"chicken"],[4,60,"cat"],[7,34,"chicken"],[8,100,"cat"],[13,72,"cat"]],"decor":[[0,89,50,62],[0,154,83,54],[4,20,48,68],[4,82,81,46],[8,44,48,62],[8,113,85,64],[13,30,47,62]],"hazards":[[4,98,16,"thorn"],[8,153,18,"thorn"]]},{"theme":"mushroom","sections":[[145,240,52],[52,204,54],[42,168,57],[76,210,76],[48,238,69],[56,204,53],[47,166,45],[82,130,46],[248,160,67],[65,205,78],[48,237,67],[58,193,53],[64,151,66],[43,194,76],[88,240,61],[230,214,0]],"gate":[8,"dual"],"foes":[[3,30,"cat"],[8,205,"chicken"],[14,40,"cat"]],"decor":[[0,38,49,48],[3,22,48,42],[15,47,50,95]],"hazards":[[8,186,16,"thorn"],[14,58,17,"thorn"]]},{"theme":"canopy","sections":[[140,240,0],[104,204,0],[78,165,0],[96,124,58],[56,153,64],[58,190,58],[118,225,0],[106,185,0],[245,153,52],[68,122,70],[50,165,78],[73,211,62],[64,171,50],[115,133,63],[82,173,0],[96,207,0],[225,237,0]],"gate":[8,"relay"],"foes":[[2,34,"chicken"],[6,63,"guard"],[9,30,"chicken"],[13,52,"chicken"],[16,87,"cat"]],"decor":[[0,61,52,56],[1,35,83,50],[3,25,46,51],[6,20,52,56],[7,35,83,58],[13,25,48,62],[16,65,53,68]],"hazards":[[0,102,17,"thorn"],[6,87,16,"thorn"],[12,38,14,"thorn"],[16,125,21,"thorn"]]},{"theme":"crystal","sections":[[245,218,0],[140,240,70],[60,210,0],[49,174,0],[55,138,50],[76,164,69],[134,210,0],[228,238,76],[60,198,58],[86,164,68],[50,206,0],[108,238,0],[108,199,0],[76,160,52],[100,190,75],[235,229,0]],"foes":[[1,52,"cat"],[6,75,"cat"],[7,118,"chicken"],[11,45,"cat"],[15,104,"cat"]],"decor":[[0,28,47,54],[0,114,47,58],[6,25,45,57],[7,26,47,74],[7,135,48,60],[11,22,46,68],[15,45,47,59]],"ceilings":[[0,96,42,140,106],[7,48,53,167,113],[15,100,43,118,102]],"hazards":[[1,97,21,"crystal"],[5,38,12,"crystal"],[7,195,22,"crystal"],[12,50,15,"crystal"],[15,176,20,"spikes"]]},{"theme":"lake","sections":[[140,219,75],[47,240,79],[48,208,69],[54,170,58],[49,205,78],[50,240,86],[255,222,64],[49,181,62],[55,209,86],[42,243,88],[68,211,62],[46,169,63],[54,200,76],[48,238,82],[190,220,65],[118,195,0],[152,225,0]],"gate":[6,"dual"],"foes":[[6,215,"cat"],[14,88,"cat"],[16,75,"chicken"]],"decor":[[0,46,46,64],[14,27,51,58],[14,108,83,56]],"hazards":[[6,187,18,"crystal"],[8,28,10,"crystal"],[11,20,10,"crystal"],[14,126,21,"crystal"]]},{"theme":"mine","sections":[[246,232,0],[102,190,0],[62,151,48],[60,185,76],[62,224,0],[124,240,0],[104,205,0],[70,166,0],[62,126,55],[258,162,72],[54,201,56],[80,238,80],[62,201,0],[56,159,48],[60,195,70],[120,238,0],[90,205,0],[215,181,0]],"gate":[9,"relay"],"foes":[[1,40,"cat"],[5,80,"chicken"],[6,42,"guard"],[9,205,"chicken"],[15,55,"cat"],[17,126,"guard"]],"decor":[[0,45,46,68],[0,132,81,59],[5,23,52,55],[6,30,88,43],[15,15,48,68],[17,43,50,67]],"ceilings":[[0,115,30,110,112],[5,10,67,94,76],[15,29,48,80,106]],"hazards":[[4,34,18,"spikes"],[5,94,23,"spikes"],[9,193,16,"spikes"],[11,52,20,"spikes"],[15,83,17,"spikes"]]},{"theme":"pines","sections":[[150,240,0],[100,210,0],[76,169,0],[63,128,0],[54,88,56],[56,125,74],[52,164,82],[73,204,0],[104,240,66],[66,205,0],[51,164,0],[42,123,0],[58,86,53],[54,124,65],[48,163,56],[66,126,0],[72,90,52],[230,112,0]],"foes":[[2,37,"chicken"],[7,38,"cat"],[8,54,"cat"],[12,28,"chicken"],[15,32,"cat"],[17,110,"chicken"]],"decor":[[0,43,51,56],[1,15,91,58],[8,20,49,55],[9,15,86,48],[15,18,60,48],[17,30,51,70]],"hazards":[[5,26,13,"ice"],[7,53,18,"ice"],[8,76,18,"ice"],[13,28,13,"ice"],[17,159,22,"ice"]]},{"theme":"gorge","sections":[[145,215,70],[46,174,65],[44,133,71],[58,172,88],[46,211,77],[51,236,65],[61,195,59],[259,164,84],[46,198,75],[42,238,90],[40,206,62],[44,165,55],[48,125,67],[49,167,77],[44,207,87],[98,231,77],[54,188,62],[215,164,0]],"gate":[7,"dual"],"foes":[[3,30,"cat"],[7,206,"chicken"],[15,49,"cat"],[17,134,"guard"]],"decor":[[0,35,46,65],[15,20,50,53],[17,27,50,63]],"hazards":[[5,25,12,"ice"],[7,190,20,"ice"],[9,20,11,"ice"],[14,23,11,"ice"],[15,72,21,"spikes"],[17,169,22,"ice"]]},{"theme":"lava","sections":[[150,232,65],[62,195,59],[52,155,61],[46,198,78],[75,240,88],[51,205,68],[57,164,62],[260,192,77],[50,230,84],[70,198,65],[48,158,63],[55,195,77],[78,234,86],[47,197,62],[54,157,51],[75,115,73],[53,160,72],[94,207,0],[198,239,0]],"gate":[7,"relay"],"foes":[[2,27,"cat"],[7,220,"chicken"],[11,28,"chicken"],[18,90,"guard"]],"decor":[[0,48,47,58],[18,23,53,62]],"hazards":[[0,95,21,"vent"],[1,30,14,"vent"],[4,26,12,"vent"],[7,189,21,"vent"],[12,28,12,"vent"],[18,150,22,"vent"]]},{"theme":"moat","sections":[[220,240,0],[112,209,0],[72,172,0],[64,132,58],[53,173,78],[52,218,77],[70,240,70],[282,212,71],[51,170,60],[53,211,85],[49,240,88],[48,201,54],[49,159,60],[58,202,82],[93,239,0],[81,200,0],[65,159,0],[259,132,0]],"gate":[7,"key"],"foes":[[1,48,"cat"],[4,25,"chicken"],[7,210,"guard"],[13,31,"cat"],[14,39,"cat"],[17,126,"chicken"]],"decor":[[0,42,48,64],[0,134,86,66],[6,12,50,46],[14,17,48,60],[15,20,89,56],[17,52,51,63]],"hazards":[[0,172,18,"spikes"],[6,40,19,"spikes"],[7,180,18,"spikes"],[10,25,12,"spikes"],[14,68,18,"spikes"],[17,191,21,"spikes"]]},{"theme":"keep","sections":[[260,240,0],[91,200,0],[68,161,0],[58,120,52],[48,163,67],[53,202,76],[151,240,0],[103,198,0],[67,158,0],[62,116,52],[247,148,73],[56,192,80],[58,236,0],[104,196,0],[61,155,0],[54,115,59],[51,154,77],[60,198,0],[245,231,0]],"gate":[10,"dual"],"foes":[[1,43,"chicken"],[6,68,"cat"],[8,33,"guard"],[10,212,"chicken"],[13,55,"cat"],[18,92,"guard"]],"decor":[[0,30,47,66],[0,112,48,72],[0,193,47,52],[6,26,51,61],[7,21,86,61],[18,70,48,65]],"ceilings":[[0,88,40,150,106],[6,22,48,108,95],[18,114,38,100,102]],"hazards":[[0,209,20,"spikes"],[5,28,13,"spikes"],[6,110,19,"spikes"],[10,186,21,"spikes"],[12,31,17,"spikes"],[17,34,18,"spikes"],[18,166,23,"spikes"]]},{"theme":"towers","sections":[[148,238,58],[49,196,61],[50,155,58],[57,114,70],[48,155,82],[46,198,82],[57,238,63],[61,196,55],[55,154,0],[60,112,53],[254,147,82],[46,187,81],[51,228,90],[48,187,67],[49,147,57],[51,106,62],[55,148,75],[58,190,73],[97,232,0],[75,198,0],[310,162,0]],"gate":[10,"relay"],"foes":[[2,24,"cat"],[4,24,"chicken"],[8,27,"cat"],[10,210,"chicken"],[14,25,"cat"],[18,45,"chicken"],[20,198,"guard"]],"decor":[[0,38,48,65],[18,23,49,58],[20,40,50,57],[20,110,84,53]],"hazards":[[3,28,13,"spikes"],[6,27,17,"spikes"],[10,189,20,"spikes"],[12,25,12,"spikes"],[15,24,13,"spikes"],[18,72,19,"spikes"]]},{"theme":"clouds","sections":[[130,237,79],[44,198,63],[45,157,65],[48,116,72],[46,156,84],[47,196,90],[50,237,92],[55,196,63],[47,155,61],[252,128,75],[47,169,86],[46,211,90],[50,250,93],[48,211,68],[43,171,58],[52,130,66],[44,89,63],[46,130,76],[68,173,75],[205,198,0]],"gate":[9,"relay"],"foes":[[2,22,"chicken"],[9,218,"cat"],[15,27,"chicken"],[19,126,"cat"]],"decor":[[0,35,51,62],[19,37,54,60]],"hazards":[[4,23,11,"ice"],[6,25,14,"ice"],[9,190,19,"ice"],[12,25,14,"ice"],[16,22,11,"ice"],[19,162,22,"ice"]]},{"theme":"stars","sections":[[124,240,75],[45,198,60],[46,157,61],[45,117,58],[50,76,66],[46,118,80],[46,159,88],[47,201,93],[47,242,93],[48,200,63],[46,158,58],[265,119,86],[46,158,83],[48,200,92],[45,240,94],[49,198,62],[46,157,60],[46,116,59],[54,75,73],[60,118,87],[74,161,85],[219,206,0]],"gate":[11,"dual"],"foes":[[2,23,"cat"],[6,24,"chicken"],[11,223,"cat"],[17,24,"chicken"],[21,138,"guard"]],"decor":[[0,38,52,60],[21,38,52,64]],"hazards":[[4,25,11,"crystal"],[8,24,13,"crystal"],[11,190,21,"crystal"],[14,22,11,"crystal"],[18,27,13,"crystal"],[21,172,23,"crystal"]]},{"theme":"summit","sections":[[162,240,0],[94,200,0],[65,159,0],[52,117,0],[48,75,55],[50,117,76],[50,159,84],[49,201,90],[57,242,71],[48,200,59],[47,158,0],[53,116,0],[50,75,58],[252,108,78],[47,151,84],[50,194,88],[48,235,82],[70,193,59],[48,151,0],[54,109,0],[52,67,58],[61,104,59],[51,63,0],[255,35,0]],"gate":[13,"dual"],"foes":[[1,42,"chicken"],[6,25,"cat"],[10,24,"guard"],[13,210,"guard"],[17,48,"cat"],[21,31,"chicken"],[23,135,"chicken"]],"decor":[[0,49,49,62],[1,19,84,56],[8,14,48,43]],"hazards":[[4,24,12,"ice"],[8,28,16,"ice"],[13,190,21,"ice"],[16,24,13,"ice"],[20,26,13,"ice"],[23,169,23,"ice"]]}];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), overlap=(x,w,l,r)=>x+w>l&&x<r;
export const cleanInput=d=>d&&Object.keys(d).sort().join(',')==='action,jump,left,right'&&Object.values(d).every(v=>typeof v==='boolean')?{left:d.left,right:d.right,jump:d.jump,action:d.action}:null;
export const blankInput=()=>({left:false,right:false,jump:false,action:false});
const geometry=new Map();
export function levelSpec(n,mode){
 if(!Number.isInteger(n)||n<0||n>=15||!['solo','coop'].includes(mode))throw Error('Invalid stage');
 const cacheKey=n+':'+mode;
 if(!geometry.has(cacheKey)){
  const route=ROUTES[n],floors=[],plats=[],coins=[],foes=[],hazards=[],ceilings=[];let x=0;
  for(let i=0;i<route.sections.length;i++){const [w,y,gap]=route.sections[i];const p={x,y,w,h:30,kind:'floor'};floors.push(p);plats.push(p);if(i>0&&(i%3===1||w>180)){for(const dx of (w>100?[.38,.54,.70]:[.50]))coins.push({x:x+w*dx,y:y-29,on:true})}if(gap>=65&&i<route.sections.length-1&&i%3===0){for(const f of [.28,.5,.72])coins.push({x:x+w+gap*f,y:Math.min(y,route.sections[i+1][1])-43-Math.round(12*(1-Math.abs(.5-f)*4)),on:true})}x+=w+gap}
  for(const [i,at,dy,w] of route.decor){const f=floors[i],p={x:f.x+at,y:f.y-dy,w,h:12,kind:'ledge',anchorY:f.y,branch:dy>76};plats.push(p);for(const k of (dy>76?[.23,.47,.71]:[.5]))coins.push({x:p.x+p.w*k,y:p.y-16,on:true})}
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
 const g={v:3,mode,characters:[...characters],level:0,phase:'story',score:0,stageScore:0,tick:0,cam:0,players:[],lastInputs:[],inputs:[],jumpQueue:[],actionQueue:[],levelData:null,endingTick:0};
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
  if(landing){p.y=landing.y-24;p.vy=0;p.ground=true;if(landing.kind==='floor'&&(g.level<4||landing.w>=92)){p.checkpoint=nearestSafe(d,landing,p.x);p.checkpointY=landing.y}}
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
 return {v:3,mode:g.mode,level:g.level,phase:g.phase,tick:g.tick,score:g.score,cam:g.cam,endingTick:g.endingTick,
  players:g.players.map(p=>({name:p.name,x:p.x,y:p.y,face:p.face,hp:p.hp,inv:p.inv,ground:p.ground,moving:!!p.moving})),
  coins:g.levelData.coins.map(c=>c.on),foes:g.levelData.foes.map(e=>({x:e.x,on:e.on,hits:e.hits})),challenge:g.levelData.challenge?{open:g.levelData.challenge.open,hold:g.levelData.challenge.hold}:null};
}
export function validateSnapshot(s,mode){
 if(!s||s.v!==3||s.mode!==mode||!['story','play','stage-complete','lost','finale'].includes(s.phase)||!Number.isInteger(s.level)||s.level<0||s.level>14||!Number.isSafeInteger(s.tick)||s.tick<0||!Number.isSafeInteger(s.score)||s.score<0||!Number.isFinite(s.cam)||s.cam<0||!Number.isFinite(s.endingTick))return false;
 const d=levelSpec(s.level,mode);if(s.cam>d.world-VIEW+1||!Array.isArray(s.players)||s.players.length!==(mode==='coop'?2:1)||new Set(s.players.map(p=>p.name)).size!==s.players.length)return false;
 if(s.players.some(p=>!CHARACTERS.includes(p.name)||!Number.isFinite(p.x)||p.x<0||p.x>d.world||!Number.isFinite(p.y)||p.y<0-500||p.y>GROUND+100||!Number.isInteger(p.hp)||p.hp<0||p.hp>3||![-1,1].includes(p.face)||typeof p.ground!=='boolean'||(p.moving!==undefined&&typeof p.moving!=='boolean')||!Number.isFinite(p.inv)))return false;
 return Array.isArray(s.coins)&&s.coins.length===d.coins.length&&s.coins.every(x=>typeof x==='boolean')&&Array.isArray(s.foes)&&s.foes.length===d.foes.length&&s.foes.every(e=>e&&Number.isFinite(e.x)&&e.x>=0&&e.x<=d.world&&typeof e.on==='boolean'&&Number.isInteger(e.hits))&&(d.challenge?typeof s.challenge?.open==='boolean'&&Number.isFinite(s.challenge.hold):s.challenge===null);
}
export function hint(s){
 const d=levelSpec(s.level,s.mode),c=d.challenge;if(!c||s.challenge.open)return s.level===11&&s.foes.some((f,i)=>f.on&&d.foes[i].kind==='guard')?'Stomp the Baron’s guard twice!':s.level===14?(s.mode==='coop'?'Both climbers reach the summit!':'Reach the summit!'):(s.mode==='coop'?'Reach the flag together.':'Reach the flag.');
 if(c.type==='key')return 'Collect the Golden Key to unlock the gate.';
 return c.type==='single'?'Stand on the switch to open the gate.':c.type==='dual'?'Both players: stand on separate switches until the gate opens.':'One holds the first switch while their partner crosses the gate.';
}
