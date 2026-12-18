/* Santa's Present Stack — original Stack Attack-inspired arcade engine.
   Deterministic core, independent of canvas or DOM for regression testing. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.PresentStackEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const COLS=10, ROWS=11, W=.68, H=.86;
const POWERS={smash:15,shield:60,strength:20};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
class Game {
 constructor(random=Math.random){this.random=random;this.reset();}
 reset(){
  this.board=Array.from({length:ROWS},()=>Array(COLS).fill(0));
  [0,1,3,6,8].forEach((c,i)=>this.board[ROWS-1][c]=1+i%5);
  this.player={x:4.13,y:ROWS-H,vy:0,grounded:true,face:1,walk:0,invulnerable:0};
  this.incoming=[];this.pickups=[];this.powers={smash:0,shield:0,strength:0};this.powerWait=12;this.score=0;this.lines=0;this.level=1;this.lives=3;
  this.elapsed=0;this.survivalPoints=0;this.spawnWait=1.9;this.fallWait=0;this.pushWait=0;this.status='playing';this.events=[];
 }
 event(type,details={}){this.events.push(Object.assign({type},details));}
 drainEvents(){return this.events.splice(0);}
 hitBox(x,y){
  if(x<0||x>=COLS||y<0||y>=ROWS)return false;
  const kind=this.board[y][x];
  if(!kind)return false;
  this.board[y][x]=0;this.event('smash',{x,y,kind});
  return true;
 }
 blockAt(x,y){
  const l=Math.floor(x+.07),r=Math.floor(x+W-.07);
  const t=Math.floor(y+.06),b=Math.floor(y+H-.06);
  for(let row=Math.max(0,t);row<=Math.min(ROWS-1,b);row++){
   for(let col=Math.max(0,l);col<=Math.min(COLS-1,r);col++){
    if(this.board[row][col])return {x:col,y:row};
   }
  }
  return null;
 }
 tryPush(x,y,dir){
  let target=x+dir,count=1;
  if(this.powers.strength>0&&this.board[y][target]){target+=dir;count++;}
  if(this.pushWait>0||target<0||target>=COLS||this.board[y][target])return false;
  if(this.incoming.some(v=>v.col===target&&v.y+1>y&&v.y<y+1))return false;
  const kind=this.board[y][x];
  if(!kind)return false;
  for(let c=target;c!==x;c-=dir)this.board[y][c]=this.board[y][c-dir];this.board[y][x]=0;this.pushWait=.14;
  this.event('push',{x:target,y,kind});
  return true;
 }
 loseLife(){
  const p=this.player;
  if(this.powers.shield>0||p.invulnerable>0||this.status!=='playing')return;
  this.lives--;this.event('hit',{x:p.x+.35,y:p.y});
  if(this.lives<=0){this.end('out-of-hearts');return;}
  p.invulnerable=1.8;
  p.vy=0;
  p.grounded=false;
  p.x=clamp(p.x,0,COLS-W);
  this.event('hurt');
 }
 end(reason){
  if(this.status==='over')return;
  this.status='over';this.event('over',{reason});
 }
 overlapPlayer(x,y){
  const p=this.player;
  return x<p.x+W-.08 && x+1>p.x+.08 && y<p.y+H-.08 && y+1>p.y+.08;
 }
 supportAt(x,y){
  const feet=y+H,row=Math.round(feet);
  if(this.incoming.some(b=>Math.abs(feet-b.y)<.003&&x+W-.07>b.col&&x+.07<b.col+1))return true;
  if(Math.abs(feet-row)>0.002)return false;
  if(row===ROWS)return true;
  if(row<0||row>=ROWS)return false;
  for(let c=0;c<COLS;c++)if(this.board[row][c]&&x+W-.07>c&&x+.07<c+1)return true;
  return false;
 }
 resolveOverlap(){
  const p=this.player;
  if(!this.blockAt(p.x,p.y))return;
  // Find the closest genuinely clear standing space, rather than bouncing inside a box.
  let best=null;
  for(let row=0;row<=ROWS;row++)for(let col=0;col<COLS;col++){
   const x=col+(1-W)/2,y=row-H;
   if(y<0||this.blockAt(x,y)||!this.supportAt(x,y))continue;
   if(this.incoming.some(b=>b.col<x+W&&b.col+1>x&&b.y<y+H&&b.y+1>y))continue;
   const distance=Math.abs(p.x-x)+Math.abs(p.y-y)*1.4;
   if(!best||distance<best.distance)best={x,y,distance};
  }
  if(best){p.x=best.x;p.y=best.y;p.vy=0;p.grounded=true;}
  else this.end('stack-overflow');
 }
 movePlayer(dt,input){
  const p=this.player;
  const direction=(input.right?1:0)-(input.left?1:0);
  const oldX=p.x;
  p.grounded=p.vy>=0&&this.supportAt(p.x,p.y);
  if(direction)p.face=direction;
  if(input.jump&&p.grounded){p.vy=-10.7;p.grounded=false;this.event('jump');}
  const dx=direction*4.15*dt;
  if(direction){
   const count=Math.max(1,Math.ceil(Math.abs(dx)/.11)),step=dx/count;
   for(let i=0;i<count;i++){
    const nx=clamp(p.x+step,0,COLS-W);
    const b=this.blockAt(nx,p.y);
    if(b){
     if(this.powers.smash>0&&this.hitBox(b.x,b.y)&&!this.blockAt(nx,p.y))p.x=nx;
     else if(this.tryPush(b.x,b.y,direction)&&!this.blockAt(nx,p.y))p.x=nx;
     else break;
    }else p.x=nx;
   }
  }
  const moved=Math.abs(p.x-oldX);
  p.moving=moved>0.00001;
  if(p.moving)p.walk+=moved*.65;
  else p.walk=0;
  // A supported foot remains exactly on the surface until stepping off or jumping.
  if(p.vy>=0&&this.supportAt(p.x,p.y)){p.vy=0;p.grounded=true;return;}
  // Vertical movement uses small substeps to avoid tunnelling through gifts.
  p.vy=Math.min(13,p.vy+25*dt);
  const dy=p.vy*dt,steps=Math.max(1,Math.ceil(Math.abs(dy)/.1));
  p.grounded=false;
  for(let i=0;i<steps;i++){
   const ny=p.y+dy/steps;
   if(ny>=ROWS-H){p.y=ROWS-H;p.vy=0;p.grounded=true;break;}
   if(ny<0){p.y=0;p.vy=0;break;}
   // Sweep the feet against the exact top surface (no inset-based sinking).
   if(p.vy>=0){
    let landing=null;
    for(let row=Math.max(0,Math.ceil(p.y+H-0.000001));row<ROWS&&row<=ny+H;row++){
     for(let col=0;col<COLS;col++)if(this.board[row][col]&&p.x+W-.07>col&&p.x+.07<col+1){landing=row;break;}
     if(landing!==null)break;
    }
    for(const box of this.incoming)if(box.y>=p.y+H-.00001&&box.y<=ny+H&&p.x+W-.07>box.col&&p.x+.07<box.col+1&&(landing===null||box.y<landing))landing=box.y;
    if(landing!==null){p.y=landing-H;p.vy=0;p.grounded=true;break;}
   }
   const b=this.blockAt(p.x,ny);
   if(!b){p.y=ny;continue;}
   if(p.vy<0){
    this.hitBox(b.x,b.y);
    p.vy=0;
   }else{
    p.y=b.y-H;p.vy=0;p.grounded=true;
   }
   break;
  }

 }
 settleBoard(){
  for(let r=ROWS-2;r>=0;r--)for(let c=0;c<COLS;c++){
   if(this.board[r][c] && !this.board[r+1][c]){
    // Falling gifts can land on the elf.
    const p=this.player;if(Math.abs(p.y+H-r)<.003&&p.x+W-.07>c&&p.x+.07<c+1){p.y=r+1-H;p.vy=0;p.grounded=true;}else if(this.overlapPlayer(c,r+1))this.loseLife();
    this.board[r+1][c]=this.board[r][c];this.board[r][c]=0;
   }
  }
  this.clearRows();
 }
 clearRows(){
  let cleared=0;const rows=[];
  for(let r=ROWS-1;r>=0;r--)if(this.board[r].every(Boolean)){
   rows.push({row:r-cleared,kinds:this.board[r].slice()});this.board.splice(r,1);this.board.unshift(Array(COLS).fill(0));cleared++;r++;
  }
  if(cleared){
   this.lines+=cleared;this.level=1+Math.floor(this.lines/4);
   const points=1500*cleared*cleared*this.level;this.score+=points;
   this.event('clear',{count:cleared,points,rows});
  }
 }
 launchGift(){
  const occupied=new Set(this.incoming.map(b=>b.col));
  const choices=[];
  for(let c=0;c<COLS;c++)if(!occupied.has(c))choices.push(c);
  if(!choices.length)return;
  // Prefer lower columns slightly, but keep a natural random spread.
  const weights=choices.map(c=>{
   let height=0;
   for(let r=0;r<ROWS;r++)if(this.board[r][c]){height=ROWS-r;break;}
   return Math.max(1,6-height);
  });
  let roll=this.random()*weights.reduce((a,b)=>a+b,0),col=choices[0];
  for(let i=0;i<choices.length;i++){roll-=weights[i];if(roll<=0){col=choices[i];break;}}
  const kind=1+Math.floor(this.random()*6);
  this.incoming.push({col,y:-1.08,kind});
  this.event('drop',{x:col});
 }
 updateIncoming(dt){
  const speed=Math.min(9,2.55+(this.level-1)*.45);
  for(let i=this.incoming.length-1;i>=0;i--){
   const box=this.incoming[i],oldY=box.y,p=this.player;box.y+=speed*dt;
   let firstOccupied=ROWS;
   for(let r=0;r<ROWS;r++)if(this.board[r][box.col]){firstOccupied=r;break;}
   const landing=firstOccupied-1;
   box.y=Math.min(box.y,landing);
   if(Math.abs(p.y+H-oldY)<.004&&p.x+W-.07>box.col&&p.x+.07<box.col+1&&p.vy>=0){p.y=box.y-H;p.vy=0;p.grounded=true;}
   else if(this.overlapPlayer(box.col,box.y))this.loseLife();
   if(box.y+1>=firstOccupied){
    this.incoming.splice(i,1);
    if(landing<0){this.end('stack-overflow');continue;}
    this.board[landing][box.col]=box.kind;
    this.event('land',{x:box.col,y:landing,kind:box.kind});
    this.clearRows();
   }
  }
 }
 updatePowers(dt){
 for(const k of Object.keys(this.powers))this.powers[k]=Math.max(0,this.powers[k]-dt);
 this.powerWait-=dt;if(this.powerWait<=0){const types=Object.keys(POWERS).filter(k=>!this.powers[k]);if(types.length&&!this.pickups.length)this.pickups.push({type:types[Math.floor(this.random()*types.length)],col:Math.floor(this.random()*COLS),y:-.8,age:0});this.powerWait=18+this.random()*8;}
 for(let i=this.pickups.length-1;i>=0;i--){const b=this.pickups[i],p=this.player;b.age+=dt;let floor=ROWS;for(let r=0;r<ROWS;r++)if(this.board[r][b.col]){floor=r;break;}b.y=Math.min(b.y+2.4*dt,floor-.72);
 if(b.col+.15<p.x+W&&b.col+.85>p.x&&b.y<p.y+H&&b.y+.72>p.y){this.powers[b.type]=POWERS[b.type];this.event('power',{power:b.type,x:p.x+W/2,y:p.y});this.pickups.splice(i,1);}else if(b.age>14)this.pickups.splice(i,1);}
 }
 step(dt,input={}){
  if(this.status!=='playing')return;
  dt=clamp(Number.isFinite(dt)?dt:0,0,.04);
  // A bounded survival bonus separates otherwise equal runs; no points for moving or smashing gifts.
  this.elapsed+=dt;const survival=Math.min(299*(this.lines+1),Math.floor(this.elapsed*5+1e-8));
  this.score+=survival-this.survivalPoints;this.survivalPoints=survival;
  this.player.invulnerable=Math.max(0,this.player.invulnerable-dt);
  this.pushWait=Math.max(0,this.pushWait-dt);
  this.updatePowers(dt);this.movePlayer(dt,input);
  this.fallWait+=dt;
  while(this.fallWait>=.115){this.fallWait-=.115;this.settleBoard();}
  this.updateIncoming(dt);
  if(this.status==='over')return;
  this.resolveOverlap();
  if(this.status==='over')return;
  this.spawnWait-=dt;
  if(this.spawnWait<=0){
   if(this.incoming.length<2)this.launchGift();
   this.spawnWait=Math.max(.64,2.1-(this.level-1)*.13)+(this.random()*.32);
  }
 }
}
return {Game,COLS,ROWS,W,H,POWERS};
});
