import {launch,open,ok,done,S,ime,topicBox,sleep} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'keys'});await p.evaluate(()=>{store.set('ftb',false);store.set('addbtn',false)}); // Settings › Editor: floating toolbar off, so topic clicks are not covered (toolbar tested in t7)
const M=k=>p.keyboard.press(k);const st=()=>p.evaluate(()=>({sel:selId&&BY.get(selId)?.text,n:countAll(M),editing:!!editing,ed:editor.value,selN:sel.size}));
const click=async t=>{const g=await topicBox(p,t);await p.mouse.click(g.x,g.y);await sleep(60);return g};
// new blank map through the File menu (mouse)
await p.click('#menubar [data-m="File"]');await p.click('#menu button:has-text("New Blank Map")');await sleep(300);
let s=await st();ok(s.editing&&s.n===5&&await p.evaluate(()=>M.root.children.map(c=>c.text).join()==='Main Topic 1,Main Topic 2,Main Topic 3,Main Topic 4'&&M.layout==='map'&&M.rainbow!==false),'File > Quick New: Central Topic + Main Topic 1-4, central topic in edit');
await M('Escape');await p.evaluate(async()=>{const m=await createMap();setSel(m.root.id);startEdit(m.root.id)});await sleep(200);s=await st();ok(s.editing&&s.n===1,'blank map with the central topic in edit');
await p.keyboard.type('Plan');await M('Enter');s=await st();ok(s.sel==='Plan'&&!s.editing,'typed central topic');
await M('Tab');await p.keyboard.type('Alpha');await M('Enter');s=await st();ok(s.sel==='Alpha'&&s.n===2,'Tab adds subtopic');
await M('Enter');await p.keyboard.type('Beta');await M('Enter');s=await st();ok(s.sel==='Beta'&&s.n===3,'Enter adds topic after');
await M('Shift+Enter');await p.keyboard.type('Before');await M('Enter');
let order=await p.evaluate(()=>M.root.children.map(c=>c.text).join(','));ok(order==='Alpha,Before,Beta','Shift+Enter adds topic before: '+order);
await M('Meta+Enter');await p.keyboard.type('Parent');await M('Enter');
ok(await p.evaluate(()=>{const n=M.root.children[1];return n.text==='Parent'&&n.children[0].text==='Before'}),'Cmd+Enter inserts parent');
// Space edits, typing replaces
await click('Alpha');await M('Space');s=await st();ok(s.editing&&s.ed==='Alpha','Space edits');await M('Escape');
await p.keyboard.type('Zed');s=await st();ok(s.editing&&s.ed==='Zed','typing on a selected topic replaces its text');await M('Enter');
ok((await st()).sel==='Zed','typed replacement kept');await M('Meta+z');ok(await p.evaluate(()=>M.root.children[0].text==='Alpha'),'undo typing');await M('Meta+Shift+z');ok(await p.evaluate(()=>M.root.children[0].text==='Zed'),'redo');
// F2
await M('F2');ok((await st()).editing,'F2 edits');await M('Escape');
// IME on selected topic: Enter during composition must not finish or add
await click('Beta');let c=await ime(p,'你好');await sleep(50);
await p.keyboard.press('Enter'); // while composing (keyCode 229 path is simulated by CDP as plain; then insert)
await c.send('Input.insertText',{text:'你好'});await sleep(80);s=await st();
ok(s.editing&&s.ed.includes('你好'),'IME text lands in the selected topic: '+JSON.stringify(s));
await M('Enter');s=await st();ok(!s.editing&&/你好/.test(s.sel||''),'Enter after composition commits: '+s.sel);
const nBefore=(await st()).n;
// double-click edit + IME
let g=await topicBox(p,(await st()).sel);await p.mouse.dblclick(g.x,g.y);await sleep(80);s=await st();ok(s.editing,'double-click edits');
await p.keyboard.press('End');c=await ime(p,'世界','shijie');await c.send('Input.insertText',{text:'世界'});await sleep(60);await M('Enter');s=await st();ok(/世界/.test(s.sel||'')&&s.n===nBefore,'IME in double-click edit: '+s.sel);
// collapse / expand
await click('Parent');await M('Meta+/');ok(await p.evaluate(()=>!!BY.get(selId).collapsed),'Cmd+/ folds');await M('Meta+/');ok(await p.evaluate(()=>!BY.get(selId).collapsed),'Cmd+/ unfolds');
// move
await click('Zed');await M('Alt+ArrowDown');order=await p.evaluate(()=>M.root.children.map(c=>c.text).join(','));ok(order.startsWith('Parent,Zed'),'Alt+Down moves: '+order);
// duplicate, priority, delete single, delete
await M('Meta+d');ok(await p.evaluate(()=>M.root.children.filter(c=>c.text==='Zed').length===2),'Cmd+D duplicates');await M('Backspace');ok(await p.evaluate(()=>M.root.children.filter(c=>c.text==='Zed').length===1),'Delete removes');
await click('Zed');await M('Meta+1');ok(await p.evaluate(()=>BY.get(selId).markers?.includes('priority-1')),'Cmd+1 priority');await M('Meta+3');ok(await p.evaluate(()=>BY.get(selId).markers?.join()==='priority-3'),'Cmd+3 replaces priority');
await click('Parent');await M('Meta+Backspace');ok(await p.evaluate(()=>M.root.children.some(c=>c.text==='Before')&&!M.root.children.some(c=>c.text==='Parent')),'Cmd+Backspace deletes single topic, keeps children');
await M('Meta+z');ok(await p.evaluate(()=>M.root.children.some(c=>c.text==='Parent')),'undo delete single');
// relationship
await click('Zed');await M('Meta+Shift+r');g=await topicBox(p,'Parent');await p.mouse.click(g.x,g.y);await sleep(80);await p.keyboard.type('rel');await M('Enter');
ok(await p.evaluate(()=>M.rels.length===1&&M.rels[0].label==='rel'),'Cmd+Shift+R relationship with label');
// boundary, summary
await click('Zed');await M('Meta+Shift+b');await sleep(60);ok(await p.evaluate(()=>M.root.bounds?.length===1),'Cmd+Shift+B boundary');await M('Escape');
await click('Zed');await M('Meta+]');await sleep(60);await p.keyboard.type('Sum');await M('Enter');ok(await p.evaluate(()=>M.root.sums?.[0]?.text==='Sum'),'Cmd+] summary');
// note / label / link popovers
await click('Zed');await M('Meta+Shift+n');await sleep(80);ok(await p.evaluate(()=>!npop.hidden&&document.activeElement.id==='fnote'),'Cmd+Shift+N opens the note');
await p.keyboard.type('A note');c=await ime(p,'备注','beizhu');await p.keyboard.press('Enter');await c.send('Input.insertText',{text:'备注'});await sleep(50);await M('Escape');
ok(await p.evaluate(()=>[...BY.values()].find(n=>n.text==='Zed').note==='A note备注'||/A note\n?备注/.test([...BY.values()].find(n=>n.text==='Zed').note)),'note saved with IME: '+await p.evaluate(()=>JSON.stringify([...BY.values()].find(n=>n.text==='Zed').note)));
await click('Zed');await M('Meta+Shift+l');await sleep(60);await p.keyboard.type('Q3, Design');await M('Enter');ok(await p.evaluate(()=>BY.get(selId).labels?.join('|')==='Q3|Design'),'Cmd+Shift+L label');
await M('Meta+k');await sleep(60);await p.keyboard.type('example.com');await M('Enter');ok(await p.evaluate(()=>BY.get(selId).link==='example.com'),'Cmd+Shift+K link');
// zoom, central, branch only, zen
await M('Meta+0');ok(await p.evaluate(()=>Math.abs(V.k-1)<.001),'Cmd+0 actual size');await M('Meta+=');ok(await p.evaluate(()=>V.k>1.1),'Cmd+= zooms in');await M('Meta+-');
await M('Meta+r');ok((await st()).sel==='Plan','Cmd+R central topic');
await click('Parent');await M('Meta+;');ok(await p.evaluate(()=>focusId===selId),'Cmd+; show branch only');await M('Meta+;');ok(await p.evaluate(()=>!focusId),'Cmd+; again shows all');
await M('Meta+Alt+f');ok(await p.evaluate(()=>document.body.classList.contains('zen')&&getComputedStyle(bar).display==='none'),'ZEN mode hides chrome');await p.click('#zenx');ok(await p.evaluate(()=>!document.body.classList.contains('zen')),'Exit ZEN button');
// fold all sub-branches
await click('Plan');await M('Meta+Alt+/');ok(await p.evaluate(()=>M.root.children.some(c=>c.collapsed)),'Alt+Cmd+/ folds sub-branches');await M('Meta+Alt+/');ok(await p.evaluate(()=>!M.root.children.some(c=>c.collapsed)),'again unfolds');
// arrows
await click('Plan');await M('ArrowRight');ok((await st()).sel!=='Plan','arrow navigation');
// select all, copy style
await M('Meta+a');ok((await st()).selN>=4,'Cmd+A');
// drag: reparent Zed onto Parent
await M('Escape');g=await topicBox(p,'Zed');const t2=await topicBox(p,'Parent');await p.mouse.move(g.x,g.y);await p.mouse.down();await p.mouse.move(g.x+10,g.y+10,{steps:3});await p.mouse.move(t2.x,t2.y,{steps:8});await sleep(50);
ok(await p.evaluate(()=>ov.innerHTML.includes('rect')),'drop indicator shown while dragging');await p.mouse.up();await sleep(80);
ok(await p.evaluate(()=>P.get([...BY.values()].find(n=>n.text==='Zed').id).text==='Parent'),'drag reparents');
// drag reorder: Before above (top edge of) Zed inside Parent
const a=await topicBox(p,'Zed'),bb=await topicBox(p,'Before');await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(a.x+8,a.y-8,{steps:3});await p.mouse.move(bb.x,bb.y-bb.h/2+2,{steps:8});await p.mouse.up();await sleep(80);
order=await p.evaluate(()=>[...BY.values()].find(n=>n.text==='Parent').children.map(c=>c.text).join(','));ok(order==='Zed,Before','drag reorder: '+order);
// floating topic by double-click on blank canvas
await p.mouse.dblclick(200,640);await sleep(80);await p.keyboard.type('Float');await M('Enter');ok(await p.evaluate(()=>M.floats.some(f=>f.text==='Float')),'double-click canvas adds floating topic');
// toolbar buttons with the mouse
await click('Parent');await p.click('#addh');await p.keyboard.type('TB sub');await M('Enter');ok((await st()).sel==='TB sub','+ handle Subtopic');
await p.click('#menubar [data-m="Insert"]');await p.click('#menu button:has-text("Topic After")');await p.keyboard.type('TB topic');await M('Enter');ok((await st()).sel==='TB topic','Insert › Topic (After)');
await p.click('#bBound');await sleep(50);ok(await p.evaluate(()=>!!selObj&&selObj.t==='bound'),'toolbar Boundary');await M('Escape');
await click('TB topic');await p.click('#bSum');await sleep(50);await M('Enter');ok(await p.evaluate(()=>[...BY.values()].find(n=>n.text==='Parent').sums?.length===1),'toolbar Summary');
await click('TB topic');await p.click('#bMark');await sleep(80);await p.click('[data-mk="flag-red"]');ok(await p.evaluate(()=>BY.get(selId).markers?.includes('flag-red')),'Marker panel adds flag');
await p.click('#mktabs [data-v="sticker"]');await p.click('#femo button >> nth=0');ok(await p.evaluate(()=>BY.get(selId).markers?.some(m=>m.startsWith('emoji:'))),'Sticker tab adds emoji icon');
await p.click('#bIns');await p.click('#menu button:has-text("To-Do")');ok(await p.evaluate(()=>BY.get(selId).markers?.includes('task-start')),'Insert > To-Do');
await p.click('#bUndo');ok(await p.evaluate(()=>!BY.get(selId).markers?.includes('task-start')),'toolbar Undo');await p.click('#bRedo');ok(await p.evaluate(()=>BY.get(selId).markers?.includes('task-start')),'toolbar Redo');
// Format panel
await p.click('#bInsp');await sleep(60);await click('TB topic');await p.click('#fqs [data-v="vi"]');ok(await p.evaluate(()=>BY.get(selId).fill==='#feff00'&&BY.get(selId).bold===true),'Quick Style Very Important');
await p.click('#fqs [data-v=""]');ok(await p.evaluate(()=>!BY.get(selId).fill),'Quick Style Default');
await p.click('#fs');ok(await p.evaluate(()=>BY.get(selId).strike===true),'Strikethrough');await p.click('#fshape [data-v="pill"]');ok(await p.evaluate(()=>BY.get(selId).shape==='pill'),'Shape');
await p.click('.itabs [data-t="map"]');await p.click('#skcard');await p.click('[data-lay="right"]');ok(await p.evaluate(()=>M.layout==='right'),'Skeleton: Logic');await p.click('.csvars [data-th="midnight"]');ok(await p.evaluate(()=>M.theme==='midnight'),'Color Theme variant');await p.click('#csbtn');await p.click('#cspop [data-ct="classic"]');await p.click('#cspop [data-pal="Navy"]');ok(await p.evaluate(()=>M.pal&&M.pal[0]==='#1d3557'&&M.theme==='midnight'),'Color Theme: Classic › Navy palette keeps the variant');
await p.click('#mbg .sw >> nth=7');ok(await p.evaluate(()=>M.bg==='#14161c'),'Background Color');await p.screenshot({path:`${S}/shots/darkbg.png`});
await p.click('.itabs [data-t="pitch"]');ok(await p.evaluate(()=>!!document.getElementById('ppgo')),'Pitch tab');
// status bar: outliner toggle, sheets
await p.click('#bView');ok(await p.evaluate(()=>view==='outline'&&bView.textContent==='Mindmap'),'Outliner switch');await p.screenshot({path:`${S}/shots/outliner.png`});await p.click('#bView');ok(await p.evaluate(()=>view==='map'),'back to Mind Map');
await p.click('#shadd');await sleep(200);await p.keyboard.type('Second');await M('Enter');ok(await p.evaluate(()=>groupMaps(M.src.group).length===2&&M.root.text==='Second'),'+ adds a sheet');
ok(await p.evaluate(()=>document.querySelectorAll('#sheets .st').length===2),'two sheet tabs');
await p.dblclick('#sheets .st.on');await p.keyboard.type('Ideas');await M('Enter');ok(await p.evaluate(()=>M.sheet==='Ideas'),'rename sheet by double-click');
await p.click('#sheets .st >> nth=0');await sleep(150);ok(await p.evaluate(()=>M.root.text==='Plan'),'switch sheet');
// pitch slides
await p.click('#bPresent');await sleep(300);ok(await p.evaluate(()=>!!presenting&&!present.hidden&&!prcard.hidden),'Pitch opens on the map with the pill and preview card (Xmind)');await p.click('#pExpand');await sleep(300);ok(await p.evaluate(()=>!pitch.hidden&&pslide.querySelector('h1')?.textContent==='Plan'),'Pitch cover slide');await p.screenshot({path:`${S}/shots/pitch1.png`});
await M('ArrowRight');await sleep(80);ok(await p.evaluate(()=>!!pslide.querySelector('h2')),'Pitch next slide');await p.screenshot({path:`${S}/shots/pitch2.png`});await M('Shift+ArrowLeft');ok(await p.evaluate(()=>pitching.i===0),'Shift+Left back to parent');await M('q');ok(await p.evaluate(()=>pitch.hidden),'Q exits pitch');
// find & replace
await M('Meta+f');await p.keyboard.type('Zed');await p.click('#findr');await p.fill('#replq','Zeta');await p.click('#replall');ok(await p.evaluate(()=>[...BY.values()].some(n=>n.text==='Zeta')),'Find & Replace all');await M('Escape');
// reload persistence
await sleep(700);await p.reload();await sleep(900);ok(await p.evaluate(()=>maps.some(m=>m.root.text==='Plan'&&JSON.stringify(m.root).includes('Zeta'))),'persisted after reload');
console.log('errors',errs);ok(!errs.length,'no page errors');
await b.close();done('keys');
