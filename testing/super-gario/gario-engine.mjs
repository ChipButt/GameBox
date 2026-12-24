// Super Gario: The Road to Mount Climax. Original top-down cooperative RPG.
// Isolated playable Greenlands chapter; the authority is deterministic and shared by both devices.
export const W=320,H=360,TILE=16,MAP_W=38,MAP_H=26,VIEW=224,VIEW_H=196,TETHER=134,STEP=1/60;
export const CHARACTERS=['Gario','Luci'];
export const WORLDS=['The Greenlands','The Caverns','The Sandlands','Baron’s Castle','Mount Climax'];
export const TITLES=['Willowbrook Crossing'];
export const TITLE='The Road to Mount Climax';
const cells=Array.from({length:MAP_H},(_,y)=>Array.from({length:MAP_W},(_,x)=>(x===0||y===0||x===MAP_W-1||y===MAP_H-1)?'forest':'grass'));
const rect=(x,y,w,h,type)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&i<MAP_W&&j>=0&&j<MAP_H)cells[j][i]=type};
const woods=[[1,1,14,3],[1,4,4,5],[10,4,6,3],[1,17,5,8],[8,21,9,4],[12,17,3,4],[21,1,16,4],[21,5,5,3],[21,16,7,9],[31,16,6,9],[30,5,7,2],[34,9,3,6]];
for(const a of woods)rect(...a,'forest');
// Authored river meanders through the woodland, retaining a single legal crossing.
for(let y=1;y<MAP_H-1;y++){const left=y<=5?15:y>=15&&y<=21?17:16;rect(left,y,3,1,'water');rect(left+3,y,1,1,'shore')}
rect(7,3,2,2,'grass');rect(12,4,2,1,'grass');rect(4,8,1,1,'grass');rect(1,17,1,2,'grass');rect(8,22,1,2,'grass');rect(15,20,2,2,'grass');rect(21,5,2,1,'grass');rect(24,4,1,1,'grass');rect(23,17,2,1,'grass');rect(31,16,2,1,'grass');rect(35,21,2,1,'grass');
// Reassert the river after landscaping; no walkable gap around the bridge.
for(let y=1;y<MAP_H-1;y++){const left=y<=5?15:y>=15&&y<=21?17:16;rect(left,y,3,1,'water');rect(left+3,y,1,1,'shore')}
rect(3,11,13,3,'path');rect(3,9,3,2,'path');rect(7,7,3,5,'path');rect(8,5,3,2,'path');
rect(20,11,17,3,'path');rect(30,7,3,5,'path');
rect(6,15,3,6,'path');rect(6,19,6,2,'path');rect(13,9,3,8,'path');
rect(28,1,2,10,'forest');rect(28,14,2,11,'forest');rect(28,11,2,3,'gate');
rect(16,11,4,3,'bridge');
rect(4,7,2,2,'building');rect(2,13,2,2,'building');rect(31,5,4,2,'building');
rect(11,18,2,2,'pond');rect(23,8,2,2,'pond');rect(25,14,2,2,'pond');
rect(2,15,2,1,'rocks');rect(11,8,2,1,'rocks');rect(33,15,2,1,'rocks');
const center=(x,y)=>({x:x*TILE+TILE/2,y:y*TILE+TILE/2});
export const MAP=Object.freeze(cells.map(r=>Object.freeze(r)));
export const AT=Object.freeze({spawnA:center(4,12),spawnB:center(5,12),guide:center(5,9),crank:center(9,6),healing:center(10,19),plateA:center(14,10),plateB:center(14,15),switch:center(14,12),gate:center(28,12),goal:center(32,7),captured:center(33,7)});
const monsterDefs=[{id:'scout',name:'Rooster Scout',kind:'rooster',...center(23,12),hp:14,coopHp:21,patrol:12},{id:'warden',name:'The Rooster Warden',kind:'warden',...center(32,9),hp:16,coopHp:27,patrol:10}];
export const levelSpec=()=>({theme:'greenlands',world:MAP_W*TILE,height:MAP_H*TILE,map:MAP,foes:monsterDefs.map(m=>({...m})),challenge:{...AT},goal:AT.goal});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const blankInput=()=>({left:false,right:false,up:false,down:false,attack:false,action:false});
export const cleanInput=v=>v&&Object.keys(v).sort().join(',')==='action,attack,down,left,right,up'&&Object.values(v).every(x=>typeof x==='boolean')?{left:v.left,right:v.right,up:v.up,down:v.down,attack:v.attack,action:v.action}:null;
const actions=['Strike','Guard','Tonic'];
function fresh(mode,characters){
 const r={v:4,mode,characters:[...characters],level:0,phase:'story',tick:0,score:0,cam:0,camY:0,endingTick:0,players:characters.map((name,i)=>({...i===0?AT.spawnA:AT.spawnB,name,hp:14,maxHp:14,potions:1,face:'S',moving:false,ground:true,inv:0})),inputs:characters.map(blankInput),edges:characters.map(blankInput),foes:monsterDefs.map(m=>({...m,maxHp:mode==='coop'?m.coopHp:m.hp,hp:mode==='coop'?m.coopHp:m.hp,on:true})),challenge:{bridgeOpen:false,hold:0,crank:false,cache:false,scout:false,warden:false,rescued:false},battle:null,note:'',noteUntil:0};
 camera(r);return r;
}
export function makeGame(mode='solo',chars=['Gario']){
 if(!['solo','coop'].includes(mode)||chars.length!==(mode==='coop'?2:1)||new Set(chars).size!==chars.length||!chars.every(c=>CHARACTERS.includes(c)))throw Error('Choose distinct characters');
 return fresh(mode,chars);
}
export function command(g,cmd){
 if(cmd!=='start')return false;if(g.phase==='story'){g.phase='play';return true}
 if(g.phase==='lost'||g.phase==='finale'){const n=fresh(g.mode,g.characters);if(g.phase==='lost')n.phase='play';Object.assign(g,n);return true}return false;
}
export function setInput(g,slot,v){const a=cleanInput(v);if(!a||!Number.isInteger(slot)||!g.inputs[slot])return false;for(const k of ['attack','action','left','right','up','down'])if(a[k]&&!g.inputs[slot][k])g.edges[slot][k]=true;g.inputs[slot]=a;return true}
export function clearInputs(g){g.inputs=g.players.map(blankInput);g.edges=g.players.map(blankInput);for(const p of g.players)p.moving=false}
function passable(g,x,y){const tx=Math.floor(x/TILE),ty=Math.floor(y/TILE),k=MAP[ty]?.[tx];return ['grass','path','shore'].includes(k)||(k==='bridge'&&g.challenge.bridgeOpen)||(k==='gate'&&g.challenge.scout)}
function fits(g,x,y){return [[-5,-4],[5,-4],[-5,5],[5,5]].every(([a,b])=>passable(g,x+a,y+b))}
export function canWalk(g,x,y){return fits(g,x,y)}
function camera(g){const x=g.players.reduce((s,p)=>s+p.x,0)/g.players.length,y=g.players.reduce((s,p)=>s+p.y,0)/g.players.length;g.cam=clamp(x-VIEW/2,0,MAP_W*TILE-VIEW);g.camY=clamp(y-VIEW_H/2,0,MAP_H*TILE-VIEW_H)}
function announce(g,t,seconds=3){g.note=t;g.noteUntil=g.tick+seconds*60}
function nearby(p,a,r=18){return distance(p,a)<r}
function beginBattle(g,i){const e=g.foes[i];g.battle={enemy:i,turn:1,enemyHp:e.hp,maxHp:e.maxHp,cursors:g.players.map(()=>0),choices:g.players.map(()=>null),target:0,resolveAt:0,last:'A wild '+e.name+' blocks your path!',fxAt:0};clearInputs(g)}
function resolve(g){
 const b=g.battle,e=g.foes[b.enemy],target=b.target,choices=b.choices;
 let damage=0;for(let j=0;j<g.players.length;j++){const p=g.players[j];if(p.hp<=0)continue;if(choices[j]==='Strike')damage+=4+(j===g.tick%2?1:0)+(g.players.length===2&&choices[1-j]==='Guard'?1:0);if(choices[j]==='Tonic'&&p.potions>0){p.potions--;p.hp=clamp(p.hp+7,0,p.maxHp)}}
 b.enemyHp=Math.max(0,b.enemyHp-damage);e.hp=b.enemyHp;b.fxAt=g.tick;
 if(!b.enemyHp){e.on=false;g.score+=100+(b.enemy*100);if(b.enemy===0)g.challenge.scout=true;else g.challenge.warden=true;g.battle=null;for(const p of g.players)if(p.hp<=0)p.hp=3;announce(g,e.name+' defeated! '+(b.enemy===0?'The forest gate is open.':'The mountain path is clear.'),4);clearInputs(g);return}
 const attacked=g.players[target];let impact=(b.enemy===0?2:3)+(b.turn%3===0?1:0);if(choices[target]==='Guard')impact=1;attacked.hp=Math.max(0,attacked.hp-impact);
 if(g.players.every(p=>p.hp<=0)){g.phase='lost';g.battle=null;clearInputs(g);return}
 b.last=(damage?'Your strike dealt '+damage+'. ':'')+e.name+' dealt '+impact+' to '+attacked.name+'.';b.turn++;b.choices=g.players.map((p)=>p.hp<=0?'Guard':null);b.target=(target+1)%g.players.length;if(g.players[b.target].hp<=0)b.target=g.players.findIndex(p=>p.hp>0);b.resolveAt=0;
}
function battleStep(g){
 const b=g.battle;if(b.resolveAt){if(g.tick>=b.resolveAt)resolve(g);return}
 for(let i=0;i<g.players.length;i++){
  const p=g.players[i],ed=g.edges[i];if(p.hp<=0){b.choices[i]='Guard';continue}
  if(b.choices[i]!==null){if(ed.action)b.choices[i]=null;continue}
  if(ed.right||ed.down)b.cursors[i]=(b.cursors[i]+1)%3;
  if(ed.left||ed.up)b.cursors[i]=(b.cursors[i]+2)%3;
  if(ed.attack){const a=actions[b.cursors[i]];if(a!=='Tonic'||p.potions>0)b.choices[i]=a;else announce(g,'No tonics left.');}
  if(ed.action)b.choices[i]='Guard';
 }
 if(b.choices.every(x=>x!==null))b.resolveAt=g.tick+22;
}
function interact(g,p){const ch=g.challenge;
 if(nearby(p,AT.guide,22)){announce(g,g.mode==='coop'?'Guide: Stand on both rune stones together.':'Guide: Find the bridge crank in the northern chest.',4);return}
 if(nearby(p,AT.crank,22)&&!ch.crank){ch.crank=true;for(const h of g.players)h.potions++;announce(g,g.mode==='solo'?'Bridge crank found! Return to the switch.':'Cache found! A tonic for each explorer.',4);return}
 if(nearby(p,AT.healing,22)&&!ch.cache){ch.cache=true;for(const h of g.players){h.hp=Math.min(h.maxHp,h.hp+4);h.potions++}announce(g,'Restored four health and found a tonic.',4);return}
 if(g.mode==='solo'&&nearby(p,AT.switch,22)){if(ch.crank){ch.bridgeOpen=true;announce(g,'Bridge lowered. Cross to the eastern forest.',4)}else announce(g,'The crank is missing. Search the northern chest.');return}
 if(nearby(p,AT.goal,25)&&ch.warden){if(g.mode==='solo'||g.players.every(h=>nearby(h,AT.goal,38))){ch.rescued=g.mode==='solo';g.phase='finale';g.endingTick=g.tick;g.score+=500;clearInputs(g)}else announce(g,'Wait at the pass for your partner.');}
}
export function step(g){
 g.tick++;if(g.phase!=='play')return;
 if(g.battle){battleStep(g);g.edges=g.players.map(blankInput);return}
 for(let i=0;i<g.players.length;i++){
  const p=g.players[i],a=g.inputs[i],ed=g.edges[i],other=g.players[1-i];let dx=Number(a.right)-Number(a.left),dy=Number(a.down)-Number(a.up),norm=Math.hypot(dx,dy)||1;dx=dx/norm*1.65;dy=dy/norm*1.65;const ox=p.x,oy=p.y;
  if(dx||dy)p.face=Math.abs(dx)>=Math.abs(dy)?(dx>0?'E':'W'):(dy>0?'S':'N');
  let nx=p.x+dx,ny=p.y+dy;if(fits(g,nx,p.y)&&(!other||distance({x:nx,y:p.y},other)<=TETHER))p.x=nx;
  if(fits(g,p.x,ny)&&(!other||distance({x:p.x,y:ny},other)<=TETHER))p.y=ny;p.moving=Math.hypot(p.x-ox,p.y-oy)>.1;
  if(ed.attack||ed.action)interact(g,p);
 }
 const ch=g.challenge;if(g.mode==='coop'&&!ch.bridgeOpen){
  const [a,b]=g.players,pressed=(nearby(a,AT.plateA,10)&&nearby(b,AT.plateB,10))||(nearby(b,AT.plateA,10)&&nearby(a,AT.plateB,10));ch.hold=pressed?ch.hold+1:0;if(ch.hold>=28){ch.bridgeOpen=true;announce(g,'Both runes lit. Willowbrook Bridge is open!',4)}
 }
 for(let i=0;i<g.foes.length;i++){const f=g.foes[i],d=monsterDefs[i];if(!f.on)continue;const x=d.x+Math.sin((g.tick+i*78)/42)*d.patrol,y=d.y+Math.cos((g.tick+i*39)/58)*5;if(fits(g,x,y)){f.x=x;f.y=y}if((i===0?ch.bridgeOpen:ch.scout)&&g.players.some(p=>nearby(p,f,17))){beginBattle(g,i);break}}
 g.edges=g.players.map(blankInput);camera(g);
}
export function snapshot(g){
 return {v:4,mode:g.mode,level:0,phase:g.phase,tick:g.tick,score:g.score,cam:g.cam,camY:g.camY,endingTick:g.endingTick,
 players:g.players.map(p=>({name:p.name,x:p.x,y:p.y,face:p.face,hp:p.hp,maxHp:p.maxHp,potions:p.potions,moving:p.moving,ground:true,inv:0})),foes:g.foes.map(f=>({id:f.id,name:f.name,kind:f.kind,x:f.x,y:f.y,hp:f.hp,maxHp:f.maxHp,on:f.on})),coins:[],challenge:{...g.challenge},battle:g.battle?{...g.battle,cursors:[...g.battle.cursors],choices:[...g.battle.choices]}:null,note:g.noteUntil>=g.tick?g.note:''};
}
export function validateSnapshot(s,mode){
 if(!s||s.v!==4||s.mode!==mode||s.level!==0||!['story','play','lost','finale'].includes(s.phase)||!Number.isSafeInteger(s.tick)||s.tick<0||!Number.isSafeInteger(s.score)||s.score<0||!Number.isFinite(s.cam)||s.cam<0||s.cam>MAP_W*TILE-VIEW+1||!Number.isFinite(s.camY)||s.camY<0||s.camY>MAP_H*TILE-VIEW_H+1||!Array.isArray(s.players)||s.players.length!==(mode==='coop'?2:1)||new Set(s.players.map(p=>p.name)).size!==s.players.length)return false;
 const validPos=p=>Number.isFinite(p.x)&&p.x>=0&&p.x<=MAP_W*TILE&&Number.isFinite(p.y)&&p.y>=0&&p.y<=MAP_H*TILE;const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
 if(s.players.some(p=>!CHARACTERS.includes(p.name)||!validPos(p)||!['N','S','E','W'].includes(p.face)||!int(p.hp,0,14)||p.maxHp!==14||!int(p.potions,0,10)||typeof p.moving!=='boolean'))return false;
 if(!Array.isArray(s.foes)||s.foes.length!==2||s.foes.some((f,i)=>!validPos(f)||f.id!==monsterDefs[i].id||f.kind!==monsterDefs[i].kind||typeof f.on!=='boolean'||!int(f.hp,0,27)||!int(f.maxHp,1,27)))return false;
 const c=s.challenge;if(!c||['bridgeOpen','crank','cache','scout','warden','rescued'].some(k=>typeof c[k]!=='boolean')||!int(c.hold,0,28))return false;
 if(s.battle){const b=s.battle;if(!int(b.enemy,0,1)||!int(b.enemyHp,0,27)||!int(b.maxHp,1,27)||!int(b.target,0,s.players.length-1)||!Number.isSafeInteger(b.turn)||b.turn<1||!Number.isSafeInteger(b.resolveAt)||!Array.isArray(b.choices)||b.choices.length!==s.players.length||b.choices.some(x=>x!==null&&!actions.includes(x))||!Array.isArray(b.cursors)||b.cursors.length!==s.players.length||b.cursors.some(x=>!int(x,0,2))||typeof b.last!=='string'||b.last.length>160)return false}
 return typeof s.note==='string'&&s.note.length<=160;
}
export function hint(s){
 if(!s)return '';if(s.phase==='story')return s.mode==='coop'?'Together, cross the Greenlands and find the road to Mount Climax.':'Your partner has been taken. Find the eastern mountain pass.';
 if(s.phase==='finale')return s.mode==='coop'?'Greenlands complete. The road to Mount Climax awaits.':'You reached your partner at the mountain pass.';
 if(s.phase==='lost')return 'Try again. Guard when targeted and use tonics.';
 if(s.battle)return 'Choose a move with the direction pad. A confirms; B guards.';
 if(s.note)return s.note;if(!s.challenge.bridgeOpen)return s.mode==='coop'?'Stand on both rune stones together.':'Find the bridge crank in the northern chest.';
 if(!s.challenge.scout)return 'Cross the bridge and battle the Rooster Scout.';if(!s.challenge.warden)return 'Pass the forest gate and defeat the Warden.';return s.mode==='coop'?'Both explorers: reach the mountain pass and press A.':'Reach your partner at the mountain pass and press A.';
}