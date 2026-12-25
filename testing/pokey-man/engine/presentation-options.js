// Local, presentation-only preferences. Never enters shared game state.
export const OPTION_KEY='pokey.man.presentation.v1';
export const DEFAULT_OPTIONS=Object.freeze({textSpeed:'normal',battleAnimation:'on',battleHints:'on',music:'on',soundEffects:'on'});
const allowed={textSpeed:['fast','normal','slow'],battleAnimation:['on','off'],battleHints:['on','off'],music:['on','off'],soundEffects:['on','off']};
export function normalizeOptions(value){
 const raw=value&&typeof value==='object'?value:{};
 return Object.fromEntries(Object.entries(DEFAULT_OPTIONS).map(([k,d])=>[k,allowed[k].includes(raw[k])?raw[k]:d]));
}
export function readPresentationOptions(storage){try{return normalizeOptions(JSON.parse(storage?.getItem(OPTION_KEY)||'null'))}catch{return normalizeOptions(null)}}
export function writePresentationOption(storage,value,key,next){
 const result=normalizeOptions({...normalizeOptions(value),[key]:next});
 if(!Object.hasOwn(allowed,key)||!allowed[key].includes(next))return normalizeOptions(value);
 try{storage?.setItem(OPTION_KEY,JSON.stringify(result))}catch{}
 return result;
}
export const textDelay=opts=>({fast:8,normal:17,slow:37})[normalizeOptions(opts).textSpeed];
