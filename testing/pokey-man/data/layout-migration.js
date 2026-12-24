// Versioned native-art geometry. Stable map/entity IDs survive changed scenery.
// This never moves a player into a different map or across a locked old gate.
export const WORLD_LAYOUT_VERSION=3;
const solid=new Set(['w','f','t','r','o','a','c','l','x']);
const steps=[[0,-1],[1,0],[0,1],[-1,0]];
const key=(x,y)=>x+','+y;
export function legacyLayout(m){
 return {id:m.id,width:m.width,height:m.height,tiles:[...m.tiles],portals:m.portals.map(p=>({...p})),spawn:{...m.spawn},
 npcs:m.npcs.map(n=>({id:n.id,x:n.x,y:n.y})),objects:m.objects.map(o=>({id:o.id,x:o.x,y:o.y}))};
}
export function applyNativeLayout(m,layout){
 if(!layout)return;
 if(layout.tiles.length!==m.height||layout.tiles.some(r=>r.length!==m.width))throw Error('Native layout dimensions: '+m.id);
 const patch=(values,positions={})=>values.forEach(o=>{if(positions[o.id])Object.assign(o,positions[o.id])});
 m.tiles=layout.tiles.slice();if(layout.theme)m.theme=layout.theme;if(layout.surfaceOverrides)m.surfaceOverrides=layout.surfaceOverrides;if(layout.surfaceOverrideBounds)m.surfaceOverrideBounds=layout.surfaceOverrideBounds;patch(m.portals,layout.portals);patch(m.npcs,layout.npcs);patch(m.objects,layout.objects);if(layout.spawn)m.spawn={...layout.spawn};
 m.nativeScenes=layout.scenes||[];m.scenicIslands=layout.scenicIslands||[];m.sceneryZones=layout.sceneryZones||[];
 // Every door stays a true authoritative portal; its gate state is not artwork.
 for(const p of m.portals){if(!m.tiles[p.y]||p.x<0||p.x>=m.width||solid.has(m.tiles[p.y][p.x]))throw Error('Native portal blocked '+p.id);const row=m.tiles[p.y];m.tiles[p.y]=row.slice(0,p.x)+(p.gate?'q':'d')+row.slice(p.x+1);}
}
export function oldWalkable(old,x,y,s,canEnter){
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=old.width||y>=old.height)return false;
 const t=old.tiles[y]?.[x];if(!t||solid.has(t))return false;
 if(t==='q'){const portal=old.portals.find(p=>p.x===x&&p.y===y);return portal?canEnter(portal,s):old.id==='I706'&&s.visit?.phase==='active'}
 return true;
}
export function migrationCandidates(old,map,x,y,state,canEnter,newWalkable,occupant,{all=false}={}){
 if(!old||!Number.isInteger(x)||!Number.isInteger(y))return [];
 const sameArea=(xx,yy)=>map.id!=='I706'||(y>10)===(yy>10);
 const legal=(xx,yy)=>sameArea(xx,yy)&&newWalkable(map,xx,yy,state)&&!occupant(map,xx,yy);
 // Old reachable walkable graph with old gate rules. Crossing an old solid boundary
 // or locked portal to find a convenient destination would be unsafe.
 const frontier=[],seen=new Set(),results=[];
 const enqueue=(xx,yy,d)=>{const k=key(xx,yy);if(!seen.has(k)&&sameArea(xx,yy)&&oldWalkable(old,xx,yy,state,canEnter)){seen.add(k);frontier.push({x:xx,y:yy,d})}};
 enqueue(x,y,0);
 // Earlier layouts could already leave a player in a solid scenery island; try
 // only immediate legal neighbors. No general teleport across locked areas.
 if(!frontier.length&&old.tiles[y]?.[x]!=='q')for(const [dx,dy] of steps)enqueue(x+dx,y+dy,1);
 for(let i=0;i<frontier.length;i++){
  const p=frontier[i];if(legal(p.x,p.y))results.push(p);if(p.d>=24)continue;
  for(const [dx,dy] of steps)enqueue(p.x+dx,p.y+dy,p.d+1)
  if(!all&&results.length&&frontier[i+1]?.d>results[0].d)break;
 }
 return results.sort((a,b)=>a.d-b.d||Math.abs(a.x-x)+Math.abs(a.y-y)-Math.abs(b.x-x)-Math.abs(b.y-y)||a.y-b.y||a.x-b.x).map(({x,y})=>({x,y}));
}
