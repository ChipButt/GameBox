/* Santa's Sorting Shift — deterministic, DOM-independent arcade rules. */
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  else root.SortingShiftEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const MAX_SHIFT=12;
  const TYPES=["gift","coal","express"];
  const BINS=["gift","coal","express","fragile","oversize","returns"];
  const config=level=>({
    quota:11+(level-1)*2,
    duration:47,
    speed:100+(level-1)*8,
    interval:Math.max(.90,1.38-(level-1)*0.043),
    express:true
  });
  const EVENT_SECONDS=120;
  const eventConfig=level=>({quota:0,duration:EVENT_SECONDS,speed:128+(level-1)*13,interval:Math.max(.38,.98-(level-1)*.053),express:true});
  function activeBins(level){return BINS.slice(0,level<3?3:level<5?4:level<7?5:6);}
  function seededRandom(seed=0x53414e54){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  class SortingShift {
    constructor(rng=Math.random,{event=false,seed=0x53414e54}={}){
      this.event=event;this.seed=seed;
      this.random=rng;
      this.status="ready"; this.level=1; this.score=0; this.bestStreak=0;
      this.items=[]; this.nextId=1; this.events=[];
    }
    start(level=1){
      this.level=this.event?1:Math.max(1,Math.min(MAX_SHIFT,Math.floor(level)||1));
      if(this.event)this.random=seededRandom(this.seed);
      this.rule=this.event?eventConfig(this.level):config(this.level);this.score=0;this.streak=0;this.bestStreak=0;
      this.lives=3;this.sorted=0;this.missed=0;this.errors=0;
      this.timeLeft=this.rule.duration;this.elapsed=0;this.spawnClock=.42;
      this.items=[];this.nextId=1;this.events=[];this.status="playing";
      return this;
    }
    pause(){if(this.status==="playing")this.status="paused";}
    resume(){if(this.status==="paused")this.status="playing";}
    choose(){
      const n=this.random();
      if(this.event){const types=activeBins(this.level);return types[Math.min(types.length-1,Math.floor(n*types.length))];}
      if(this.rule.express&&n<.21)return "express";
      return n<.60?"gift":"coal";
    }
    spawn(type){
      const id=this.nextId++;
      const item={id,type:type||(id===3?"express":this.choose()),x:-31,y:261,held:false,age:0,variant:Math.floor(this.random()*6),phase:this.random()*6.28};
      this.items.push(item);this.events.push({type:"spawn",id:item.id,itemType:item.type});return item;
    }
    step(seconds){
      if(this.status!=="playing")return [];
      const dt=Math.max(0,Math.min(.05,Number(seconds)||0));
      this.elapsed+=dt;this.timeLeft=Math.max(0,this.timeLeft-dt);
      if(this.event){
        const next=Math.min(MAX_SHIFT,1+Math.floor(this.elapsed/10));
        if(next!==this.level){this.level=next;this.rule=eventConfig(next);this.events.push({type:"stage",level:next});}
        if(this.timeLeft<=1e-7){this.timeLeft=0;this.clear();return this.consume();}
      }
      this.spawnClock-=dt;
      if(this.spawnClock<=0){
        this.spawnClock+=this.rule.interval;
        // Avoid visual overlap even when a piece is being held.
        const first=this.items.find(x=>!x.held&&x.x<(this.event?20:40));
        if(!first)this.spawn();
      }
      for(const item of this.items){
        if(!item.held)item.x+=this.rule.speed*dt;
        if(this.event)item.age+=dt;
      }
      // Age is used for scoring only. A held parcel cannot leave the belt.
      const missing=this.items.filter(x=>!x.held&&x.x>378);
      if(missing.length){
        this.items=this.items.filter(x=>!missing.includes(x));
        for(const item of missing)this.damage("miss",item);
      }
      if(!this.event&&this.status==="playing"&&this.timeLeft<=0){
        if(this.sorted>=this.rule.quota)this.clear();
        else this.fail("time");
      }
      return this.consume();
    }
    hold(id){
      if(this.status!=="playing")return null;
      const item=this.items.find(x=>x.id===id);
      if(item)item.held=true;
      return item||null;
    }
    release(id){const item=this.items.find(x=>x.id===id);if(item)item.held=false;}
    sort(id,bin){
      if(this.status!=="playing")return {type:"ignored"};
      const index=this.items.findIndex(x=>x.id===id);
      if(index<0)return {type:"ignored"};
      if(!BINS.includes(bin))return {type:"ignored"};
      const item=this.items.splice(index,1)[0], correct=item.type===bin;
      if(correct){
        this.streak++;this.bestStreak=Math.max(this.bestStreak,this.streak);
        this.sorted++;
        const points=100+Math.min(this.streak-1,12)*15+(item.type==="express"?60:0)+(this.event?(this.level-1)*15+Math.max(0,Math.floor((3.5-item.age)*20))+(item.type==="fragile"||item.type==="oversize"||item.type==="returns"?40:0):0);
        this.score+=points;
        const event={type:"correct",points,streak:this.streak,itemType:item.type,sorted:this.sorted};
        this.events.push(event);
        if(!this.event&&this.sorted>=this.rule.quota)this.clear();
        return event;
      }
      this.damage("wrong",item);
      return {type:"wrong",itemType:item.type};
    }
    damage(reason,item){
      if(this.status!=="playing")return;
      this.lives--;this.errors++;if(reason==="miss")this.missed++;this.streak=0;this.score=Math.max(0,this.score-75);
      this.events.push({type:reason,lives:this.lives,itemType:item?.type});
      if(this.lives<=0)this.fail("lives");
    }
    clear(){
      if(this.status!=="playing")return;
      this.status="cleared";
      const bonus=this.lives*250+(this.event?0:Math.floor(this.timeLeft)*15);
      this.score+=bonus;
      this.events.push({type:"cleared",bonus,level:this.level});
    }
    fail(reason){
      if(this.status!=="playing")return;
      this.status="failed";this.items.forEach(item=>item.held=false);
      this.events.push({type:"failed",reason});
    }
    consume(){const events=this.events;this.events=[];return events;}
  }
  return {SortingShift,MAX_SHIFT,TYPES,BINS,config,eventConfig,EVENT_SECONDS,activeBins};
});