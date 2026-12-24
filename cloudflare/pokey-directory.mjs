// Pokey Man private, short-lived directory. Only the GameBox Worker calls this with an authenticated admin.
const goodCode=x=>typeof x==='string'&&/^[A-HJ-NP-Z2-9]{8}$/.test(x);
const goodKey=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const modeOK=x=>x==='local'||x==='online';
const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const digest=async x=>hex(await crypto.subtle.digest('SHA-256',enc.encode(x)));
const random=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'}});
async function net(r,key){
 const addr=r.headers.get('CF-Connecting-IP');
 if(!addr||typeof key!=='string'||key.length<32)return null;
 // Treat an IPv6 /64 as a probable network; IPv4 requires identical public address. No raw address retained.
 let identity=addr.toLowerCase().trim();
 if(identity.includes(':')){
  if(!/^[0-9a-f:]+$/.test(identity))return null;
  const [a,b]=identity.split('::'),left=a?a.split(':'):[],right=b?b.split(':'):[];
  const full=identity.includes('::')?[...left,...Array(Math.max(0,8-left.length-right.length)).fill('0'),...right]:left;
  if(full.length!==8||full.some(v=>!v||v.length>4))return null;
  identity=full.slice(0,4).map(v=>v.padStart(4,'0')).join(':');
 }else if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(identity))return null;
 const k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 return hex(await crypto.subtle.sign('HMAC',k,enc.encode('pokey-network-v1:'+identity)));
}
export async function directory(r,e,a){
 if(!a)return json({error:'Sign in required'},401);
 if(a.role!=='admin')return json({error:'Testing access required'},403);
 if(r.method!=='POST')return json({error:'POST required'},405);
 if(r.headers.get('Origin')!==new URL(r.url).origin)return json({error:'Invalid origin'},403);
 if(!r.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'JSON required'},415);
 const raw=await r.text();if(raw.length>1000)return json({error:'Request too large'},413);
 let b;try{b=JSON.parse(raw)}catch{return json({error:'Invalid request'},400)}
 if(!b||typeof b!=='object'||Array.isArray(b))return json({error:'Invalid request'},400);
 const action=new URL(r.url).pathname.split('/').pop(),db=e.DB,now=Math.floor(Date.now()/1000);
 if(!['list','create','host','join','release','close'].includes(action))return json({error:'Unknown action'},404);
 if(!modeOK(b.mode))return json({error:'Choose a network mode'},400);
 const network=b.mode==='local'?await net(r,e.GARIO_DIRECTORY_KEY):null;
 if(b.mode==='local'&&!network)return json({error:'Local-network discovery unavailable. Try Online.'},503);
 // Purge only expired rows; the index limits this bounded game-specific table.
 await db.prepare('DELETE FROM pokey_waiting_rooms WHERE expires_at<=?').bind(now).run();
 if(action==='list'){
  const rows=(await db.prepare("SELECT code FROM pokey_waiting_rooms WHERE mode=? AND (mode='online' OR network_hash=?) AND expires_at>? AND (guest_hash IS NULL OR guest_until<=?) ORDER BY expires_at DESC,code LIMIT 25").bind(b.mode,network,now,now).all()).results;
  return json({rooms:rows.map(v=>({code:v.code,label:'Room '+v.code,players:1}))});
 }
 if(!goodCode(b.code)||!goodKey(b.key))return json({error:'Invalid room credentials'},400);
 const key=await digest(b.key), verify=await digest(await digest('pokey-peer-proof-v1:'+b.key));
 if(action==='create'){
  // At most four waiting devices per authorised test account, no collisions or overwrite.
  const q=await db.prepare("INSERT INTO pokey_waiting_rooms(code,host_id,host_hash,host_verify,mode,network_hash,expires_at) SELECT ?,?,?,?,?,?,? WHERE (SELECT count(*) FROM pokey_waiting_rooms WHERE host_id=? AND expires_at>?)<4 ON CONFLICT DO NOTHING").bind(b.code,a.id,key,verify,b.mode,network,now+45,a.id,now).run();
  return q.meta.changes?json({ok:true}):json({error:'Could not create room. Try again or close another room.'},409);
 }
 if(action==='host'||action==='close'){
  const row=await db.prepare("SELECT guest_hash,guest_verify,guest_until,signal_key FROM pokey_waiting_rooms WHERE code=? AND host_id=? AND host_hash=? AND mode=? AND (mode='online' OR network_hash=?) AND expires_at>?").bind(b.code,a.id,key,b.mode,network,now).first();
  if(!row)return json({error:'Room closed or expired'},404);
  if(action==='close'){
   await db.prepare('DELETE FROM pokey_waiting_rooms WHERE code=? AND host_id=? AND host_hash=?').bind(b.code,a.id,key).run();return json({ok:true});
  }
  // Once admitted, a guest lease stays alive by polling. A new admission always has a NEW signaling secret.
  await db.prepare("UPDATE pokey_waiting_rooms SET expires_at=?,guest_id=CASE WHEN guest_until<=? THEN NULL ELSE guest_id END,guest_hash=CASE WHEN guest_until<=? THEN NULL ELSE guest_hash END,guest_verify=CASE WHEN guest_until<=? THEN NULL ELSE guest_verify END,signal_key=CASE WHEN guest_until<=? THEN NULL ELSE signal_key END,guest_until=CASE WHEN guest_until<=? THEN NULL ELSE guest_until END WHERE code=? AND host_id=? AND host_hash=?").bind(now+45,now,now,now,now,now,b.code,a.id,key).run();
  const current=await db.prepare('SELECT guest_hash,guest_verify,signal_key FROM pokey_waiting_rooms WHERE code=? AND host_id=? AND host_hash=?').bind(b.code,a.id,key).first();
  return json({ok:true,signal:current?.signal_key||null,remoteVerify:current?.guest_verify||null});
 }
 if(action==='release'){
  await db.prepare("UPDATE pokey_waiting_rooms SET guest_id=NULL,guest_hash=NULL,guest_verify=NULL,signal_key=NULL,guest_until=NULL WHERE code=? AND guest_id=? AND guest_hash=? AND mode=? AND (mode='online' OR network_hash=?)").bind(b.code,a.id,key,b.mode,network).run();
  return json({ok:true});
 }
 // Atomic compare-and-set: at most one guest device can hold the slot; retry refreshes same lease.
 const row=await db.prepare("UPDATE pokey_waiting_rooms SET guest_id=?,guest_hash=?,guest_verify=?, signal_key=CASE WHEN guest_id=? AND guest_hash=? AND guest_until>? THEN signal_key ELSE ? END,guest_until=? WHERE code=? AND mode=? AND (mode='online' OR network_hash=?) AND expires_at>? AND host_hash<>? AND (guest_hash IS NULL OR guest_until<=? OR (guest_id=? AND guest_hash=?)) RETURNING signal_key,host_verify").bind(a.id,key,verify,a.id,key,now,random(),now+45,b.code,b.mode,network,now,key,now,a.id,key).first();
 return row?json({ok:true,signal:row.signal_key,remoteVerify:row.host_verify}):json({error:'Room unavailable or already has two players'},409);
}

