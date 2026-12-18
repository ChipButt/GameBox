// Original high-DPI glossy potion glass, liquid and live animated pours.
// Pure Canvas 2D: no external sprite sheets, no fake transparency and no flat CSS bars.
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function roundedBottle(ctx,w,h,inset=0){
 const x=inset+w*.115,rx=w-x,y=h*.085+inset,b=h*.94-inset;
 const neckL=w*.337+inset*.2,neckR=w*.663-inset*.2,shoulder=h*.24;
 ctx.beginPath();ctx.moveTo(neckL,y);ctx.lineTo(neckR,y);
 ctx.lineTo(neckR,h*.17);ctx.bezierCurveTo(neckR+w*.02,h*.20,rx,shoulder-h*.025,rx,shoulder+h*.07);
 ctx.lineTo(rx,b-h*.075);ctx.quadraticCurveTo(rx,b,x+w*.09,b);
 ctx.lineTo(x+w*.09,b);ctx.quadraticCurveTo(x,b,x,b-h*.075);
 ctx.lineTo(x,shoulder+h*.07);ctx.bezierCurveTo(x,shoulder-h*.025,neckL-w*.02,h*.2,neckL,h*.17);
 ctx.closePath();
}
function glassShape(ctx,w,h){
 const left=w*.12,right=w*.88,top=h*.255,bottom=h*.924,rad=w*.115;
 ctx.beginPath();ctx.moveTo(left+rad,top);ctx.lineTo(right-rad,top);
 ctx.quadraticCurveTo(right,top,right,top+rad);
 ctx.lineTo(right,bottom-rad);ctx.quadraticCurveTo(right,bottom,right-rad,bottom);
 ctx.lineTo(left+rad,bottom);ctx.quadraticCurveTo(left,bottom,left,bottom-rad);
 ctx.lineTo(left,top+rad);ctx.quadraticCurveTo(left,top,left+rad,top);ctx.closePath();
}
const grad=(ctx,x,y,stop)=>{const g=ctx.createLinearGradient(x,0,y,0);for(const [p,v] of stop)g.addColorStop(p,v);return g;};
function glassRim(ctx,w,h,completed=false){
 const x=w*.335,y=h*.075,ww=w*.33,hh=h*.10;
 const metallic=ctx.createLinearGradient(0,y,0,y+hh);
 metallic.addColorStop(0,completed?"#fff3cd":"#f2ffff");metallic.addColorStop(.26,completed?"#e8bf79":"#8dc8df");metallic.addColorStop(.56,completed?"#76512e":"#2e5e7a");metallic.addColorStop(.9,completed?"#ffe5a4":"#d9faff");
 ctx.fillStyle=metallic;ctx.fillRect(x,y,ww,hh);
 ctx.strokeStyle=completed?"#fff0bc":"#d7f5ffdd";ctx.lineWidth=Math.max(1.5,w*.024);ctx.strokeRect(x,y,ww,hh);
 ctx.fillStyle="#122c44";ctx.beginPath();ctx.ellipse(w*.5,y,ww*.51,h*.018,0,0,TAU);ctx.fill();
 ctx.strokeStyle="#e8faff";ctx.lineWidth=Math.max(1,w*.012);ctx.stroke();
 ctx.fillStyle="#d3fdff55";ctx.beginPath();ctx.ellipse(w*.5,y+hh,ww*.49,h*.015,0,0,TAU);ctx.fill();
}
export function paintGlass(ctx,w,h,layers,{amount=layers.length,time=0,colors=[],labels=false,completed=false,tilt=0}={}){
 if(w<5||h<5)return;
 ctx.save();
 // Frosted outer silhouette, curved shoulders, double-thickness refraction.
 roundedBottle(ctx,w,h,0);
 const body=grad(ctx,w*.10,w*.9,[[0,"#b7fdff83"],[.12,"#8ad7ff25"],[.24,"#142846a0"],[.51,"#b1f2ff17"],[.8,"#4b8ebf39"],[1,"#d1fbff9b"]]);
 ctx.fillStyle=body;ctx.shadowColor="#020d27b3";ctx.shadowBlur=w*.13;ctx.shadowOffsetY=h*.025;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 ctx.save();glassShape(ctx,w,h);ctx.clip();
 // Dark background allows colour to stay saturated, not a series of coloured squares.
 ctx.fillStyle="#071f39e5";ctx.fillRect(0,h*.23,w,h*.72);
 const base=h*.923,top=h*.275,unit=(base-top)/4;
 let visible=clamp(amount,0,layers.length);
 if(Math.abs(tilt)>.04){
  const co=Math.cos(tilt),si=Math.sin(tilt),cx=w*.5,cy=h*.5;
  const poly=[[w*.12,top],[w*.88,top],[w*.88,base],[w*.12,base]].map(([x,y])=>({x:cx+(x-cx)*co-(y-cy)*si,y:cy+(x-cx)*si+(y-cy)*co}));
  const area=p=>Math.abs(p.reduce((a,v,i)=>{const q=p[(i+1)%p.length];return a+v.x*q.y-q.x*v.y},0))*.5;
  const full=area(poly),minY=Math.min(...poly.map(p=>p.y)),maxY=Math.max(...poly.map(p=>p.y));
  function below(y){let out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],a=p.y>=y,b=q.y>=y;if(a)out.push(p);if(a!==b){const t=(y-p.y)/(q.y-p.y);out.push({x:p.x+(q.x-p.x)*t,y});}}return out.length>2?area(out):0;}
  function boundary(frac){let lo=minY,hi=maxY;for(let k=0;k<15;k++){const m=(lo+hi)*.5;if(below(m)>frac*full)lo=m;else hi=m;}return (lo+hi)*.5;}
  // Render the same rich liquid in world-aligned coordinates, preserving volume
  // and the curved meniscus while the bottle rotates.
  const minX=Math.min(...poly.map(p=>p.x)),maxX=Math.max(...poly.map(p=>p.x));
  const span=maxX-minX, x0=minX-h*.12,x1=maxX+h*.12;
  const wavePath=(y,amp,phase)=>{
   ctx.moveTo(x0,y);
   ctx.bezierCurveTo(x0+(x1-x0)*.25,y-amp*Math.cos(phase),x0+(x1-x0)*.7,y+amp*Math.sin(phase),x1,y);
  };
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-tilt);ctx.translate(-cx,-cy);
  for(let i=0;i<layers.length&&visible>i;i++){
   const p=colors[layers[i]]||{color:"#72caff",light:"#d1f5ff",dark:"#2f6e9c"};
   const upper=boundary(Math.min(visible,i+1)/4),lower=boundary(i/4);
   const depth=Math.max(0,lower-upper),surface=i+1>=Math.ceil(visible),continuous=!surface&&layers[i]===layers[i+1];
   const amp=Math.min(h*(surface?.018:.008),depth*.22),phase=time*.012+i*.8;
   ctx.save();ctx.beginPath();wavePath(upper,amp,phase);ctx.lineTo(x1,lower+1.2);ctx.lineTo(x0,lower+1.2);ctx.closePath();ctx.clip();
   ctx.fillStyle=grad(ctx,minX,maxX,[[0,p.dark],[.18,p.color],[.37,p.light],[.52,p.color],[.79,p.color],[1,p.dark]]);
   ctx.fillRect(x0,upper-amp-1,x1-x0,depth+amp+3);
   const shade=ctx.createLinearGradient(0,upper,0,Math.max(upper+1,lower));
   shade.addColorStop(0,"#ffffff22");shade.addColorStop(.23,"#ffffff00");shade.addColorStop(1,"#081b3026");
   ctx.fillStyle=shade;ctx.fillRect(x0,upper-amp-1,x1-x0,depth+amp+3);
   if(!continuous){ctx.beginPath();wavePath(upper+1,amp,phase);ctx.strokeStyle=surface?"#ffffffb4":"#ffffff34";ctx.lineWidth=Math.max(.8,w*(surface?.026:.012));ctx.stroke();}
   if(surface){ctx.globalAlpha=.24;ctx.fillStyle="#ffffff";ctx.beginPath();ctx.ellipse(minX+span*.43,upper+Math.min(depth*.3,h*.018),span*.14,Math.max(.6,Math.min(depth*.18,h*.012)),0,0,TAU);ctx.fill();}
   ctx.globalAlpha=.32;ctx.fillStyle="#ffffff";
   for(let k=0;k<4;k++){const bx=minX+span*(.16+((i*7+k*3)%11)/15),by=upper+depth*(.28+(k*.17));ctx.beginPath();ctx.arc(bx,by,Math.max(.65,w*(.009+k%2*.006)),0,TAU);ctx.fill();}
   ctx.restore();
  }ctx.restore();
 }else for(let i=0;i<layers.length&&visible>i;i++){
   const p=colors[layers[i]]||{color:"#72caff",light:"#d1f5ff",dark:"#2f6e9c"};
   const volume=clamp(visible-i,0,1);
   const upper=base-(i+volume)*unit,lower=base-i*unit+1.4;
   const isSurface=(i+1>=Math.ceil(visible));
   const continuous=i+1<Math.ceil(visible)&&layers[i]===layers[i+1];
   const wave=isSurface?(Math.sin(time*.009+i*1.2)*h*.015):h*.006;
   ctx.beginPath();ctx.moveTo(w*.07,upper+wave);
   ctx.bezierCurveTo(w*.27,upper-h*.035,w*.69,upper+h*.033,w*.93,upper-wave);
   ctx.lineTo(w*.95,lower);ctx.lineTo(w*.05,lower);ctx.closePath();
   const liquid=grad(ctx,w*.08,w*.92,[[0,p.dark],[.19,p.color],[.39,p.light],[.55,p.color],[.79,p.color],[1,p.dark]]);
   ctx.fillStyle=liquid;ctx.fill();
   // Sinuous free surface with a bright capillary edge.
   ctx.beginPath();ctx.moveTo(w*.09,upper+wave);
   ctx.bezierCurveTo(w*.27,upper-h*.035,w*.69,upper+h*.033,w*.91,upper-wave);
   ctx.strokeStyle=isSurface?"#ffffffb4":"#ffffff34";
   ctx.lineWidth=Math.max(.85,w*(isSurface?.03:.012));if(!continuous)ctx.stroke();
   if(isSurface){ctx.save();ctx.globalAlpha=.35;ctx.fillStyle="#ffffff";ctx.beginPath();ctx.ellipse(w*.49,upper+wave+h*.015,w*.18,Math.max(1.2,h*.012),-.08,0,TAU);ctx.fill();ctx.restore();}
   ctx.save();ctx.globalAlpha=isSurface?.58:.31;
   const beadSeed=(i*3+layers[i]*7)%13;
   for(let k=0;k<3;k++){
     const px=w*(.23+((beadSeed+k*5)%11)/18),py=lower-(unit*volume)*(.19+(k*.23)%1);
     const radius=clamp(w*(.013+(k%3)*.008),.8,3.3);
     ctx.beginPath();ctx.arc(px,clamp(py,upper+3,lower-2),radius,0,TAU);
     ctx.fillStyle="#ffffff";ctx.fill();
   }
   ctx.restore();
   if(labels&&volume>.50){
     ctx.font="900 "+Math.max(11,Math.min(w*.19,17))+"px system-ui";
     ctx.textAlign="center";ctx.textBaseline="middle";
     ctx.lineWidth=2.2;ctx.strokeStyle="#122b45";ctx.fillStyle="#ffffff";
     const ly=lower-volume*unit*.55;
     ctx.strokeText((colors[layers[i]]?.symbol||(colors[layers[i]]?.name||"?")[0]).toUpperCase(),w*.5,ly);
     ctx.fillText((colors[layers[i]]?.symbol||(colors[layers[i]]?.name||"?")[0]).toUpperCase(),w*.5,ly);
   }
 }
 // Glass curvature, specular strip, tiny scattered reflections.
 ctx.fillStyle=grad(ctx,w*.10,w*.90,[[0,"#a6faff46"],[.13,"#ffffff1c"],[.2,"#ffffff00"],[.71,"#ffffff00"],[.87,"#a6e4ff12"],[1,"#d1faff50"]]);
 ctx.fillRect(0,h*.23,w,h*.72);
 ctx.restore();
 roundedBottle(ctx,w,h,0);
 ctx.strokeStyle=grad(ctx,w*.10,w*.90,[[0,"#e7faffdc"],[.26,"#a6def2a5"],[.55,"#e9ffffb5"],[1,"#87c9ebd1"]]);
 ctx.lineWidth=Math.max(1.8,w*.032);ctx.stroke();
 ctx.strokeStyle="#ffffff75";ctx.lineWidth=Math.max(1,w*.014);
 ctx.beginPath();ctx.moveTo(w*.21,h*.33);ctx.quadraticCurveTo(w*.19,h*.28,w*.28,h*.25);ctx.moveTo(w*.22,h*.39);ctx.lineTo(w*.22,h*.77);ctx.stroke();
 ctx.strokeStyle="#fcffff68";ctx.lineWidth=Math.max(1,w*.015);
 ctx.beginPath();ctx.moveTo(w*.8,h*.32);ctx.lineTo(w*.8,h*.68);ctx.stroke();
 glassRim(ctx,w,h,completed);
 if(completed){
  // Finished syrup: small specular glints only.
  ctx.save();
  // Specular glints at the rim and upper shoulder; no external overlays.
  for(const [x,y,a] of [[w*.72,h*.28,w*.058],[w*.38,h*.076,w*.038]]){
   ctx.fillStyle="#fff7db";ctx.beginPath();ctx.moveTo(x-a,y);ctx.quadraticCurveTo(x,y-a*.16,x,y-a);ctx.quadraticCurveTo(x+a*.16,y,x+a,y);ctx.quadraticCurveTo(x,y+a*.16,x,y+a);ctx.quadraticCurveTo(x-a*.16,y,x-a,y);ctx.fill();
  }
  ctx.restore();
 }
 ctx.restore();
}
export function paintCanvas(canvas,layers,options={}){
 const rect=canvas.getBoundingClientRect();
 const w=rect.width,h=rect.height;
 if(w<2||h<2)return;
 const dpi=Math.min(2.5,window.devicePixelRatio||1);
 const px=Math.round(w*dpi),py=Math.round(h*dpi);
 if(canvas.width!==px||canvas.height!==py){canvas.width=px;canvas.height=py;}
 const ctx=canvas.getContext("2d");ctx.setTransform(dpi,0,0,dpi,0,0);ctx.clearRect(0,0,w,h);
 paintGlass(ctx,w,h,layers,options);
}
const smoother=t=>t*t*(3-2*t);
function curve(ctx,p0,p1, bend=0){
 ctx.beginPath();ctx.moveTo(p0.x,p0.y);
 ctx.bezierCurveTo(p0.x+(p1.x-p0.x)*.15,p0.y+5+bend,p1.x,p1.y-5,p1.x,p1.y);
}
export function animatedPour({scene,overlay,source,target,fromLayers,toLayers,moved,color,colors,labels=false,onFlow=()=>{},onFinish}){
 const sourceCanvas=source.querySelector("canvas"),targetCanvas=target.querySelector("canvas");
 if(!sourceCanvas||!targetCanvas){onFinish();return;}
 const sceneBox=scene.getBoundingClientRect(),s=source.getBoundingClientRect(),d=target.getBoundingClientRect();
 const w=s.width,h=s.height,sw=sceneBox.width,sh=sceneBox.height;
 const start={x:s.left-sceneBox.left,y:s.top-sceneBox.top},dest={x:d.left-sceneBox.left,y:d.top-sceneBox.top};
 // Pick the side with enough space for the tilted bottle, especially at edge columns.
 const targetX=dest.x+d.width*.5;
 const preferred=targetX-(start.x+w*.5)>=0?1:-1;
 const direction=preferred===1&&targetX<h*.89?-1:preferred===-1&&sw-targetX<h*.89?1:preferred;
 // Bring the source directly above and just to the side of the receiving neck.
 const finalAngle=direction*1.76, neck={x:0,y:-h*.423};
 const receivingMouth={x:dest.x+d.width*.5,y:dest.y+d.height*.075};
 const pourMouth={x:receivingMouth.x,y:receivingMouth.y-18};
 const end={x:pourMouth.x-(neck.x*Math.cos(finalAngle)-neck.y*Math.sin(finalAngle))-w*.5,
            y:pourMouth.y-(neck.x*Math.sin(finalAngle)+neck.y*Math.cos(finalAngle))-h*.5};
 const dpi=Math.min(2.5,window.devicePixelRatio||1);
 overlay.width=Math.round(sw*dpi);overlay.height=Math.round(sh*dpi);
 const ctx=overlay.getContext("2d");
 overlay.hidden=false;source.classList.add("in-flight");
 const initial=performance.now(),duration=1150;let flowStarted=false;
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduce){onFlow();source.classList.remove("in-flight");overlay.hidden=true;onFinish();return;}
 function tick(now){
  const t=clamp((now-initial)/duration,0,1);
  const approach=smoother(clamp(t/.25,0,1)),retreat=smoother(clamp((t-.82)/.18,0,1));
  const travel=approach*(1-retreat);
  const progress=clamp((t-.26)/.54,0,1),flow=smoother(progress);if(progress>0&&!flowStarted){flowStarted=true;onFlow();}
  const moveX=start.x+(end.x-start.x)*travel;
  const moveY=start.y+(end.y-start.y)*travel-Math.sin(Math.PI*travel)*7;
  const angle=finalAngle*travel;
  const sourceAmount=fromLayers.length-moved*flow;
  const receiving=toLayers.concat(Array(moved).fill(color));
  ctx.setTransform(dpi,0,0,dpi,0,0);ctx.clearRect(0,0,sw,sh);
  paintCanvas(targetCanvas,receiving,{amount:toLayers.length+moved*flow,colors,labels,time:now});
  // Position mouth after rotating about bottle centre.
  const pivot={x:moveX+w*.5,y:moveY+h*.5};
  const v={x:0,y:-h*.423};
  const mouth={x:pivot.x+v.x*Math.cos(angle)-v.y*Math.sin(angle),
               y:pivot.y+v.x*Math.sin(angle)+v.y*Math.cos(angle)};
  const targetMouth=receivingMouth;
  if(t>.26&&t<.82){
    const a=clamp((t-.26)/.04,0,1)*clamp((.82-t)/.05,0,1);
    ctx.save();ctx.globalAlpha=a;
    const p=colors[color]||{dark:"#236b9b",color:"#49bafe",light:"#dff"};
    const dx=targetMouth.x-mouth.x,dy=targetMouth.y-mouth.y;
    const streamWidth=Math.max(3,w*.065)*(.55+.45*Math.sin(Math.PI*clamp(progress,.05,.95)));
    const point=f=>{const u=1-f;return {x:mouth.x*u*u*u+3*(mouth.x+dx*.15)*u*u*f+3*targetMouth.x*u*f*f+targetMouth.x*f*f*f,y:mouth.y*u*u*u+3*(mouth.y+5)*u*u*f+3*(targetMouth.y-5)*u*f*f+targetMouth.y*f*f*f};};
    const edge=(f,side)=>{const q=point(f),q1=point(Math.min(1,f+.015)),q0=point(Math.max(0,f-.015)),vx=q1.x-q0.x,vy=q1.y-q0.y,n=Math.hypot(vx,vy)||1;
      const r=streamWidth*(.65+.35*Math.sin(Math.PI*f))*(1+.12*Math.sin(f*17-now*.025));return {x:q.x+side*vy/n*r*.5,y:q.y-side*vx/n*r*.5};};
    ctx.beginPath();for(let i=0;i<=24;i++){const q=edge(i/24,1);if(!i)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);}for(let i=24;i>=0;i--){const q=edge(i/24,-1);ctx.lineTo(q.x,q.y);}ctx.closePath();
    const g=ctx.createLinearGradient(targetMouth.x-streamWidth,0,targetMouth.x+streamWidth,0);g.addColorStop(0,p.dark);g.addColorStop(.30,p.color);g.addColorStop(.48,p.light);g.addColorStop(.68,p.color);g.addColorStop(1,p.dark);ctx.fillStyle=g;ctx.fill();
    ctx.save();ctx.clip();ctx.globalAlpha=a*.45;ctx.strokeStyle=p.light;ctx.lineWidth=Math.max(.65,w*.012);ctx.beginPath();for(let i=0;i<=24;i++){const q=point(i/24);if(!i)ctx.moveTo(q.x-.5,q.y);else ctx.lineTo(q.x-.5,q.y);}ctx.stroke();ctx.restore();
    // The impact sits within the neck, not as a painted line across the glass.
    ctx.globalAlpha=a*.65;ctx.fillStyle=p.light;ctx.beginPath();ctx.ellipse(targetMouth.x,targetMouth.y+1,Math.max(1.5,streamWidth*.48),Math.max(.8,streamWidth*.19),0,0,TAU);ctx.fill();
    for(let i=0;i<3;i++){const f=(progress*2+i*.31)%1,q=point(f);ctx.globalAlpha=a*.4*(1-f);ctx.fillStyle=p.light;ctx.beginPath();ctx.ellipse(q.x+Math.sin(i*2+now*.01)*streamWidth*.26,q.y,Math.max(.6,w*.009),Math.max(1,w*.021),0,0,TAU);ctx.fill();}
    ctx.restore();
  }
  ctx.save();ctx.translate(pivot.x,pivot.y);ctx.rotate(angle);ctx.translate(-w*.5,-h*.5);
  paintGlass(ctx,w,h,fromLayers,{amount:sourceAmount,colors,labels,time:now,tilt:angle});
  ctx.restore();
  if(t<1){requestAnimationFrame(tick);}
  else{source.classList.remove("in-flight");overlay.hidden=true;onFinish();}
 }
 requestAnimationFrame(tick);
}
