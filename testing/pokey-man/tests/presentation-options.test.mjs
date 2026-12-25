import test from 'node:test';
import assert from 'node:assert/strict';
import {OPTION_KEY,DEFAULT_OPTIONS,normalizeOptions,readPresentationOptions,writePresentationOption,textDelay} from '../engine/presentation-options.js';
const storage=()=>{const map=new Map();return {getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),map}};
test('default actual presentation options and invalid values safely normalize',()=>{
 assert.deepEqual(readPresentationOptions(storage()),DEFAULT_OPTIONS);
 assert.deepEqual(normalizeOptions({textSpeed:'bad',battleAnimation:'off',battleHints:'false',other:true}),{textSpeed:'normal',battleAnimation:'off',battleHints:'on',music:'on',soundEffects:'on'});
 assert(textDelay({textSpeed:'fast'})<textDelay({textSpeed:'normal'}));assert(textDelay({textSpeed:'slow'})>textDelay({textSpeed:'normal'}));
});
test('user presentation choices persist locally without writing game state',()=>{
 const store=storage();let options=writePresentationOption(store,DEFAULT_OPTIONS,'textSpeed','fast');options=writePresentationOption(store,options,'battleAnimation','off');options=writePresentationOption(store,options,'battleHints','off');options=writePresentationOption(store,options,'music','off');options=writePresentationOption(store,options,'soundEffects','on');
 assert.deepEqual(readPresentationOptions(store),{textSpeed:'fast',battleAnimation:'off',battleHints:'off',music:'off',soundEffects:'on'});
 assert.deepEqual([...store.map.keys()],[OPTION_KEY]);assert.deepEqual(writePresentationOption(store,options,'unknown','on'),options);
 assert.deepEqual(writePresentationOption(store,options,'battleAnimation','bad'),options);
});
