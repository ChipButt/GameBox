/* App-styled, anchored controls for the Jigsaw settings only. The real selects
   remain the source of truth for game launch, scoring and tutorial playback. */
(function(){
"use strict";
let active=null;
function close(restore=false){
 if(!active)return;
 const a=active;active=null;
 a.trigger.setAttribute("aria-expanded","false");
 if(typeof a.menu.hidePopover==="function"&&a.menu.hasAttribute("popover")){try{a.menu.hidePopover();}catch(_){}}
 a.menu.remove();
 if(restore&&a.trigger.isConnected&&!a.trigger.disabled)a.trigger.focus({preventScroll:true});
}
function position(){
 if(!active)return;
 const {trigger,menu}=active;
 if(!trigger.isConnected||!trigger.getClientRects().length){close();return;}
 const r=trigger.getBoundingClientRect(),vw=window.innerWidth,vh=window.innerHeight;
 const w=Math.min(vw-24,Math.max(r.width,menu.classList.contains("jigsaw-picker-grid")?210:130));
 menu.style.width=w+"px";
 menu.style.left=Math.max(12,Math.min(vw-w-12,r.right-w))+"px";
 const below=vh-r.bottom-12,above=r.top-12;
 const available=Math.max(64,Math.max(below,above)-6);
 menu.style.maxHeight=Math.min(available,280)+"px";
 const h=menu.getBoundingClientRect().height;
 menu.style.top=(below>=h+6||below>=above?Math.min(vh-h-8,r.bottom+5):Math.max(8,r.top-h-5))+"px";
}
function open(select,trigger,label){
 if(active?.trigger===trigger){close(true);return;}
 close();
 if(select.disabled)return;
 const menu=document.createElement("div");
 menu.id=select.id+"-picker-menu";
 menu.className="jigsaw-picker-menu"+(select.options.length>5?" jigsaw-picker-grid":"");
 menu.setAttribute("role","listbox");menu.setAttribute("aria-label",label);
 const nativePopover=typeof menu.showPopover==="function";
 if(nativePopover)menu.setAttribute("popover","manual");
 const options=Array.from(select.options);
 for(const opt of options){
  const b=document.createElement("button");b.type="button";b.className="jigsaw-picker-option";
  b.setAttribute("role","option");b.setAttribute("aria-selected",String(opt.selected));b.disabled=opt.disabled;
  b.textContent=opt.textContent;b.dataset.value=opt.value;
  b.onclick=()=>{if(select.disabled){close();return;}const changed=select.value!==opt.value;select.value=opt.value;close(true);if(changed)select.dispatchEvent(new Event("change",{bubbles:true}));else trigger.textContent=opt.textContent;};
  menu.append(b);
 }
 (select.closest("dialog")||document.body).append(menu);
 trigger.setAttribute("aria-expanded","true");
 active={trigger,menu};
 if(nativePopover){try{menu.showPopover();}catch(_){menu.removeAttribute("popover");}}
 position();
 (menu.querySelector('[aria-selected="true"]:not(:disabled)')||menu.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
}
function enhance(select,label){
 if(!select||select.dataset.jigsawPicker)return;
 select.dataset.jigsawPicker="1";
 const parent=select.parentElement;
 const row=document.createElement("div");row.className=(parent.className||"")+" jigsaw-picker-row";
 const title=document.createElement("span");title.className="jigsaw-picker-label";title.textContent=label;
 const trigger=document.createElement("button");trigger.type="button";trigger.className="jigsaw-picker-trigger";
 trigger.setAttribute("aria-haspopup","listbox");trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-controls",select.id+"-picker-menu");
 parent.replaceWith(row);row.append(title,select,trigger);select.hidden=true;select.tabIndex=-1;select.setAttribute("aria-hidden","true");
 function sync(){const value=select.selectedOptions[0]?.textContent||"";trigger.textContent=value;trigger.setAttribute("aria-label",label+": "+value);trigger.disabled=select.disabled;if(select.disabled&&active?.trigger===trigger)close();}
 select.addEventListener("change",sync);
 new MutationObserver(sync).observe(select,{attributes:true,attributeFilter:["disabled"]});
 trigger.addEventListener("click",()=>open(select,trigger,label));
 trigger.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();open(select,trigger,label);}});
 sync();
}
document.addEventListener("pointerdown",e=>{if(active&&!active.menu.contains(e.target)&&!active.trigger.contains(e.target))close();},true);
document.addEventListener("keydown",e=>{
 if(!active)return;
 if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();close(true);return;}
 if(e.key==="Tab"){close();return;}
 if(!active.menu.contains(e.target))return;
 const buttons=Array.from(active.menu.querySelectorAll("button:not(:disabled)")),i=buttons.indexOf(document.activeElement),step=active.menu.classList.contains("jigsaw-picker-grid")?2:1;
 let next;
 if(e.key==="ArrowDown")next=i+step;else if(e.key==="ArrowUp")next=i-step;else if(e.key==="ArrowRight")next=i+1;else if(e.key==="ArrowLeft")next=i-1;else if(e.key==="Home")next=0;else if(e.key==="End")next=buttons.length-1;else return;
 e.preventDefault();buttons[Math.max(0,Math.min(buttons.length-1,next))]?.focus();
},true);
window.addEventListener("resize",position,{passive:true});
document.addEventListener("scroll",e=>{if(active&&!active.menu.contains(e.target))position();},true);
document.addEventListener("close",()=>close(),true);
window.ElfJigsawPicker={enhance};
})();
