// Original Pokey Man conversation layout. Text is paginated, never truncated.
// Explicit paragraphs remain line breaks; long unbroken words are split only when unavoidable.
export function dialoguePages(input,columns=40,linesPerPage=3){
 const max=Math.max(12,Math.floor(columns)),height=Math.max(1,Math.floor(linesPerPage)),lines=[];
 const paras=String(input||'').replace(/\r\n/g,'\n').split('\n');
 for(const para of paras){
  const words=para.trim().split(/\s+/).filter(Boolean);let line='';
  if(!words.length){if(lines.length&&lines.at(-1)!=='')lines.push('');continue}
  for(let word of words){
   if(line&&(line.length+1+word.length)>max){lines.push(line);line=''}
   while(word.length>max){if(line){lines.push(line);line=''}lines.push(word.slice(0,max));word=word.slice(max)}
   if(word)line+=(line?' ':'')+word;
  }
  if(line)lines.push(line);
 }
 while(lines.length&&lines.at(-1)==='')lines.pop();
 if(!lines.length)return [''];
 const pages=[];for(let i=0;i<lines.length;i+=height)pages.push(lines.slice(i,i+height).join('\n'));return pages;
}
export function trimSpeaker(text,name){
 const value=String(text||''),speaker=String(name||'').replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
 return speaker?value.replace(new RegExp('^'+speaker+'\\s*:\\s*','i'),''):value;
}
