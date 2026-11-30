import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
import fs from 'fs';
const F='$SCRATCH/qa-bench-xmind/files';
const b=await launch();
for(const [loc,dark,plat] of [['en-US',false,'mac'],['zh-CN',true,'win']]){const zh=loc==='zh-CN';const L=(e,z)=>zh?z:e;const MOD=plat==='win'?'Control':'Meta';
const {p,errs}=await open(b,{locale:loc,dark,name:'r4'+plat,height:900,keepHome:false,init:plat==='win'?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null});
const k=async c=>{await p.keyboard.press(c.replace('Mod',MOD));await sleep(140)};const T=s=>plat+' '+s;
await k('Mod+n');await sleep(400);await k('Enter');
const rid=await p.evaluate(()=>M.root.id);let bb=await topicBox(p,rid);await p.mouse.click(bb.x,bb.y);await sleep(150);
if(await p.evaluate(()=>inspHidden()||!['style','pitch','map'].includes(insTab)))await p.click('#bInsp');await p.locator('#ftabs button').nth(0).click();await sleep(200);
ok(await p.locator('#mline').count()===1,T('central topic: Style › Branch has the map line shape'));
const u0=await p.evaluate(()=>undoOf().u.length);await p.locator('#mline button').nth(2).click();await sleep(200);
ok(await p.evaluate(()=>M.line==='elbow'),T('line shape set from Style tab'));ok(await p.evaluate(()=>undoOf().u.length)===u0+1,T('one undo step'));
await k('Mod+z');ok(await p.evaluate(()=>(M.line||'curve')==='curve'),T('undo'));plat==='win'?await k('Control+y'):await k('Meta+Shift+z');ok(await p.evaluate(()=>M.line==='elbow'),T('redo'));
// main topic: no map line, topic Branch present
const mid=await p.evaluate(()=>M.root.children[0].id);bb=await topicBox(p,mid);await p.mouse.click(bb.x,bb.y);await sleep(150);ok(await p.locator('#mline').count()===0&&await p.locator('#fbline').count()===1,T('main topic shows its own Branch shape'));
// Canvas: no Options heading / no Branch Line / Spacing under Advanced
await p.mouse.click(30,850);await sleep(150);await p.locator('#ftabs button').nth(2).click();await sleep(200);
const vis=await p.evaluate(()=>[...document.querySelectorAll('#insp h3')].filter(h=>h.offsetParent).map(h=>h.textContent.trim()));
ok(vis.join('|')===(zh?'配色方案|背景颜色|全局字体|分支线粗细|导图样式|主题显示|联系|高级选项|中日韩字体':'Color Theme|Background Color|Global Font|Branch Line Width|Map Style|Topic Display|Relationship|Advanced Options|CJK Font'),T('Canvas headings exactly Xmind: '+vis.join('|')));
ok(await p.evaluate(()=>!!document.getElementById('mspace')?.closest('.sec')?.querySelector('[data-msw]')||/Advanced|高级/.test(document.getElementById('mspace')?.closest('.sec')?.querySelector('h3')?.textContent||'')),T('Spacing lives in Advanced Options'));
await p.locator('#mspace button').nth(2).click();await sleep(150);ok(await p.evaluate(()=>M.spacing>1),T('Spacing still works'));await k('Mod+z');
// Balanced off -> .xmind -> reopen
const bal=p.locator('#insp label',{hasText:L('Balanced Map','平衡导图')}).locator('input');await bal.click();await sleep(250);ok(await p.evaluate(()=>M.unbal===true),T('Balanced off'));
await p.evaluate(()=>{window.__saved=[]});await p.mouse.click(30,850);await k('Mod+s');await sleep(1800);
const sv=await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})));const xs=sv.find(s=>/\.xmind$/.test(s.f));fs.writeFileSync(F+'/r4_'+plat+'.xmind',Buffer.from(xs.b,'base64'));
await k('Mod+Shift+h');await sleep(300);const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button',{hasText:L('Open Local File','打开本地文件')}).first().click()]);await fc.setFiles(F+'/r4_'+plat+'.xmind');await sleep(1500);
ok(await p.evaluate(()=>M.unbal===true),T('Balanced off survives .xmind round trip: '+JSON.stringify(await p.evaluate(()=>({u:M.unbal,l:M.line})))));
// Calendar invalid date message
await k('Mod+Comma');await sleep(300);await p.locator('#sheet button',{hasText:new RegExp('^'+L('Calendar','日历')+'$')}).first().click();await sleep(200);
await p.click('#calexadd');await sleep(200);const msg=await p.evaluate(()=>document.getElementById('toastt').textContent);ok(/valid date|有效日期/.test(msg),T('invalid exception date says so: '+msg));
await p.fill('#calexd','2026-12-25');await p.click('#calexadd');await sleep(150);ok(await p.evaluate(()=>(store.get('cal').ex||[]).includes('2026-12-25')),T('valid date still added'));
ok(errs.length===0,T('errors '+errs.join('|')));await p.context().close()}
await b.close();done('r4');
