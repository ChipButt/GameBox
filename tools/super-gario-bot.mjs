import {AT,TILE,MAP_W,MAP_H,canWalk} from '../testing/super-gario/gario-engine.mjs';
const blank=()=>({left:false,right:false,up:false,down:false,attack:false,action:false});
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),cell=(x,y)=>[Math.floor(x/TILE),Math.floor(y/TILE)];
function nearest(g,target){let [tx,ty]=cell(target.x,target.y);if(canWalk(g,tx*TILE+8,ty*TILE+8))return[tx,ty];let found=null;for(let r=1;r<=3&&!found;r++)for(let y=ty-r;y<=ty+r;y++)for(let x=tx-r;x<=tx+r;x++)if(canWalk(g,x*TILE+8,y*TILE+8)&&(!found||Math.hypot(x-tx,y-ty)<Math.hypot(found[0]-tx,found[1]-ty)))found=[x,y];return found||[tx,ty]}
function move(g,p,target){const a=blank(),[sx,sy]=cell(p.x,p.y),[tx,ty]=nearest(g,target),key=(x,y)=>y*MAP_W+x;
 const start=key(sx,sy),end=key(tx,ty),prev=new Map([[start,-1]]),q=[start];
 for(let i=0;i<q.length&&!prev.has(end);i++){const id=q[i],x=id%MAP_W,y=Math.floor(id/MAP_W);for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){const xx=x+dx,yy=y+dy,k=key(xx,yy);if(xx<0||yy<0||xx>=MAP_W||yy>=MAP_H||prev.has(k)||!canWalk(g,xx*TILE+8,yy*TILE+8))continue;prev.set(k,id);q.push(k)}}
 let next=end;if(!prev.has(end))return a;while(prev.get(next)!==-1&&prev.get(next)!==start)next=prev.get(next);const x=next%MAP_W*16+8,y=Math.floor(next/MAP_W)*16+8;
 let dx=x-p.x,dy=y-p.y;if(start===end){dx=target.x-p.x;dy=target.y-p.y}
 // Centre the axis before crossing adjacent tile boundaries; prevents corner clipping.
 if(Math.abs(dx)>2&&Math.abs(dy)>2){if(Math.abs(dx)>Math.abs(dy)){a.up=dy<0;a.down=dy>0}else{a.left=dx<0;a.right=dx>0}}
 else if(Math.abs(dx)>2){a.right=dx>0;a.left=dx<0}else if(Math.abs(dy)>2){a.down=dy>0;a.up=dy<0}
 return a;
}
export function drive(g,p,i=0){
 const a=blank(),ch=g.challenge,b=g.battle;
 if(b){if(b.resolveAt||b.choices[i]!==null)return a;const desired=p.hp<=5&&p.potions>0?2:g.mode==='coop'&&b.target===i?1:0;if(b.cursors[i]!==desired){if(g.tick%2===0)a.right=true}else if(g.tick%2===0)a.attack=true;return a}
 let t,act=false;if(!ch.bridgeOpen){if(g.mode==='coop'){t=i===0?AT.plateA:AT.plateB}else if(!ch.crank){t=AT.crank;act=true}else{t=AT.switch;act=true}}
 else if(!ch.scout)t=g.foes[0];else if(!ch.warden)t=g.foes[1];else{t=AT.goal;act=g.mode==='solo'||g.players.every(q=>dist(q,AT.goal)<35)}
 if(!t)return a;if(act&&dist(p,t)<17){a.attack=g.tick%2===0;return a}
 if(g.mode==='coop'&&!ch.bridgeOpen&&dist(p,t)<5)return a;
 return move(g,p,t);
}
