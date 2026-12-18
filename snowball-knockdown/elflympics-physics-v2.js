/* Snowball Knockdown V4 – fixed-timestep rigid-body physics, no hit counters. */
(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./matter.min.js"));else root.Knockdown=factory(root.Matter);})(typeof globalThis!=="undefined"?globalThis:this,function(M){
"use strict";
const {Engine,Bodies,Body,Composite,Events,Sleeping}=M, W=420,H=600, DT=1000/60, START={x:91,y:445}, FLOOR=570, R=14;
// Seeded procedural course. Official competitors share an event-wide seed, practice varies per run.
const banks=[
 [
  [{x:300,y:407,shape:[3,2,1],w:34,h:40}],
  [{x:316,y:392,shape:[4,3,2,1],w:28,h:34}],
  [{x:278,y:426,shape:[2,2,1],w:32,h:39},{x:377,y:323,shape:[1],w:30,h:37}]
 ],[
  [{x:250,y:420,shape:[3,2,1],w:25,h:34},{x:357,y:310,shape:[3,2,1],w:28,h:35}],
  [{x:315,y:419,shape:[4,3,2,1],w:28,h:35},{x:219,y:286,shape:[1],w:31,h:39}],
  [{x:243,y:390,shape:[2,2],w:33,h:40},{x:359,y:335,shape:[3,2,1],w:29,h:35}]
 ],[
  [{x:230,y:424,shape:[3,2,1],w:23,h:32},{x:338,y:352,shape:[4,3,2,1],w:27,h:32}],
  [{x:231,y:320,shape:[2,1],w:29,h:36},{x:319,y:420,shape:[4,3,2,1],w:29,h:35},{x:394,y:252,shape:[1],w:26,h:32}],
  [{x:254,y:421,shape:[3,3,2,1],w:27,h:33},{x:361,y:313,shape:[3,2,1],w:26,h:33}]
 ],[
  [{x:222,y:419,shape:[2,2,1],w:27,h:35},{x:304,y:310,shape:[3,2,1],w:24,h:31},{x:382,y:417,shape:[2,2,1],w:25,h:34}],
  [{x:246,y:424,shape:[4,3,2,1],w:25,h:34},{x:368,y:298,shape:[3,3,2,1],w:26,h:32}],
  [{x:224,y:306,shape:[2,2,1],w:28,h:34},{x:300,y:427,shape:[3,2,1],w:28,h:36},{x:381,y:334,shape:[2,2,1],w:26,h:32}]
 ],[
  [{x:224,y:414,shape:[3,2,1],w:23,h:32},{x:307,y:300,shape:[3,3,2,1],w:24,h:31},{x:385,y:424,shape:[2,2,1],w:25,h:35}],
  [{x:248,y:419,shape:[4,3,2,1],w:25,h:35},{x:368,y:310,shape:[3,3,2,1],w:26,h:33},{x:213,y:254,shape:[1],w:27,h:34}],
  [{x:224,y:319,shape:[2,2,1],w:28,h:35},{x:300,y:427,shape:[3,3,2,1],w:26,h:34},{x:382,y:326,shape:[2,2,1],w:25,h:33}]
 ]
];
function seedFor(value){let h=2166136261;for(const ch of String(value)){h=Math.imul(h^ch.charCodeAt(0),16777619)}return h>>>0;}
function random(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function roundSpec(index,seed=1){
 const n=Math.max(0,Math.floor(index)),tier=Math.min(4,Math.floor(n/3)),r=random(seedFor(seed+":"+n)),bank=banks[tier];
 // Cycle each bank without repeating a blueprint in adjacent rounds.
 const choice=(n%3+seedFor(seed+":"+tier)%3)%3,base=bank[choice];
 const pressure=Math.min(10,Math.floor(n/3));
 const stacks=base.map(st=>({...st,rows:st.shape.length,x:st.x+Math.round(r()*6-3),y:st.y+Math.round(r()*12-6),shelfExtra:Math.min(19,3+pressure*1.5),heavyChance:Math.min(.95,.10+pressure*.075),density:Math.min(2.05,1+pressure*.10),salt:r()}));
 const target=base.length,balls=Math.max(1, target+(tier===0?1:2)-Math.floor(n/8));
 return {name:"Round "+(n+1),balls,stacks,tier};
}
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function vector(dx,dy){const length=Math.hypot(dx,dy);if(length<15||dx<8||dy>-5)return null;const speed=Math.min(25,length*.285);return {x:dx/length*speed,y:dy/length*speed};}
function trajectory(v){let x=START.x,y=START.y,vx=v.x,vy=v.y,pts=[];for(let i=1;i<=100;i++){vx*=.998;vy=vy*.998+DT*DT*.001;x+=vx;y+=vy;if(x>W+20||y>FLOOR)break;if(i%4===0)pts.push({x,y});}return pts;}
function makeRound(index,seed=1){
 const spec=roundSpec(index,seed),engine=Engine.create({positionIterations:10,velocityIterations:9,constraintIterations:3,enableSleeping:false});
 engine.gravity.y=1;engine.gravity.x=0;
 const floor=Bodies.rectangle(210,FLOOR+13,1000,26,{isStatic:true,friction:.8,label:"ground"});
 const shelves=[],cans=[],events=[];
 for(const st of spec.stacks){
  const width=Math.max(...st.shape)*st.w+st.shelfExtra;
  const body=Bodies.rectangle(st.x,st.y+7,width,14,{isStatic:true,friction:.5,restitution:.08,label:"shelf"});
  shelves.push({body,x:st.x,y:st.y,w:width});
  for(let row=0;row<st.rows;row++){
   const n=st.shape[row];
   for(let i=0;i<n;i++){
    const x=st.x+(i-(n-1)/2)*(st.w+.6),y=st.y-st.h/2-row*st.h-.3;
    const heavy=row===0&&((st.salt+i*.61803398875)%1)<st.heavyChance;
    const b=Bodies.rectangle(x,y,st.w,st.h,{density:(heavy?.0035:.0022)*st.density,friction:.38,frictionStatic:.5,frictionAir:.009,restitution:.08,slop:.025,chamfer:{radius:1.6},label:"can"});
    cans.push({body:b,w:st.w,h:st.h,colour:heavy?3:(row+i)%3,home:st.y,offTicks:0,cleared:false}); 
   }
  }
 }
 Composite.add(engine.world,[floor,...shelves.map(s=>s.body),...cans.map(c=>c.body)]);
 const s={index,spec,engine,shelves,cans,events,floor,allOffTicks:0,balls:spec.balls,used:0,ball:null,shotTicks:0,settleTicks:0,quiet:0,finished:false,cleared:0,ticks:0};
 Events.on(engine,"collisionStart",({pairs})=>{for(const {bodyA:a,bodyB:b} of pairs){if(a.label==="snowball"||b.label==="snowball"){const ball=a.label==="snowball"?a:b,other=ball===a?b:a;if(other.label==="can"||other.label==="shelf"){if(Math.hypot(ball.velocity.x,ball.velocity.y)>2)events.push({kind:"impact",x:ball.position.x,y:ball.position.y});}}}});
 // Settle the balanced towers before enabling input, without spending any shots.
 for(let i=0;i<110;i++)Engine.update(engine,DT);
 return s;
}
function launch(s,v){
 if(s.finished||s.cleared===s.cans.length||s.ball||!s.balls||!v||!Number.isFinite(v.x)||!Number.isFinite(v.y)||v.x<=0||v.y>=0||Math.hypot(v.x,v.y)>25.01)return false;
 const b=Bodies.circle(START.x,START.y,R,{density:.014,friction:.30,frictionAir:.002,restitution:.25,label:"snowball",sleepThreshold:20});
 Composite.add(s.engine.world,b);Body.setVelocity(b,v);s.ball=b;s.balls--;s.used++;s.shotTicks=0;s.settleTicks=0;s.quiet=0;return true;
}
function points(s){return s.cleared*100+(s.cleared===s.cans.length?1000+s.balls*100:0);}
function step(s){
 s.events.length=0;if(s.finished)return;
 // Keep cans awake throughout a round, even if a formerly supported body loses contact.
 for(const c of s.cans)if(c.body.isSleeping)Sleeping.set(c.body,false);
 Engine.update(s.engine,DT);s.ticks++;
 // Track support through contact chains, not an arbitrary floor-height threshold.
 const deck=new Set(s.shelves.map(sh=>sh.body)),ground=new Set([s.floor]),supports=[];
 for(const pair of s.engine.pairs.list){if(!pair.isActive)continue;const a=pair.bodyA,b=pair.bodyB;if(a.label==="snowball"||b.label==="snowball")continue;
 const upper=a.position.y<b.position.y?a:b,lower=upper===a?b:a;
 if(upper.label==="can"&&Math.abs(pair.collision.normal.y)>.25)supports.push([lower,upper]);
 }
 for(let i=0;i<s.cans.length;i++){let change=false;for(const [lower,upper] of supports){if(deck.has(lower)&&!deck.has(upper)){deck.add(upper);change=true;}if(ground.has(lower)&&!ground.has(upper)){ground.add(upper);change=true;}}if(!change)break;}
 for(const c of s.cans){if(c.cleared||!s.used)continue;const b=c.body,p=b.position;
 // A can that lands on another shelf remains a target. Only count cans
 // on the ground, below every shelf, or completely outside the arena.
 const belowDecks=s.shelves.every(sh=>b.bounds.min.y>sh.y+14);
 const outside=b.bounds.max.x<0||b.bounds.min.x>W;
 const off=(!deck.has(b)&&ground.has(b))||belowDecks||outside;
 c.offTicks=off?c.offTicks+1:0;
 if(c.offTicks>=8){c.cleared=true;s.cleared++;s.events.push({kind:"clear",x:clamp(p.x,0,W),y:clamp(p.y,0,H)});}
 }
 if(s.cleared===s.cans.length){s.allOffTicks++;if(s.allOffTicks>=14){s.finished=true;s.events.push({kind:"finish"});return;}}
 if(s.ball){
  const b=s.ball,p=b.position;s.shotTicks++;
  if(p.y>FLOOR-R-4||p.x>W+60||p.x<-60||p.y>H+50||b.speed<.45&&s.shotTicks>35||s.shotTicks>230){
   Composite.remove(s.engine.world,b);s.ball=null;
   // Preserve a short settling period: no second shot until the cans have stopped moving.
   s.quiet=-25;s.settleTicks=0;
  }
 }else{
  s.settleTicks++;
  const active=s.cans.some(c=>{const b=c.body,visible=b.bounds.max.x>0&&b.bounds.min.x<W;return (!c.cleared||visible&&b.bounds.max.y<FLOOR-2)&&(b.speed>.45||Math.abs(b.angularSpeed)>.03);});
  if(s.quiet<0)s.quiet++;else if(active)s.quiet=0;else s.quiet++;
  if(s.cleared===s.cans.length&&(s.quiet>=8||s.settleTicks>=300)||s.balls===0&&(s.quiet>=18||s.settleTicks>=300)){s.finished=true;s.events.push({kind:"finish"});}
 }
}
function animate(s){Engine.update(s.engine,DT);}
function ready(s){return !s.finished&&s.cleared<s.cans.length&&!s.ball&&s.balls>0&&(s.used===0||s.quiet>=5||s.settleTicks>=300);}
return {W,H,DT,START,FLOOR,R,roundSpec,seedFor,vector,trajectory,makeRound,launch,step,animate,ready,points};
});