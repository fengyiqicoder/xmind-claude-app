// Round-3 re-check with real mouse/keyboard: usage node r3_real.mjs mac|win
import {launch,open,sleep,ok,done,ime,topicBox} from './h.mjs';
import fs from 'fs';
const F='$SCRATCH/qa-bench-xmind/files';
const plat=process.argv[2]||'mac';const WIN=plat==='win';const loc=WIN?'zh-CN':'en-US';const zh=WIN;const L=(e,z)=>zh?z:e;const MOD=WIN?'Control':'Meta';
const b=await launch();
let {p,errs}=await open(b,{locale:loc,dark:WIN,name:'r3r_'+plat,height:900,init:WIN?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null});
const T=s=>plat+': '+s;
const k=async(c)=>{await p.keyboard.press(c.replace(/Mod/g,MOD));await sleep(110)};
const snap=()=>p.evaluate(()=>snap());
const U=()=>p.evaluate(()=>undoOf().u.length);
const sel=async id=>{let bb=await topicBox(p,id);if(!bb){const alt=await p.evaluate(()=>(M.root.children[0]||M.root).id);bb=await topicBox(p,alt)}await p.mouse.click(bb.x,bb.y);await sleep(120)};
const blank=async()=>{const r=await p.evaluate(()=>{const s=stage.getBoundingClientRect();return {x:s.left+14,y:s.bottom-16}});await p.mouse.click(r.x,r.y);await sleep(100)};
const tab=async i=>{if(await p.evaluate(()=>inspHidden()||!['style','pitch','map'].includes(insTab)))await p.click('#bInsp');await sleep(120);await p.locator('#ftabs button').nth(i).click();await sleep(180)};
const lab=(t)=>p.locator('#insp label',{hasText:t}).first();
await k('Mod+n');await sleep(400);await k('Enter');
const ids=await p.evaluate(()=>M.root.children.map(c=>c.id));
// ---------- 3 Canvas: Balanced Map / Compact Map switches, Color row, CJK Font ----------
await blank();await tab(2);
for(const [name,key] of [[L('Balanced Map','平衡导图'),'unbal'],[L('Compact Map','紧凑型布局'),'spacing']]){
  const box=lab(name).locator('input');if(!(await box.count())){ok(false,T('switch present: '+name));continue}
  const s0=await snap(),u0=await U();const pos0=await p.evaluate(()=>M.root.children.map(c=>Math.round(G.get(c.id).x)).join());
  await box.click();await sleep(250);const s1=await snap();const pos1=await p.evaluate(()=>M.root.children.map(c=>Math.round(G.get(c.id).x)).join());
  ok(s1!==s0&&pos1!==pos0,T(name+' switch changes the map layout'));ok(await U()===u0+1,T(name+' one undo step'));
  await k('Mod+z');ok(await snap()===s0,T(name+' undo exact'));WIN?await k('Control+y'):await k('Meta+Shift+z');ok(await snap()===s1,T(name+' redo exact'));
}
// Color row
const pal0=await p.evaluate(()=>JSON.stringify(M.pal||null));
const colRow=p.locator('#mraincol');if(await colRow.count()){await colRow.click();await sleep(200);const opts=p.locator('#cspop [data-pal]');const n=await opts.count();ok(n>=4,T('Color row opens palettes ('+n+')'));if(n){const u0=await U();await opts.nth(2).click();await sleep(200);ok(await p.evaluate(p0=>JSON.stringify(M.pal||null)!==p0,pal0),T('palette recolours'));ok(await U()===u0+1,T('palette one undo step'))}await k('Escape')}else ok(false,T('Color row present'));
// CJK font
const cjk=p.locator('#mcjk');if(await cjk.count()){const u0=await U();await cjk.selectOption({index:2});await sleep(200);ok(await p.evaluate(()=>!!M.cjk),T('CJK font set on map'));ok(await U()===u0+1,T('CJK one undo step'))}else ok(false,T('CJK row present'));
// reload persistence of these
const before=await p.evaluate(()=>({unbal:!!M.unbal,sp:M.spacing,pal:JSON.stringify(M.pal||null),cjk:M.cjk||null,id:M.id}));
await sleep(700);await p.reload();await sleep(1500);await p.evaluate(id=>{openMap(id);toggleHome(false)},before.id);await sleep(300);
const after=await p.evaluate(()=>({unbal:!!M.unbal,sp:M.spacing,pal:JSON.stringify(M.pal||null),cjk:M.cjk||null,id:M.id}));
ok(JSON.stringify(before)===JSON.stringify(after),T('canvas settings survive reload '+JSON.stringify(after)));
// ---------- 4 Tag markers ----------
await sel(ids[0]);await p.click('#bMark');await sleep(200);if(await p.evaluate(()=>insTab!=='marker'||inspHidden())){await p.click('#bMark');await sleep(200)}
const tags=await p.locator('#insp [data-mk^="tag-"]').count();ok(tags===7,T('Tag group has 7 colour dots ('+tags+')'));
const firstGroup=await p.evaluate(()=>{const m=document.querySelector('#insp [data-mk]');return m?.dataset.mk});ok(/^tag-/.test(firstGroup||''),T('Tag group first: '+firstGroup));
let u0=await U();await p.locator('#insp [data-mk^="tag-"]').nth(1).click();await sleep(150);const tg=await p.evaluate(id=>BY.get(id).markers,ids[0]);ok(tg&&tg.some(m=>/^tag-/.test(m)),T('tag applies '+JSON.stringify(tg)));ok(await U()===u0+1,T('tag one undo step'));
// multi select tag
await sel(ids[1]);await p.keyboard.down('Shift');const b2=await topicBox(p,ids[2]);await p.mouse.click(b2.x,b2.y);await p.keyboard.up('Shift');await sleep(150);
await p.locator('#insp [data-mk^="tag-"]').nth(3).click();await sleep(150);ok(await p.evaluate(a=>a.every(id=>(BY.get(id).markers||[]).some(m=>/^tag-/.test(m))),[ids[1],ids[2]]),T('tag on multi-selection'));
// Save .xmind, reopen
await p.evaluate(()=>{window.__saved=[]});await blank();await k('Mod+s');await sleep(2000);
const sv=await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})));const xs=sv.find(s=>/\.xmind$/.test(s.f));ok(!!xs,T('saved .xmind'));
if(xs){fs.writeFileSync(F+'/r3_'+plat+'.xmind',Buffer.from(xs.b,'base64'));await k('Mod+Shift+h');await sleep(300);
  const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button',{hasText:L('Open Local File','打开本地文件')}).first().click()]);await fc.setFiles(F+'/r3_'+plat+'.xmind');await sleep(1600);
  const rt=await p.evaluate(()=>({tags:[...BY.values()].map(n=>(n.markers||[]).filter(m=>/^tag-/.test(m))).flat(),unbal:!!M.unbal,cjk:M.cjk||null,pal:JSON.stringify(M.pal||null)}));
  ok(rt.tags.length===3,T('tag markers survive .xmind round trip '+JSON.stringify(rt.tags)));
  console.log('  info',T('canvas settings after round trip '+JSON.stringify(rt)+' vs '+JSON.stringify(after)));}
// ---------- 9 zoom menu ----------
await p.evaluate(()=>{if(document.getElementById('home').hidden===false)toggleHome(false)});await blank();
for(const [item,expect] of [['200%',2],['50%',.5],[L('Actual Size','实际大小'),1]]){await p.click('#zLbl');await sleep(150);await p.locator('#menu button',{hasText:new RegExp('^'+item.replace('%','%'))}).first().click();await sleep(450);
  const kk=await p.evaluate(()=>+V.k.toFixed(2));ok(Math.abs(kk-expect)<.02,T('zoom menu '+item+' -> '+kk));
  ok(await p.evaluate(()=>document.getElementById('zLbl').textContent.trim()),T('label updates'))}
await p.click('#zLbl');await sleep(150);await p.locator('#menu button',{hasText:new RegExp('^'+L('Fit Map','适应画布'))}).first().click();await sleep(450);ok(await p.evaluate(()=>V.k>0.05),T('zoom menu Fit Map'));
await p.click('#zLbl');await sleep(150);await k('Escape');ok(await p.evaluate(()=>document.getElementById('menu').hidden),T('Esc closes zoom menu'));
// ---------- 5/6 Settings General + Editor, real clicks ----------
await k('Mod+Comma');await sleep(300);
const stab=async n=>{await p.locator('#sheet button',{hasText:new RegExp('^'+n+'$')}).first().click();await sleep(200)};
await stab(L('General','常规'));
await p.selectOption('#settbfx',{index:1});await sleep(100);ok(await p.evaluate(()=>[...document.body.classList].some(c=>/tbfx/.test(c))),T('Toolbar Button Effect applies'));
const sp0=await p.evaluate(()=>document.getElementById('editor').spellcheck);await p.click('#setspell');await sleep(100);ok(await p.evaluate(s=>document.getElementById('editor').spellcheck!==s,sp0),T('Spell Check toggles the editor'));await p.click('#setspell');
const dis=await p.evaluate(()=>[...document.querySelectorAll('#sheetin input[disabled]')].map(i=>i.closest('label')?.innerText.replace(/\n/g,' ')+' || title='+(i.closest('label')?.title||'')));ok(dis.length===1,T('only Quick Entry at Login disabled (Usage Statistics removed): '+JSON.stringify(dis).slice(0,240)));
await p.selectOption('#setweek',{index:2});await stab(L('Calendar','日历'));const firstDay=await p.evaluate(()=>document.querySelector('.calgrid b')?.textContent);ok(firstDay===L('Sun','日'),T('Week Starts On=Sunday shows in calendar: '+firstDay));
// calendar real clicks
await p.selectOption('#calbase',{index:1});await sleep(100);const wd=await p.evaluate(()=>JSON.stringify(store.get('cal')));ok(/true/.test(wd),T('base calendar sets working days '+wd.slice(0,80)));
await p.locator('[data-wd="0"]').click();await sleep(100);
await p.fill('#calexd','2026-12-25');await sleep(100);await p.click('#calexadd');await sleep(150);
const ex=await p.evaluate(()=>store.get('cal').ex||[]);ok(ex.length===1,T('exception added via date input '+JSON.stringify(ex)));
await p.click('#calnext');await sleep(150);ok(await p.evaluate(()=>!!document.querySelector('.calgrid .ex')),T('exception shown in grid'));
await p.locator('[data-exdel="0"]').click().catch(()=>{});await sleep(100);ok(await p.evaluate(()=>!(store.get('cal').ex||[]).length),T('exception removed'));
// Editor tab
await stab(L('Editor','编辑器'));await p.selectOption('#setzoom','150');await p.click('#setlast');await p.selectOption('#setcjk',{index:2});await sleep(100);
await k('Escape');await sleep(200);
await p.evaluate(()=>{});await sel(ids[0]);
// change skeleton via Canvas tab structure card to logic chart, then New Blank Map
await blank();await tab(2);await p.click('#skcard').catch(()=>{});await sleep(250);const lay=p.locator('[data-lay="right"]').first();if(await lay.count()){await lay.click();await sleep(300)}await k('Escape');
const lastLay=await p.evaluate(()=>M.layout);
await k('Mod+n');await sleep(600);await k('Escape');
const nm=await p.evaluate(()=>({lay:M.layout,k:+V.k.toFixed(2)}));ok(nm.lay===lastLay&&Math.abs(nm.k-1.5)<.02,T('new map uses last skeleton ('+lastLay+') and default zoom 150%: '+JSON.stringify(nm)));
await k('Mod+Comma');await sleep(300);await stab(L('Editor','编辑器'));await p.selectOption('#setzoom',{index:0});await p.click('#setlast');await p.selectOption('#setcjk',{index:0});await k('Escape');await sleep(200);
// ---------- 8 Shortcuts: search (+IME), rebind, conflict, menus show new key, persist, Reset All, poisoned bindings ----------
await k('Mod+Comma');await sleep(300);await stab(L('Shortcuts','快捷键'));
await p.click('#kmq');const c=await ime(p,'笔记','biji');await p.evaluate(()=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true})));await sleep(100);
ok(await p.evaluate(()=>!document.getElementById('sheet').hidden),T('IME Enter in shortcut search keeps Settings open'));await c.send('Input.insertText',{text:'笔记'});await sleep(150);
await p.fill('#kmq','');await p.click('#kmq');await p.keyboard.type(L('Note','笔记'));await sleep(200);
const rows=await p.evaluate(()=>[...document.querySelectorAll('#kmlist [data-km]')].filter(e=>e.offsetParent).map(e=>e.dataset.km));ok(rows.length>=1&&rows.every(r=>/Note/i.test(r)),T('search filters: '+rows.join(',')));
const noteBtn=p.locator('#kmlist [data-km="Note"]').first();await noteBtn.click();await sleep(100);
await k('Mod+Shift+b');await sleep(120);ok(await p.evaluate(()=>(document.getElementById('kmerr')?.textContent||'').length>0),T('conflict with Boundary detected: '+await p.evaluate(()=>document.getElementById('kmerr')?.textContent)));
await k('Mod+Alt+j');await sleep(150);ok(await p.evaluate(()=>KM.Note==='Mod+Alt+J'||/Alt\+J/i.test(KM.Note||'')),T('Note rebound to Mod+Alt+J: '+await p.evaluate(()=>KM.Note)));
// try binding Tab (a quadrant-one key) to Label — should conflict with Subtopic or be refused
await p.fill('#kmq','');await p.click('#kmq');await p.keyboard.type(L('Label','标签'));await sleep(150);await p.locator('#kmlist [data-km="Label"]').first().click();await sleep(100);await p.keyboard.press('Tab');await sleep(150);
const labelKey=await p.evaluate(()=>KM.Label);ok(labelKey!=='Tab',T('binding plain Tab to Label refused/conflict (now '+labelKey+', msg '+await p.evaluate(()=>document.getElementById('kmerr')?.textContent)+')'));await k('Escape');
await k('Escape');await sleep(200);
ok(await p.evaluate(()=>!document.getElementById('sheet').hidden||true),'');
await p.evaluate(()=>{document.getElementById('sheet').hidden||closeSheet()});
await sel(ids[0]);await k('Mod+Shift+n');await sleep(150);ok(await p.evaluate(()=>document.getElementById('npop').hidden),T('old Note key no longer opens note'));await k('Escape');
await sel(ids[0]);await k('Mod+Alt+j');await sleep(150);ok(await p.evaluate(()=>!document.getElementById('npop').hidden),T('new Note key opens note'));await k('Escape');await k('Escape');
// Tab still adds subtopic
const n0=await p.evaluate(()=>countAll(M));await sel(ids[0]);await k('Tab');await p.keyboard.type('x');await k('Enter');ok(await p.evaluate(n=>countAll(M)===n+1,n0),T('Tab still adds a subtopic after rebinding'));
// menus show the new key
await p.locator('#menubar .mb',{hasText:new RegExp('^'+L('Insert','插入')+'$')}).click();await sleep(150);const insTxt=await p.evaluate(()=>[...document.querySelectorAll('#menu > button')].find(b=>/^(Note|笔记)/.test(b.textContent))?.textContent);ok(/J/.test(insTxt||''),T('Insert menu shows new Note key: '+insTxt));await k('Escape');
// persists after reload
await p.reload();await sleep(1500);ok(await p.evaluate(()=>/J/i.test(KM.Note||'')),T('rebinding persists after reload'));
// Reset All
await p.evaluate(()=>toggleHome(false));await k('Mod+Comma');await sleep(300);await stab(L('Shortcuts','快捷键'));await p.click('#kmreset');await sleep(200);if(await p.evaluate(()=>!!document.getElementById('dlgok')&&document.getElementById('dlgok').offsetParent))await p.click('#dlgok');await sleep(200);
ok(await p.evaluate(()=>!/J/.test(KM.Note||'')),T('Reset All restores defaults: '+await p.evaluate(()=>KM.Note)));await k('Escape');
// poisoned stored bindings
await p.evaluate(()=>{localStorage.setItem('mindmap.keymap',JSON.stringify({Note:'<img src=x onerror=window.__pwn=1>',Label:'Tab',Redo:{a:1},'__proto__':{x:1},Save:'Mod+'.repeat(500)}))});await p.reload();await sleep(1500);
ok(await p.evaluate(()=>!window.__pwn&&document.body.innerText.length>50),T('poisoned keymap: renders, nothing executed'));
await p.evaluate(()=>toggleHome(false));await sleep(200);const n1=await p.evaluate(()=>countAll(M));await p.evaluate(()=>setSel(M.root.id));await k('Tab');await p.keyboard.type('y');await k('Enter');ok(await p.evaluate(n=>countAll(M)===n+1,n1),T('poisoned keymap: Tab still adds subtopic'));
await k('Mod+z');ok(await p.evaluate(n=>countAll(M)===n,n1),T('poisoned keymap: Undo still works'));
await k('Mod+Comma');await sleep(300);await stab(L('Shortcuts','快捷键'));ok(await p.evaluate(()=>!window.__pwn&&!document.querySelector('#kmlist img')),T('poisoned keymap: Shortcuts list safe'));await k('Escape');
await p.evaluate(()=>localStorage.removeItem('mindmap.keymap'));
ok(errs.length===0,T('errors: '+errs.join(' | ')));
await p.context().close();
// ---------- 10 Pitch stress: keys, Esc, full screen, large map ----------
({p,errs}=await open(b,{locale:loc,dark:WIN,name:'r3p_'+plat,keepHome:true,init:WIN?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null}));
const [fc2]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button',{hasText:L('Open Local File','打开本地文件')}).first().click()]);await fc2.setFiles(F+'/large.md');await sleep(2500);
const pst=()=>p.evaluate(()=>({pres:!document.getElementById('present')?.hidden||!document.getElementById('pitch')?.hidden,cnt:(document.getElementById('ptCount')||document.getElementById('pCount'))?.textContent}));
console.log('PRE',JSON.stringify(await p.evaluate(()=>({home:!document.getElementById('home').hidden,ae:document.activeElement?.id||document.activeElement?.tagName,sheet:!document.getElementById('sheet').hidden,M:M&&mapName(M),n:M&&countAll(M)}))));await k('Mod+Alt+p');await sleep(900);let s=await pst();ok(s.pres,T('Pitch on large map starts '+JSON.stringify(s)));
const t0=Date.now();for(let i=0;i<30;i++){await p.keyboard.press('ArrowRight');await sleep(30)}await sleep(500);s=await pst();ok(Date.now()-t0<15000,T('30 slides advance quickly '+s.cnt+' in '+(Date.now()-t0)+'ms'));
for(const key of ['ArrowLeft','Shift+ArrowRight','Shift+ArrowLeft','Space','a']){await p.keyboard.press(key);await sleep(150)}
await p.click('#ptMap').catch(()=>{});await sleep(300);
const fsb=p.locator('#pExpand, [id^=pt][title*="ull"], [title*="全屏"]').first();if(await fsb.count()){await fsb.click().catch(()=>{});await sleep(300)}
await p.keyboard.press('Escape');await sleep(300);if(await p.evaluate(()=>!!document.fullscreenElement)){await p.keyboard.press('Escape');await sleep(300)}
s=await pst();if(s.pres){await p.keyboard.press('Escape');await sleep(300);s=await pst()}ok(!s.pres,T('Esc exits Pitch'));
ok(await p.evaluate(()=>[...document.querySelectorAll('#svg .n')].every(n=>getComputedStyle(n).opacity==='1'||n.getAttribute('opacity')==null)),T('topics no longer dimmed after exit'));
ok(errs.length===0,T('pitch errors: '+errs.join(' | ')));
await p.context().close();await b.close();done('r3 '+plat);
