(()=>{"use strict";
const base=new URL("../",document.currentScript.src),button=document.getElementById("gameboxUpdate"),key="gamebox-release-v1";
let current=null,latest=null,busy=false;
const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
const write=v=>{try{localStorage.setItem(key,v)}catch{}};
const home=()=>{const e=document.querySelector('[data-view="home"]');return e&&!e.classList.contains("hidden")&&getComputedStyle(e).display!=="none"};
function apply(){if(!latest||!home())return;write(latest);const u=new URL(base);u.searchParams.set("release",latest);location.replace(u.href)}
async function check(initial=false){if(busy)return;busy=true;try{
const u=new URL("release.json",base);u.searchParams.set("_",Date.now());
const r=await fetch(u,{cache:"no-store"});if(!r.ok)return;const v=(await r.json()).version;
if(typeof v!=="string"||!v||v.includes("{"))return;
latest=v;if(current===null){current=read()||v;if(!read())write(v)}
if(latest!==current){button.hidden=false;if(initial&&home())apply()}else button.hidden=true;
}catch{}finally{busy=false}}
button.addEventListener("click",apply);
if("serviceWorker" in navigator){navigator.serviceWorker.register(new URL("gamebox-sw.js",base),{scope:base.pathname,updateViaCache:"none"}).catch(()=>{})}
check(true);setInterval(()=>{if(!document.hidden)check()},30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)check()});
window.addEventListener("pageshow",e=>{if(e.persisted)check()});
window.addEventListener("online",()=>check());
})();