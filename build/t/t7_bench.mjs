// Benchmark pass: launch -> Home grid -> template -> editor -> back Home with thumbnail; Create with AI;
// ghost topics; command bar long tail; language switch; Windows Ctrl; native menu; split-rule gaps.
import {launch,open,ok,done,S,ime,topicBox,sleep} from './h.mjs';
const b=await launch();
const MOD=process.env.WIN?'Control':'Meta';
const ev=(p,f,a)=>p.evaluate(f,a);
const byText=(p,t)=>p.evaluate(t=>[...BY.values()].find(n=>n.text===t)?.id,t);

// ---------- 1. launch -> Home -> template -> editor -> back Home ----------
{const {p,errs}=await open(b,{name:'b1',keepHome:true});
 const st=await ev(p,()=>({home:!home.hidden,tabs:tabbar.hidden,nav:[...document.querySelectorAll('.hnav > button,.hnav > div:not(#inst)')].map(e=>e.id||e.dataset.h),title:htitle.textContent,tiles:[...document.querySelectorAll('#maplist .tile')].map(t=>t.querySelector('.tn').textContent)}));
 ok(st.home&&st.tabs,'launches on Home, no tab bar');
 ok(JSON.stringify(st.nav)===JSON.stringify(['hprof','hgen','recents','bImport','hset']),'sidebar order: profile, Create with AI, Recents, Open Local File, Settings: '+st.nav);
 ok(st.tiles[0]==='New Map'&&st.tiles.length===4&&st.tiles.includes('Welcome')&&st.tiles.includes('Weekend Trip Plan')&&st.tiles.includes('Product Launch'),'grid: New Map tile first + 3 first-run samples: '+st.tiles);
 await p.waitForFunction(()=>document.querySelectorAll('#maplist .tile .th img').length===3,null,{timeout:8000}).catch(()=>{});
 ok(await ev(p,()=>[...document.querySelectorAll('#maplist .tile .th img')].every(i=>i.naturalWidth>0||i.src.startsWith('data:image/svg+xml'))&&document.querySelectorAll('#maplist .tile .th img').length===3),'real thumbnails rendered for every map');
 ok(await ev(p,async()=>{await new Promise(r=>setTimeout(r,300));const t=await DB.get("thumb:"+maps[0].id);return !!t&&t.url.startsWith('data:image/svg+xml')}),'thumbnail stored in IndexedDB');
 ok(await ev(p,()=>hpname.textContent==='Local profile'&&hpav.textContent==='L'),'account slot is a local profile (no sign-in)');
 // search
 await p.click('#hsbtn');await p.fill('#mapq','trip');await sleep(60);ok(await ev(p,()=>[...document.querySelectorAll('#maplist .tile .tn')].map(t=>t.textContent).join()==='Weekend Trip Plan'),'search filters the grid');await p.keyboard.press('Escape');await sleep(50);ok(await ev(p,()=>mapq.hidden&&document.querySelectorAll('#maplist .tile').length===4),'Esc clears search');
 // right-click tile
 await p.click('#maplist [data-mid]:has-text("Product Launch")',{button:'right'});const items=await ev(p,()=>[...document.querySelectorAll('#menu button')].map(b=>b.textContent));ok(['Open','Rename','Duplicate','File Cache…'].every(x=>items.some(i=>i.startsWith(x)))&&items.some(i=>/Delete/.test(i)),'tile menu: '+items.join('|'));
 await p.click('#menu button:has-text("Rename")');await sleep(50);await p.keyboard.press(MOD+'+a');await p.keyboard.type('Launch Plan');await p.keyboard.press('Enter');await sleep(80);ok(await ev(p,()=>maps.some(m=>m.title==='Launch Plan')&&[...document.querySelectorAll('#maplist .tn')].some(t=>t.textContent==='Launch Plan')),'rename from the tile');
 await p.click('#maplist [data-mid]:has-text("Launch Plan")',{button:'right'});await p.click('#menu button:has-text("Duplicate")');await sleep(150);ok(await ev(p,()=>maps.filter(m=>/Launch Plan/.test(m.title)).length===2),'duplicate from the tile');
 await ev(p,()=>toggleHome(true));await p.click('#maplist [data-mid]:has-text("Launch Plan copy")',{button:'right'});await p.click('#menu button.danger');await sleep(100);ok(await ev(p,()=>!maps.some(m=>m.title==='Launch Plan copy')),'delete from the tile (with Undo toast)');await ev(p,()=>toggleHome(true));
 // Xmind has no separate tab strip by default; View › Show Tab Bar turns it on
 await ev(p,()=>openFromHome(maps[0].id));await sleep(80);ok(await ev(p,()=>tabbar.hidden),'editor: no tab strip by default (as in Xmind)');await p.click('#menubar [data-m="View"]');await p.click('#menu button:has-text("Show Tab Bar")');await sleep(60);ok(await ev(p,()=>!tabbar.hidden&&store.get('tabbar')===true),'View › Show Tab Bar turns it on');await ev(p,()=>{TABS=[];toggleHome(true)});
 // New Map -> Choose a Template
 await p.click('#tnew');await sleep(150);const ts=await ev(p,()=>({open:!tpls.hidden,secs:[...document.querySelectorAll('#tplbody .tsh h3')].map(h=>h.textContent),create:tplcreate.disabled,basic:[...document.querySelectorAll('#tplbody .tsec')][0].querySelectorAll('.ttile .tn').length}));
 ok(ts.open&&ts.secs.join()==='Basic,Knowledge Management,Meetings and Planning,Learning and Education,Project Management,Entertainment and Life,Analysis and Decision,Creativity'&&ts.create&&ts.basic===4,'template sheet: sections and Create disabled until a pick: '+ts.secs);
 await sleep(800);ok(await ev(p,()=>document.querySelectorAll('#tplbody .ttile img').length>=8),'template thumbnails are real renders');
 await p.click('#tplfbtn');await p.click('#tplfilt [data-f="knowledge"]');ok(await ev(p,()=>[...document.querySelectorAll('#tplbody .tsh h3')].map(h=>h.textContent).join()==='Knowledge Management'),'All ▾ filter');await p.click('#tplfbtn');await p.click('#tplfilt [data-f="all"]');
 await p.click('#tplbody .ttile:has-text("Logic Chart")');ok(await ev(p,()=>!tplcreate.disabled),'picking enables Create');await p.click('#tplcreate');await sleep(250);
 const e1=await ev(p,()=>({home:!home.hidden,layout:M.layout,kids:M.root.children.map(c=>c.text).join(),tabs:!tabbar.hidden,tabn:document.querySelectorAll('#tabs .tab').length}));
 ok(!e1.home&&e1.layout==='right'&&e1.kids==='Main Topic 1,Main Topic 2,Main Topic 3,Main Topic 4','Create opens the editor with the template: '+JSON.stringify(e1));ok(e1.tabs&&e1.tabn===1,'editor shows the tab bar with one tab');
 // edit with real keys, then back Home
 await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press('Space');await p.keyboard.press(MOD+'+a');await p.keyboard.type('Ideas');await p.keyboard.press('Enter');await p.keyboard.press('Tab');await p.keyboard.type('First');await p.keyboard.press('Enter');
 const newId=await ev(p,()=>M.id);await sleep(600);
 await p.click('#tbhome');await sleep(150);ok(await ev(p,()=>!home.hidden&&!tabbar.hidden&&document.querySelector('#tabs .tab.home.on')),'Home button shows Home inside the tab bar');
 const first=await ev(p,()=>document.querySelector('#maplist .tile[data-mid]').dataset.mid);ok(first===newId,'the new map is first in Recents');
 await p.waitForFunction(id=>!!document.querySelector(`#maplist [data-mid="${id}"] .th img`),newId,{timeout:6000}).catch(()=>{});
 ok(await ev(p,id=>{const i=document.querySelector(`#maplist [data-mid="${id}"] .th img`);return !!i&&decodeURIComponent(i.src).includes('Ideas')&&decodeURIComponent(i.src).includes('First')},newId),'its thumbnail shows the edited map');
 // tabs: open a second map, switch, close
 await p.click('#maplist [data-mid]:has-text("Welcome")');await sleep(150);ok(await ev(p,()=>document.querySelectorAll('#tabs .tab').length===2&&document.querySelector('#tabs .tab.on').textContent.includes('Welcome')),'second map gets its own tab');
 await p.click(`#tabs [data-tt="${newId}"]`);await sleep(100);ok(await ev(p,id=>M.id===id,newId),'clicking a tab switches maps');
 await p.click(`#tabs [data-tx="${newId}"]`);await sleep(100);ok(await ev(p,()=>document.querySelectorAll('#tabs .tab').length===1&&M.root.text.includes('Central')),'closing a tab opens the next one');
 await p.click('#tbnew');await sleep(80);ok(await ev(p,()=>!home.hidden),'New Tab shows Home');
 await ev(p,()=>{const t=TABS[0];closeTab(t)});await sleep(80);ok(await ev(p,()=>!home.hidden&&tabbar.hidden),'closing the last tab returns to the full Home window');
 // File menu: Quick New / New…
 await ev(p,()=>openFromHome(maps[0].id));await p.click('#menubar [data-m="File"]');const fm=await ev(p,()=>[...document.querySelectorAll('#menu button span:first-child')].map(s=>s.textContent));
 ok(['New Blank Map','New…','New Tab','Open Home','Open Local File…','Save','Save As…','File Cache…','Set File Password…','Import','Export','Share','Print…','Close Window'].every((x,i,a)=>fm.indexOf(x)>=0&&(i===0||fm.indexOf(x)>fm.indexOf(a[i-1]))),'File menu follows Xmind order: '+fm.join('|'));await p.keyboard.press('Escape');
 const mb=await ev(p,()=>[...document.querySelectorAll('#menubar .mb')].map(b=>b.textContent));ok(mb.join()==='Xmind AI Alt,File,Edit,Insert,Tools,View,Window,Help','menu bar: '+mb);
 // settings: profile
 await ev(p,()=>toggleHome(true));await p.click('#hprof');await p.fill('#setname','Ada');await sleep(50);ok(await ev(p,()=>hpname.textContent==='Ada'&&hpav.textContent==='A'),'profile name from Settings');await ev(p,()=>closeSheet());
 // Quick Entry
 await ev(p,()=>showQuickEntry());await p.fill('#qein','Trip\n\tFood\n\t\tNoodles\n\tHotel');await p.click('#qego');await sleep(200);ok(await ev(p,()=>M.root.text==='Trip'&&countAll(M)===4&&M.root.children[0].children[0].text==='Noodles'),'Quick Entry makes a map from an outline');
 console.log('b1 errs',errs);ok(!errs.length,'no page errors (home/template/tabs)');await p.context().close()}

// ---------- 2. Create with AI ----------
{const {p,errs}=await open(b,{name:'b2',keepHome:true});
 const n0=await ev(p,()=>maps.length);
 await p.click('#hgen');await sleep(80);ok(await ev(p,()=>!gendlg.hidden&&document.activeElement===genin),'Create with AI opens a prompt, no sign-in');
 await p.fill('#genin','Plan a garden');await ev(p,()=>{window.__next={chunks:["Garden plan\n- Beds\n","  - Tomatoes\n  - Herbs\n- Water","ing\n  - Drip line\n- Tools\n"],step:250}});
 await p.click('#gengo');await sleep(420);const mid=await ev(p,()=>({gen:!!GEN,n:countAll(M),bar:!genbar.hidden,home:!home.hidden}));ok(mid.gen&&mid.bar&&!mid.home&&mid.n>=2&&mid.n<7,'the map streams in while generating: '+JSON.stringify(mid));
 await p.waitForFunction(()=>!GEN,null,{timeout:6000});ok(await ev(p,()=>M.root.text==='Garden plan'&&countAll(M)===7&&M.root.children.map(c=>c.text).join()==='Beds,Watering,Tools'),'lands as a new map with every topic');
 ok(await ev(p,async n0=>maps.length===n0+1&&!!(await DB.get(M.id)),n0),'saved on this computer');ok(await ev(p,()=>/Garden plan/.test(window.__prompts.at(-1))===false&&/Plan a garden/.test(window.__prompts.at(-1))),'prompt carries the typed topic');
 // Stop mid-stream keeps what arrived
 await ev(p,()=>{toggleHome(true);openGen();genin.value="Stop me";window.__next={chunks:["Root\n- A\n","- B\n","- C\n","- D\n"],step:300}});await p.click('#gengo');await sleep(750);await p.keyboard.press('Escape');await p.waitForFunction(()=>!GEN,null,{timeout:4000});
 ok(await ev(p,()=>M.root.text==='Root'&&countAll(M)>=2&&countAll(M)<5),'Stop (Esc) keeps the topics generated so far');ok(await ev(p,()=>/Stopped/.test(toastt.textContent)),'says it stopped');
 // failure before anything: no map, dialog with message
 let n1=await ev(p,()=>maps.length);await ev(p,()=>{toggleHome(true);openGen();genin.value="fail";window.__next={error:"rate_limited"}});await p.click('#gengo');await p.waitForFunction(()=>!GEN);await sleep(80);
 ok(await ev(p,n1=>maps.length===n1&&!gendlg.hidden&&/busy|limit/.test(generr.textContent)&&!home.hidden,n1),'failure: no map, message in the dialog, retry possible');
 // truncated JSON -> lands what parsed, says cut short
 await ev(p,()=>{genin.value="json";window.__next={text:'{"title":"Coffee","children":[{"title":"Menu","children":[{"title":"Espresso"}]},{"title":"Perm',truncated:true}});await p.click('#gengo');await p.waitForFunction(()=>!GEN);await sleep(60);
 ok(await ev(p,()=>M.root.text==='Coffee'&&countAll(M)>=3&&/cut short/.test(toastt.textContent)),'truncated JSON: keeps what parsed, says cut short');
 // garbage -> wrong shape, no map
 n1=await ev(p,()=>maps.length);await ev(p,()=>{toggleHome(true);openGen();genin.value="garbage";window.__next={text:"{{{"}});await p.click('#gengo');await p.waitForFunction(()=>!GEN);await sleep(60);ok(await ev(p,n1=>maps.length===n1&&/wrong shape/.test(generr.textContent),n1),'malformed answer: no map, honest message');
 // empty prompt, IME Enter, file drop
 await ev(p,()=>{genin.value="";genFile=null});await p.click('#gengo');ok(await ev(p,()=>/Type a topic/.test(generr.textContent)),'empty prompt explained');
 await p.click('#genin');const c=await ime(p,'花园','huayuan');await ev(p,()=>{genin.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",metaKey:true,ctrlKey:true,keyCode:229,isComposing:true,bubbles:true}))});await sleep(80);ok(await ev(p,()=>!GEN),'Cmd+Enter during IME composition does not generate');await c.send('Input.insertText',{text:'花园'});
 await ev(p,()=>{const dt=new DataTransfer();dt.items.add(new File(["Notes about bees\nPollination"],"bees.txt",{type:"text/plain"}));gendlg.querySelector('.gbox').dispatchEvent(new DragEvent("drop",{dataTransfer:dt,bubbles:true}))});await sleep(150);ok(await ev(p,()=>!genfile.hidden&&/bees\.txt/.test(genfile.textContent)),'a dropped file becomes the source');
 await ev(p,()=>{window.__next={text:"Bees\n- Pollination"}});await p.click('#gengo');await p.waitForFunction(()=>!GEN);ok(await ev(p,()=>/Notes about bees/.test(window.__prompts.at(-1))&&M.root.text==='Bees'),'file text is sent and the map lands');
 // no Claude
 const o=await open(b,{name:'b2n',keepHome:true,stub:{noai:true}});await o.p.click('#hgen');ok(await o.p.evaluate(()=>!genai.hidden),'without Claude the dialog says so');await o.p.fill('#genin','x');await o.p.click('#gengo');ok(await o.p.evaluate(()=>/isn't available/.test(generr.textContent)&&!GEN),'and does not start');await o.p.context().close();
 console.log('b2 errs',errs);ok(!errs.length,'no page errors (generate)');await p.context().close()}

// ---------- 3. AI at the topic: ghost topics ----------
{const {p,errs}=await open(b,{name:'b3'});
 await ev(p,async()=>{const t=(s,k=[])=>N(s,k);await createMap(t("Trip",[t("Food",[t("Noodles")]),t("Hotel")]),{layout:"map"});toggleHome(false)});
 const food=await byText(p,'Food');await ev(p,id=>setSel(id),food);
 await sleep(60);ok(await ev(p,()=>!ftb.hidden&&!ftgrow.hidden&&!addh.hidden&&!addsib.hidden&&ftb.getBoundingClientRect().bottom<=document.querySelector('#svg .n.sel').getBoundingClientRect().top+2),'floating toolbar (Grow Ideas, Relationship, Marker, Image, Note, To-Do, Format Painter) above the topic, + buttons beside and below');
 await p.keyboard.press(MOD+'+j');await sleep(80);ok(await ev(p,()=>!inspHidden()&&insTab==="ai"&&document.activeElement.id==='askin'),'Cmd+J opens the AI chat beside the map');await p.keyboard.press('Escape');await p.keyboard.press(MOD+'+j');await sleep(50);ok(await ev(p,()=>inspHidden()||insTab!=="ai"),'Cmd+J closes it');
 await p.click('#bAI');ok(await ev(p,()=>!inspHidden()&&insTab==="ai"),'top-bar AI button opens the chat');await p.click('#bAI');await ev(p,id=>setSel(id),food);await sleep(50);
 await p.click('#ftgrow');const gm=await ev(p,()=>[...document.querySelectorAll('#menu > *')].map(b=>b.textContent.trim()));ok(gm.join('|').startsWith('Grow Ideas|Auto|On Demand…')&&gm.includes('AI Work Breakdown'),'Grow Ideas ▾: Auto / On Demand, AI Work Breakdown: Auto / On Demand: '+gm.join('|'));
 await p.click('#menu button:has-text("More AI")');await sleep(60);ok(await ev(p,()=>!aimenu.hidden&&document.activeElement.id==='aimin'),'More AI opens the topic AI menu');
 const acts=await ev(p,()=>[...aimenu.querySelectorAll('[data-ak]')].map(b=>b.textContent.trim()));ok(['Grow Ideas','AI Work Breakdown','Turn into To-Dos','Summarize Branch','Rephrase','Translate','Explain'].every(a=>acts.some(x=>x.startsWith(a))),'actions: '+acts.join('|'));await p.keyboard.press('Escape');
 const U0=await ev(p,()=>undoOf().u.length);
 await ev(p,()=>{window.__next={chunks:["- Street food\n  - Night market\n","- Cooking class\n","- Tea house\n"],step:200}});await p.click('#ftgrow');await p.click('#menu button:has-text("Auto") >> nth=0');await sleep(300);
 ok(await ev(p,()=>GH&&GH.busy&&!ghbar.hidden&&[...BY.values()].some(n=>n.ghost)&&!!document.querySelector('#svg .n.ghost')),'Grow Ideas › Auto: suggestions stream in as ghost topics on the canvas');
 await p.keyboard.press('Enter');ok(await ev(p,()=>!!GH),'Enter does nothing while still writing');
 await p.waitForFunction(()=>GH&&!GH.busy);const g1=await ev(p,()=>({n:ghostIds().length,saved:null}));ok(g1.n===4,'4 ghost topics (3 + 1 child)');
 ok(await ev(p,async()=>{await saveMap(M);const d=await DB.get(M.id);return !JSON.stringify(d).includes("Cooking class")}),'ghosts are never saved');
 ok(await ev(p,()=>/suggested/.test(ghbar.textContent)&&!!ghkeep&&!!ghdis&&!!ghretry),'bar: Keep All, Discard, Try Again');
 await p.keyboard.press('Enter');await sleep(60);ok(await ev(p,()=>!GH&&[...BY.values()].find(n=>n.text==="Food").children.map(c=>c.text).join()==="Noodles,Street food,Cooking class,Tea house"&&!document.querySelector('#svg .n.ghost')),'Enter keeps all');
 ok(await ev(p,u=>undoOf().u.length===u+1,U0),'keep all is one undo step');await p.keyboard.press(MOD+'+z');ok(await ev(p,()=>[...BY.values()].find(n=>n.text==="Food").children.length===1),'one Cmd+Z removes them all');
 // keep some
 await ev(p,id=>setSel(id),food);await ev(p,()=>{window.__next={text:"- Alpha\n- Beta\n- Gamma"};runTopicAI("grow")});await p.waitForFunction(()=>GH&&!GH.busy);
 const gb=await topicBox(p,'Beta');await p.mouse.click(gb.x,gb.y);await sleep(60);ok(await ev(p,()=>GH.pick.size===1&&/Keep Selected/.test(ghkeep.textContent)),'clicking a ghost picks it');
 await p.click('#ghkeep');await sleep(60);ok(await ev(p,()=>[...BY.values()].find(n=>n.text==="Food").children.map(c=>c.text).join()==="Noodles,Beta"),'keep only the picked one');
 // discard
 const U1=await ev(p,()=>undoOf().u.length);await ev(p,id=>setSel(id),food);await ev(p,()=>{window.__next={text:"- Junk"};runTopicAI("grow")});await p.waitForFunction(()=>GH&&!GH.busy);await p.keyboard.press('Escape');
 ok(await ev(p,u=>!GH&&![...BY.values()].some(n=>n.text==="Junk")&&undoOf().u.length===u,U1),'Esc discards and leaves no undo step');
 // On Demand: prompt goes into the request
 await ev(p,id=>setSel(id),food);await ev(p,()=>aiOnDemand('breakdown'));await sleep(40);await p.keyboard.type('by week');await ev(p,()=>{window.__next={text:'- Week 1'}});await p.keyboard.press('Enter');await p.waitForFunction(()=>GH&&!GH.busy);ok(await ev(p,()=>/by week/.test(window.__prompts.at(-1))&&/Break the selected/.test(window.__prompts.at(-1))&&ghostIds().length===1),'AI Work Breakdown › On Demand sends the typed prompt');await p.keyboard.press('Escape');
 // retry with instruction + IME in the bar
 await ev(p,id=>setSel(id),food);await ev(p,()=>{window.__next={text:"- One"};runTopicAI("grow")});await p.waitForFunction(()=>GH&&!GH.busy);
 const np=await ev(p,()=>window.__prompts.length);await p.click('#ghin');const c=await ime(p,'更便宜','gengpianyi');
 await ev(p,()=>{ghin.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",keyCode:229,isComposing:true,bubbles:true}))});await sleep(80);ok(await ev(p,n=>window.__prompts.length===n&&!!GH&&!GH.busy,np),'Enter during IME composition in the bar does not retry or keep');
 await c.send('Input.insertText',{text:'更便宜'});await ev(p,()=>{window.__next={text:"- Cheap eats"}});await p.keyboard.press('Enter');await p.waitForFunction(()=>GH&&!GH.busy);
 ok(await ev(p,()=>/更便宜/.test(window.__prompts.at(-1))&&[...BY.values()].some(n=>n.text==="Cheap eats"&&n.ghost)&&![...BY.values()].some(n=>n.text==="One")),'Try Again with an instruction replaces the suggestions');
 await p.click('#ghdis');
 // translate: old -> new in place
 await ev(p,id=>setSel(id),food);await ev(p,()=>{window.__next={text:"0\t食物\n1\t面条\n2\t测试"};runTopicAI("translate",{lang:"Simplified Chinese"})});await p.waitForFunction(()=>GH&&!GH.busy);
 ok(await ev(p,()=>[...BY.values()].find(n=>n.text==="食物")?.gOld==="Food"&&!!document.querySelector('#svg .gchg .gold')),'translation shows old → new in place');
 ok(await ev(p,async()=>{await saveMap(M);const d=await DB.get(M.id);return JSON.stringify(d).includes('"Food"')&&!JSON.stringify(d).includes('食物')}),'pending text changes are not saved');
 const U2=await ev(p,()=>undoOf().u.length);await p.keyboard.press('Enter');ok(await ev(p,u=>!GH&&[...BY.values()].some(n=>n.text==="食物")&&undoOf().u.length===u+1&&![...BY.values()].some(n=>n.gOld!=null),U2),'keep: texts changed in one undo step');
 await p.keyboard.press(MOD+'+z');ok(await ev(p,()=>[...BY.values()].some(n=>n.text==="Food")),'undo restores the old texts');
 // summarize -> note
 const fid=await byText(p,'Food');await ev(p,id=>setSel(id),fid);await ev(p,()=>{window.__next={text:"Food is the main reason to go."};runTopicAI("summary")});await p.waitForFunction(()=>GH&&!GH.busy);
 ok(await ev(p,()=>ghprev.textContent==="Food is the main reason to go."),'summary previews in the bar');await p.click('#ghkeep');ok(await ev(p,id=>BY.get(id).note==="Food is the main reason to go.",fid),'Add to Note puts it in the note');
 // to-dos have the to-do marker
 await ev(p,id=>setSel(id),fid);await ev(p,()=>{window.__next={text:"- Book table\n- Buy snacks"};runTopicAI("todo")});await p.waitForFunction(()=>GH&&!GH.busy);await p.keyboard.press('Enter');ok(await ev(p,()=>["Book table","Buy snacks"].every(t=>[...BY.values()].find(n=>n.text===t)?.markers?.[0]==="task-start")),'Turn into To-Dos adds to-dos');
 // failure + truncated
 await ev(p,id=>setSel(id),fid);await ev(p,()=>{window.__next={error:"rate_limited"};runTopicAI("grow")});await p.waitForFunction(()=>GH&&!GH.busy);ok(await ev(p,()=>/busy|limit/.test(ghbar.textContent)&&!!ghretry),'failure: message and Try Again');await p.keyboard.press('Escape');
 await ev(p,id=>setSel(id),fid);await ev(p,()=>{window.__next={text:"- Full\n- Cut of",truncated:true};runTopicAI("grow")});await p.waitForFunction(()=>GH&&!GH.busy);ok(await ev(p,()=>/cut short/.test(ghbar.textContent)&&[...BY.values()].some(n=>n.text==="Full"&&n.ghost)&&![...BY.values()].some(n=>n.text==="Cut of")),'truncated: last partial line left out');await p.keyboard.press('Escape');
 // stop while streaming
 await ev(p,id=>setSel(id),fid);await ev(p,()=>{window.__next={chunks:["- S1\n","- S2\n","- S3\n"],step:400}});await ev(p,()=>{runTopicAI("grow")});await sleep(550);await p.click('#ghstop');await sleep(80);ok(await ev(p,()=>GH&&!GH.busy&&/Stopped/.test(ghbar.textContent)&&ghostIds().length>=1),'Stop keeps what arrived for review');await p.keyboard.press('Escape');
 // other edits while suggestions are open are held; menus / exports discard first
 await ev(p,id=>setSel(id),fid);await ev(p,()=>{window.__next={text:"- X1"};runTopicAI("grow")});await p.waitForFunction(()=>GH&&!GH.busy);await p.keyboard.press('Tab');ok(await ev(p,()=>!!GH&&!editing),'typing keys are held while suggestions are open');
 await ev(p,()=>doExport("md"));await sleep(100);ok(await ev(p,()=>!GH&&!atob(window.__saved.at(-1).b64).includes("X1")),'export discards suggestions first');
 // right-click topic menu has AI
 await ev(p,id=>setSel(id),fid);await ev(p,()=>topicMenu({x:300,y:300}));ok(await ev(p,()=>[...document.querySelectorAll('#menu button')].some(b=>/^AI/.test(b.textContent))),'right-click topic menu has AI');await p.keyboard.press('Escape');
 console.log('b3 errs',errs);ok(!errs.length,'no page errors (ghost)');await p.context().close()}

// ---------- 4. command bar: long tail, verified one-line result ----------
{const {p,errs}=await open(b,{name:'b4'});
 await ev(p,async()=>{const t=(s,k=[])=>N(s,k);await createMap(t("Launch",[t("Planning",[t("Budget"),t("timeline"),t("Risks")]),t("Marketing",[t("Social"),t("Email"),t("Events")]),t("Product",[t("Beta"),t("Docs")])]),{layout:"map"});toggleHome(false)});
 const id=t=>byText(p,t);const ops=o=>({calls:[{name:"apply_operations",input:{operations:o}}],text:"Done."});
 const ask=async(text,next)=>{await ev(p,n=>{window.__next=n},next);await p.keyboard.press(MOD+'+Shift+k');await p.keyboard.type(text);await sleep(40);
   // pick the "Ask AI to:" row
   await ev(p,()=>{const i=palList.findIndex(x=>x.ask&&x.typed);runPalette(i)});await p.waitForFunction(()=>!AI.busy);await sleep(40);return ev(p,()=>({chip:aichip.textContent,hidden:aichip.hidden,panel:!inspHidden()&&insTab==="ai"}))};
 const cases=[
  ["make every main topic purple",async()=>ops([{op:"set_where",where:{depth:1},set:{fill:"#6e56cf"}}]),()=>M.root.children.every(c=>c.fill==="#6e56cf")],
  ["make the branch to Risks dashed",async()=>ops([{op:"update_topics",ids:[await id("Risks")],set:{branch_pattern:"dashed"}}]),()=>[...BY.values()].find(n=>n.text==="Risks").dash==="dashed"],
  ["give Budget a fixed width of 300",async()=>ops([{op:"update_topics",ids:[await id("Budget")],set:{width:300}}]),()=>[...BY.values()].find(n=>n.text==="Budget").w===300],
  ["move Risks under Product",async()=>ops([{op:"move_topics",ids:[await id("Risks")],parent_id:await id("Product")}]),()=>P.get([...BY.values()].find(n=>n.text==="Risks").id).text==="Product"],
  ["sort Marketing A to Z",async()=>ops([{op:"sort_children",id:await id("Marketing"),by:"title"}]),()=>[...BY.values()].find(n=>n.text==="Marketing").children.map(c=>c.text).join()==="Email,Events,Social"],
  ["capitalize timeline",async()=>ops([{op:"rename_topics",items:[{id:await id("timeline"),title:"Timeline"}]}]),()=>[...BY.values()].some(n=>n.text==="Timeline")],
  ["connect Budget and Events",async()=>ops([{op:"add_relationship",from_id:await id("Budget"),to_id:await id("Events"),title:"funds"}]),()=>M.rels.some(r=>r.label==="funds")],
  ["box Beta and Docs as Ship",async()=>ops([{op:"add_boundary",ids:[await id("Beta"),await id("Docs")],title:"Ship"}]),()=>[...BY.values()].find(n=>n.text==="Product").bounds?.[0]?.label==="Ship"],
  ["switch to a timeline with the ocean theme",async()=>ops([{op:"set_map",structure:"timeline",theme:"ocean"}]),()=>M.layout==="timeline"&&M.theme==="ocean"],
  ["mark every leaf as a to-do",async()=>ops([{op:"set_where",where:{is_leaf:true},set:{todo:"todo"}}]),()=>{let k=true;walk(M.root,n=>{if(!n.children.length&&taskState(n)!=="todo")k=false});return k}],
  ["add a note to Budget",async()=>ops([{op:"update_topics",ids:[await id("Budget")],set:{note:"Cap 20k",labels:["Q3"]}}]),()=>[...BY.values()].find(n=>n.text==="Budget").note==="Cap 20k"],
  ["add a parking lot floating topic",async()=>ops([{op:"add_floating_topic",title:"Parking lot"}]),()=>M.floats.some(f=>f.text==="Parking lot")],
 ];
 for(const [t,mk,check] of cases){const u=await ev(p,()=>undoOf().u.length);const r=await ask(t,await mk());ok(await ev(p,check),'long tail: '+t);ok(!r.hidden&&/added|moved|renamed|edited|restyled|relationships|settings/.test(r.chip)&&/Undo/.test(r.chip),'chip shows the diff + Undo: '+r.chip.slice(0,80));ok(await ev(p,u=>undoOf().u.length===u+1,u),'one undo step: '+t);ok(!r.panel,'no docked panel opened')}
 // chip Undo
 await p.click('#chundo');ok(await ev(p,()=>!M.floats.some(f=>f.text==="Parking lot")),'chip Undo reverts the request');
 // fake done
 let r=await ask("delete everything about budget",{text:"Done, I deleted it."});ok(/nothing on the map changed/.test(r.chip),'fake "done" is contradicted on screen');
 r=await ask("teleport",ops([{op:"teleport"}]));ok(/could not be applied/.test(r.chip)&&/No changes|nothing/.test(r.chip),'invalid op reported, no change claimed');
 r=await ask("anything",{error:"rate_limited"});ok(/busy|limit/.test(r.chip)&&/Try Again/.test(r.chip),'failure in the chip with Try Again');
 // a built command is found by the same bar
 await p.keyboard.press(MOD+'+Shift+k');await p.keyboard.type('zen');await sleep(40);ok(await ev(p,()=>pall.querySelector('button.on')?.textContent.includes('ZEN')),'bar finds built commands first');await p.keyboard.press('Escape');
 // Stop during a slow answer, no double send
 await ev(p,()=>{window.__next={delay:3000,text:"late"};askClaude("slow")});await sleep(150);ok(await ev(p,()=>/Working on/.test(aichip.textContent)&&!!chstop),'working state with Stop');
 await ev(p,()=>askClaude("again"));ok(await ev(p,()=>CHAT.filter(m=>m.text==="again").length===0),'no double send');await p.click('#chstop');await sleep(150);ok(await ev(p,()=>!AI.busy),'Stop cancels');
 console.log('b4 errs',errs);ok(!errs.length,'no page errors (command bar)');await p.context().close()}

// ---------- 5. language switch, Windows keys, native menu, split-rule gaps ----------
{const {p,errs}=await open(b,{name:'b5',keepHome:true});
 await p.click('#hset');await p.selectOption('#setlang','zh');await p.waitForLoadState('load');await sleep(1200);
 ok(await ev(p,()=>document.documentElement.lang==="zh-CN"&&htitle.textContent==="最近"&&hgen.textContent.includes("一键生成")&&document.querySelector('.hn[data-h="recents"]').textContent.includes("最近")&&bImport.textContent.includes("打开本地文件")&&hset.textContent.includes("设置")),'language switch to 简体中文 in Settings');
 ok(await ev(p,()=>[...document.querySelectorAll('#maplist .tn')][0].textContent==="新建导图"),'New Map tile is 新建导图');
 await ev(p,()=>openTplSheet());ok(await ev(p,()=>document.querySelector('.thead h2').textContent==="选取模板"&&tplflab.textContent==="全部"&&tplcancel.textContent==="取消"&&tplcreate.textContent==="创建"&&[...document.querySelectorAll('.tsh h3')].map(h=>h.textContent).join()==="基本,知识管理,会议和计划,学习和教育,项目管理,娱乐和生活,分析和决策,创造力"),'template sheet in Chinese');await ev(p,()=>closeTplSheet());
 await ev(p,()=>openFromHome(maps[0].id));await p.click('#menubar [data-m="File"]');const zf=await ev(p,()=>[...document.querySelectorAll('#menu button span:first-child')].map(s=>s.textContent).join('|'));ok(/快速新建\|新建…\|新建标签页\|打开主页\|打开本地文件…/.test(zf)&&/文件缓存/.test(zf)&&/分享/.test(zf)&&/关闭窗口/.test(zf),'File menu in Xmind Chinese: '+zf.slice(0,120));await p.keyboard.press('Escape');
 await p.click('#menubar [data-m="Insert"]');const zi=await ev(p,()=>[...document.querySelectorAll('#menu button span:first-child')].map(s=>s.textContent).join('|'));ok(/细分主题\|主题（之后）\|主题（之前）\|上级主题\|自由主题\|标注/.test(zi)&&/插画/.test(zi)&&/从主题新建画布/.test(zi),'Insert menu in Xmind Chinese: '+zi.slice(0,100));await p.keyboard.press('Escape');
 await p.click('#menubar [data-m="Edit"]');const ze=await ev(p,()=>[...document.querySelectorAll('#menu button span:first-child')].map(s=>s.textContent).join('|'));ok(/拷贝样式/.test(ze)&&/前往中心主题/.test(ze)&&/折叠细分主题/.test(ze)&&/排列/.test(ze)&&/查找与替换/.test(ze),'Edit menu in Xmind Chinese');await p.keyboard.press('Escape');
 await ev(p,()=>{try{localStorage.setItem("appstore.lang","en")}catch{}});await p.reload();await sleep(1200);ok(await ev(p,()=>htitle.textContent==="Recents"),'switch back to English');await ev(p,()=>{try{localStorage.removeItem("appstore.lang")}catch{}});
 // gaps from the split rule
 await ev(p,()=>openFromHome(maps.find(m=>m.title==="Weekend Trip Plan").id));await ev(p,()=>showGantt());ok(await ev(p,()=>document.querySelectorAll('.gantt .grow3').length===3&&/1 \/ 3/.test(sheetin.textContent)),'Gantt Chart shows to-do progress');await ev(p,()=>closeSheet());
 await ev(p,()=>{setSel(M.root.children[0].id);openInsp("style")});await p.click('#fdash [data-v="dashed"]');ok(await ev(p,()=>M.root.children[0].dash==="dashed"&&vp.innerHTML.includes('stroke-dasharray="7 5"')),'Style › Branch Line Pattern: dashed');
 await p.click('#fwid [data-v="140"]');ok(await ev(p,()=>M.root.children[0].w===140),'Style › Width');await p.keyboard.press('Meta+z');
 for(const k of ["jpeg","tasksx","ics"]){await ev(p,k=>exportExtra(k),k);await sleep(400)}const sv=await ev(p,()=>window.__saved.map(s=>s.filename));ok(sv.some(f=>/\.jpg$/.test(f))&&sv.some(f=>/tasks\.xlsx$/.test(f))&&sv.some(f=>/tasks\.ics(\.zip)?$/.test(f)),'JPEG, Excel (Task), Calendar (Task) exports: '+sv.join(','));
 const ics=await ev(p,()=>{const s=window.__saved.find(x=>/\.ics$/.test(x.filename));return s?decodeURIComponent(escape(atob(s.b64))):""});ok(/BEGIN:VTODO[\s\S]*SUMMARY:Rain jacket[\s\S]*STATUS:COMPLETED/.test(ics),'calendar file has the to-dos');
 await ev(p,()=>exportExtra("pptx"));await p.waitForFunction(()=>window.__saved.some(s=>/\.pptx$/.test(s.filename))||/Export failed/.test(toastt.textContent),null,{timeout:20000}).catch(()=>{});
 const pp=await ev(p,async()=>{const s=window.__saved.find(x=>/\.pptx$/.test(x.filename));if(!s)return {err:toastt.textContent};const z=await JSZip.loadAsync(Uint8Array.from(atob(s.b64),c=>c.charCodeAt(0)));const f=Object.keys(z.files).filter(n=>/slides\/slide\d+\.xml$/.test(n));const x=await z.file("ppt/slides/slide2.xml").async("string");return {n:f.length,has:x.includes(M.root.children[0].text)}});ok(pp.n===6&&pp.has,'PowerPoint (Pitch): one slide per main topic + cover: '+JSON.stringify(pp));
 console.log('b5 errs',errs);ok(!errs.filter(e=>!/pptxgen|Failed to load/.test(e)).length,'no page errors (lang/gaps)');await p.context().close()}
{const WIN='Object.defineProperty(Navigator.prototype,"platform",{get:()=>"Win32"});';const {p,errs}=await open(b,{name:'b6',init:WIN});
 await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press('Control+j');await sleep(60);ok(await ev(p,()=>!inspHidden()&&insTab==='ai'),'Windows: Ctrl+J opens AI chat');await p.keyboard.press('Control+j');await ev(p,()=>{setSel(M.root.children[0].id);aiTopicMenu(primary())});await sleep(30);await p.keyboard.press('Escape');ok(await ev(p,()=>aimenu.hidden),'Esc closes the topic AI menu');
 await p.keyboard.press('Control+Shift+k');ok(await ev(p,()=>!pal.hidden),'Windows: Ctrl+Shift+K opens the command bar');await p.keyboard.press('Escape');await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press('Control+k');await sleep(60);ok(await ev(p,()=>document.activeElement.id==='flink'),'Windows: Ctrl+K = Link (Xmind)');await p.keyboard.press('Escape');
 await p.click('#menubar [data-m="Tools"]');ok(await ev(p,()=>/Ctrl\+J/.test(document.getElementById('menu').textContent)&&!/⌘/.test(document.getElementById('menu').textContent)),'Windows menus show Ctrl');await p.keyboard.press('Escape');
 ok(!errs.length,'no page errors (Windows)');await p.context().close()}
{const {p,errs}=await open(b,{name:'b7',stub:{tools:true,desktop:true}});await sleep(600);
 const nm=await ev(p,()=>({on:document.body.classList.contains('nativemenu'),top:(window.__appmenu||[]).map(m=>m.label),file:((window.__appmenu||[]).find(m=>m.label==="File")?.submenu||[]).map(i=>i.label||i.type).slice(0,6),edit:((window.__appmenu||[]).find(m=>m.label==="Edit")?.submenu||[]).slice(0,3).map(i=>i.role||i.label||i.type),bar:getComputedStyle(document.getElementById("menubar")).display}));
 ok(nm.on&&nm.top.join()==="Xmind AI Alt,File,Edit,Insert,Tools,View,Window,Help"&&nm.bar==="none",'installed Mac app: menus go to the system menu bar: '+JSON.stringify(nm));
 ok(nm.file.join('|').startsWith('New Blank Map|New…|New Tab|Open Home|Open Local File…')&&nm.edit.join()==="undo,redo,separator",'native File and Edit menus (Edit keeps the system roles)');
 await ev(p,()=>{const f=window.__appmenu.find(m=>m.label==="File").submenu.find(i=>i.label==="New Blank Map");f.click({})});await sleep(200);ok(await ev(p,()=>M.root.children.length===4&&/Main Topic/.test(M.root.children[0].text)),'a native menu item runs its command');
 const pl=await open(b,{name:'b7w',stub:{tools:true,desktop:true,plat:"win32"}});await sleep(500);ok(await pl.p.evaluate(()=>!document.body.classList.contains('nativemenu')&&!window.__appmenu),'Windows installed app keeps the in-window menus');await pl.p.context().close();
 ok(!errs.length,'no page errors (native)');await p.context().close()}
await b.close();done('bench');
