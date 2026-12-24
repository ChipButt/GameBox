import {ART} from './data/art.js'
import {WORLD,tileWalkable} from './data/world.js'
const sourceCache=new Map();
function image(src){if(!src)return null;const url=new URL(src,document.baseURI).href;if(!sourceCache.has(url)){const im=new Image();im.decoding='async';im.src=url;sourceCache.set(url,im)}return sourceCache.get(url)}
const ready=im=>im&&im.complete&&im.naturalWidth>0;
function native(ctx,ref,...args){if(!ref)return false;if(typeof ref==='string')ref={src:ref};const im=image(ref.src);if(!ready(im))return false;let [dx,dy,dw,dh,frame]=args;const sw=ref.frameW||ref.w||im.width,sh=ref.frameH||ref.h||im.height,sx=(ref.x||0)+(frame||0)*sw,sy=ref.y||0;if(sx+sw>im.width||sy+sh>im.height)return false;ctx.drawImage(im,sx,sy,sw,sh,dx,dy,dw??sw,dh??sh);return true}
export function spriteRef(id,dir='south',motion='idle'){const e=ART.sprites[id]||ART.sprites[String(id).toUpperCase()];if(!e)return null;let k=e.directions?.[dir]||e.directions?.[dir.toUpperCase()]||e.directions?.south||Object.values(e.directions||{})[0];if(!k)return null;if(motion==='attack'&&k.attack)return k.attack;if(motion==='hurt'&&k.hurt)return k.hurt;if(motion==='idle'&&k.idle)return typeof k.idle==='string'?{src:k.idle,frameW:k.frameW,frameH:k.frameH,frames:1}:k.idle;return k}
export function drawPortrait(canvas,id,dir='south',motion='idle',scale=2,fx=null){
 if(!canvas)return;const ref=spriteRef(id,dir,motion);if(!ref)return;const im=image(ref.src),w=ref.frameW||ref.w||24,h=ref.frameH||ref.h||32;
 const extended=fx==='A13',extra=extended?16:0,ww=w+extra,hh=h;
 if(canvas.width!==ww*scale||canvas.height!==hh*scale){canvas.width=ww*scale;canvas.height=hh*scale}
 const cx=canvas.getContext('2d');cx.imageSmoothingEnabled=false;
 const effect=extended?ART.effects[dir==='west'?'waistSwipeWest':'waistSwipeEast']:['A07','A12'].includes(fx)?ART.icons.heart:['A06','A18'].includes(fx)?ART.effects.energy3:null;
 const token=String(performance.now());canvas.dataset.drawToken=token;
 function paint(frame=0){if(canvas.dataset.drawToken!==token)return;cx.clearRect(0,0,canvas.width,canvas.height);native(cx,ref,extra/2*scale,0,w*scale,h*scale,frame);if(effect){const off=effect.offsetFromFeetCentre||{x:-4,y:-h-2};const dy=extended?h+off.y:Math.max(0,h+off.y);native(cx,effect,(ww/2+off.x)*scale,dy*scale,effect.w*scale,effect.h*scale,0)}}
 function play(){paint(0);if(motion!=='idle'&&ref.frames>1){for(let f=1;f<Math.min(4,ref.frames);f++)setTimeout(()=>paint(f),f*75)}}if(ready(im))play();else im?.addEventListener('load',play,{once:true})
}
export function drawIcon(canvas,id,scale=2){const r=ART.icons[id];if(!canvas||!r)return;const im=image(r.src),w=r.w,h=r.h;canvas.width=w*scale;canvas.height=h*scale;const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;const paint=()=>native(ctx,r,0,0,w*scale,h*scale);if(ready(im))paint();else im?.addEventListener('load',paint,{once:true})}
function tileRef(theme,glyph,x=0,y=0){const v=ART.terrainVariants?.[theme]?.[glyph];return v?.length>1?v[ Math.abs(x)%v.length ]:v?.[0]||ART.tiles?.[theme]?.[glyph]||ART.tiles?.[theme]?.g||null}
function resize(canvas){const w=240,h=Math.max(176,Math.min(460,Math.round(w*canvas.clientHeight/Math.max(canvas.clientWidth,1))));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}return [w,h]}
const sceneryCache=new Map();
function zoneKindMatch(kind,ref){let a=String(ref.kind||'').toLowerCase(),k=String(kind||'').toLowerCase();
 const aliases={building:['building','storefront','house','roof','facade','temple','gate','structure'],rock:['rock','cliff','boulder','stone','ridge'],trees:['tree','trees','plant','bed','grove','shrub'],hedge:['hedge','fence','planter','garden','border'],landmark:['landmark','grave','statue','pillar','monument','gate','well'],wall:['wall','facade','castle','tower','gate','arch','structure','building'],counter:['counter','shelf','table','furnishing','cabinet','desk','shop'],prop:['prop','furnishing','table','cabinet','bed','chair','shelf']};
 return (aliases[k]||[k]).some(x=>a.includes(x)||String(ref.id).toLowerCase().includes(x));
}
function sceneryFor(m){if(sceneryCache.has(m.id))return sceneryCache.get(m.id);const themeRefs=ART.scenery?.[m.theme]||[],nativeRefs=m.theme==='market'?[...themeRefs,...(ART.scenery?.garden||[]).filter(r=>['trees','hedge','landmark'].includes(r.kind))]:themeRefs,result=[];
 if(!nativeRefs.length){sceneryCache.set(m.id,result);return result;}
 // A native complete motif must fit every authored blocked cell in its footprint.
 // Deterministically anchor it to the world geometry; never cover roads, doors or NPCs.
 for(let zi=0;zi<(m.sceneryZones||[]).length;zi++){
  const z=m.sceneryZones[zi],available=(Array.isArray(nativeRefs)?nativeRefs:Object.values(nativeRefs)).filter(r=>r.id!=='tree'&&zoneKindMatch(z.kind,r));
  if(!available.length)continue;
  const used=z.mask.map(row=>row.split('').map(x=>x!=='1'));
  const fits=(r,x,y)=>{let w=r.footprintX||Math.ceil(r.w/16),h=r.footprintY||Math.ceil(r.h/16);if(x+w>z.width||y+h>z.height)return false;for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)if(used[yy][xx])return false;return true};
  let placements=0;
  // Buildings and furniture sit in lines with the facade toward the road. Trees/rocks use exact solid clusters.
  const refs=available.slice().sort((a,b)=>b.w*b.h-a.w*a.h||String(a.id).localeCompare(String(b.id)));
  for(let y=z.height-1;y>=0;y--)for(let x=0;x<z.width;x++){
   if(placements>=Math.max(1,Math.ceil(z.width*z.height/6)))break;
   const options=refs.filter(r=>{const fh=r.footprintY||Math.ceil(r.h/16);return y-fh+1>=0&&fits(r,x,y-fh+1)});
   if(!options.length)continue;
   const largest=options[0].w*options[0].h,similar=options.filter(r=>r.w*r.h>=largest*.75);
   const r=similar[(zi+x+y+Number(m.id.replace(/\D/g,'')))%similar.length],fw=r.footprintX||Math.ceil(r.w/16),fh=r.footprintY||Math.ceil(r.h/16),yy=y-fh+1;
   for(let py=yy;py<yy+fh;py++)for(let px=x;px<x+fw;px++)used[py][px]=true;
   result.push({ref:r,x:(z.x+x)*16,y:(z.y+yy)*16});placements++;
  }
 }
 sceneryCache.set(m.id,result);return result;
}
const moving=new Map();
function actorsFor(s,map){const out=[];for(const [id,p] of Object.entries(s.players||{}))if(p&&p.x!=null)out.push({id,x:p.x,y:p.y,dir:p.dir||'south',player:true});for(const n of map.npcs||[]){if((n.spriteId||n.encounterId)&&!n.hidden&&!n.gone)out.push({id:n.spriteId||(n.encounterId?.startsWith('gang')?'C089':n.encounterId),x:n.x,y:n.y,dir:n.dir||'south',n})}if(s.helper?.id&&s.helper.mapId===s.mapId)out.push({id:'H'+String(Number(s.helper.id.replace(/\D/g,''))).padStart(2,'0'),x:s.helper.x,y:s.helper.y,dir:s.helper.dir||'south',helper:true});return out}
export function paintWorld(canvas,s,localId,now=performance.now()){
 const map=WORLD[s?.mapId];if(!map)return;const [viewW,viewH]=resize(canvas),cx=canvas.getContext('2d');cx.imageSmoothingEnabled=false;cx.fillStyle='#b8c795';cx.fillRect(0,0,viewW,viewH);
 const tile=16,players=Object.values(s.players||{}),px=players.reduce((v,p)=>v+p.x,0)/Math.max(1,players.length),py=players.reduce((v,p)=>v+p.y,0)/Math.max(1,players.length);
 const maxX=Math.max(0,map.width*tile-viewW),maxY=Math.max(0,map.height*tile-viewH),camX=Math.round(Math.max(0,Math.min(maxX,px*tile+8-viewW/2))),camY=Math.round(Math.max(0,Math.min(maxY,py*tile+8-viewH/2+8)));
 const padX=map.width*tile<viewW?Math.floor((viewW-map.width*tile)/2):0,padY=map.height*tile<viewH?Math.floor((viewH-map.height*tile)/2):0;
 const x0=Math.max(0,Math.floor(camX/tile)),y0=Math.max(0,Math.floor(camY/tile)),x1=Math.min(map.width,x0+Math.ceil(viewW/tile)+2),y1=Math.min(map.height,y0+Math.ceil(viewH/tile)+2);
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const glyph=map.tiles[y]?.[x];let ref=tileRef(map.theme,glyph,x,y);if(map.id==='O01'&&glyph==='g')ref={src:'art/atlases/pokey-art-01.png',x:1301,y:1675,w:16,h:16};if(map.id==='O01'&&glyph==='p')ref=tileRef('market','g',x,y);native(cx,ref,x*tile-camX+padX,y*tile-camY+padY,tile,tile,0)}
 for(const a of sceneryFor(map)){if(a.x+a.ref.w<camX||a.y+a.ref.h<camY||a.x>camX+viewW||a.y>camY+viewH)continue;native(cx,a.ref,a.x-camX+padX,a.y-camY+padY,a.ref.w,a.ref.h,0)}
 for(const o of map.objects||[]){if(!o.glyph)continue;const ref=tileRef(map.theme,o.glyph);native(cx,ref,o.x*tile-camX+padX,o.y*tile-camY+padY,tile,tile,0)}
 // NPC/hero art is entirely native; no fallback silhouettes or overhead name labels.
 const entities=actorsFor(s,map).sort((a,b)=>a.y-b.y||String(a.id).localeCompare(String(b.id)));
 for(const a of entities){let p=moving.get(a.id),mapKey=s.mapId;if(!p||p.map!==mapKey){p={map:mapKey,x:a.x,y:a.y,fromX:a.x,fromY:a.y,t:now};moving.set(a.id,p)}else if(p.x!==a.x||p.y!==a.y){p={map:mapKey,fromX:p.x,fromY:p.y,x:a.x,y:a.y,t:now};moving.set(a.id,p)}
 const progress=Math.min(1,(now-p.t)/115),renderX=p.fromX+(p.x-p.fromX)*progress,renderY=p.fromY+(p.y-p.fromY)*progress,movingNow=progress<1&&(p.fromX!==p.x||p.fromY!==p.y);
 let ref=spriteRef(a.id,a.dir,movingNow?'walk':'idle');if(!ref)continue;const w=ref.frameW||ref.w||24,h=ref.frameH||ref.h||32;const x=Math.round(renderX*tile+tile/2-camX+padX-w/2),y=Math.round(renderY*tile+tile-camY+padY-h);const frame=movingNow?Math.floor(now/85)%Math.max(1,ref.frames||1):Math.floor(now/210)%Math.max(1,ref.frames||1);native(cx,ref,x,y,w,h,frame)
 }
}
export function clearWorldCache(){moving.clear()}
export function preloadArt(s){let ids=new Set(['GARIO','LUCI']);if(s?.mapId&&WORLD[s.mapId]){let m=WORLD[s.mapId];for(const ref of Object.values(ART.tiles?.[m.theme]||{}))image(ref.src);for(const n of m.npcs||[])if(n.encounterId)ids.add(n.encounterId)}for(let id of ids){let e=ART.sprites[id];if(e)for(const ref of Object.values(e.directions||{})){image(ref.src);if(ref.idle)image(typeof ref.idle==='string'?ref.idle:ref.idle.src)}}}
