import {launch,open,ok,done,S,ime,topicBox,sleep} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'ai'});
const K=k=>p.keyboard.press(k);
// build a known map
await p.evaluate(async()=>{const t=(s,k=[])=>N(s,k);const root=t("Launch",[t("Planning",[t("Budget"),t("timeline"),t("Risks")]),t("Marketing",[t("Social"),t("Email"),t("Events")]),t("Product",[t("Beta"),t("Docs")]),t("Options",[t("Option A"),t("Option B")])]);await createMap(root,{layout:"map"});toggleHome(false)});
const id=t=>p.evaluate(t=>[...BY.values()].find(n=>n.text===t)?.id,t);
const ask=async(text,next,via='panel')=>{await p.evaluate(n=>{window.__next=n;window.__toolLog=[]},next);
  if(via==='palette'){await K('Meta+Shift+k');await p.keyboard.type(text);await sleep(60);await K('Enter')}
  else{await p.evaluate(()=>{if(inspHidden()||insTab!=="ai")openInsp("ai")});await p.fill('#askin',text);await K('Enter')}
  await p.waitForFunction(()=>!AI.busy,null,{timeout:8000});await sleep(80);return p.evaluate(()=>({last:CHAT[CHAT.length-1],log:window.__toolLog,undo:undoOf().u.length}))};
const ops=o=>({calls:[{name:"apply_operations",input:{operations:o}}],text:"Done."});
let u0=await p.evaluate(()=>undoOf().u.length);
// 1 bulk style by depth
let r=await ask("make every main topic blue and bold",ops([{op:"set_where",where:{depth:1},set:{fill:"#1a7fe0",bold:true}}]),'palette');
ok(await p.evaluate(()=>M.root.children.every(c=>c.fill==="#1a7fe0"&&c.bold===true)),'1 set_where by depth changed every main topic');ok(r.undo===u0+1,'1 one undo step');ok(/restyled|edited/.test(r.last.chg),'1 summary from diff: '+r.last.chg);
// 2 move
r=await ask("move Risks under Product",ops([{op:"move_topics",ids:[await id("Risks")],parent_id:await id("Product")}]));
ok(await p.evaluate(()=>P.get([...BY.values()].find(n=>n.text==="Risks").id).text==="Product"),'2 moved');
// 3 add nested with refs + markers
r=await ask("add pros and cons to each option",ops([{op:"add_topic",parent_id:await id("Option A"),title:"Pros",ref:"$p",children:[{title:"Cheap"},{title:"Fast"}]},{op:"add_topic",parent_id:"$p",title:"Proven"},{op:"add_topic",parent_id:await id("Option A"),title:"Cons",markers:["symbol-wrong"]},{op:"add_topic",parent_id:await id("Option B"),title:"Pros"},{op:"add_topic",parent_id:await id("Option B"),title:"Cons"}]));
ok(await p.evaluate(()=>{const a=[...BY.values()].find(n=>n.text==="Option A");return a.children.length===2&&a.children[0].children.map(c=>c.text).join()==="Cheap,Fast,Proven"&&a.children[1].markers[0]==="symbol-wrong"}),'3 nested add with $ref');ok(/5|6|7/.test(r.last.chg),'3 summary counts: '+r.last.chg);
// 4 rename / translate
const ren=await p.evaluate(()=>M.root.children.map(c=>({id:c.id,title:c.text+" (ES)"})));r=await ask("translate main topics to Spanish",ops([{op:"rename_topics",items:ren}]));ok(await p.evaluate(()=>M.root.children.every(c=>c.text.endsWith("(ES)"))),'4 rename_topics');
await K('Meta+z');ok(await p.evaluate(()=>M.root.children.every(c=>!c.text.endsWith("(ES)"))),'4 a single Cmd+Z reverts the whole request');
// 5 sort
r=await ask("sort Marketing alphabetically",ops([{op:"sort_children",id:await id("Marketing"),by:"title"}]));ok(await p.evaluate(()=>[...BY.values()].find(n=>n.text==="Marketing").children.map(c=>c.text).join()==="Email,Events,Social"),'5 sort_children');
// 6 todos on leaves
r=await ask("mark every leaf as a to-do",ops([{op:"set_where",where:{is_leaf:true},set:{todo:"todo"}}]));ok(await p.evaluate(()=>{let okk=true;walk(M.root,n=>{if(!n.children.length&&taskState(n)!=="todo")okk=false});return okk}),'6 to-do on leaves');
// 7 delete with keep_children + revert button
r=await ask("remove the Planning level but keep its topics",ops([{op:"delete_topics",ids:[await id("Planning")],keep_children:true}]));ok(await p.evaluate(()=>!([...BY.values()].some(n=>n.text==="Planning"))&&M.root.children.some(c=>c.text==="Budget")),'7 delete keep_children');
await p.click('.cm.a:last-child [data-rev]');await sleep(80);ok(await p.evaluate(()=>[...BY.values()].some(n=>n.text==="Planning")),'7 Revert button restores');ok(await p.evaluate(()=>CHAT[CHAT.length-1].reverted===true),'7 marked reverted');
// 8 relationship + boundary + summary
r=await ask("connect Budget to Events and group Social and Email",ops([{op:"add_relationship",from_id:await id("Budget"),to_id:await id("Events"),title:"funds"},{op:"add_boundary",ids:[await id("Email"),await id("Events")],title:"Owned"},{op:"add_summary",ids:[await id("Beta"),await id("Docs")],title:"Ship"}]));
ok(await p.evaluate(()=>M.rels.some(r=>r.label==="funds")&&[...BY.values()].find(n=>n.text==="Marketing").bounds?.[0].label==="Owned"&&[...BY.values()].find(n=>n.text==="Product").sums?.[0].text==="Ship"),'8 relationship, boundary, summary');
// 9 map settings
r=await ask("switch to an org chart with the midnight theme and straight lines",ops([{op:"set_map",structure:"org",theme:"midnight",branch_line:"straight"}]));ok(await p.evaluate(()=>M.layout==="org"&&M.theme==="midnight"&&M.line==="straight"),'9 set_map');
// 10 notes, labels, numbering, fold
r=await ask("add a note to Budget, label it Q3, number Marketing's subtopics and fold Product",ops([{op:"update_topics",ids:[await id("Budget")],set:{note:"Cap at 20k",labels:["Q3"]}},{op:"update_topics",ids:[await id("Marketing")],set:{numbering:"1"}},{op:"update_topics",ids:[await id("Product")],set:{folded:true}}]));
ok(await p.evaluate(()=>{const f=t=>[...BY.values()].find(n=>n.text===t);return f("Budget").note==="Cap at 20k"&&f("Budget").labels[0]==="Q3"&&f("Marketing").num==="1"&&f("Product").collapsed===true}),'10 note, label, numbering, fold');
// 11 floating topic + selection + text contains
r=await ask("add a parking lot floating topic and highlight topics containing Option",ops([{op:"add_floating_topic",title:"Parking lot",children:[{title:"Later"}]},{op:"set_where",where:{text_contains:"option"},set:{fill:"#fff3c2",text_color:"#d93f3f"}}]));
ok(await p.evaluate(()=>M.floats.some(f=>f.text==="Parking lot"&&f.children.length===1)&&[...BY.values()].filter(n=>/Option [AB]/.test(n.text)).every(n=>n.fill==="#fff3c2"&&n.tc==="#d93f3f")),'11 floating topic + text_contains');
// 12 invalid ops are reported, valid ones applied, nothing claimed
r=await ask("do something odd",ops([{op:"update_topics",ids:["nope"],set:{fill:"red"}},{op:"teleport"},{op:"update_topics",ids:[await id("Budget")],set:{fill:"javascript:alert(1)"}},{op:"update_topics",ids:[await id("Budget")],set:{link:"javascript:alert(1)"}}]));
ok(r.log[0].result.every(x=>x.ok===false)&&r.last.d.total===0,'12 invalid ops rejected with errors');ok(!r.last.chg&&await p.evaluate(()=>document.querySelector('.cm.a:last-child .chg').textContent.includes('No changes')),'12 says no changes were made');
ok(r.undo===(await p.evaluate(()=>undoOf().u.length)),'12 no empty undo step left');
// 13 text-only answer (article) keeps the map untouched
r=await ask("write a short article from this map",{text:"# Launch\n\nA long article… ".repeat(20)});ok(r.last.text.startsWith("# Launch")&&r.last.d.total===0,'13 text answer shown, map unchanged');ok(await p.evaluate(()=>!!document.querySelector('.cm.a:last-child [data-sv]')),'13 Save .md offered');
// 14 XSS in Claude-supplied titles stays text
r=await ask("add odd topic",ops([{op:"add_topic",parent_id:"root",title:'<img src=x onerror="window.__x=1"><script>window.__x=1</script>',note:"\"'&<>"}]));await sleep(100);ok(await p.evaluate(()=>!window.__x&&[...BY.values()].some(n=>n.text.includes("<img"))),'14 markup in titles is shown as text');
// failure modes
const fail=async(nx)=>{const before=await p.evaluate(()=>snap());const r=await ask("change something",nx);return {r,same:before===await p.evaluate(()=>snap())}};
let f=await fail({error:"rate_limited"});ok(f.same&&/busy|limit/.test(f.r.last.err),'rate_limited message');
f=await fail({error:"network_error"});ok(f.same&&/went wrong/.test(f.r.last.err),'network error message');
f=await fail({error:"refused"});ok(/declined/.test(f.r.last.err),'refused message');
f=await fail({text:"Half an ans",truncated:true});ok(f.same&&/cut short/.test(f.r.last.note||''),'truncated noted, map untouched');
// truncated after a tool call: change stays, one undo, revertable
r=await ask("partly",{calls:[{name:"apply_operations",input:{operations:[{op:"add_topic",parent_id:"root",title:"Partial"}]}}],error:"rate_limited"});
// (stub throws before tools when error is set) -> nothing applied
ok(r.last.d.total===0,'error before tools: nothing applied');
// cancel mid-flight
await p.evaluate(()=>{window.__next={delay:5000,text:"late"}});await p.fill('#askin','slow one');await K('Enter');await sleep(200);
ok(await p.evaluate(()=>AI.busy&&!askstop.hidden&&askgo.hidden),'Stop button shown while working');
await p.fill('#askin','second while busy');await K('Enter');await sleep(80);ok(await p.evaluate(()=>CHAT.filter(m=>m.role==="u"&&m.text==="second while busy").length===0),'no double send while busy');
await p.click('#askstop');await sleep(150);ok(await p.evaluate(()=>!AI.busy&&/Stopped|已停止/.test(CHAT[CHAT.length-1].note||"")),'Stop cancels');
// retry button after error
await fail({error:"rate_limited"});await p.evaluate(()=>{window.__next={calls:[{name:"apply_operations",input:{operations:[{op:"add_topic",parent_id:"root",title:"Retried"}]}}],text:"ok"}});await p.click('.cm.a:last-child [data-rt]');await p.waitForFunction(()=>!AI.busy);ok(await p.evaluate(()=>[...BY.values()].some(n=>n.text==="Retried")),'Try again works');
// IME in ask box: Enter during composition must not send
const nCh=await p.evaluate(()=>CHAT.length);await p.click('#askin');const c=await ime(p,'把主题','bazhuti');await p.evaluate(()=>{const e=new KeyboardEvent("keydown",{key:"Enter",keyCode:229,isComposing:true,bubbles:true});askin.dispatchEvent(e)});await sleep(50);ok(await p.evaluate(n=>CHAT.length===n,nCh),'Enter during IME composition does not send');await c.send('Input.insertText',{text:'把主题'});await p.fill('#askin','');
// palette: command search runs a built command; unknown text falls through to Claude
await K('Escape');await p.evaluate(()=>{setSel(M.root.children[0].id)});await K('Meta+Shift+k');await p.keyboard.type('zen');await sleep(60);ok(await p.evaluate(()=>pall.querySelector('button.on')?.textContent.includes('ZEN')),'palette finds ZEN Mode');await K('Enter');ok(await p.evaluate(()=>document.body.classList.contains('zen')),'palette runs the command');await K('Meta+Alt+f');
await K('Meta+Shift+k');await p.keyboard.type('export png');await sleep(60);ok(await p.evaluate(()=>[...pall.querySelectorAll('button')].some(b=>/Export.*PNG/.test(b.textContent))),'palette lists submenu commands');await K('Escape');ok(await p.evaluate(()=>pal.hidden),'Esc closes palette');
await p.screenshot({path:`${S}/shots/ai_panel.png`});
// fallback without tools: sample.json plan
await p.context().close();
const o2=await open(b,{name:'ai_json',stub:{tools:false}});const q=o2.p;
await q.evaluate(()=>{window.__next={json:{operations:[{op:"add_topic",parent_id:"root",title:"From JSON"}],reply:"Added one topic."}};openInsp("ai")});await q.fill('#askin','add a topic');await q.keyboard.press('Enter');await q.waitForFunction(()=>!AI.busy&&CHAT.length>1);
ok(await q.evaluate(()=>[...BY.values()].some(n=>n.text==="From JSON")&&CHAT[CHAT.length-1].text==="Added one topic."&&/Reply with ONLY JSON/.test(window.__prompts.at(-1))),'no-tools fallback applies operations from JSON');
await q.evaluate(()=>{window.__next={badjson:true}});const sn=await q.evaluate(()=>snap());await q.fill('#askin','again');await q.keyboard.press('Enter');await q.waitForFunction(()=>!AI.busy);ok(await q.evaluate(s=>snap()===s&&/wrong shape/.test(CHAT[CHAT.length-1].err),sn),'wrong JSON: map untouched, friendly message');
await q.evaluate(()=>{window.__next={json:{operations:"oops",reply:5}}});await q.fill('#askin','again2');await q.keyboard.press('Enter');await q.waitForFunction(()=>!AI.busy);ok(await q.evaluate(s=>snap()===s&&!!CHAT[CHAT.length-1].err,sn),'malformed JSON shape handled');
// not_granted hides AI
await q.evaluate(()=>{window.__next={error:"not_granted"}});await q.fill('#askin','x');await q.keyboard.press('Enter');await sleep(400);ok(await q.evaluate(()=>bAI.hidden&&!aiOK),'not_granted hides Ask Claude');
await q.keyboard.press('Escape');await q.keyboard.press('Meta+Shift+k');await q.keyboard.type('make it pretty');await sleep(60);ok(await q.evaluate(()=>/isn't available/.test(pall.textContent)),'palette explains Claude is unavailable');await q.keyboard.press('Escape');
console.log(o2.errs);ok(!o2.errs.length,'no errors (json mode)');await q.context().close();
// claude.use returns null
const o3=await open(b,{name:'ai_null',stub:{noai:true}});ok(await o3.p.evaluate(()=>bAI.hidden&&aidot.hidden),'null sample: AI controls hidden');ok(!o3.errs.length,'no errors (null)');await o3.p.context().close();
// existing generators with stub: generate map, expand, summarize
const o4=await open(b,{name:'ai_gen',keepHome:true});const g=o4.p;
await g.click('#hgen');await g.fill('#genin','Coffee cart launch');await g.evaluate(()=>{window.__next={text:"Coffee cart\n- Menu\n  - Espresso\n- Permits"}});await g.click('#gengo');await g.waitForFunction(()=>M&&M.root.text==="Coffee cart"&&!GEN);ok(await g.evaluate(()=>home.hidden&&countAll(M)===4),'Create with AI makes a map and closes Home');
await g.evaluate(()=>{setSel(M.root.children[1].id);window.__next={json:[{title:"City permit"},{title:"Health check"}]}});await g.evaluate(()=>aiExpand());await g.waitForFunction(()=>!AI.busy);ok(await g.evaluate(()=>M.root.children[1].children.length===2),'Grow Ideas adds subtopics');await g.keyboard.press('Meta+z');ok(await g.evaluate(()=>M.root.children[1].children.length===0),'Grow Ideas undo');
await g.evaluate(()=>{setSel(M.root.children[1].id);window.__next={json:"garbage"}});await g.evaluate(()=>aiExpand());await g.waitForFunction(()=>!AI.busy);ok(await g.evaluate(()=>M.root.children[1].children.length===0&&/wrong shape/.test(AI.status)),'Grow Ideas wrong JSON leaves the map');
await g.evaluate(()=>{window.__next={text:"A short summary."}});await g.evaluate(()=>aiSummarize());await g.waitForFunction(()=>!AI.busy);ok(await g.evaluate(()=>aiout.textContent==="A short summary."),'Summarize shows text');
await g.click('#ainote');ok(await g.evaluate(()=>BY.get(AI.src).note==="A short summary."),'Add summary to note');
console.log(o4.errs);ok(!o4.errs.length,'no errors (gen)');
console.log('errors',errs);ok(!errs.length,'no page errors');
await b.close();done('ai');
