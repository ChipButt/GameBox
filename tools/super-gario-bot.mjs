// Deterministic keyboard-input pilot for CI: no direct player mutations.
export function drive(g,p,target){
 const d=g.levelData,cx=p.x+8,near=Math.abs(target-cx)<2,dir=near?0:Math.sign(target-cx),feet=p.y+24,over=(x,a)=>x+13>a.x&&x-5<a.x+a.w;
 let move=dir,jump=false;
 const platform=d.plats.filter(a=>Math.abs(a.y-feet)<1&&over(cx,a)).sort((a,b)=>a.y-b.y)[0];
 if(p.ground&&move){
  const edge=move>0?platform?.x+platform?.w-cx:cx-platform?.x;
  const goalOnPlatform=platform&&target>=platform.x+3&&target<=platform.x+platform.w-3;
  const foes=d.foes.some(a=>a.on&&Math.abs(a.y+16-feet)<3&&move*(a.x-cx)>4&&move*(a.x-cx)<38);
  const hazards=d.hazards?.some(a=>Math.abs(a.y-feet)<3&&move*((move>0?a.x:a.x+a.w)-cx)>4&&move*((move>0?a.x:a.x+a.w)-cx)<38);
  jump=!!((!goalOnPlatform&&edge<23)||foes||hazards);
 }
 if(!p.ground&&move){
  // Estimate the remaining ballistic flight for each platform and pick a reachable horizontal point.
  // Applies to higher terraces, lower landings, floating steps and ordinary ground.
  const candidates=[];
  for(const a of d.plats){let y=feet,v=p.vy,t=0;
   while(t<55){const old=y;v=Math.min(15,v+.45);y+=v;t++;if(v>=0&&old<=a.y+0.01&&y>=a.y)break;if(v>=0&&old>a.y+0.01){t=99;break}}
   if(t>55)continue;
   const l=a.x+4,r=a.x+a.w-4;const max=2.9*t;
   const lo=Math.max(l,cx-max),hi=Math.min(r,cx+max);if(lo>hi)continue;
   let x=Math.max(lo,Math.min(hi,target));
   if(move*(x-cx)<-7&&Math.abs(target-cx)>10)continue;
   const forward=move*(x-cx);
   const threatening=d.hazards?.some(h=>h.y===a.y&&x+10>h.x&&x-10<h.x+h.w);
   if(threatening)continue;
   candidates.push({a,x,t,score:Math.abs(x-target)+t*.03});
  }
  candidates.sort((a,b)=>a.score-b.score);
  const best=candidates[0];if(best&&Math.abs(best.x-cx)<2.3)move=0;
 }
 return {left:move<0,right:move>0,jump:!!jump,action:false};
}