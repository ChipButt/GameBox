import {ART} from './data/art.js'
import {WORLD,tileWalkable,getActiveObjective} from './data/world.js'
const sourceCache=new Map();
function image(src){if(!src)return null;const url=new URL(src,document.baseURI).href;if(!sourceCache.has(url)){const im=new Image();im.decoding='async';im.src=url;sourceCache.set(url,im)}return sourceCache.get(url)}
const ready=im=>im&&im.complete&&im.naturalWidth>0;
function native(ctx,ref,...args){if(!ref)return false;if(typeof ref==='string')ref={src:ref};const im=image(ref.src);if(!ready(im))return false;let [dx,dy,dw,dh,frame]=args;const sw=ref.frameW||ref.w||im.width,sh=ref.frameH||ref.h||im.height,sx=(ref.x||0)+(frame||0)*sw,sy=ref.y||0;if(sx+sw>im.width||sy+sh>im.height)return false;ctx.drawImage(im,sx,sy,sw,sh,dx,dy,dw??sw,dh??sh);return true}
export function spriteRef(id,dir='south',motion='idle'){const e=ART.sprites[id]||ART.sprites[String(id).toUpperCase()];if(!e)return null;let k=e.directions?.[dir]||e.directions?.[dir.toUpperCase()]||e.directions?.south||Object.values(e.directions||{})[0];if(!k)return null;if(motion==='attack'&&k.attack)return k.attack;if(motion==='hurt'&&k.hurt)return k.hurt;if(motion==='idle'&&k.idle)return typeof k.idle==='string'?{src:k.idle,frameW:k.frameW,frameH:k.frameH,frames:1}:k.idle;return k}
export function drawPortrait(canvas,id,dir='south',motion='idle',scale=2,fx=null){
 if(!canvas)return;const ref=spriteRef(id,dir,motion);if(!ref)return;
 const actor=canvas.hasAttribute('data-actor'),entry=ART.sprites[id],portrait=entry?.portrait,party=actor&&canvas.dataset.battleSide==='party';
 // Player-side poses always face the opponent, including during attacks.
 // The pack's larger front-facing art belongs only on the adversary side.
 const back=party&&ART.battleBacks?.[id],front=actor&&!party&&ART.battleFronts?.[id];
 // Every encounter shows the complete standing character, not a square
 // dialogue face. Four native upper artworks are retained, with credited
 // matching lower-body continuation where the official image was torso-only.
 const selected=party?(back||spriteRef(id,'north','idle')):actor?(front||spriteRef(id,'south','idle')):(portrait||ref);
 if(!selected)return;const src=image(selected.src),ww=selected.frameW||selected.w,hh=selected.frameH||selected.h;
 const pixelScale=front||back?1:scale;
 canvas.dataset.artKind=party?(back?'native-rear':'native-rear-fallback'):actor?(front?.artKind==='native-extended-full'?'native-extended-front':front?.artKind==='native-full'?'native-full':front?'native-derived-front':'native-body-front'):portrait?'native-portrait':'native-body';
 if(canvas.width!==ww*pixelScale||canvas.height!==hh*pixelScale){canvas.width=ww*pixelScale;canvas.height=hh*pixelScale}
 const cx=canvas.getContext('2d');cx.imageSmoothingEnabled=false;
 const token=String(performance.now());canvas.dataset.drawToken=token;
 function paint(frame=0){if(canvas.dataset.drawToken!==token)return;cx.clearRect(0,0,canvas.width,canvas.height);native(cx,selected,0,0,ww*pixelScale,hh*pixelScale,frame)}
 function play(){paint(0);if(actor&&!party&&!front&&motion!=='idle'&&selected.frames>1){for(let f=1;f<Math.min(4,selected.frames);f++)setTimeout(()=>paint(f),f*75)}}if(ready(src))play();else src?.addEventListener('load',play,{once:true})
}
export function drawIcon(canvas,id,scale=2){const r=ART.icons[id];if(!canvas||!r)return;const im=image(r.src),w=r.w,h=r.h;canvas.width=w*scale;canvas.height=h*scale;const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;const paint=()=>native(ctx,r,0,0,w*scale,h*scale);if(ready(im))paint();else im?.addEventListener('load',paint,{once:true})}
function tileRef(theme,glyph,x=0,y=0){if(glyph==='r'||(['w','x'].includes(glyph)&&theme==='castle'))return ART.motifs?.stoneBrick||ART.tiles?.[theme]?.w;const v=ART.terrainVariants?.[theme]?.[glyph];return v?.length>1?v[((Math.imul(x+11,73856093)^Math.imul(y+23,19349663))>>>0)%v.length]:v?.[0]||ART.tiles?.[theme]?.[glyph]||ART.tiles?.[theme]?.g||null}
function surfaceRef(map,glyph,x,y){
 const b=map.surfaceOverrideBounds,within=!b||(x>=(b.xMin??0)&&x<=(b.xMax??Infinity)&&y>=(b.yMin??0)&&y<=(b.yMax??Infinity));const override=within?ART.motifs?.[map.surfaceOverrides?.[glyph]]:null;if(override)return override;
 const theme=map.theme,art=ART.surfaces?.[map.id==='O01'?'marketSquare':theme],isGround=glyph==='g'||glyph==='p';if(!isGround||!art)return tileRef(theme,glyph,x,y);
 if(glyph==='p'&&art.pathPattern?.length){const rows=art.pathPattern,row=rows[y%rows.length];if(row?.length)return row[x%row.length]}const refs=glyph==='g'?art.ground:art.path;if(!refs?.length)return tileRef(theme,glyph,x,y);
 const h=(Math.imul(x+17,73856093)^Math.imul(y+61,19349663)^Math.imul(Number(map.id.replace(/\D/g,''))+5,83492791))>>>0;
 // The first tile is the seamless base. Accent textures are infrequent and stably distributed.
 const seq=h%32;return seq<29||refs.length===1?refs[0]:refs[1+((h>>>5)%(refs.length-1))];
}
function surfaceEdgeRefs(map,glyph,x,y){const theme=ART.surfaces?.[map.id==='O01'?'marketSquare':map.theme];if(glyph!=='p'||!theme?.edge)return [];
 const n=map.tiles[y-1]?.[x]==='g',s=map.tiles[y+1]?.[x]==='g',w=map.tiles[y]?.[x-1]==='g',e=map.tiles[y]?.[x+1]==='g';const key=n&&w?'nw':n&&e?'ne':s&&w?'sw':s&&e?'se':n?'north':s?'south':w?'west':e?'east':null;return key&&theme.edge[key]?[theme.edge[key]]:[];
}
function resize(canvas){const w=192,h=Math.max(176,Math.min(460,Math.round(w*canvas.clientHeight/Math.max(canvas.clientWidth,1))));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}return [w,h]}
const sceneryCache=new Map();
function sceneryFor(m){if(sceneryCache.has(m.id))return sceneryCache.get(m.id);const result=(m.nativeScenes||[]).map(o=>({ref:ART.scenery?.[o.theme||m.theme]?.find(r=>r.id===o.refId)||ART.motifs?.[o.refId],x:o.x*16,y:o.y*16,underlay:o.underlay||(o.layer==='ground'?null:(m.kind==='interior'?'p':'g')),layer:o.layer||'world'})).filter(o=>o.ref);sceneryCache.set(m.id,result);return result}
const underlayCache=new Map();
function underlayFor(m){if(underlayCache.has(m.id))return underlayCache.get(m.id);const tiles=new Map();for(const o of sceneryFor(m)){if(!o.underlay)continue;for(let y=o.y/16;y<o.y/16+(o.ref.footprintY||Math.ceil(o.ref.h/16));y++)for(let x=o.x/16;x<o.x/16+(o.ref.footprintX||Math.ceil(o.ref.w/16));x++)tiles.set(x+','+y,o.underlay)}underlayCache.set(m.id,tiles);return tiles}
export function worldSpriteLayout(id,dir,motion,ref,footX,footY){const fw=ref.frameW||ref.w||16,fh=ref.frameH||ref.h||16;return {sx:0,sy:0,sw:fw,sh:fh,dw:fw,dh:fh,dx:Math.round(footX-fw/2),dy:Math.round(footY-fh),scale:1}}
function paintWorldActor(ctx,id,dir,motion,ref,footX,footY,frame){const r=worldSpriteLayout(id,dir,motion,ref,footX,footY);return native(ctx,ref,r.dx,r.dy,r.dw,r.dh,frame)}
const moving=new Map();let baseLayer=null;
const TRAINER_PAUSE=170,TRAINER_STEP=145,trainerNotices=new Map();
const distance=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
function directionTo(a,b,fallback='south'){const dx=b.x-a.x,dy=b.y-a.y;return Math.abs(dx)>Math.abs(dy)?(dx>0?'east':'west'):dy?(dy>0?'south':'north'):dx?(dx>0?'east':'west'):fallback}
export function trainerApproachDuration(d){return 260+TRAINER_STEP*(d?.from&&d?.to?distance(d.from,d.to):0)}
export function sampleMotion(a,mapKey,now){
 const key=a.motionId||a.id;let old=moving.get(key);
 const sample=(p)=>{const f=Math.max(0,Math.min(1,(now-p.t)/p.duration)),active=f<1&&(p.x!==p.fromX||p.y!==p.fromY);return {x:p.fromX+(p.x-p.fromX)*f,y:p.fromY+(p.y-p.fromY)*f,walking:active&&now>=p.t,animating:active}};
 const make=(from,x,y,delay,duration)=>({map:mapKey,x,y,fromX:from.x,fromY:from.y,t:now+delay,duration,travelDir:directionTo(from,{x,y},a.dir)});
 if(!old||old.map!==mapKey){
  const origin=a.approach?.from,span=origin?distance(origin,a):0;
  old=origin&&span>=1&&span<=2?make(origin,a.x,a.y,TRAINER_PAUSE,TRAINER_STEP*span):make(a,a.x,a.y,0,TRAINER_STEP);moving.set(key,old);
 }else if(old.x!==a.x||old.y!==a.y){
  const last=sample(old),span=distance(a,old),jump=span>3||a.noReturnMotion;
  const origin=jump?a:last,approaching=!!a.approach&&span>=1&&span<=2;old=make(origin,a.x,a.y,approaching?TRAINER_PAUSE:0,a.n?TRAINER_STEP*Math.max(1,span):Math.min(280,Math.max(145,span*145)));moving.set(key,old);
 }
 const visual=sample(old);return {...a,...visual,dir:a.n&&visual.walking?old.travelDir:a.dir};
}
function validTile(p,map){return p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&p.x>=0&&p.y>=0&&p.x<map.width&&p.y<map.height}
function descriptorMatches(d,n,map){return d&&d.mapId===map.id&&d.npcId===n.id&&d.encounterId===n.encounterId&&validTile(d.from,map)&&d.from.x===n.x&&d.from.y===n.y}
function approachFor(s,map,n){
 // Stable seat order means both co-op devices see the same projected physical NPC.
 for(const seat of Object.keys(s.trainerApproaches||{}).sort()){
  const d=s.trainerApproaches[seat],owner=s.players?.[seat];
  if(!owner||!descriptorMatches(d,n,map)||!validTile(d.to,map)||distance(d.from,d.to)>2||distance(d.to,owner)!==1||(d.from.x!==d.to.x&&d.from.y!==d.to.y))continue;
  const span=distance(d.from,d.to),dx=Math.sign(d.to.x-d.from.x),dy=Math.sign(d.to.y-d.from.y);
  const blocked=p=>!tileWalkable(map,p.x,p.y,s.quest)||Object.values(s.players||{}).some(q=>distance(q,p)===0)||(s.helper?.mapId===map.id&&distance(s.helper,p)===0)||map.npcs?.some(other=>other.id!==n.id&&!other.hidden&&!other.gone&&other.x===p.x&&other.y===p.y);
  if(Array.from({length:span},(_,i)=>({x:d.from.x+(i+1)*dx,y:d.from.y+(i+1)*dy})).some(blocked))continue;
  return {...d,seat};
 }
 return null;
}
function alertFor(s,map,n,localId){
 const seats=Object.keys(s.trainerAlerts||{}).sort((a,b)=>Number(b===localId)-Number(a===localId)||a.localeCompare(b));
 for(const seat of seats){const d=s.trainerAlerts[seat];if(s.players?.[seat]&&descriptorMatches(d,n,map))return {...d,seat}}
 return null;
}
export function trainerVisualActors(s,map,localId){
 const out=[],ownedApproaches=new Map(),players=Object.entries(s.players||{});
 for(const n of map.npcs||[]){
  if(!(n.spriteId||n.encounterId)||n.hidden||n.gone||(n.helperId&&n.helperId===s.helper?.id))continue;
  const approach=approachFor(s,map,n),alert=alertFor(s,map,n,localId),motionId='npc:'+map.id+':'+n.id,old=moving.get(motionId);
  if(approach&&!ownedApproaches.has(approach.seat))ownedApproaches.set(approach.seat,approach);
  const noReturnMotion=!approach&&!!old&&[...players.map(([,p])=>p),...(s.helper?.mapId===map.id?[s.helper]:[])].some(p=>{const onLine=(old.x===n.x&&p.x===n.x)||(old.y===n.y&&p.y===n.y);return onLine&&distance(old,p)+distance(p,n)===distance(old,n)});
  out.push({id:n.spriteId||(n.encounterId?.startsWith('gang')?'C089':n.encounterId),motionId,x:approach?.to.x??n.x,y:approach?.to.y??n.y,dir:approach?.dir||alert?.dir||n.dir||'south',n,approach,alert,noReturnMotion});
 }
 for(const [id,p] of players)if(p&&p.x!=null){const ap=ownedApproaches.get(id);out.push({id,x:p.x,y:p.y,dir:ap?directionTo(p,ap.to,p.dir):p.dir||'south',player:true})}
 if(s.helper?.id&&s.helper.mapId===s.mapId)out.push({id:'H'+String(Number(s.helper.id.replace(/\D/g,''))).padStart(2,'0'),motionId:'helper:'+s.helper.id,x:s.helper.x,y:s.helper.y,dir:s.helper.dir||'south',helper:true});
 return out;
}
function trainerBubbleState(entities,mapId,now){
 const active=new Set(),visible=[];
 for(const a of entities){
  if(!a.n||!a.approach&&!a.alert)continue;
  const kind=a.approach?'approach':'alert',d=a.approach||a.alert,key=mapId+':'+a.n.id+':'+kind+(kind==='approach'?':'+d.rev:'');
  active.add(key);if(!trainerNotices.has(key))trainerNotices.set(key,now);
  const age=now-trainerNotices.get(key),duration=kind==='approach'?230:1000;
  if(age>=0&&age<duration)visible.push(a);
 }
 for(const key of trainerNotices.keys())if(!active.has(key))trainerNotices.delete(key);
 return visible;
}
function paintTrainerBubble(ctx,x,y){
 // Distinct, simple pixel UI punctuation (not emoji or borrowed icon art).
 const left=Math.round(x-5),top=Math.round(y-11);
 ctx.fillStyle='#0f380f';ctx.fillRect(left+1,top,8,11);ctx.fillRect(left,top+1,10,9);ctx.fillRect(left+4,top+10,2,2);
 ctx.fillStyle='#e0f8cf';ctx.fillRect(left+1,top+1,8,9);ctx.fillRect(left+4,top+9,2,1);
 ctx.fillStyle='#0f380f';ctx.fillRect(left+4,top+2,2,4);ctx.fillRect(left+4,top+7,2,2);
}
function terrainAt(ctx,map,x,y,dx,dy){
 const glyph=underlayFor(map).get(x+','+y)||map.tiles[y]?.[x];
 let ref=['r','f','t','l','a','c','o'].includes(glyph)?ART.motifs?.stoneBrick:surfaceRef(map,glyph,x,y);
 let ok=native(ctx,ref,dx,dy,16,16,0);for(const edge of surfaceEdgeRefs(map,glyph,x,y))ok=native(ctx,edge,dx,dy,16,16,0)&&ok;return ok;
}
function nativeBackdrop(map){
 if(baseLayer?.id===map.id)return baseLayer.canvas;
 const cv=document.createElement('canvas');cv.width=map.width*16;cv.height=map.height*16;const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;let loaded=true;
 for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++)loaded=terrainAt(ctx,map,x,y,x*16,y*16)&&loaded;
 for(const o of sceneryFor(map))if(o.layer==='ground')loaded=native(ctx,o.ref,o.x,o.y,o.ref.w,o.ref.h,0)&&loaded;if(!loaded)return null;baseLayer={id:map.id,canvas:cv};return cv;
}
export function paintWorld(canvas,s,localId,now=performance.now(),{dialogue=false}={}){
 const map=WORLD[s?.mapId];if(!map)return false;const [viewW,viewH]=resize(canvas),cx=canvas.getContext('2d');cx.imageSmoothingEnabled=false;cx.fillStyle='#b8c795';cx.fillRect(0,0,viewW,viewH);delete canvas.dataset.trainerAlert;delete canvas.dataset.trainerApproach;delete canvas.dataset.trainerX;delete canvas.dataset.trainerY;
 const tile=16,entities=trainerVisualActors(s,map,localId).map(a=>sampleMotion(a,s.mapId,now)),players=entities.filter(e=>e.player),px=players.reduce((v,p)=>v+p.x,0)/Math.max(1,players.length),py=players.reduce((v,p)=>v+p.y,0)/Math.max(1,players.length);
 // Camera and actors share the same interpolated visual coordinates, not authoritative tile jumps.
 const maxX=Math.max(0,map.width*tile-viewW),maxY=Math.max(0,map.height*tile-viewH),dialogueBias=dialogue?Math.round(viewH*.13):0,camX=Math.round(Math.max(0,Math.min(maxX,px*tile+8-viewW/2))),camY=Math.round(Math.max(0,Math.min(maxY+dialogueBias,py*tile+8-viewH/2+8+dialogueBias)));
 // Visual-only diagnostics used by accessibility/browser regression; no authority or secret.
 const local=players.find(e=>e.id===localId);if(local){canvas.dataset.visualX=local.x.toFixed(3);canvas.dataset.visualY=local.y.toFixed(3)}canvas.dataset.cameraX=String(camX);canvas.dataset.cameraY=String(camY);
 const padX=map.width*tile<viewW?Math.floor((viewW-map.width*tile)/2):0,padY=map.height*tile<viewH?Math.floor((viewH-map.height*tile)/2):0;
 // Static native terrain is cached only for the current map. Animated actors/motifs remain separate.
 const base=nativeBackdrop(map);
 if(base)cx.drawImage(base,-camX+padX,-camY+padY);
 else{const x0=Math.max(0,Math.floor(camX/tile)),y0=Math.max(0,Math.floor(camY/tile)),x1=Math.min(map.width,x0+Math.ceil(viewW/tile)+2),y1=Math.min(map.height,y0+Math.ceil(viewH/tile)+2);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)terrainAt(cx,map,x,y,x*tile-camX+padX,y*tile-camY+padY)}
 const objective=getActiveObjective(s.quest)?.step?.target;for(const o of map.objects||[]){const icon=o.visualIcon||((!s.tutorial||s.tutorial.stage==='complete')&&objective===o.id?o.objectiveVisual:null),ref=icon?ART.icons[icon]:o.glyph?tileRef(map.theme,o.glyph):null;if(!ref)continue;native(cx,ref,o.x*tile-camX+padX,o.y*tile-camY+padY,tile,tile,0)}
 const layers=entities.map(e=>({...e,depth:(e.y+1)*tile}));for(const o of sceneryFor(map)){if(o.layer==='ground')continue;if(o.x+o.ref.w<camX||o.y+o.ref.h<camY||o.x>camX+viewW||o.y>camY+viewH)continue;layers.push({motif:o,depth:o.y+o.ref.h-1,id:'motif:'+o.ref.id})}layers.sort((a,b)=>a.depth-b.depth||Number(!a.motif)-Number(!b.motif)||String(a.id).localeCompare(String(b.id)));
 for(const a of layers){if(a.motif){const o=a.motif;native(cx,o.ref,o.x-camX+padX,o.y-camY+padY,o.ref.w,o.ref.h,0);continue}const motion=a.walking?'walk':'idle',ref=spriteRef(a.id,a.dir,motion);if(!ref)continue;const frame=Math.floor(now/(a.walking?85:210))%Math.max(1,ref.frames||1);const footX=a.x*tile+tile/2-camX+padX,footY=a.y*tile+tile-camY+padY,painted=paintWorldActor(cx,a.id,a.dir,motion,ref,footX,footY,frame);if(painted&&a.approach&&footX>=0&&footX<=viewW&&footY>=0&&footY-18<=viewH&&(!canvas.dataset.trainerApproach||a.approach.seat===localId)){canvas.dataset.trainerApproach=a.n.id;canvas.dataset.trainerX=a.x.toFixed(3);canvas.dataset.trainerY=a.y.toFixed(3)}}
 const bubbles=trainerBubbleState(entities,map.id,now);for(const a of bubbles){const footX=a.x*tile+tile/2-camX+padX,footY=a.y*tile+tile-camY+padY,ref=spriteRef(a.id,a.dir,a.walking?'walk':'idle');if(!ref)continue;const r=worldSpriteLayout(a.id,a.dir,a.walking?'walk':'idle',ref,footX,footY);if(footX<0||footX>viewW||r.dy<12||r.dy>viewH)continue;paintTrainerBubble(cx,footX,r.dy-2);if(!canvas.dataset.trainerAlert||(a.approach||a.alert)?.seat===localId)canvas.dataset.trainerAlert=a.n.id}
 return entities.some(a=>a.animating||a.walking)||bubbles.length>0||!base;
}
export function clearWorldCache(){moving.clear();trainerNotices.clear();baseLayer=null}
export function preloadArt(s){let ids=new Set(['GARIO','LUCI']);if(s?.mapId&&WORLD[s.mapId]){let m=WORLD[s.mapId];for(const ref of Object.values(ART.tiles?.[m.theme]||{}))image(ref.src);for(const n of m.npcs||[])if(n.encounterId)ids.add(n.encounterId)}for(let id of ids){let e=ART.sprites[id];if(e)for(const ref of Object.values(e.directions||{})){image(ref.src);if(ref.idle)image(typeof ref.idle==='string'?ref.idle:ref.idle.src)}}}
