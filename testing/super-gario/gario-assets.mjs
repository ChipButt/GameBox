import {W,H,TILE,MAP_W,MAP_H,VIEW,VIEW_H,MAP,AT,CHARACTERS,TITLE,hint} from './gario-engine.mjs';
// All map pixels are real CC0 Puny World tiles (Shade). Player sheets are the
// creator's actual 16px Jeff walking frames, recoloured distinctly for this story.
// Enemy walk cycles are from Shade's CC0 Philippine Mythological Creatures pack.
const paths={terrain:'terrain.png',Gario:'Gario.png',Luci:'Luci.png',Rooster:'Rooster.png',Chicken:'Chicken.png',chests:'chests.png'};
const imgs={};
export function loadSprites(){return Promise.all(Object.entries(paths).map(([k,p])=>new Promise((resolve,reject)=>{const im=new Image();imgs[k]=im;im.onload=()=>resolve();im.onerror=reject;im.src=globalThis.__GARIO_RPG_ASSETS?.[k]||new URL('./assets/rpg/'+p,import.meta.url).href;if(im.complete&&im.naturalWidth)resolve()})))}
const col={ink:'#283b31',deep:'#1c302a',light:'#f4e4b4',cream:'#fff1cc',edge:'#7f9863',green:'#607b46',accent:'#d9ae60',rose:'#b56e7c',gold:'#edc866',panel:'#314b3b'};
function box(g,x,y,w,h,c){if(w<=0||h<=0)return;g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function pxText(g,text,x,y,size=11,c=col.cream,align='left'){g.fillStyle=c;g.textAlign=align;g.font='bold '+size+'px monospace';g.fillText(String(text),Math.round(x),Math.round(y));g.textAlign='left'}
function wrap(g,line,x,y,max=39,size=10,c=col.cream){let rows=[],s='';for(const word of String(line).split(' ')){if(s&&(s+' '+word).length>max){rows.push(s);s=word}else s=(s+' '+word).trim()}if(s)rows.push(s);rows.slice(0,3).forEach((r,i)=>pxText(g,r,x,y+i*(size+3),size,c));}
const HSH=(x,y)=>((Math.imul(x+17,73856093)^Math.imul(y+3,19349663))>>>0);
const kind=(x,y)=>MAP[y]?.[x]||'forest',road=k=>['path','gate','bridge'].includes(k);
function tile(g,c,r,x,y,w=16,h=16){const im=imgs.terrain;if(im?.complete&&im.naturalWidth)g.drawImage(im,c*16,r*16,16,16,Math.round(x),Math.round(y),w,h);else box(g,x,y,w,h,'#819e52')}
function grass(g,x,y,dx,dy){const n=HSH(x,y)%11;tile(g,n<6?0:n%3,n<6?0:Math.floor(n/3)%3,dx,dy)}
function pathArt(g,x,y,dx,dy){const n=road(kind(x,y-1)),s=road(kind(x,y+1)),l=road(kind(x-1,y)),r=road(kind(x+1,y));tile(g,!l&&r?4:l&&!r?6:5,!n&&s?0:n&&!s?2:1,dx,dy)}
function water(g,x,y,dx,dy,tick,pond=false){let f=Math.floor(tick/14)%4;if(pond){const top=kind(x,y-1)!=='pond',bt=kind(x,y+1)!=='pond',l=kind(x-1,y)!=='pond',r=kind(x+1,y)!=='pond';tile(g,l?7:r?9:8,(top?10:bt?12:11)+f*3,dx,dy)}else{tile(g,x===16?7:x===18?9:8,11+f*3,dx,dy)}}
function forest(g,x,y,dx,dy){grass(g,x,y,dx,dy);const n=kind(x,y-1)==='forest',s=kind(x,y+1)==='forest',l=kind(x-1,y)==='forest',r=kind(x+1,y)==='forest';if(!n&&!s&&!l&&!r){tile(g,8,7+HSH(x,y)%3,dx,dy);return}tile(g,(!l&&r?0:l&&!r?2:1)+((HSH(x>>3,y>>3)%2)*3),!n&&s?7:n&&!s?9:8,dx,dy)}
function woodBridge(g,x,y,dx,dy,open,tick){if(!open){water(g,Math.min(18,x),y,dx,dy,tick);if(x===16||x===19){tile(g,22,26+(y%2),dx,dy);box(g,dx+1,dy+3,14,2,col.ink)}return}tile(g,x===16?22:x===19?24:23,y===11?26:y===13?28:27,dx,dy)}
function worldTile(g,x,y,dx,dy,s){const k=kind(x,y),tick=s.tick;if(k==='water'){water(g,x,y,dx,dy,tick);return}if(k==='pond'){water(g,x,y,dx,dy,tick,true);return}
 if(k==='forest'){forest(g,x,y,dx,dy);return}if(k==='bridge'){woodBridge(g,x,y,dx,dy,s.challenge.bridgeOpen,tick);return}if(k==='gate'){if(s.challenge.scout)pathArt(g,x,y,dx,dy);else{grass(g,x,y,dx,dy);tile(g,10+(x%2),26+(y%3),dx,dy)}return}
 if(k==='path'){pathArt(g,x,y,dx,dy);return}grass(g,x,y,dx,dy);
 if(k==='shore')tile(g,10,11+3*(Math.floor(tick/14)%4),dx,dy);
 if(k==='rocks')tile(g,x%2,26,dx,dy);
 if(k==='building'){const l=kind(x-1,y)!=='building',r=kind(x+1,y)!=='building',top=kind(x,y-1)!=='building';if(x>=31)tile(g,10+(l?0:r?2:1),top?26:27,dx,dy);else tile(g,l?4:5,top?26:27,dx,dy)}
}
function actor(g,name,face,moving,tick,x,y,scale=1){const im=imgs[name],r=['S','W','E','N'].indexOf(face),f=moving?Math.floor(tick/8)%4:0,w=16*scale;if(im?.complete&&im.naturalWidth)g.drawImage(im,f*16,Math.max(0,r)*16,16,16,Math.round(x-w/2),Math.round(y-w*.73),w,w);else box(g,x-w/2,y-w*.73,w,w,name==='Gario'?col.green:col.rose)}
function bird(g,kind,tick,x,y,scale=1,face='W'){const im=imgs[kind==='chicken'?'Chicken':'Rooster'],f=Math.floor(tick/9)%3,row=face==='E'?2:1,w=24*scale;if(im?.complete&&im.naturalWidth)g.drawImage(im,f*24,row*24,24,24,Math.round(x-w/2),Math.round(y-w*.68),w,w);else box(g,x-w/2,y-w*.6,w,w,col.accent)}
function chest(g,x,y,open=false){const im=imgs.chests;if(im?.complete&&im.naturalWidth)g.drawImage(im,(open?4:3)*16,0,16,16,Math.round(x-8),Math.round(y-11),16,16);else box(g,x-6,y-8,12,8,col.gold)}
function arrow(g,x,y,c=col.gold){box(g,x-1,y-7,3,4,c);box(g,x-3,y-5,7,2,c);box(g,x-2,y-3,5,1,c);box(g,x-1,y-2,3,1,c)}
function rune(g,x,y,on){box(g,x-7,y-5,14,10,col.deep);box(g,x-6,y-4,12,8,on?'#80ce8a':'#ad976a');box(g,x-4,y-3,8,6,on?'#d5f0b2':'#d4bc81');box(g,x-1,y-2,3,4,col.deep)}
function label(g,t,x,y,color=col.cream){const w=Math.min(96,t.length*5+8);box(g,x-w/2,y-9,w,12,col.deep);pxText(g,t,x,y,8,color,'center')}
function landmark(g,s,x,y,overview=false){const q=(a)=>({x:a.x-x,y:a.y-y}),ch=s.challenge;
 const cr=q(AT.crank),he=q(AT.healing),a=q(AT.plateA),b=q(AT.plateB),sw=q(AT.switch),gd=q(AT.guide),goal=q(AT.goal);
 chest(g,cr.x,cr.y,ch.crank);chest(g,he.x,he.y,ch.cache);
 // Real tile atlas signpost, rune stones and the bridge's physically connected controls.
 tile(g,5,31,gd.x-8,gd.y-10);
 if(s.mode==='coop'){rune(g,a.x,a.y,ch.bridgeOpen||s.players.some(p=>Math.hypot(p.x-AT.plateA.x,p.y-AT.plateA.y)<10));rune(g,b.x,b.y,ch.bridgeOpen||s.players.some(p=>Math.hypot(p.x-AT.plateB.x,p.y-AT.plateB.y)<10));if(overview){label(g,'RUNE I',a.x,a.y-10);label(g,'RUNE II',b.x,b.y-10)}}
 else{tile(g,6,30,sw.x-8,sw.y-10);if(!ch.bridgeOpen)arrow(g,sw.x,sw.y-10)}
 box(g,goal.x-9,goal.y-12,18,18,col.deep);box(g,goal.x-7,goal.y-10,14,14,ch.warden?'#83bf89':'#b08e61');box(g,goal.x-3,goal.y-7,6,9,col.light);box(g,goal.x-5,goal.y-4,10,3,col.light);
 if(s.mode==='solo'&&!ch.rescued){const cap=q(AT.captured);actor(g,s.players[0].name==='Gario'?'Luci':'Gario','S',false,s.tick,cap.x,cap.y);if(!ch.warden){box(g,cap.x-10,cap.y-15,20,2,col.deep);for(let i=-8;i<=8;i+=4)box(g,cap.x+i,cap.y-14,2,18,col.deep)}}
 if(overview){label(g,'VILLAGE GUIDE',gd.x,gd.y-13);label(g,s.mode==='solo'?'BRIDGE CRANK':'SUPPLY CACHE',cr.x,cr.y-12);label(g,'TONIC CACHE',he.x,he.y-12);label(g,'MOUNTAIN PASS',goal.x,goal.y-16)}
}
let layer=null;
function scene(g,s,camX,camY,width=VIEW,height=VIEW_H,overview=false){
 g.imageSmoothingEnabled=false;box(g,0,0,width,height,'#8eaa57');
 const lx=Math.max(0,Math.floor(camX/TILE)),ly=Math.max(0,Math.floor(camY/TILE)),rx=Math.min(MAP_W,Math.ceil((camX+width)/TILE)),ry=Math.min(MAP_H,Math.ceil((camY+height)/TILE));
 for(let y=ly;y<ry;y++)for(let x=lx;x<rx;x++)worldTile(g,x,y,x*TILE-camX,y*TILE-camY,s);
 landmark(g,s,camX,camY,overview);
 const subjects=[...s.foes.filter(f=>f.on).map(f=>({...f,enemy:true})),...s.players].sort((a,b)=>a.y-b.y);
 for(const p of subjects){const x=p.x-camX,y=p.y-camY;if(x<-30||y<-30||x>width+30||y>height+30)continue;
  if(p.enemy){bird(g,'rooster',s.tick,x,y,p.kind==='warden'?1.2:1);if(overview)label(g,p.kind==='warden'?'WARDEN':'SCOUT',x,y-20,col.gold)}
  else{actor(g,p.name,p.face,p.moving,s.tick,x,y);box(g,x-9,y+7,18,2,col.deep);box(g,x-9,y+7,18*p.hp/p.maxHp,2,p.name==='Gario'?'#c9e79d':'#e6a8b7');label(g,p.name,x,y-14,p.name==='Gario'?'#b4e6a7':'#f0bacb')}
 }
}
function card(g,x,y,w,h){box(g,x+3,y+3,w,h,col.deep);box(g,x,y,w,h,col.panel);box(g,x,y,w,2,col.edge);box(g,x,y+h-2,w,2,col.edge);box(g,x,y,2,h,col.edge);box(g,x+w-2,y,2,h,col.edge)}
function bar(g,x,y,w,val,max,c='#a8d276'){box(g,x,y,w,6,col.deep);box(g,x+1,y+1,(w-2)*Math.max(0,val/max),4,c)}
function hud(g,s){box(g,0,0,W,31,col.deep);pxText(g,'WILLOWBROOK',10,12,10,col.light);pxText(g,String(s.score).padStart(4,'0'),W-8,12,10,col.gold,'right');for(let i=0;i<s.players.length;i++){const p=s.players[i],x=i?174:10;pxText(g,p.name,x,25,9,p.name==='Luci'?'#f1bbcd':'#c0e4a6');bar(g,x+42,19,61,p.hp,p.maxHp);pxText(g,p.hp+'/'+p.maxHp,x+108,25,8,col.light)}}
function objective(g,s){box(g,0,311,W,49,col.deep);box(g,0,311,W,2,col.edge);pxText(g,'OBJECTIVE',10,324,8,col.gold);wrap(g,hint(s),10,337,48,9,col.cream)}
function battleScreen(g,s,self){
 const b=s.battle,e=s.foes[b.enemy],players=s.players;box(g,0,0,W,H,'#a1b471');
 for(let y=0;y<13;y++)for(let x=0;x<20;x++)tile(g,0,(x+y)%3===0?1:0,x*16,y*16);for(let x=0;x<20;x++)forest(g,x,0,x*16,0);
 // Full turn-based encounter inside the handheld, not a text overlay.
 hud(g,s);card(g,12,42,153,48);pxText(g,e.name,19,55,10,col.light);bar(g,19,65,132,b.enemyHp,b.maxHp,'#df986e');pxText(g,'HP '+b.enemyHp+'/'+b.maxHp,19,85,9,col.cream);
 box(g,198,104,94,8,'#6c874f');box(g,206,111,78,5,'#526942');bird(g,'rooster',s.tick,244,94,e.kind==='warden'?3.4:3.0,'W');
 for(let i=0;i<players.length;i++){const p=players[i],x=players.length===2?43+i*126:83;box(g,x-22,170,50,6,'#587142');actor(g,p.name,'N',false,s.tick,x,161,3);card(g,x-31,176,104,44);pxText(g,p.name,x-25,187,10,p.name==='Luci'?'#f4b3cd':'#c8e5a0');bar(g,x-25,194,86,p.hp,p.maxHp);pxText(g,'TONICS '+p.potions,x-25,213,8,col.light);if(i===b.target){arrow(g,x,147,'#e7a46a');pxText(g,'TARGET',x,132,8,col.cream,'center')}}
 box(g,0,231,W,129,col.deep);box(g,0,231,W,2,col.edge);wrap(g,b.last,10,246,49,9,col.light);const slot=Math.max(0,players.findIndex(p=>p.name===self)),me=players[slot],cursor=b.cursors[slot],names=['STRIKE','GUARD','TONIC'];
 for(let i=0;i<3;i++){const x=9+i*103;box(g,x,274,96,29,cursor===i?'#dfbe74':'#4b634b');box(g,x,274,96,2,cursor===i?'#ffe9ac':col.edge);pxText(g,names[i],x+48,292,11,cursor===i?col.deep:col.cream,'center')}
 const choices=players.map((p,i)=>p.name+': '+(b.choices[i]||'Choosing')).join('  ·  ');wrap(g,choices,10,316,48,9,col.light);pxText(g,b.resolveAt?'Resolving turn '+b.turn:me.name+' · A confirm  /  B guard',10,344,9,col.gold);
}
function sceneScreen(g,s){if(!layer){layer=document.createElement('canvas');layer.width=VIEW;layer.height=VIEW_H}const v=layer.getContext('2d');v.imageSmoothingEnabled=false;scene(v,s,s.cam,s.camY);g.imageSmoothingEnabled=false;g.drawImage(layer,0,0,VIEW,VIEW_H,0,31,W,280);hud(g,s);objective(g,s)}
function titleScreen(g){box(g,0,0,W,H,'#314f39');card(g,19,63,282,194);pxText(g,'CHIP IN PRESENTS',160,91,11,col.gold,'center');pxText(g,'SUPER GARIO',160,133,29,col.cream,'center');pxText(g,'THE ROAD TO',160,161,13,col.light,'center');pxText(g,'MOUNT CLIMAX',160,181,18,col.gold,'center');actor(g,'Gario','S',false,0,118,221,2);actor(g,'Luci','S',false,0,201,221,2);pxText(g,'AN ADVENTURE FOR TWO',160,248,10,col.cream,'center')}
export function drawGame(canvas,s,self='Gario'){
 const g=canvas.getContext('2d');g.imageSmoothingEnabled=false;if(!s){titleScreen(g);return}if(s.battle){battleScreen(g,s,self);return}sceneScreen(g,s);
 if(s.phase!=='play'){card(g,14,90,292,165);const title=s.phase==='story'?'WILLOWBROOK CROSSING':s.phase==='lost'?'REGROUP & TRY AGAIN':'MOUNTAIN PASS REACHED';pxText(g,title,160,114,13,col.gold,'center');wrap(g,s.phase==='story'?(s.mode==='coop'?'The road to Mount Climax begins here. Work together to cross the river and defeat the forest guardians.':s.players[0].name+' must rescue their partner. Find the bridge crank, battle the guardians and reach the mountain pass.'):s.phase==='lost'?'Use Guard when targeted and a tonic when health is low.':s.mode==='coop'?'You fought together and opened the mountain route.':'Your partner is safe. The adventure continues at Mount Climax.',30,139,39,11,col.cream);pxText(g,s.phase==='finale'?'PRESS START TO REPLAY':s.phase==='lost'?'PRESS START TO RETRY':'PRESS START',160,236,10,col.light,'center')}
}
export function drawMapOverview(canvas,s){canvas.width=MAP_W*TILE;canvas.height=MAP_H*TILE;const g=canvas.getContext('2d');scene(g,s,0,0,canvas.width,canvas.height,true)}
