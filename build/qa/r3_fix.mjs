import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
const b=await launch();
for(const [loc,dark] of [['en-US',false],['zh-CN',true]]){const zh=loc==='zh-CN';const L=(e,z)=>zh?z:e;
const {p,errs}=await open(b,{locale:loc,dark,name:'r3f'+loc,height:900});
const k=async c=>{await p.keyboard.press(c);await sleep(150)};
await k('Meta+n');await sleep(400);await k('Enter');
const ids=await p.evaluate(()=>M.root.children.map(c=>c.id));
await p.screenshot({path:`../r3f_top_${loc}.png`,clip:{x:0,y:0,width:1280,height:60}});
// Outline: toolbar + panel
if(await p.evaluate(()=>inspHidden()))await p.click('#bInsp');await sleep(100);
await k('Meta+Shift+m');await sleep(300);
ok(await p.evaluate(()=>inspHidden()),loc+' Outliner hides the panel');
ok(await p.evaluate(()=>['bIndent','bOutdent','bIns'].every(id=>document.getElementById(id).offsetParent)&&!document.getElementById('bRel').offsetParent),loc+' Outliner toolbar = Indent / Outdent / + ▾');
// click row of Main Topic 2, then Indent button
const row=p.locator(`#outline .orow[data-id="${ids[1]}"] [contenteditable]`).first();await row.click();await sleep(100);
const u0=await p.evaluate(()=>undoOf().u.length);await p.click('#bIndent');await sleep(250);
ok(await p.evaluate(a=>BY.get(a[0]).children.some(c=>c.id===a[1]),ids),loc+' Indent button indents the focused row');ok(await p.evaluate(()=>undoOf().u.length)===u0+1,loc+' Indent is one undo step');
ok(await p.evaluate(()=>document.activeElement?.closest?.('#outline')!=null),loc+' focus stays in the outline');
await p.click('#bOutdent');await sleep(250);ok(await p.evaluate(a=>M.root.children.some(c=>c.id===a[1]),ids),loc+' Outdent button outdents');
await k('Escape');await k('Meta+Shift+m');await sleep(300);ok(await p.evaluate(()=>view==='map'&&!inspHidden()),loc+' back to map restores the panel');
ok(await p.evaluate(()=>document.getElementById('bRel').offsetParent&&!document.getElementById('bIndent').offsetParent),loc+' map toolbar back');
// Style tab Color row
const bb=await topicBox(p,ids[0]);await p.mouse.click(bb.x,bb.y);await sleep(100);if(await p.evaluate(()=>!['style','pitch','map'].includes(insTab)))await p.click('#bInsp');await sleep(150);await p.locator('#ftabs button').nth(0).click();await sleep(150);
const fc=p.locator('#fraincol');ok(await fc.count()===1,loc+' Style tab has Color row');await fc.scrollIntoViewIfNeeded();await fc.click();await sleep(200);
const u1=await p.evaluate(()=>undoOf().u.length);const pal0=await p.evaluate(()=>JSON.stringify(M.pal||null));await p.locator('#cspop [data-pal]').nth(3).click();await sleep(200);
ok(await p.evaluate(p0=>JSON.stringify(M.pal||null)!==p0,pal0),loc+' Style Color row recolours branches');ok(await p.evaluate(()=>undoOf().u.length)===u1+1,loc+' one undo step');await k('Escape');await k('Meta+z');ok(await p.evaluate(p0=>JSON.stringify(M.pal||null)===p0,pal0),loc+' undo');
// Settings
await k('Meta+Comma');await sleep(300);const gen=await p.evaluate(()=>document.getElementById('sheetin').innerText);
const iA=gen.indexOf(L('Appearance','外观')),iT=gen.indexOf(L('Toolbar Button Effect','工具栏按钮效果')),iL=gen.indexOf(L('Language','语言'));ok(iA<iT&&iT<iL,loc+' General order Appearance, Toolbar Button Effect, Language');
await p.locator('#sheet button',{hasText:new RegExp('^'+L('Editor','编辑器')+'$')}).first().click();await sleep(200);
const opts=await p.evaluate(()=>[...document.querySelectorAll('#setftb option')].map(o=>o.textContent));ok(opts.join()===(zh?'始终,从不':'Always,Never'),loc+' Show Floating Toolbar drop-down: '+opts);
await p.selectOption('#setftb','0');await k('Escape');await p.mouse.click(bb.x,bb.y);await sleep(150);ok(await p.evaluate(()=>!document.getElementById('ftb').offsetParent),loc+' Never hides floating toolbar');
await k('Meta+Comma');await sleep(300);await p.locator('#sheet button',{hasText:new RegExp('^'+L('Editor','编辑器')+'$')}).first().click();await p.selectOption('#setftb','1');await k('Escape');await p.mouse.click(bb.x,bb.y);await sleep(150);ok(await p.evaluate(()=>!!document.getElementById('ftb').offsetParent),loc+' Always shows it');
// title second line
ok(await p.evaluate(()=>{const t=document.getElementById('mtitle').getBoundingClientRect(),s=document.getElementById('savest').getBoundingClientRect();return s.top>=t.bottom-4&&Math.abs(s.left-t.left)<12}),loc+' Edited sits under the file name');
ok(errs.length===0,loc+' errors '+errs.join('|'));await p.context().close()}
await b.close();done('r3fix');
