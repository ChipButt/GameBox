/* Branded asynchronous confirmations. Cancel is the safe default. */
(function(){
"use strict";
let active=null;
const scriptURL=document.currentScript?.src||new URL("./games/shared/elf-confirm.js",location.href).href;
function getDialog(){
 let dialog=document.getElementById("elfConfirmDialog");if(dialog)return dialog;
 const style=document.createElement("style");style.textContent=`
#elfConfirmDialog{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(calc(100% - 28px),410px);max-width:none;max-height:calc(100dvh - 24px);overflow:auto;padding:0;border:0;background:transparent;color:#23415d;isolation:isolate}
#elfConfirmDialog::backdrop{background:rgba(5,26,39,.75);backdrop-filter:blur(3px)}
#elfConfirmDialog .elf-confirm-panel{box-sizing:border-box;text-align:center;padding:27px 20px 24px;background:linear-gradient(#f5fcff,#d1e8f4);border:2px solid #a1c7dc;border-radius:18px;box-shadow:0 10px 30px #031b3080;color:#23415d;font-family:Fredoka,"Arial Rounded MT Bold",system-ui,sans-serif}
.elf-frost-ui #elfConfirmDialog .elf-confirm-panel{background:transparent;border:1px solid transparent;border-image:var(--frost-panel) 60 52 48 52 fill / 29px 25px 24px 25px / 0 stretch;border-radius:0;box-shadow:none;padding:30px 25px 24px}
#elfConfirmDialog .elf-confirm-crest{display:block;width:auto;height:50px;max-width:85%;object-fit:contain;margin:0 auto 8px}
#elfConfirmDialog h2{margin:0 0 9px;color:#23415d;font:650 clamp(21px,5vw,28px)/1.12 Fredoka,system-ui,sans-serif}
#elfConfirmDialog p{margin:0 0 19px;color:#31546b;font:500 clamp(14px,3.7vw,16px)/1.4 Fredoka,system-ui,sans-serif;text-wrap:balance}
#elfConfirmDialog .elf-confirm-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#elfConfirmDialog button{appearance:none;box-sizing:border-box;min-height:48px;width:100%;white-space:normal;border:1px solid #7fa5bb;border-bottom:3px solid #5c8da8;border-radius:10px;background:linear-gradient(#f9fdff,#cfe8f5);color:#23415d;font:600 14px/1.15 Fredoka,system-ui,sans-serif;padding:9px 6px;cursor:pointer;touch-action:manipulation}
#elfConfirmDialog button[data-yes]{background:linear-gradient(#e5f9e5,#b7e0be);color:#20563a;border-color:#84b798;border-bottom-color:#4b9463}
#elfConfirmDialog[data-danger="true"] button[data-yes]{background:linear-gradient(#fde6e2,#f2bdb6);color:#792e2a;border-color:#ce938b;border-bottom-color:#b56b62}
#elfConfirmDialog button:focus-visible{outline:3px solid #c78a35;outline-offset:2px}
#elfConfirmDialog button:active{transform:translateY(1px)}
@media(max-width:360px){#elfConfirmDialog .elf-confirm-panel{padding:24px 14px 18px}#elfConfirmDialog button{font-size:13px}}
`;
 document.head.append(style);
 dialog=document.createElement("dialog");dialog.id="elfConfirmDialog";dialog.setAttribute("aria-labelledby","elfConfirmTitle");dialog.setAttribute("aria-describedby","elfConfirmMessage");dialog.setAttribute("aria-modal","true");
 dialog.innerHTML='<div class="elf-confirm-panel"><img class="elf-confirm-crest" alt=""><h2 id="elfConfirmTitle"></h2><p id="elfConfirmMessage"></p><div class="elf-confirm-actions"><button type="button" data-no autofocus>Cancel</button><button type="button" data-yes>Confirm</button></div></div>';
 dialog.querySelector("img").src=new URL("../../assets/elflympics-logo-approved.png",scriptURL).href;
 document.body.append(dialog);
 dialog.querySelector("[data-no]").addEventListener("click",()=>settle(false));
 dialog.querySelector("[data-yes]").addEventListener("click",()=>settle(true));
 dialog.addEventListener("cancel",e=>{e.preventDefault();settle(false)});
 dialog.addEventListener("close",()=>{if(active&&active.dialog===dialog&&!dialog.open)settle(false)});
 dialog.addEventListener("click",e=>{if(e.target===dialog)settle(false)});
 window.addEventListener("keydown",e=>{if(!dialog.open)return;if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();settle(false);return;}e.stopImmediatePropagation();},true);
 window.addEventListener("keyup",e=>{if(dialog.open)e.stopImmediatePropagation();},true);
 return dialog;
}
function settle(value){
 const request=active;if(!request)return;active=null;
 if(request.dialog.open)request.dialog.close();
 if(request.previous?.isConnected)try{request.previous.focus({preventScroll:true})}catch(_){}
 request.resolve(Boolean(value));
}
function ask(options){
 if(active)return Promise.resolve(false);
 const dialog=getDialog(),o=typeof options==="string"?{message:options}:options||{};
 dialog.querySelector("h2").textContent=o.title||"Are you sure?";
 dialog.querySelector("p").textContent=o.message||"Confirm to continue.";
 dialog.querySelector("[data-no]").textContent=o.cancel||"Cancel";
 dialog.querySelector("[data-yes]").textContent=o.accept||"Confirm";
 dialog.dataset.danger=String(!!o.danger);
 return new Promise(resolve=>{active={dialog,resolve,previous:document.activeElement};try{dialog.showModal();dialog.querySelector("[data-no]").focus({preventScroll:true});}catch(e){settle(false)}});
}
window.ElfConfirm=Object.freeze({ask,dismiss:()=>settle(false),get open(){return !!active}});
})();
