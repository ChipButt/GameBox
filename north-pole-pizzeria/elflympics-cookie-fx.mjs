// Local procedural oven fan and soft icing squeeze, independent of shared effects.
export function createCookieFX({disabled=false,muted=()=>false}={}){
 let ctx=null;const desired=new Set(),nodes=new Map(),buffers=new Map();
 const active=()=>!disabled&&!muted()&&!document.hidden&&ctx?.state==="running";
 function build(kind){
  if(buffers.has(kind))return buffers.get(kind);
  const sr=ctx.sampleRate,n=Math.round(sr*2),b=ctx.createBuffer(1,n,sr),a=b.getChannelData(0);
  let seed=kind==="oven"?19731:72193,lo=0,mid=0;
  for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const w=seed/2147483648-1,t=i/sr;lo+=.018*(w-lo);mid+=.07*(w-mid);const end=Math.min(1,i/400,(n-1-i)/400);
   a[i]=end*(kind==="oven"?(lo*.63+mid*.09+Math.sin(2*Math.PI*95*t)*.019+Math.sin(2*Math.PI*190*t)*.006):(mid*.39+lo*.22)*(.62+.38*Math.sin(2*Math.PI*3.5*t)**2));}
  buffers.set(kind,b);return b;
 }
 function remove(kind){const entry=nodes.get(kind);if(!entry)return;nodes.delete(kind);try{const t=ctx.currentTime;entry.gain.gain.cancelScheduledValues(t);entry.gain.gain.setTargetAtTime(0,t,.025);entry.src.stop(t+.10);}catch{}}
 function sync(){for(const k of nodes.keys())if(!active()||!desired.has(k))remove(k);if(!active())return;
  for(const k of desired){if(nodes.has(k))continue;try{const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=build(k);src.loop=true;gain.gain.value=0;src.connect(gain);gain.connect(ctx.destination);src.onended=()=>{src.disconnect();gain.disconnect()};src.start();gain.gain.setTargetAtTime(k==="oven"?.29:.25,ctx.currentTime,.06);nodes.set(k,{src,gain});}catch{}}
 }
 function unlock(){if(disabled||muted())return;try{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();}if(ctx.state!=="running")void ctx.resume().then(sync).catch(()=>{});else sync();}catch{}}
 function start(k){if(disabled)return;desired.add(k);unlock();sync();}
 function stop(k){desired.delete(k);remove(k);}
 function stopAll(){desired.clear();for(const k of nodes.keys())remove(k);}
 if(!disabled){document.addEventListener("visibilitychange",sync);window.addEventListener("pagehide",()=>{stopAll();if(ctx)void ctx.close().catch(()=>{});},{once:true});}
 return {unlock,start,stop,stopAll,sync(){if(muted())sync();else unlock();},pulse(){const e=nodes.get("icing");if(e&&active())e.gain.gain.setTargetAtTime(.30,ctx.currentTime,.025);}};
}
