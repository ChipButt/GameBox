import {createElfAudio} from '../shared/elf-audio.mjs';
const jump='../../christmas-dash/audio/jump', duck='../../christmas-dash/audio/duck';
const effects={start:['bell',.16,.4],gift:['collect',.26,.38],jump:[jump,.22,.41],duck:[duck,.22,.30],crash:['error',.25,.55]};
export function createDashAudio({disabled=false}={}){
  const sfx=createElfAudio([...new Set(Object.values(effects).map(e=>e[0]))],{disabled});
  let ctx=null,buffer=null,loading=null,node=null,gain=null,wanted=false,offset=0,started=0,epoch=0,closed=false;
  const bytes=disabled?Promise.resolve(null):fetch(new URL('./audio/jingle-bells.wav',import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
  const active=()=>wanted&&!disabled&&!closed&&!sfx.muted()&&!document.hidden;
  function stop(reset=false){
    epoch++;wanted=false;
    if(node){if(ctx&&buffer)offset=(offset+ctx.currentTime-started)%buffer.duration;try{node.stop();}catch{}node=null;}
    if(reset)offset=0;
  }
  async function sync(){
    if(!active()||node)return;
    const ticket=epoch;
    try{
      if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();gain=ctx.createGain();gain.gain.value=.19;gain.connect(ctx.destination);}
      if(ctx.state!=='running')await ctx.resume();
      if(!buffer){loading ||= bytes.then(b=>b?ctx.decodeAudioData(b.slice(0)):null).catch(()=>null);buffer=await loading;}
      if(!buffer||!active()||ticket!==epoch||node||ctx.state!=='running')return;
      node=ctx.createBufferSource();node.buffer=buffer;node.loop=true;node.connect(gain);started=ctx.currentTime;node.start(0,offset%buffer.duration);
    }catch{}
  }
  if(!disabled){document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});window.addEventListener('pagehide',()=>{closed=true;stop();if(ctx)void ctx.close().catch(()=>{});},{once:true});}
  return {
    start(reset=false){if(reset)stop(true);wanted=true;sfx.unlock();void sync();},
    pause(){stop();},
    muted:()=>sfx.muted(),
    toggle(){const wasWanted=wanted;const muted=sfx.toggle();if(muted){stop();wanted=wasWanted;}else if(wanted)void sync();return muted;},
    play(kind){const e=effects[kind];if(e)sfx.play(e[0],{volume:e[1],duration:e[2]});}
  };
}
