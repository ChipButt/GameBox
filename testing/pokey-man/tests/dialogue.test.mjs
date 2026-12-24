import test from 'node:test';
import assert from 'node:assert/strict';
import {dialoguePages,trimSpeaker} from '../engine/dialogue.js';
test('conversation wraps into readable bounded pages without losing words',()=>{const msg='Welcome to Little Thrustwick. Learn the rules, meet the neighbours, take your time, and ask when you are unsure.';const pages=dialoguePages(msg,18,2);assert(pages.length>2);assert.equal(pages.join(' ').replace(/\s+/g,' '),msg);assert(pages.every(p=>p.split('\n').length<=2&&p.split('\n').every(l=>l.length<=18)))});
test('line breaks and long words are safely rendered, never clipped',()=>{const p=dialoguePages('one\ntwo\n'+ 'ABC'.repeat(15),12,2);assert(p.length>=3);assert(p.every(x=>x.split('\n').every(l=>l.length<=12)));assert.equal(dialoguePages('',30,3)[0],'')});
test('speaker title is not repeated in the dialogue box',()=>{assert.equal(trimSpeaker('Swinger Sam: Welcome.','Swinger Sam'),'Welcome.');assert.equal(trimSpeaker('No label.','Swinger Sam'),'No label.');assert.equal(trimSpeaker('Mr. Sam: Hi','Mr. Sam'),'Hi')});
