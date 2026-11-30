import {launch,open,ok,done,sleep,topicBox,S} from './h.mjs';
const b=await launch();
const st=p=>p.evaluate(()=>({sel:BY.get(selId)?.text,editing:!!editing,ed:editor.value,n:countAll(M)}));
const click=async(p,t)=>{const g=await topicBox(p,t);await p.mouse.click(g.x,g.y);await sleep(60)};
const findN=(p,t)=>p.evaluate(t=>!![...BY.values()].find(n=>n.text===t),t);

// ---------- A. Windows: every Ctrl path ----------
{const WIN='Object.defineProperty(Navigator.prototype,"platform",{get:()=>"Win32"});';
 const {p,errs}=await open(b,{name:'win',init:WIN});const K=k=>p.keyboard.press(k);
 ok(await p.evaluate(()=>!isMac),'Windows detected');
 await p.click('#menubar [data-m="Edit"]');const lbl=await p.evaluate(()=>[...document.querySelectorAll('#menu button')].map(b=>b.textContent).join('|'));ok(/Ctrl\+Z/.test(lbl)&&!/⌘/.test(lbl),'menu shows Ctrl shortcuts: '+lbl.slice(0,80));await K('Escape');
 await p.evaluate(async()=>{const m=await createMap();setSel(m.root.id);startEdit(m.root.id)});await sleep(200);await p.keyboard.type('Plan');await K('Enter');
 await K('Tab');await p.keyboard.type('A');await K('Enter');await K('Enter');await p.keyboard.type('B');await K('Enter');
 await K('Control+Enter');await sleep(60);await p.keyboard.type('P');await K('Enter');ok(await p.evaluate(()=>M.root.children[1]?.text==='P'&&M.root.children[1].children[0]?.text==='B'),'Ctrl+Enter parent topic');
 await K('Control+z');await sleep(40);ok(await p.evaluate(()=>M.root.children[1]?.text!=='P'),'Ctrl+Z undo');
 await K('Control+Shift+z');await sleep(40);ok(await p.evaluate(()=>M.root.children[1]?.text==='P'),'Ctrl+Shift+Z redo');
 await click(p,'A');await K('Control+d');ok(await p.evaluate(()=>M.root.children.filter(c=>c.text==='A').length===2),'Ctrl+D duplicate');await K('Control+z');
 await click(p,'P');await K('Control+/');ok(await p.evaluate(()=>!!BY.get(selId).collapsed),'Ctrl+/ fold');await K('Control+/');
 await K('Control+1');ok(await p.evaluate(()=>BY.get(selId).markers?.includes('priority-1')),'Ctrl+1 priority');
 await K('Control+Shift+n');await sleep(60);ok(await p.evaluate(()=>document.activeElement.id==='fnote'),'Ctrl+Shift+N note');await K('Escape');
 await click(p,'P');await K('Control+Shift+l');await sleep(60);ok(await p.evaluate(()=>document.activeElement.id==='flabels'),'Ctrl+Shift+L label');await K('Escape');
 await click(p,'P');await K('Control+k');await sleep(60);ok(await p.evaluate(()=>document.activeElement.id==='flink'),'Ctrl+K link (Xmind)');await K('Escape');
 await click(p,'P');await K('Control+Shift+b');await sleep(60);ok(await p.evaluate(()=>(M.root.bounds||[]).length===1),'Ctrl+Shift+B boundary');await K('Escape');
 await click(p,'A');await K('Control+]');await sleep(60);await p.keyboard.type('S');await K('Enter');ok(await p.evaluate(()=>(M.root.sums||[]).length===1),'Ctrl+] summary');
 await click(p,'A');await K('Control+Shift+r');await sleep(60);await click(p,'B');await sleep(60);await K('Escape');await K('Escape');ok(await p.evaluate(()=>M.rels.length===1),'Ctrl+Shift+R relationship');
 await K('Control+r');ok((await st(p)).sel==='Plan','Ctrl+R central topic');
 await K('Control+0');ok(await p.evaluate(()=>Math.abs(V.k-1)<.001),'Ctrl+0 actual size');await K('Control+=');ok(await p.evaluate(()=>V.k>1.05),'Ctrl+= zoom in');await K('Control+-');
 await click(p,'P');await K('Control+;');ok(await p.evaluate(()=>!!focusId),'Ctrl+; branch only');await K('Control+;');
 await K('Control+Alt+f');ok(await p.evaluate(()=>document.body.classList.contains('zen')),'Ctrl+Alt+F ZEN');await K('Control+Alt+f');
 await K('Control+f');ok(await p.evaluate(()=>!find.hidden),'Ctrl+F find');await K('Escape');
 await p.evaluate(()=>stage.focus());await K('Control+Shift+k');await sleep(80);ok(await p.evaluate(()=>!document.getElementById('pal').hidden),'Ctrl+Shift+K palette / Ask Claude');await K('Escape');
 /* native Ctrl+C/V can't be emulated in Mac Chrome (copy/paste events come from the OS shortcut); use Edit menu instead */await click(p,'A');await p.click('#menubar [data-m="Edit"]');await p.click('#menu button:has-text("Copy") >> nth=0');await click(p,'B');await p.click('#menubar [data-m="Edit"]');await p.click('#menu button:has-text("Paste") >> nth=0');await sleep(150);ok(await p.evaluate(()=>[...BY.values()].filter(n=>n.text==='A').length>=2),'Edit › Copy / Paste on Windows');
 await click(p,'P');await K('Control+Backspace');ok(await p.evaluate(()=>!M.root.children.some(c=>c.text==='P')&&M.root.children.some(c=>c.text==='B')),'Ctrl+Backspace delete single');
 await K('Control+a');ok(await p.evaluate(()=>sel.size>=3),'Ctrl+A');
 await K('Meta+z');ok(await p.evaluate(()=>!M.root.children.some(c=>c.text==='P')),'Meta+Z does nothing on Windows');
 await p.evaluate(()=>stage.focus());await K('Control+Alt+c');await K('Control+Alt+0');
 console.log('win errs',errs);ok(!errs.length,'Windows: no errors');await p.context().close()}

// ---------- B. IME in every text field: Enter during composition does nothing ----------
{const {p,errs}=await open(b,{name:'ime',locale:'zh-CN'});
 const fireComp=(sel)=>p.evaluate(sel=>{const el=document.querySelector(sel);el.focus();for(const t of ['keydown','keypress','keyup'])el.dispatchEvent(new KeyboardEvent(t,{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true}));return document.activeElement===el},sel);
 await p.evaluate(()=>setSel(M.root.children[0].id));const n0=await p.evaluate(()=>countAll(M));
 // selected topic: composing then Enter
 const c=await (await import('./h.mjs')).ime(p,'你好','nihao');await p.evaluate(()=>{for(const t of ['keydown'])document.activeElement.dispatchEvent(new KeyboardEvent(t,{key:'Enter',keyCode:229,isComposing:true,bubbles:true}))});await sleep(50);
 ok(await p.evaluate(n0=>countAll(M)===n0,n0),'IME Enter on selected topic adds nothing');await c.send('Input.insertText',{text:'你好'});await sleep(60);await p.keyboard.press('Enter');await sleep(60);
 ok(await p.evaluate(()=>/你好/.test(M.root.children[0].text)),'Chinese typed into selected topic: '+await p.evaluate(()=>M.root.children[0].text));
 await p.keyboard.press('Meta+z');
 for(const [name,open,sel,check] of [
  ['note',()=>fieldPop('note'),'#fnote',()=>!npop.hidden],
  ['label',()=>fieldPop('label'),'#flabels',()=>!npop.hidden],
  ['link',()=>fieldPop('link'),'#flink',()=>!npop.hidden],
  ['callout',()=>fieldPop('callout'),'#fcallout',()=>!npop.hidden],
  ['equation',()=>eqPop(),'#feq',()=>!npop.hidden&&!M.root.children[0].image],
  ['find',()=>openFind(),'#findq',()=>!find.hidden],
  ['ask',()=>openInsp('ai'),'#askin',()=>!window.__prompts.length],
  ['palette',()=>openPalette(),'#palq',()=>!document.getElementById('pal').hidden],
 ]){await p.evaluate(()=>setSel(M.root.children[0].id));try{await p.evaluate(`(${open})()`)}catch(e){console.log('open fail',name,e.message)}await sleep(60);
   if(name==='label'||name==='equation'||name==='ask'||name==='palette')await p.fill(sel,'测试');
   await fireComp(sel);await sleep(80);ok(await p.evaluate(`(${check})()`),'IME Enter ignored in '+name);await p.keyboard.press('Escape');await p.keyboard.press('Escape');}
 // sheet rename + outliner row
 await p.evaluate(()=>renameSheet(M.id));await sleep(50);await fireComp('.stin');ok(await p.evaluate(()=>!!document.querySelector('.stin')),'IME Enter ignored in sheet rename');await p.keyboard.press('Escape');
 await p.evaluate(()=>setView('outline'));await sleep(100);const nb=await p.evaluate(()=>countAll(M));await fireComp('#odoc .ot');ok(await p.evaluate(nb=>countAll(M)===nb,nb),'IME Enter ignored in outliner');await p.evaluate(()=>setView('map'));
 console.log('ime errs',errs);ok(!errs.length,'IME: no errors');await p.context().close()}

// ---------- C. Two tabs ----------
{const {p,ctx,errs}=await open(b,{name:'tab'});await sleep(300);
 const q=await ctx.newPage();const e2=[];q.on('pageerror',e=>e2.push(e.message));await q.goto(p.url());await sleep(900);await q.evaluate(()=>{if(!home.hidden)toggleHome(false)});
 await p.evaluate(()=>{setSel(M.root.id)});await p.evaluate(()=>stage.focus());await p.keyboard.press('Tab');await p.keyboard.type('From tab A');await p.keyboard.press('Enter');await sleep(900);
 ok(await q.evaluate(()=>[...BY.values()].some(n=>n.text==='From tab A')),'tab B sees tab A\'s new topic');
 await q.evaluate(()=>{setSel(M.root.id);stage.focus()});await q.keyboard.press('Tab');await q.keyboard.type('From tab B');await q.keyboard.press('Enter');await sleep(900);
 ok(await p.evaluate(()=>[...BY.values()].some(n=>n.text==='From tab B')&&[...BY.values()].some(n=>n.text==='From tab A')),'tab A has both edits');
 await p.reload();await sleep(900);ok(await p.evaluate(()=>{const m=maps.find(x=>JSON.stringify(x.root).includes('From tab A'));return !!m&&JSON.stringify(m.root).includes('From tab B')}),'after reload both edits are stored');
 console.log('tab errs',errs,e2);ok(!errs.length&&!e2.length,'two tabs: no errors');await ctx.close()}

// ---------- D. Malicious files ----------
{const {p,errs}=await open(b,{name:'evil'});
 for(const f of ['evil.opml','evil.mm','evil.md','evil.xmind','evil.json']){const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.evaluate(()=>document.getElementById('file').click())]);await fc.setFiles(`${S}/samples/evil/${f}`);await sleep(700);
  await p.evaluate(()=>{setAllCollapsed&&setAllCollapsed(null)});await sleep(100);
  const r=await p.evaluate(()=>({pwn:window.__pwn,bad:[...document.querySelectorAll('*')].some(e=>[...e.attributes].some(a=>/^on/i.test(a.name)))||!!document.querySelector('#vp script,#vp img,#vp foreignObject img,#sheets img')||[...document.querySelectorAll('#maplist img')].some(i=>!/^data:image\/svg\+xml;charset=utf-8,/.test(i.getAttribute('src'))),jsl:[...BY.values()].some(n=>/^\s*javascript:/i.test(n.link||'')),col:[...BY.values()].some(n=>(n.color&&!/^#[0-9a-f]{3,8}$/i.test(n.color))||(n.fill&&!/^#[0-9a-f]{3,8}$/i.test(n.fill)))}));
  ok(!r.pwn&&!r.bad&&!r.jsl&&!r.col,`${f}: nothing executes, no handlers, no js links, colors clean `+JSON.stringify(r));
  // click the link icons / open link
  await p.evaluate(()=>{for(const n of BY.values())if(n.link)try{openLink(n.link)}catch{}});await sleep(100);ok(!(await p.evaluate(()=>window.__pwn)),`${f}: opening links runs nothing`)}
 // export everything after import still works
 await p.evaluate(async()=>{for(const k of ['md','opml','svg','xmind','mm','docx','xlsx'])await doExport(k)});await sleep(500);ok(await p.evaluate(()=>window.__saved.length>=7),'exports after evil import work: '+await p.evaluate(()=>window.__saved.length));
 const svg=await p.evaluate(()=>{const s=window.__saved.find(x=>x.filename.endsWith('.svg'));return s?decodeURIComponent(escape(atob(s.b64))):''});ok(!/<script|onerror=|onload=/i.test(svg),'exported SVG has no script/handlers');
 // poisoned localStorage + reload
 await p.evaluate(()=>{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/recent|maps|mindmap/.test(k)){try{const v=localStorage.getItem(k);localStorage.setItem(k,v.replace(/"text":"[^"]*"/g,'"text":"<img src=x onerror=window.__pwn=99>"'))}catch{}}}localStorage.setItem('mindmap.askdraft','"<img src=x onerror=window.__pwn=98>"');localStorage.setItem('mindmap.theme','"\\"><script>window.__pwn=97</script>"')});
 await p.reload();await sleep(1000);ok(!(await p.evaluate(()=>window.__pwn)),'poisoned localStorage: nothing runs');
 console.log('evil errs',errs);ok(!errs.filter(e=>!/couldn't|import/i.test(e)).length,'evil: no page errors');await p.context().close()}

// ---------- E. widths, dark, storage throwing, installed window ----------
for(const w of [400,600,900,1280]){for(const dark of [false,true]){const {p,errs}=await open(b,{name:'w'+w,width:w,dark,stub:{tools:true,desktop:true}});
  const r=await p.evaluate(()=>({sw:document.scrollingElement.scrollWidth,iw:innerWidth,opts:window.__winopts||null}));
  ok(r.sw<=r.iw+1,`${w}px ${dark?'dark':'light'}: no horizontal scroll (${r.sw}/${r.iw})`);
  // every visible control hit-testable, none in the 8px drag strip, none in drag region without no-drag
  const bad=await p.evaluate(dh=>{const out=[];for(const el of document.querySelectorAll('button,input,select,textarea:not(#editor),a,[contenteditable]')){const r=el.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue;let hid=false;for(let e=el;e;e=e.parentElement)if(e.hidden||getComputedStyle(e).display==='none')hid=true;if(hid)continue;if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)continue;const x=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),y=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const t=document.elementFromPoint(x,y);if(t&&t!==el&&!el.contains(t)&&!t.contains(el))out.push('covered:'+(el.id||el.className||el.textContent).toString().slice(0,30)+' by '+(t.id||t.className));if(r.top<dh&&dh)out.push('dragstrip:'+(el.id||el.textContent).slice(0,20));const ar=getComputedStyle(el).getPropertyValue('app-region')||getComputedStyle(el).webkitAppRegion;if(ar==='drag')out.push('drag:'+(el.id||el.textContent).slice(0,20))}return out},r.opts?.dragHeight||0);
  ok(!bad.length,`${w}px ${dark?'dark':'light'}: controls reachable `+bad.slice(0,5).join(', '));
  if(w===400||(w===1280&&dark))await p.screenshot({path:`${S}/shots/w${w}${dark?'_dark':''}.png`});
  if(w===1280&&!dark)ok(r.opts&&r.opts.dragHeight===8&&r.opts.titleBarStyle==='hiddenInset','installed window options '+JSON.stringify(r.opts));
  ok(!errs.length,`${w}px errors `+errs.join(';'));await p.context().close()}}
{const {p,errs}=await open(b,{name:'nols',storageThrow:true});await p.evaluate(()=>{setSel(M.root.id);stage.focus()});await p.keyboard.press('Tab');await p.keyboard.type('x');await p.keyboard.press('Enter');ok(await findN(p,'x'),'storage throwing: editing works');ok(!errs.length,'storage throwing: no errors '+errs.join(';'));await p.context().close()}

// ---------- F. smoke: click every visible top/bottom bar button, Esc ----------
{const {p,errs}=await open(b,{name:'smoke'});await p.evaluate(()=>setSel(M.root.children[0].id));
 const ids=await p.evaluate(()=>[...document.querySelectorAll('#bar button,#status button,#sbar button,#sheets button,.itabs button')].filter(b=>b.offsetParent&&b.id&&!b.disabled).map(b=>b.id));
 for(const id of ids){if(['bImport'].includes(id))continue;try{await p.click('#'+id,{timeout:1500})}catch(e){ok(false,'click '+id+' '+e.message.slice(0,60))}await sleep(120);await p.keyboard.press('Escape');await p.keyboard.press('Escape');if(await p.evaluate(()=>!pitch?.hidden))await p.keyboard.press('q');if(await p.evaluate(()=>document.body.classList.contains('zen')))await p.evaluate(()=>toggleZen());if(await p.evaluate(()=>!home.hidden))await p.evaluate(()=>toggleHome(false));if(await p.evaluate(()=>view!=='map'))await p.evaluate(()=>setView('map'))}
 ok(ids.length>15,'smoke clicked '+ids.length+' buttons: '+ids.join(' '));
 // every menu item (non-export, non-destructive) runs without errors
 const groups=['Edit','Insert','Tools','View','Help'];let cnt=0;
 for(const g of groups){const n=await p.evaluate(g=>MENUS().find(x=>x[0]===g)[1].length,g);for(let i=0;i<n;i++){await p.evaluate(()=>{if(!home.hidden)toggleHome(false);if(view!=='map')setView('map');if(!M.root.children[0])return;setSel(M.root.children[0].id)});
   const it=await p.evaluate(([g,i])=>{const it=MENUS().find(x=>x[0]===g)[1][i];return it==='-'||it.sub||it.disabled?null:it.label},[g,i]);if(!it||/Delete|Cut|Map Shot|Print/.test(it))continue;
   await p.evaluate(([g,i])=>{try{const r=MENUS().find(x=>x[0]===g)[1][i].fn();if(r&&r.catch)r.catch(()=>{})}catch(e){window.__menuErr=(window.__menuErr||'')+e.message}},[g,i]);cnt++;await sleep(120);
   await p.keyboard.press('Escape');await p.keyboard.press('Escape');await p.evaluate(()=>{if(typeof presenting!=='undefined'&&presenting)try{stopPresent()}catch{};if(!document.getElementById('pitch')?.hidden)try{exitPitch()}catch{};if(document.body.classList.contains('zen'))toggleZen();document.getElementById('sheet').hidden=true;if(editing)finishEdit()})}}
 ok(!(await p.evaluate(()=>window.__menuErr)),'menu items ran: '+cnt+' '+(await p.evaluate(()=>window.__menuErr||'')));
 console.log('smoke errs',errs);ok(!errs.length,'smoke: no errors');await p.context().close()}
done('deep');await b.close();
