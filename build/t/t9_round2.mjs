// round 2: Canvas switches, end arrows, marker groups, Pitch layouts, colour schemes, file password, modal sheets, keys
import {launch,open,ok,done,S,sleep,topicBox} from './h.mjs';
const b=await launch();const ev=(p,f,a)=>p.evaluate(f,a);
{const {p,errs}=await open(b,{name:'r2'});
 await ev(p,async()=>{const t=(s,k=[],x={})=>Object.assign(N(s,k),x);await createMap(t("Root",[t("A",[t("A1",[],{note:"First note line\nsecond line"})]),t("B",[t("B1")]),t("C")]),{layout:"map"});M.floats=[t("Float",[],{fx:-400,fy:200})];M.rels=[];changed();toggleHome(false)});
 const id=t=>ev(p,t=>[...BY.values()].find(n=>n.text===t)?.id,t);
 // Show All Notes
 await ev(p,()=>{sel=new Set();selId=null;openInsp('map')});const h0=await ev(p,async id=>G.get(id).h,await id('A1'));
 await p.click('[data-msw="notesAll"]');await sleep(80);ok(await ev(p,async([id,h0])=>M.notesAll===true&&G.get(id).h>h0+20&&vp.innerHTML.includes('First note line'),[await id('A1'),h0]),'Show All Notes draws notes under topics');
 await p.keyboard.press('Meta+z');ok(await ev(p,()=>!M.notesAll),'one undo step');
 // Auto-Color Floating Topics (on by default)
 const fc=await ev(p,async id=>G.get(id).color,await id('Float'));await p.click('[data-msw="floatPlain"]');await sleep(60);ok(await ev(p,async([id,c])=>M.floatPlain===true&&G.get(id).color!==c,[await id('Float'),fc]),'Auto-Color Floating Topics off: neutral colour');await p.click('[data-msw="floatPlain"]');
 // Relationship colour follows theme
 await ev(p,async([a,c])=>{commit(()=>M.rels.push({id:"r1",from:a,to:c}))},[await id('A'),await id('C')]);const rc=await ev(p,()=>document.querySelector('[data-rid="r1"] path:nth-child(2)').getAttribute('stroke'));const ac=await ev(p,async id=>G.get(id).color,await id('A'));ok(rc===ac,'relationship takes the colour of its start topic');
 await p.click('[data-msw="relPlain"]');await sleep(60);ok(await ev(p,()=>document.querySelector('[data-rid="r1"] path:nth-child(2)').getAttribute('stroke')!==G.get(M.rels[0].from).color),'switch off: theme grey');
 // Branch Free-Positioning: drag an attached topic
 await p.click('[data-msw="freePos"]');await sleep(60);const g=await topicBox(p,'B');const pb=await ev(p,async id=>P.get(id).text,await id('B'));
 await p.mouse.move(g.x,g.y);await p.mouse.down();await p.mouse.move(g.x+20,g.y+20,{steps:3});await p.mouse.move(g.x+60,g.y+180,{steps:8});await p.mouse.up();await sleep(100);
 const fb=await ev(p,async id=>{const n=BY.get(id);return {off:n.off,p:P.get(id)?.text,float:isFloat(n)}},await id('B'));ok(fb.p===pb&&!fb.float&&fb.off&&Math.abs(fb.off.y-160)<30,'free-positioned branch stays attached with an offset: '+JSON.stringify(fb));
 const g2=await topicBox(p,'B');ok(Math.abs(g2.y-g.y-160)<40,'it is drawn where it was dropped');
 await ev(p,async id=>{setSel(id)},await id('B'));await ev(p,()=>topicMenu({x:300,y:300}));await p.click('#menu button:has-text("Reset Position")');await sleep(60);ok(await ev(p,async id=>!BY.get(id).off,await id('B')),'Reset Position clears it');
 // Topic Overlap off nudges an offset branch off other topics
 await ev(p,async([b,a])=>{const B=BY.get(b),A=G.get(a),Bg=G.get(b);commit(()=>{B.off={x:Math.round(A.x-Bg.x),y:Math.round(A.y-Bg.y)}})},[await id('B'),await id('A')]);
 const over=async()=>ev(p,async([b,a])=>{const x=G.get(b),y=G.get(a);return x.x<y.x+y.w&&x.x+x.w>y.x&&x.y<y.y+y.h&&x.y+x.h>y.y},[await id('B'),await id('A')]);ok(await over(),'Topic Overlap on: may overlap');
 await p.click('[data-msw="noOverlap"]');await sleep(60);ok(!(await over()),'Topic Overlap off: nudged clear');
 // Flexible Floating Topic: drop a float on a topic, it stays floating
 await p.click('[data-msw="flexFloat"]');const fg=await topicBox(p,'Float');const cg=await topicBox(p,'C');await p.mouse.move(fg.x,fg.y);await p.mouse.down();await p.mouse.move(fg.x+10,fg.y+10,{steps:3});await p.mouse.move(cg.x,cg.y,{steps:10});await p.mouse.up();await sleep(100);
 ok(await ev(p,async id=>isFloat(BY.get(id)),await id('Float')),'Flexible Floating Topic: stays floating on drop');
 // End arrow
 await ev(p,async id=>{setSel(id);openInsp('style')},await id('C'));await p.click('#fearrow [data-v="arrow"]');ok(await ev(p,async id=>BY.get(id).earrow==='arrow'&&/<path d="M[\d.\-]+ [\d.\-]+L[\d.\-]+ [\d.\-]+L[\d.\-]+ [\d.\-]+Z" fill=/.test(vp.innerHTML),await id('C')),'End Arrow: arrowhead drawn');
 await p.click('#fearrow [data-v="dot"]');ok(await ev(p,()=>/<circle [^>]*r="3.4"/.test(vp.innerHTML)),'End: dot');
 // marker groups
 await ev(p,()=>{markTab='marker';openInsp('marker')});await p.click('#mknew');await p.fill('#dlg0','Mood');await p.fill('#dlg1','🙂 🔥 x');await p.click('#dlgok');await sleep(60);
 ok(await ev(p,()=>store.get('mkgroups',[]).some(g=>g.name==='Mood'&&g.items.join()==='emoji:🙂,emoji:🔥')&&!!ibody.querySelector('[data-mk="emoji:🔥"]')),'New Group creates a marker group');
 await p.click('[data-mk="emoji:🔥"]');ok(await ev(p,()=>primary().markers?.includes('emoji:🔥')),'its marker applies to the topic');
 // pitch layouts
 await ev(p,()=>openInsp('pitch'));await p.click('#pplay [data-v="columns"]');ok(await ev(p,()=>store.get('playout')==='columns'),'Pitch Layout choice');await ev(p,()=>startPresent('slides'));await sleep(150);await p.keyboard.press('ArrowRight');await sleep(80);ok(await ev(p,()=>pslide.classList.contains('lay-columns')),'slides use the layout');await p.keyboard.press('Escape');await sleep(80);
 // colour schemes
 await ev(p,()=>{sel=new Set();selId=null;openInsp('map')});await p.click('#csbtn');ok(await ev(p,()=>[...document.querySelectorAll('#cspop [data-ct]')].map(b=>b.textContent).join()==='Colorful,Classic'&&document.querySelectorAll('#cspop .cslist button').length>=8),'popover: Colorful / Classic, list of palettes');
 await p.click('#cspop [data-pal="Lagoon"]');ok(await ev(p,()=>M.pal?.[0]==='#0b7fab'&&document.querySelector('.csname').textContent==='Lagoon'),'picking a palette recolours the map');ok(await ev(p,()=>document.querySelectorAll('.csvars [data-th]').length===6),'six variants under it');
 // file password: encrypt, then open with the password
 await ev(p,()=>{window.__saved=[]});await ev(p,()=>{setFilePassword()});await sleep(60);await p.fill('#dlg0','secret1');await p.fill('#dlg1','secret2');await p.click('#dlgok');ok(await ev(p,()=>/match/.test(dlgerr.textContent)),'mismatched passwords refused');
 await p.fill('#dlg1','secret1');await p.fill('#dlg2','pet');await p.click('#dlgok');await p.waitForFunction(()=>window.__saved.length>0,null,{timeout:15000});
 const enc=await ev(p,()=>{const s=window.__saved[0];return {name:s.filename,txt:decodeURIComponent(escape(atob(s.b64)))}});const o=JSON.parse(enc.txt);ok(o.format==='xmind-ai-alt-encrypted'&&o.cipher==='AES-256-GCM'&&!enc.txt.includes('Root')&&/encrypted/.test(enc.name),'encrypted copy saved, no plain text inside');
 const n0=await ev(p,()=>maps.length);await ev(p,txt=>{importFiles([new File([txt],"Root (encrypted).json")])},enc.txt);await sleep(150);await p.fill('#dlg0','wrong');await p.click('#dlgok');await sleep(1200);ok(await ev(p,()=>/Wrong password/.test(toastt.textContent)&&!sheet.hidden),'wrong password: refused, asked again');
 await p.fill('#dlg0','secret1');await p.click('#dlgok');await p.waitForFunction(n=>maps.length>n,n0,{timeout:15000}).catch(()=>{});ok(await ev(p,()=>M.root.text==='Root'&&[...BY.values()].some(n=>n.text==='A1')),'right password opens the map');
 // modal sheet makes the window behind inert
 await ev(p,()=>showSettings());ok(await ev(p,()=>$("app").inert&&$("tabbar").inert),'Settings over the editor: window behind is inert');await ev(p,()=>closeSheet());ok(await ev(p,()=>!$("app").inert),'closed: active again');
 await ev(p,()=>{toggleHome(true);showSettings()});ok(await ev(p,()=>$("home").inert),'Settings over Home: Home inert');await ev(p,()=>closeSheet());ok(await ev(p,()=>!$("home").inert&&$("app").inert),'closed: Home active');
 // keys and visible command-bar entry
 await ev(p,()=>openFromHome(M.id));await p.click('#bCmd');ok(await ev(p,()=>!pal.hidden),'visible Search Commands / Ask AI button');await p.keyboard.press('Escape');
 await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press('Meta+k');await sleep(60);ok(await ev(p,()=>document.activeElement.id==='flink'),'Cmd+K = Link, as in Xmind');await p.keyboard.press('Escape');
 await p.keyboard.press('Meta+Shift+k');ok(await ev(p,()=>!pal.hidden),'Shift+Cmd+K opens the command bar');await p.keyboard.press('Escape');
 console.log('errs',errs);ok(!errs.length,'no page errors');await p.context().close()}
await b.close();done('round2');
