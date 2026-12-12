import test from 'node:test';import assert from 'node:assert/strict';import {normalize,defaultConfig,worlds,randomize,formats} from '../lib/config.js';import {resolution} from '../lib/render.js';import {filename,gifEncode} from '../lib/export.js';
test('default normalization',()=>assert.deepEqual(normalize(),defaultConfig));
test('malformed configuration is bounded',()=>{const c=normalize({world:'x',format:'constructor',filter:'x',rank:'invalid',name:'x'.repeat(500),zoom:99,x:-99,stats:[-5,NaN,200],accent:'url(x)',cutout:'true'});assert.equal(c.world,'manga');assert.equal(c.format,'story');assert.equal(c.name.length,40);assert.equal(c.zoom,2.5);assert.equal(c.x,-.5);assert.deepEqual(c.stats,[0,85,100]);assert.equal(c.accent,'');assert.equal(c.cutout,false);assert.deepEqual(normalize(null),defaultConfig)});
test('all six worlds are unique',()=>assert.equal(new Set(worlds.map(w=>w.id)).size,6));
test('random output stays valid',()=>{for(let i=0;i<100;i++)assert.deepEqual(randomize(defaultConfig,()=>i/100),normalize(randomize(defaultConfig,()=>i/100)))});
test('correct format dimensions',()=>{for(const [f,d] of Object.entries(formats))assert.deepEqual(resolution({...defaultConfig,format:f}),d)});
test('safe filename',()=>assert.equal(filename({...defaultConfig,name:'../<test> 🦄'},'png'),'auracard-test.png'));
test('GIF signature and trailer',async()=>{const b=gifEncode([new Uint8Array([255,0,0,255])],1,1);const d=new Uint8Array(await b.arrayBuffer());assert.equal(new TextDecoder().decode(d.slice(0,6)),'GIF89a');assert.equal(d.at(-1),59);assert.equal(b.type,'image/gif')});
