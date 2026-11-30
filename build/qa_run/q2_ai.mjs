// AI chat (first-level entry), command bar, ghost Grow Ideas / Work Breakdown, Create with AI, AI-marked controls; failure modes
import {launch,open,sleep,ok,done,ime,topicBox} from './h.mjs';
const b=await launch();
const loc=process.argv[2]||'en-US';
const {p,errs}=await open(b,{locale:loc,name:'q2_'+loc});
const k=async (key)=>{await p.keyboard.press(key);await sleep(90)};
const next=o=>p.evaluate(o=>{window.__next=o;window.__toolLog=[];window.__prompts=[]},o);
const tree=()=>p.evaluate(()=>{const f=n=>(n.ghost?'~':'')+n.text+(n.fill?'{'+n.fill+'}':'')+(n.children&&n.children.length?'['+n.children.map(f).join(',')+']':'');return f(M.root)});
const ucount=()=>p.evaluate(()=>undoOf().u.length);
const panelText=()=>p.evaluate(()=>document.getElementById('insp').innerText);
const chipText=()=>p.evaluate(()=>{const c=document.getElementById('aichip');return c&&!c.hidden?c.innerText:''});
const waitIdle=async(ms=6000)=>{const t0=Date.now();while(Date.now()-t0<ms){if(await p.evaluate(()=>!AI.busy&&!window.GH?.busy&&!window.GEN))return;await sleep(100)}};
await k('Meta+n');await sleep(400);await k('Enter');
const ids=await p.evaluate(()=>M.root.children.map(c=>c.id));
const m1=await topicBox(p,ids[0]);await p.mouse.click(m1.x,m1.y);await sleep(150);

// 1. Top-bar AI button opens chat beside the map, knows map + selection
await p.click('#bAI');await sleep(300);
ok(await p.evaluate(()=>insTab==='ai'&&!inspHidden()),'AI button opens AI chat panel');
ok(await p.evaluate(()=>document.activeElement?.id==='askin'),'chat input focused');
await k('Meta+j');await sleep(200);ok(await p.evaluate(()=>inspHidden()||insTab!=='ai'),'Cmd+J toggles chat closed');
await k('Meta+j');await sleep(200);ok(await p.evaluate(()=>insTab==='ai'&&!inspHidden()),'Cmd+J opens chat');
// 2. real tool calls change the map, one undo step
const u0=await ucount();const t0=await tree();
await next({calls:[{name:'apply_operations',input:{operations:[{op:'set_where',where:{depth:1},set:{fill:'#1a7fe0'}},{op:'add_topic',parent_id:ids[0],title:'Risks'}]}}],text:'Made every main topic blue and added Risks.'});
await p.click('#askin');await p.keyboard.type('make every main topic blue and add Risks under the first');await k('Enter');await waitIdle();
let pr=await p.evaluate(()=>window.__prompts[0]||'');
ok(/Main Topic 1|分支主题 1/.test(pr)&&/Selected: .*(Main Topic 1|分支主题 1)/.test(pr),'prompt carries map outline and selection');
let t1=await tree();ok(t1.includes('Risks')&&(t1.match(/\{#1a7fe0\}/g)||[]).length===4,'chat changed the map: '+t1);
ok(await ucount()===u0+1,'one undo step for the chat request ('+(await ucount()-u0)+')');
let pt=await panelText();ok(/added|changed|recolou?r|edited|fill/i.test(pt),'panel shows a verified change summary');
await k('Escape');await p.mouse.click(m1.x+300,m1.y+250);await sleep(100);await k('Meta+z');await sleep(150);
ok(await tree()===t0,'single Cmd+Z reverts the whole AI change');
await k('Meta+Shift+z');await sleep(150);ok((await tree()).includes('Risks'),'redo re-applies it');
// 3. fake done
await p.click('#askin');await next({text:'Done! I renamed every topic to French.'});await p.keyboard.type('translate to French');await k('Enter');await waitIdle();
pt=await panelText();ok(/nothing (on the map )?changed|no change|didn.t change|没有改动|没有变化|没有任何修改|没有任何改动/i.test(pt),'fake "done" is contradicted: '+pt.slice(-300).replace(/\n/g,' / '));
// 4. failing tool (bad id) -> honest
await next({calls:[{name:'apply_operations',input:{operations:[{op:'update_topics',ids:['nope'],set:{title:'X'}}]}}],text:'Renamed it.'});
await p.click('#askin');await p.keyboard.type('rename topic nope');await k('Enter');await waitIdle();
pt=await panelText();ok(/No changes|could not|没有/i.test(pt.slice(-400)),'failing tool reported honestly: '+pt.slice(-200).replace(/\n/g,' / '));
// 5. error codes
for(const code of ['rate_limited','network','upstream_error']){await next({error:code});await p.click('#askin');await p.keyboard.type('hi '+code);await k('Enter');await waitIdle();pt=await panelText();ok(!/undefined|\[object/.test(pt)&&/try again|busy|limit|wrong|稍后|重试/i.test(pt.slice(-300)),code+' message: '+pt.slice(-120).replace(/\n/g,' / '))}
// truncated
await next({calls:[{name:'apply_operations',input:{operations:[{op:'add_topic',parent_id:'root',title:'Partial'}]}}],text:'Adding',truncated:true});
await p.click('#askin');await p.keyboard.type('add more');await k('Enter');await waitIdle();pt=await panelText();ok(/cut short|截断/.test(pt),'truncated noted');ok((await tree()).includes('Partial'),'truncated keeps applied part');
// Stop during slow answer
await next({delay:4000,text:'late'});await p.click('#askin');await p.keyboard.type('slow one');await k('Enter');await sleep(400);
ok(await p.evaluate(()=>!document.getElementById('askstop').hidden),'Stop visible while busy');
// double send while busy
await p.keyboard.type('second');await k('Enter');await sleep(100);ok(await p.evaluate(()=>window.__prompts.length)===1,'no double send while busy');
await p.click('#askstop');await sleep(300);pt=await panelText();ok(/Stopped|已停止/.test(pt)&&await p.evaluate(()=>!AI.busy),'Stop cancels');
// IME in chat input: Enter during composition must not send
await p.click('#askin');await p.evaluate(()=>{document.getElementById('askin').value=''});await next({text:'ok'});
const c=await ime(p,'你好','nihao');await p.evaluate(()=>{const ev=new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true});document.getElementById('askin').dispatchEvent(ev)});await sleep(200);
ok(await p.evaluate(()=>window.__prompts.length)===0,'IME Enter does not send in chat');await c.send('Input.insertText',{text:'你好'});await sleep(100);
await p.evaluate(()=>{document.getElementById('askin').value=''});
// 6. Command bar Shift+Cmd+K
await p.mouse.click(m1.x+300,m1.y+250);await sleep(100);
await k('Meta+Shift+k');ok(await p.evaluate(()=>!document.getElementById('pal').hidden),'Shift+Cmd+K opens command bar');
await p.keyboard.type('zen');await sleep(150);const palItems=await p.evaluate(()=>document.getElementById('pal').innerText);ok(/ZEN/i.test(palItems),'command bar finds built command');
await p.keyboard.press('Meta+a');await p.keyboard.type('sort main topics by title descending');
const before=await tree();
await next({calls:[{name:'apply_operations',input:{operations:[{op:'sort_children',id:'root',by:'title',descending:true}]}}],text:'Sorted.'});
await k('Enter');await sleep(200);const pi=await p.evaluate(()=>[...document.querySelectorAll('#pal button, #pal .pi')].filter(e=>e.offsetParent).map(e=>e.textContent.trim()).slice(0,5));
await waitIdle();await sleep(300);
const after=await tree();ok(after!==before,'command bar long-tail request changed map ('+JSON.stringify(pi)+')');
const chip=await chipText();ok(/moved|reorder|sorted|changed|移动|排序/i.test(chip),'command bar chip shows verified diff: '+chip);
// IME in command bar
await k('Meta+Shift+k');await sleep(100);await next({text:'x'});const c2=await ime(p,'排序','paixu');await p.evaluate(()=>{const ev=new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true});document.getElementById('palq').dispatchEvent(ev)});await sleep(200);
ok(await p.evaluate(()=>window.__prompts.length===0&&!document.getElementById('pal').hidden),'IME Enter in command bar does not submit');await c2.send('Input.insertText',{text:'排序'});await k('Escape');await sleep(100);
// 7. Ghost Grow Ideas from floating toolbar
const m2=await topicBox(p,ids[1]);{const bb=await topicBox(p,ids[1]);await p.mouse.click(bb.x,bb.y);}await sleep(200);
await next({json:{ideas:['Alpha idea','Beta idea','Gamma idea']},chunks:['["Alpha idea",','"Beta idea",','"Gamma idea"]'],text:'["Alpha idea","Beta idea","Gamma idea"]',calls:null});
const u1=await ucount();
await p.click('#ftgrow');await sleep(200);
const aimenu=await p.evaluate(()=>document.getElementById('aimenu').hidden?document.getElementById('menu').innerText:document.getElementById('aimenu').innerText);
ok(/Auto|自动/.test(aimenu),'Grow Ideas ▾ shows Auto / On Demand: '+aimenu.replace(/\n/g,' / ').slice(0,120));
const autoBtn=p.locator('#aimenu button, #menu button',{hasText:/^Auto$|^自动$/}).first();await autoBtn.click();
await sleep(1500);await waitIdle(8000);
const gh=await p.evaluate(()=>window.GH?{n:(GH.items||GH.list||GH.ghosts||[]).length,keys:Object.keys(GH)}:null);
ok(!!gh,'ghost suggestions shown: '+JSON.stringify(gh));
{const tr=await tree();if(!tr.includes('~Alpha idea'))console.log('TREE',tr.slice(0,400));ok(tr.includes('~Alpha idea'),'ghosts shown as ghost topics before keep')}
await k('Enter');await sleep(300);
let tg=await tree();ok(tg.includes('Alpha idea')&&tg.includes('Gamma idea'),'Enter keeps all ghosts: '+tg.slice(0,200));
ok(await ucount()===u1+1,'keep = one undo step ('+(await ucount()-u1)+')');
await k('Meta+z');await sleep(200);ok(!(await tree()).includes('Alpha idea'),'undo removes kept ideas');
// discard path + failure
{const bb=await topicBox(p,ids[1]);await p.mouse.click(bb.x,bb.y);}await sleep(100);
await next({error:'rate_limited'});await p.click('#ftgrow');await sleep(150);await p.locator('#aimenu button, #menu button',{hasText:/^Auto$|^自动$/}).first().click();await sleep(800);await waitIdle();
const ghbar=await p.evaluate(()=>document.getElementById('ghbar').innerText+' | toast:'+(document.getElementById('toast').hidden?'':document.getElementById('toast').innerText));
ok(/busy|limit|try again|稍后|重试/i.test(ghbar),'Grow Ideas rate_limited honest: '+ghbar.replace(/\n/g,' / '));
await k('Escape');await sleep(100);
// On Demand with hint (+IME)
{const bb=await topicBox(p,ids[1]);await p.mouse.click(bb.x,bb.y);}await sleep(100);await p.click('#ftgrow');await sleep(150);
await p.locator('#aimenu button, #menu button',{hasText:/On Demand|输入提示/}).first().click();await sleep(200);
const ae=await p.evaluate(()=>document.activeElement?.id||document.activeElement?.tagName);ok(/INPUT|TEXTAREA|ghin|aimin|aist/.test(ae),'On Demand opens a hint box ('+ae+')');
await next({chunks:['["Delta"]'],text:'["Delta"]'});
const c3=await ime(p,'预算','yusuan');await p.evaluate(()=>{const ev=new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true});document.activeElement.dispatchEvent(ev)});await sleep(200);
ok(await p.evaluate(()=>window.__prompts.length)===0,'IME Enter in On Demand hint does not submit');await c3.send('Input.insertText',{text:'预算'});await sleep(100);
await k('Enter');await sleep(1200);await waitIdle();
ok(await p.evaluate(()=>window.__prompts.some(x=>x.includes('预算'))),'On Demand hint sent');
await k('Escape');await sleep(200);ok(!(await tree()).includes('Delta'),'Esc discards ghosts');
// double click on Auto
{const bb=await topicBox(p,ids[1]);await p.mouse.click(bb.x,bb.y);}await sleep(100);await next({chunks:['["One"]'],text:'["One"]',step:300});await p.click('#ftgrow');await sleep(150);
const ab=p.locator('#aimenu button, #menu button',{hasText:/^Auto$|^自动$/}).first();await ab.dblclick().catch(()=>{});await sleep(1500);await waitIdle();
ok(await p.evaluate(()=>window.__prompts.length)<=1,'double-click on Auto sends once ('+(await p.evaluate(()=>window.__prompts.length))+')');await k('Escape');
ok(errs.length===0,'errors: '+errs.join(' | '));
await p.screenshot({path:`../q2_${loc}.png`});
await p.context().close();await b.close();done('q2 '+loc);
