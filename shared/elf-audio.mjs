// Shared, optional, non-blocking Elflympics audio. All files are bundled locally.
const base=new URL("./audio/",import.meta.url);
const preference="elflympics-sound-muted";
export function createElfAudio(names,{disabled=false}={}){
 let ctx=null,master=null,muted=false,closed=false;
 try{muted=localStorage.getItem(preference)==="1";}catch{}
 const bytes=new Map(),buffers=new Map(),decoding=new Map(),playing=new Set(),loops=new Map(),wanted=new Map();
 const active=()=>!disabled&&!closed&&!muted&&!document.hidden;
 const load=name=>{if(bytes.has(name))return bytes.get(name);const p=fetch(new URL(name.endsWith(".wav")?name:name+".ogg",base)).then(r=>{if(!r.ok)throw Error("Sound unavailable");return r.arrayBuffer();}).catch(()=>null);bytes.set(name,p);return p;};
 const prepare=name=>{if(!ctx||closed)return Promise.resolve(null);if(buffers.has(name))return Promise.resolve(buffers.get(name));if(decoding.has(name))return decoding.get(name);const p=load(name).then(b=>b&&!closed?ctx.decodeAudioData(b.slice(0)):null).then(b=>{if(b&&!closed){buffers.set(name,b);syncLoop(name);}return b;}).catch(()=>null);decoding.set(name,p);return p;};
 function stopNode(node){if(!node)return;try{node.stop();}catch{}}
 function playNode(name,{volume=.22,loop=false,duration=.55,offset=0}={}){
  if(!active()||ctx?.state!=="running")return null;
  const buffer=buffers.get(name);if(!buffer)return null;
  try{const node=ctx.createBufferSource(),gain=ctx.createGain();node.buffer=buffer;node.loop=loop;node.connect(gain);gain.connect(master);gain.gain.value=Math.max(0,Math.min(.5,volume));playing.add(node);node.onended=()=>{playing.delete(node);node.disconnect();gain.disconnect();};const begin=Math.min(offset,Math.max(0,buffer.duration-.01));if(loop)node.start(0,begin);else node.start(0,begin,Math.min(duration,buffer.duration-begin));return node;}catch{return null;}
 }
 function syncLoop(name){if(!wanted.has(name)||loops.has(name)||!active())return;const node=playNode(name,{...wanted.get(name),loop:true});if(node)loops.set(name,node);}
 function stop(name){wanted.delete(name);stopNode(loops.get(name));loops.delete(name);}
 function silence(){for(const node of playing)stopNode(node);playing.clear();loops.clear();}
 function unlock(){if(disabled||closed||muted)return;try{if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();master=ctx.createGain();master.gain.value=.72;master.connect(ctx.destination);for(const name of names)void prepare(name);}if(ctx.state!=="running")void ctx.resume().then(()=>{for(const name of wanted.keys())syncLoop(name);}).catch(()=>{});else for(const name of wanted.keys())syncLoop(name);}catch{}}
 function toggle(){muted=!muted;try{localStorage.setItem(preference,muted?"1":"0");}catch{}if(muted)silence();else unlock();return muted;}
 function dispose(){closed=true;wanted.clear();silence();if(ctx)void ctx.close().catch(()=>{});}
 if(!disabled){for(const name of names)void load(name);document.addEventListener("pointerdown",unlock,{capture:true,passive:true});document.addEventListener("keydown",unlock,{capture:true,passive:true});document.addEventListener("visibilitychange",()=>{if(document.hidden)silence();else if(active())for(const name of wanted.keys())syncLoop(name);});window.addEventListener("pagehide",dispose,{once:true});}
 return {unlock,muted:()=>muted,toggle,play(name,options){if(!active())return;if(!buffers.has(name)){void prepare(name);return;}playNode(name,options);},loop(name,options){if(disabled||closed)return;wanted.set(name,options||{});void prepare(name);syncLoop(name);},stop,stopAll(){wanted.clear();silence();},dispose};
}
