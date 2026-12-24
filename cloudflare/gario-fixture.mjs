import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import app from './gamebox.mjs';
const sha=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),x=>x.toString(16).padStart(2,'0')).join('');
export async function fixture(){
 const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync(new URL('./test-schema.sql',import.meta.url),'utf8')+fs.readFileSync(new URL('./migration.sql',import.meta.url),'utf8')+fs.readFileSync(new URL('./gario-directory.sql',import.meta.url),'utf8'));
 const ids=['1','2','3','4'];const cookies=[];
 for(const i of ids){const t=i.repeat(64);sql.prepare('INSERT INTO players(id,username,display_name,role) VALUES(?,?,?,?)').run(i,'tester'+i,'Tester '+i,i==='4'?'player':'admin');sql.prepare('INSERT INTO sessions VALUES(?,?,?)').run(await sha(t),i,Math.floor(Date.now()/1000)+3600);cookies.push('__Host-gb_session='+t)}
 const env={GARIO_DIRECTORY_KEY:'fixture-only-not-a-production-secret',DB:{prepare(q){return {bind(...a){this.a=a;return this},first(){return sql.prepare(q).get(...this.a||[])},all(){return {results:sql.prepare(q).all(...this.a||[])}},run(){return {meta:sql.prepare(q).run(...this.a||[])}}}},batch(items){return items.map(i=>i.run())}}};
 async function call(action,payload,who=0,ip='203.0.113.24',origin='https://gamebox.chipinworks.co.uk'){const r=await app.fetch(new Request('https://gamebox.chipinworks.co.uk/api/gario-directory/'+action,{method:'POST',headers:{'Content-Type':'application/json',Origin:origin,Cookie:cookies[who]||'','CF-Connecting-IP':ip},body:JSON.stringify(payload)}),env);return [r.status,await r.json()]}
 return {app,env,sql,cookies,call}
}
