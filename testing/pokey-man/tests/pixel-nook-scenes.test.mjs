import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {WORLD,LEGACY_LAYOUT,npcOccupant,tileWalkable,QUESTS} from '../data/world.js';
import {ART} from '../data/art.js';
import {makeState,migrateNativeLayout} from '../engine/game-state.js';
import {WORLD_LAYOUT_VERSION,oldWalkable} from '../data/layout-migration.js';
import {canEnter} from '../data/world.js';
const solid=new Set(['w','f','t','r','o','a','c','l','x']);
const oldGeometry=Object.values(LEGACY_LAYOUT).map(m=>({id:m.id,width:m.width,height:m.height,tiles:m.tiles,spawn:m.spawn,portals:m.portals.map(p=>[p.id,p.x,p.y,p.to,p.xTo,p.yTo,p.gate,p.arrivalDir]),npcs:m.npcs.map(n=>[n.id,n.x,n.y]),objects:m.objects.map(n=>[n.id,n.x,n.y])}));
test('all 83 maps preserve old geometry reference, stable quest positions and paired gate IDs',()=>{
 assert.equal(createHash('sha256').update(JSON.stringify(oldGeometry)).digest('hex'),'8f3cceb303ffc10efaa76e4d29ae9eccaffab3be32b65b3dc54b5d238b4d848e');
 assert.equal(Object.keys(WORLD).length,83);let changed=0;
 for(const m of Object.values(WORLD)){const o=LEGACY_LAYOUT[m.id];assert.equal(m.width,o.width);assert.equal(m.height,o.height);assert.deepEqual(m.spawn,o.spawn);assert.deepEqual(m.npcs.map(n=>({id:n.id,x:n.x,y:n.y})),o.npcs);assert.deepEqual(m.objects.map(n=>({id:n.id,x:n.x,y:n.y})),o.objects);
  assert.deepEqual(m.portals.map(p=>[p.id,p.to,p.gate,p.label]),o.portals.map(p=>[p.id,p.to,p.gate,p.label]));
  for(const p of m.portals){const back=WORLD[p.to].portals.find(q=>q.to===m.id);assert.deepEqual([p.xTo,p.yTo],[back.x,back.y]);assert.equal(m.tiles[p.y][p.x],p.gate?'q':'d');if(o.portals.find(a=>a.id===p.id).x!==p.x||o.portals.find(a=>a.id===p.id).y!==p.y)changed++}
 }
 assert(changed>=35,'native door alignments really moved');assert.equal(WORLD.I706.tiles[10],LEGACY_LAYOUT.I706.tiles[10],'Wild Side fence and checkpoint remain exact');
});
test('native full building entry alignments, actual actor/furniture collision and nonblocking rugs',()=>{
 let total=0,doors=0,ground=0;for(const m of Object.values(WORLD)){assert(Array.isArray(m.nativeScenes),m.id);if(!m.nativeScenes.length)assert(/^O(?:1[689]|2[012]|2[6789]|30)$/.test(m.id),m.id+' empty scene only allowed for deliberately unadorned natural terrain');let occupied=new Set();const reserved=new Set([m.spawn,...m.portals,...m.npcs,...m.objects].map(p=>p.x+','+p.y));
  for(const p of m.nativeScenes){total++;const ref=ART.scenery[p.theme||m.theme]?.find(z=>z.id===p.refId)||ART.motifs?.[p.refId];assert(ref,m.id+' '+p.refId);assert.equal(ref.source.creator,'The Pixel Nook');const w=ref.footprintX||Math.ceil(ref.w/16),h=ref.footprintY||Math.ceil(ref.h/16);assert(p.x>=0&&p.y>=0&&p.x+w<=m.width&&p.y+h<=m.height,m.id+' bounds');
   if(p.portalId){doors++;const door=m.portals.find(o=>o.id===p.portalId);assert(door&&ref.doorOffset,m.id+' actual doorway');assert.equal(door.x,p.x+ref.doorOffset.x);assert.equal(door.y,p.y+ref.doorOffset.y+1);}
   if(/^O(?:1[689]|2[016789]|30)$/.test(m.id)){assert(!/truck|hotdog|playground|swing|mer ry|seesaw/i.test(p.refId),m.id+' incongruous modern prop '+p.refId)}
   if(p.layer==='ground'){ground++;continue}
   for(let y=p.y;y<p.y+h;y++)for(let x=p.x;x<p.x+w;x++){const k=x+','+y;assert(!reserved.has(k),m.id+' covers target '+p.refId+' '+k);assert(solid.has(m.tiles[y][x]),m.id+' motif traversable '+p.refId+' '+k);assert(!occupied.has(k),m.id+' overlap '+p.refId+' '+k);occupied.add(k)}
  }
 }
 assert(total>=900);assert(doors>=35);assert(ground>0);assert(WORLD.O01.nativeScenes.some(p=>p.refId==='hotel'&&p.portalId==='O01>I104'));
});
const fullQuest=s=>{s.quest.completed.push(...Object.keys(QUESTS));s.quest.badges.push(...Array.from({length:8},(_,i)=>'E0'+(i+1)));s.quest.flags={...s.quest.flags,all8:true,C08:true,L01:true,L02:true,L03:true,postgame:true,gardenShortcut:true,vaultShortcut:true,cryptShortcut:true,watchmansGateOpen:true,wildInvite:true};};
test('old legal solo and co-op positions recover locally without losing story, inventory, battle or visit state',()=>{
 let solo=0,co=0;
 for(const m of Object.values(WORLD)){
  const old=LEGACY_LAYOUT[m.id],seed=makeState();fullQuest(seed);let samples=[];
  for(let y=1;y<m.height-1;y++)for(let x=1;x<m.width-1;x++)if(oldWalkable(old,x,y,seed.quest,canEnter)&&!old.npcs.some(n=>n.x===x&&n.y===y)&&!tileWalkable(m,x,y,seed.quest))samples.push({x,y});
  if(!samples.length)continue;
  for(const pos of samples.filter((_,i)=>i%Math.max(1,Math.floor(samples.length/5))===0).slice(0,6)){
   let s=makeState();delete s.layoutVersion;fullQuest(s);s.mapId=m.id;Object.assign(s.players.GARIO,pos);s.players.GARIO.hero.coins=321;
   const before=JSON.stringify(s.quest),r=migrateNativeLayout(s);assert.equal(r.layoutVersion,WORLD_LAYOUT_VERSION,m.id+' solo '+JSON.stringify(pos));assert.equal(r.mapId,m.id);assert.equal(JSON.stringify(r.quest),before);assert.equal(r.players.GARIO.hero.coins,321);assert(tileWalkable(m,r.players.GARIO.x,r.players.GARIO.y,r.quest),m.id);assert(!npcOccupant(m,r.players.GARIO.x,r.players.GARIO.y));assert.strictEqual(migrateNativeLayout(r),r);solo++;
   const near=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:pos.x+dx,y:pos.y+dy})).find(q=>oldWalkable(old,q.x,q.y,s.quest,canEnter)&&!old.npcs.some(n=>n.x===q.x&&n.y===q.y));if(!near)continue;
   let b=makeState(['GARIO','LUCI']);delete b.layoutVersion;fullQuest(b);b.mapId=m.id;Object.assign(b.players.GARIO,pos);Object.assign(b.players.LUCI,near);const r2=migrateNativeLayout(b);assert.equal(r2.layoutVersion,WORLD_LAYOUT_VERSION,m.id+' pair '+JSON.stringify(pos));const [a,c]=Object.values(r2.players);assert(tileWalkable(m,a.x,a.y,r2.quest)&&tileWalkable(m,c.x,c.y,r2.quest));assert(Math.abs(a.x-c.x)+Math.abs(a.y-c.y)>0&&Math.abs(a.x-c.x)+Math.abs(a.y-c.y)<=7);co++;
  }
 }
 assert(solo>100);assert(co>100);
 const s=makeState();delete s.layoutVersion;s.mapId='I706';s.quest.visit={phase:'active',remaining:28};s.players.GARIO.x=19;s.players.GARIO.y=12;const r=migrateNativeLayout(s);assert.equal(r.quest.visit.remaining,28);assert(r.players.GARIO.y>10);
 const b=makeState();delete b.layoutVersion;b.phase='battle';b.battle={encounterId:'C012',round:3,actors:[],log:['Unchanged fight']};const next=migrateNativeLayout(b);assert.deepEqual(next.battle,b.battle);assert.deepEqual(next.quest,b.quest);
});
