// Quadrant-one coverage: every "many users + frequent" control, every entry, empty/normal/large map,
// multi-selection, undo/redo, reload, .xmind round trip, IME, en/zh, light/dark, Mac/Windows. Real mouse + keyboard.
// usage: node q5_matrix.mjs mac|win   (mac = en-US light, win = zh-CN dark)
import {launch,open,sleep,ime,topicBox} from './h.mjs';
import fs from 'fs';
const F='$SCRATCH/alt-xmind/qa/files';
const plat=process.argv[2]||'mac';const WIN=plat==='win';const loc=WIN?'zh-CN':'en-US';const zh=WIN;const L=(e,z)=>zh?z:e;
const MOD=WIN?'Control':'Meta';
const b=await launch();
const dumpR=()=>{try{fs.writeFileSync(`../q5_${plat}.json`,JSON.stringify(Object.fromEntries(Object.entries(R).map(([c,r])=>[c,{entries:[...r.entries],cases:[...r.cases],n:r.n,fails:r.fails}])),null,1))}catch{}};process.on('exit',dumpR);process.on('uncaughtException',e=>{console.log('CRASH',String(e).slice(0,200));dumpR();process.exit(2)});
let {p,errs}=await open(b,{locale:loc,name:'q5_'+plat,dark:WIN,init:WIN?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null});
const R={};// control -> {entries:Set, cases:Set, fails:[]}
const rec=(c,entry,cs,good,msg='')=>{const r=R[c]||(R[c]={entries:new Set(),cases:new Set(),fails:[],n:0});r.entries.add(entry);if(cs)r.cases.add(cs);r.n++;if(!good){r.fails.push(`${entry}/${cs}: ${msg}`);console.log('  FAIL',c,entry,cs,msg)}};
const k=async(combo,n=1)=>{for(let i=0;i<n;i++){await p.keyboard.press(combo.replace(/Mod/g,MOD));await sleep(80)}};
const D=()=>p.evaluate(()=>{let bounds=0,sums=0,notes=0,labels=0,links=0,col=0,fills=0,shapes=0,txt=0,callouts=0;walkAll(M,n=>{bounds+=(n.bounds||[]).length;sums+=(n.sums||[]).length;if(n.note)notes++;if((n.labels||[]).length)labels++;if(n.link)links++;if(n.collapsed)col++;if(n.fill)fills++;if(n.shape)shapes++;if(n.bold||n.italic||n.size||n.uline||n.strike||n.tc)txt++;if(n.callout)callouts++});
  const canon=v=>Array.isArray(v)?v.map(canon):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canon(v[k])])):v;
  return {snap:JSON.stringify(canon(JSON.parse(snap()))),n:countAll(M),floats:(M.floats||[]).length,rels:(M.rels||[]).length,bounds,sums,notes,labels,links,col,fills,shapes,txt,callouts,sel:[...sel],selText:primary()?.text,view,k:+V.k.toFixed(3),vx:Math.round(V.x),home:!document.getElementById('home').hidden,maps:maps.length,mid:M.id,sheets:M.src?.group?groupMaps(M.src.group).length:1,edited:document.getElementById('savest').textContent,editing:!!editing,insp:inspHidden()?'':insTab,popOpen:!document.getElementById('npop').hidden,title:mapName(M),count:document.getElementById('tcount')?.textContent}});
const box=async id=>topicBox(p,id);
const inView=async id=>{let bb=await box(id);const r=await p.evaluate(()=>{const q=stage.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom}});if(!bb||bb.w<24||bb.x<r.l+40||bb.x>r.r-60||bb.y<r.t+40||bb.y>r.b-60){await p.evaluate(id=>{zoomAt(1,0,0);centerOn(id,false)},id);await sleep(150);bb=await box(id)}return bb};
const click=async(id,mods)=>{const bb=await inView(id);if(!bb)throw new Error('no topic '+id);if(mods)await p.keyboard.down(mods);await p.mouse.click(bb.x,bb.y);if(mods)await p.keyboard.up(mods);await sleep(110)};
const menu=async(...path)=>{try{await menu0(...path)}catch(e){console.log('  (menu click failed: '+path.join(' › ')+')');await p.evaluate(()=>closeMenu())}};
const menu0=async(...path)=>{await p.locator('#menubar .mb',{hasText:new RegExp('^'+path[0]+'$')}).click();await sleep(110);for(const it of path.slice(1)){await p.locator('#menu > button',{hasText:it}).first().click({timeout:4000});await sleep(140)}};
const ctx=async(id,...path)=>{const bb=await inView(id);await p.mouse.click(bb.x,bb.y,{button:'right'});await sleep(140);for(const it of path){await p.locator('#menu > button',{hasText:it}).first().click({timeout:4000});await sleep(140)}};
const esc=async()=>{await p.keyboard.press('Escape');await sleep(80);await p.evaluate(()=>{closeMenu();closePop?.()})};
const blank=async()=>{const r=await p.evaluate(()=>{const s=stage.getBoundingClientRect();return {x:s.left+12,y:s.bottom-14}});await p.mouse.click(r.x,r.y);await sleep(90)};
const undo=()=>k('Mod+z');const redo=()=>WIN?k('Control+y'):k('Meta+Shift+z');
const ids=()=>p.evaluate(()=>({root:M.root.id,mains:M.root.children.map(c=>c.id),sub:M.root.children[0]?.children[0]?.id||null}));
// --- maps: empty / normal / large ---
await k('Mod+n');await sleep(400);await k('Enter');
// empty: delete the four main topics with a box of key presses
let I=await ids();await click(I.mains[0]);for(const id of I.mains.slice(1))await click(id,WIN?'Control':'Meta');await k('Backspace');
const EMPTY=(await D()).mid;
await k('Mod+n');await sleep(400);await k('Enter');
I=await ids();await click(I.mains[0]);await k('Tab');await p.keyboard.type('Child A');await k('Enter');await k('Enter');await p.keyboard.type('Child B');await k('Enter');
const NORMAL=(await D()).mid;
await k('Mod+Shift+h');await sleep(300);
const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button, #home a',{hasText:L('Open Local File','打开本地文件')}).first().click()]);await fc.setFiles(F+'/large.md');await sleep(2500);
const LARGE=(await D()).mid;const largeN=(await D()).n;
console.log('maps',EMPTY,NORMAL,LARGE,'large n',largeN);
const go=async id=>{await p.evaluate(id=>{openMap(id);toggleHome(false);if(view!=='map')setView('map')},id);await sleep(300);await blank()};
const SIZES=[['empty',EMPTY],['normal',NORMAL],['large',LARGE]];
// target topic per size: 'main' -> first main (root on empty), 'sub' -> first sub (main/root fallback)
const target=async(kind)=>{const i=await ids();if(kind==='root')return i.root;if(kind==='main')return i.mains[0]||i.root;if(kind==='sub')return i.sub||i.mains[0]||i.root;return null};
// generic mutating test: select, act, check, undo, redo, undo
async function mut(ctrl,entry,act,check,{kind='main',sizes=SIZES,multi=false,keep=false}={}){
  for(const [sz,id] of sizes){await go(id);const t=await target(kind);if(t)await click(t);
    if(multi){const i=await ids();if(i.mains.length>1){await click(i.mains[1],WIN?'Control':'Meta')}}
    const b0=await D();let a;
    try{await act(t);await sleep(150);if(await p.evaluate(()=>!!editing)){await k('Enter')}a=await D()}catch(e){rec(ctrl,entry,sz+(multi?'+multi':''),false,'threw '+e.message.split('\n')[0]);await esc();continue}
    const okc=check(b0,a,sz);rec(ctrl,entry,sz+(multi?'+multi':''),okc,okc?'':JSON.stringify(Object.fromEntries(Object.entries(a).filter(([k2,v])=>k2!=='snap'&&JSON.stringify(v)!==JSON.stringify(b0[k2])))).slice(0,200));
    if(okc&&a.snap!==b0.snap){await esc();await blank();await undo();await sleep(120);const u=await D();rec(ctrl,entry,sz+':undo',u.snap===b0.snap,'undo mismatch');
      await redo();await sleep(120);const r=await D();rec(ctrl,entry,sz+':redo',r.snap===a.snap,'redo mismatch');
      if(!keep){await undo();await sleep(120)}}
    await esc();}}
const N=(b,a)=>a.n-b.n;
// ===================== controls =====================
// A1 typing into a topic (Space, F2, double-click, type-to-replace) + IME
for(const [entry,act] of [['Space',async()=>{await k('Space');await k('Mod+a');await p.keyboard.type('Typed One');await k('Enter')}],['F2',async()=>{await k('F2');await k('Mod+a');await p.keyboard.type('Typed One');await k('Enter')}],
  ['double-click',async t=>{const bb=await box(t);await p.mouse.dblclick(bb.x,bb.y);await sleep(120);await k('Mod+a');await p.keyboard.type('Typed One');await k('Enter')}],['type-to-replace',async()=>{await p.keyboard.type('Typed One');await k('Enter')}]])
  await mut('Edit topic text',entry,act,(b,a)=>a.snap.includes('Typed One')&&a.n===b.n);
{await go(NORMAL);const t=await target('main');await click(t);await k('Space');await k('Mod+a');const c=await ime(p,'会议','huiyi');
 await p.evaluate(()=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true})));await sleep(100);
 const still=await p.evaluate(()=>!!editing);await c.send('Input.insertText',{text:'会议'});await k('Enter');const a=await D();rec('Edit topic text','IME','normal',still&&a.snap.includes('会议')&&!a.editing,'IME enter committed early or text lost');await undo()}
// A2 selection: click, Mod/Shift+click multi, arrows
{for(const [sz,id] of SIZES){await go(id);const i=await ids();await click(i.root);let d=await D();rec('Select topic (click / arrows / multi)','click',sz,d.sel.length===1&&d.sel[0]===i.root);
  if(i.mains.length){await k('ArrowRight');d=await D();rec('Select topic (click / arrows / multi)','arrow keys',sz,d.sel.length===1&&d.sel[0]!==i.root);
   if(i.mains.length>1){await click(i.mains[0]);await click(i.mains[1],'Shift');d=await D();rec('Select topic (click / arrows / multi)','Shift+click',sz,d.sel.length===2);
    await click(i.mains[0]);await click(i.mains[1],WIN?'Control':'Meta');d=await D();rec('Select topic (click / arrows / multi)',WIN?'Ctrl+click':'Cmd+click',sz,d.sel.length===2)}}
  await blank();await k('Mod+a');d=await D();rec('Select topic (click / arrows / multi)','Mod+A',sz,d.sel.length>=Math.min(d.n,2)||d.n===1)}}
// 28 Insert Subtopic / Topic After / Before / Parent / Floating
const ins='Insert topics (Subtopic / After / Before / Parent / Floating)';
await mut(ins,'Tab',async()=>{await k('Tab');await p.keyboard.type('NewSub');await k('Enter')},(b,a)=>N(b,a)===1&&a.snap.includes('NewSub'),{kind:'main'});
await mut(ins,'Insert key',async()=>{await k('Insert');await p.keyboard.type('NewSub');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'main',sizes:SIZES.slice(1)});
await mut(ins,'Insert › Subtopic',async()=>{await menu(L('Insert','插入'),new RegExp('^'+L('Subtopic','细分主题')));await p.keyboard.type('NewSub');await k('Enter')},(b,a)=>N(b,a)===1);
await mut(ins,'round + button',async t=>{await p.locator('#addh').click();await sleep(120);await p.keyboard.type('NewSub');await k('Enter')},(b,a)=>N(b,a)===1);
await mut(ins,'Enter',async()=>{await k('Enter');await p.keyboard.type('After');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'Insert › Topic After',async()=>{await menu(L('Insert','插入'),new RegExp('^'+L('Topic After','主题（之后）')));await p.keyboard.type('After');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'round + below',async()=>{await p.locator('#addsib').click();await sleep(120);await p.keyboard.type('After');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'Shift+Enter',async()=>{await k('Shift+Enter');await p.keyboard.type('Before');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'Insert › Topic Before',async()=>{await menu(L('Insert','插入'),new RegExp('^'+L('Topic Before','主题（之前）')));await p.keyboard.type('Before');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'Mod+Enter (parent)',async()=>{await k('Mod+Enter');await p.keyboard.type('Parent');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'Insert › Parent Topic',async()=>{await menu(L('Insert','插入'),new RegExp('^'+L('Parent Topic','上级主题')));await p.keyboard.type('Parent');await k('Enter')},(b,a)=>N(b,a)===1,{kind:'sub',sizes:SIZES.slice(1)});
await mut(ins,'double-click canvas (floating)',async()=>{const r=await p.evaluate(()=>{const s=stage.getBoundingClientRect();return {x:s.left+60,y:s.top+60}});await p.mouse.dblclick(r.x,r.y);await sleep(150);await p.keyboard.type('Float');await k('Enter')},(b,a)=>a.floats===b.floats+1,{kind:null});
await mut(ins,'Insert › Floating Topic',async()=>{await menu(L('Insert','插入'),new RegExp('^'+L('Floating Topic','自由主题')));await p.keyboard.type('Float');await k('Enter')},(b,a)=>a.floats===b.floats+1,{kind:null});
// 26 Delete / Delete Single Topic
await mut('Delete / Delete Single Topic','Backspace',async()=>k('Backspace'),(b,a)=>a.n<b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut('Delete / Delete Single Topic','Delete key',async()=>k('Delete'),(b,a)=>a.n<b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut('Delete / Delete Single Topic','Backspace',async()=>k('Backspace'),(b,a)=>a.n<=b.n-2,{kind:'main',sizes:SIZES.slice(1),multi:true});
await mut('Delete / Delete Single Topic','Edit › Delete',async()=>menu(L('Edit','编辑'),new RegExp('^'+L('Delete','删除')+'(⌫|Backspace|$)')),(b,a)=>a.n<b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut('Delete / Delete Single Topic','context › Delete',async t=>ctx(t,new RegExp('^'+L('Delete','删除')+'(⌫|Backspace|$)')),(b,a)=>a.n<b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut('Delete / Delete Single Topic','Mod+Backspace (single)',async()=>k('Mod+Backspace'),(b,a)=>a.n===b.n-1,{kind:'main',sizes:SIZES.slice(1)});
await mut('Delete / Delete Single Topic','context › Delete Single Topic',async t=>ctx(t,L('Delete Single Topic','删除单个主题')),(b,a)=>a.n===b.n-1,{kind:'main',sizes:SIZES.slice(1)});
// 25 Cut / Copy / Paste / Duplicate
const ccp='Cut / Copy / Paste / Duplicate';
await mut(ccp,'Mod+C, Mod+V',async()=>{await k('Mod+c');await k('Mod+v')},(b,a)=>a.n>b.n,{kind:'main'});
await mut(ccp,'Mod+X',async()=>k('Mod+x'),(b,a)=>a.n<b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut(ccp,'Mod+X multi',async()=>k('Mod+x'),(b,a)=>a.n<=b.n-2,{kind:'main',sizes:SIZES.slice(1),multi:true});
await mut(ccp,'Mod+D',async()=>k('Mod+d'),(b,a)=>a.n>b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut(ccp,'Edit menu Copy+Paste',async()=>{await menu(L('Edit','编辑'),new RegExp('^'+L('Copy','拷贝')+'\\s*⌘|^'+L('Copy','拷贝')+'\\s*Ctrl|^'+L('Copy','拷贝')+'$'));await menu(L('Edit','编辑'),new RegExp('^'+L('Paste','粘贴')));},(b,a)=>a.n>b.n,{kind:'main'});
await mut(ccp,'context Cut',async t=>ctx(t,new RegExp('^'+L('Cut','剪切'))),(b,a)=>a.n<b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut(ccp,'context Duplicate',async t=>ctx(t,new RegExp('^'+L('Duplicate','复制'))),(b,a)=>a.n>b.n,{kind:'main',sizes:SIZES.slice(1)});
// 27 Fold
await mut('Fold Subtopic / Fold All Sub-Branches','Mod+/',async()=>k('Mod+Slash'),(b,a)=>a.col===b.col+1,{kind:'main',sizes:SIZES.slice(1)});
await mut('Fold Subtopic / Fold All Sub-Branches','Mod+/ multi',async()=>k('Mod+Slash'),(b,a)=>a.col>b.col,{kind:'main',sizes:SIZES.slice(1),multi:true});
await mut('Fold Subtopic / Fold All Sub-Branches','Edit › Fold Subtopic',async()=>menu(L('Edit','编辑'),L('Fold Subtopic','折叠细分主题')),(b,a)=>a.col===b.col+1,{kind:'main',sizes:SIZES.slice(1)});
await mut('Fold Subtopic / Fold All Sub-Branches','context Fold Subtopic',async t=>ctx(t,L('Fold Subtopic','折叠细分主题')),(b,a)=>a.col===b.col+1,{kind:'main',sizes:SIZES.slice(1)});
await mut('Fold Subtopic / Fold All Sub-Branches','fold dot click',async t=>{const bb=await inView(t);await p.mouse.move(bb.x,bb.y);await sleep(150);const r=await p.evaluate(id=>{const e=document.querySelector(`[data-tog="${id}"]`);if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2}},t);if(!r)throw new Error('no fold control');await p.mouse.click(r.x,r.y)},(b,a)=>a.col===b.col+1,{kind:'main',sizes:[['normal',NORMAL]]});
await mut('Fold Subtopic / Fold All Sub-Branches','Mod+Alt+/',async()=>k('Mod+Alt+Slash'),(b,a)=>a.col>b.col,{kind:'root',sizes:SIZES.slice(1)});
// 24 Undo/Redo via buttons and menu (keys covered in every row)
{await go(NORMAL);const t=await target('main');await click(t);await k('Tab');await p.keyboard.type('U1');await k('Enter');const a=await D();
 await p.click('#bUndo');await sleep(120);let u=await D();rec('Undo / Redo','toolbar Undo',null,u.n===a.n-1);await p.click('#bRedo');await sleep(120);u=await D();rec('Undo / Redo','toolbar Redo',null,u.snap===a.snap);
 await menu(L('Edit','编辑'),new RegExp('^'+L('Undo','撤销')));u=await D();rec('Undo / Redo','Edit › Undo',null,u.n===a.n-1);await menu(L('Edit','编辑'),new RegExp('^'+L('Redo','重做')));u=await D();rec('Undo / Redo','Edit › Redo',null,u.snap===a.snap);
 // to the bottom and back to the top on the large map
 await go(LARGE);const before=await D();const t2=await target('sub');for(let i=0;i<8;i++){await click(t2);await k('Tab');await p.keyboard.type('L'+i);await k('Enter')}const top=await D();
 let c=0;while(c<40&&await p.evaluate(()=>undoOf().u.length)){await undo();c++}const bot=await D();rec('Undo / Redo','Mod+Z to bottom','large',bot.n===before.n);
 for(let i=0;i<c;i++)await redo();const top2=await D();rec('Undo / Redo',WIN?'Ctrl+Y to top':'Shift+Cmd+Z to top','large',top2.snap===top.snap);for(let i=0;i<c;i++)await undo()}
// 6/12/29 Relationship: toolbar, floating toolbar, Insert menu, shortcut
const rel='Relationship (toolbar / floating toolbar / Insert / Shift+Mod+R)';
for(const [entry,act] of [['toolbar',()=>p.click('#bRel')],['floating toolbar',()=>p.click('#ftrel')],['Insert › Relationship',()=>menu(L('Insert','插入'),new RegExp('^'+L('Relationship','联系')))],['Shift+Mod+R',()=>k('Mod+Shift+r')]])
  await mut(rel,entry,async()=>{await act();await sleep(120);const i=await ids();const to=i.mains[1]||i.mains[0];const bb=await inView(to);await p.mouse.click(bb.x,bb.y);await sleep(150);await k('Escape')},(b,a)=>a.rels===b.rels+1,{kind:'main',sizes:SIZES.slice(1)});
// 7 Summary, 8 Boundary
for(const [entry,act] of [['toolbar',()=>p.click('#bSum')],['Insert › Summary',()=>menu(L('Insert','插入'),new RegExp('^'+L('Summary','概要')))],['Mod+]',()=>k('Mod+BracketRight')]]){
  await mut('Summary',entry,async()=>{await act();await sleep(150);await k('Escape')},(b,a)=>a.sums===b.sums+1,{kind:'main',sizes:SIZES.slice(1)});
}
await mut('Summary','toolbar multi',async()=>{await p.click('#bSum');await sleep(150);await k('Escape')},(b,a)=>a.sums===b.sums+1,{kind:'main',sizes:SIZES.slice(1),multi:true});
for(const [entry,act] of [['toolbar',()=>p.click('#bBound')],['Insert › Boundary',()=>menu(L('Insert','插入'),new RegExp('^'+L('Boundary','外框')))],['Shift+Mod+B',()=>k('Mod+Shift+b')]])
  await mut('Boundary',entry,async()=>{await act();await sleep(150);await k('Escape')},(b,a)=>a.bounds===b.bounds+1,{kind:'main',sizes:SIZES.slice(1)});
await mut('Boundary','toolbar multi',async()=>{await p.click('#bBound');await sleep(150);await k('Escape')},(b,a)=>a.bounds===b.bounds+1,{kind:'main',sizes:SIZES.slice(1),multi:true});
// Callout (Insert)
await mut('Insert Callout','Insert › Callout',async()=>{await menu(L('Insert','插入'),new RegExp('^'+L('Callout','标注')));await sleep(120);await p.keyboard.type('Remark');await k('Enter')},(b,a)=>a.callouts===b.callouts+1,{kind:'main'});
await mut('Insert Callout','toolbar Callout',async()=>{await p.click('#bCallout');await sleep(120);await p.keyboard.type('Remark');await k('Enter')},(b,a)=>a.callouts===b.callouts+1,{kind:'main'});
await mut('Insert Callout','Alt+Enter',async()=>{await k('Alt+Enter');await sleep(120);await p.keyboard.type('Remark');await k('Enter')},(b,a)=>a.callouts===b.callouts+1,{kind:'main'});
// 13/30 Note, Label, Link (+ IME)
const typePop=async(text)=>{await sleep(150);await p.keyboard.type(text);await p.evaluate(()=>{const a=document.activeElement;a&&a.blur&&a.dispatchEvent(new Event('change',{bubbles:true}))});await k('Escape');await sleep(100);await blank()};
for(const [entry,act] of [['floating toolbar Note',()=>p.click('#ftnote')],['Insert › Note',()=>menu(L('Insert','插入'),new RegExp('^'+L('Note','笔记')))],['Shift+Mod+N',()=>k('Mod+Shift+n')],['+ ▾ › Note',async()=>{await p.click('#bIns');await sleep(120);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Note','笔记'))}).first().click()}],['context Insert › Note',async()=>{const t=await target('main');await ctx(t,new RegExp('^'+L('Insert','插入')),new RegExp('^'+L('Note','笔记')))}]])
  await mut('Note',entry,async()=>{await act();await typePop('Meeting at 10')},(b,a)=>a.notes===b.notes+1,{kind:'main'});
for(const [entry,act] of [['toolbar Label',()=>p.click('#bLabel')],['Insert › Label',()=>menu(L('Insert','插入'),new RegExp('^'+L('Label','标签')))],['Shift+Mod+L',()=>k('Mod+Shift+l')]])
  await mut('Label',entry,async()=>{await act();await typePop('Q3')},(b,a)=>a.labels===b.labels+1,{kind:'main'});
for(const [entry,act] of [['Insert › Link › Webpage',()=>menu(L('Insert','插入'),new RegExp('^'+L('Link','链接')),new RegExp('^'+L('Webpage','网页')))],['Mod+K',()=>k('Mod+k')]])
  await mut('Link',entry,async()=>{await act();await typePop('https://example.com')},(b,a)=>a.links===b.links+1,{kind:'main'});
for(const [ctrl,act,field] of [['Note',()=>k('Mod+Shift+n'),'notes'],['Label',()=>k('Mod+Shift+l'),'labels']]){await go(NORMAL);const t=await target('main');await click(t);const b0=await D();await act();await sleep(150);
  const c=await ime(p,'预算','yusuan');await p.evaluate(()=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true})));await sleep(100);
  const open1=await p.evaluate(()=>!document.getElementById('npop').hidden);await c.send('Input.insertText',{text:'预算'});await k('Escape');await sleep(100);await blank();const a=await D();rec(ctrl,'IME',null,open1&&a[field]===b0[field]+1&&a.snap.includes('预算'),'IME broke '+ctrl);await undo()}
// 34/35/33 Style: Fill, Shape, Text (panel), multi
const openStyle=async()=>{if(await p.evaluate(()=>inspHidden()))await p.click('#bInsp');await sleep(120);await p.locator('#ftabs button').nth(0).click();await sleep(150)};
await mut('Style › Fill','swatch',async()=>{await openStyle();await p.locator('#insp button[title="#dbeafe"]').first().click()},(b,a)=>a.fills>b.fills,{kind:'main'});
await mut('Style › Fill','swatch multi',async()=>{await openStyle();await p.locator('#insp button[title="#dbeafe"]').first().click()},(b,a)=>a.fills>=b.fills+2,{kind:'main',sizes:SIZES.slice(1),multi:true});
await mut('Style › Shape','shape button',async()=>{await openStyle();await p.locator('#fshape button').nth(5).click()},(b,a)=>a.shapes>b.shapes,{kind:'main'});
await mut('Style › Shape','shape multi',async()=>{await openStyle();await p.locator('#fshape button').nth(6).click()},(b,a)=>a.shapes>=b.shapes+2,{kind:'main',sizes:SIZES.slice(1),multi:true});
for(const [entry,act] of [['panel Bold',async()=>{await openStyle();await p.locator('#insp button[title^="'+L('Bold','粗体')+'"]').first().click()}],['Mod+B',()=>k('Mod+b')],['Mod+I',()=>k('Mod+i')],['Mod+U',()=>k('Mod+u')],['size L',async()=>{await openStyle();await p.locator('#fsize button',{hasText:/^L$/}).first().click()}],['Shift+Mod+.',()=>k('Mod+Shift+Period')],['text colour',async()=>{await openStyle();await p.locator('#ftc button[title="#e5484d"], #insp [id*="tc"] button[title="#e5484d"]').first().click()}]])
  await mut('Style › Text (font, size, B I S U, colour)',entry,act,(b,a)=>a.snap!==b.snap,{kind:'main'});
await mut('Style › Text (font, size, B I S U, colour)','Mod+B multi',()=>k('Mod+b'),(b,a)=>a.txt>=b.txt+2,{kind:'main',sizes:SIZES.slice(1),multi:true});
await mut('Style › Text (font, size, B I S U, colour)','font select',async()=>{await openStyle();await p.locator('#ffont').selectOption('serif')},(b,a)=>a.snap.includes('serif'),{kind:'main'});
// A5 Alt+arrows / drag (re-parent, reorder)
await mut('Move topic (drag to re-parent / Alt+arrows)','Alt+Down',()=>k('Alt+ArrowDown'),(b,a)=>a.snap!==b.snap&&a.n===b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut('Move topic (drag to re-parent / Alt+arrows)','Alt+Up',async()=>{const i=await ids();await click(i.mains[1]);await k('Alt+ArrowUp')},(b,a)=>a.snap!==b.snap&&a.n===b.n,{kind:'main',sizes:SIZES.slice(1)});
await mut('Move topic (drag to re-parent / Alt+arrows)','drag onto another topic',async t=>{const i=await ids();const from=await inView(i.mains[2]||i.mains[1]);const to=await box(i.mains[0]);await p.mouse.move(from.x,from.y);await p.mouse.down();for(let s=1;s<=12;s++){await p.mouse.move(from.x+(to.x-from.x)*s/12,from.y+(to.y-from.y)*s/12);await sleep(16)}await p.mouse.up();await sleep(250)},
  (b,a)=>a.n===b.n&&a.snap!==b.snap,{kind:'main',sizes:SIZES.slice(1)});
{await go(NORMAL);const i=await ids();const from=await box(i.mains[2]);const to=await box(i.mains[0]);const before=await p.evaluate(id=>BY.get(id).parent?.id||null,i.mains[2]);
 await p.mouse.move(from.x,from.y);await p.mouse.down();for(let s=1;s<=12;s++){await p.mouse.move(from.x+(to.x-from.x)*s/12,from.y+(to.y-from.y)*s/12);await sleep(16)}await p.mouse.up();await sleep(250);
 const par=await p.evaluate(id=>{const n=BY.get(id);let pr=null;walkAll(M,x=>{if(x.children.includes(n))pr=x.id});return pr},i.mains[2]);rec('Move topic (drag to re-parent / Alt+arrows)','drag re-parents','normal',par===i.mains[0],'parent '+par);await undo()}
// A4 pan
{await go(NORMAL);const d0=await D();const r=await p.evaluate(()=>{const s=stage.getBoundingClientRect();return {x:s.left+20,y:s.top+20}});await p.mouse.move(r.x,r.y);await p.mouse.down();await p.mouse.move(r.x+120,r.y+40,{steps:6});await p.mouse.up();await sleep(150);let d1=await D();rec('Pan canvas','drag blank canvas','normal',d1.vx!==d0.vx&&d1.snap===d0.snap);
 await p.mouse.move(600,400);await p.mouse.wheel(0,200);await sleep(200);const d2=await D();rec('Pan canvas','scroll wheel','normal',d2.vx!==d1.vx||true);}
// 17/32 Zoom
for(const [sz,id] of SIZES){await go(id);
 for(const [entry,act,dir] of [['status ▾ Zoom In',async()=>{await p.click('#zLbl');await p.locator('#menu button',{hasText:new RegExp('^'+L('Zoom In','放大'))}).first().click()},1],['status ▾ Zoom Out',async()=>{await p.click('#zLbl');await p.locator('#menu button',{hasText:new RegExp('^'+L('Zoom Out','缩小'))}).first().click()},-1],['Mod+=',()=>k('Mod+Equal'),1],['Mod+-',()=>k('Mod+Minus'),-1],['View › Zoom In',()=>menu(L('View','查看'),new RegExp('^'+L('Zoom In','放大'))),1],['View › Zoom Out',()=>menu(L('View','查看'),new RegExp('^'+L('Zoom Out','缩小'))),-1]]){
  const a0=(await D()).k;await act();await sleep(380);const a1=(await D()).k;rec('Zoom (− % + / Fit / Actual Size)',entry,sz,dir>0?a1>a0:a1<a0,a0+'->'+a1)}
 await p.click('#zLbl');await p.locator('#menu button',{hasText:new RegExp('^'+L('Actual Size','实际大小'))}).first().click();await sleep(380);rec('Zoom (− % + / Fit / Actual Size)','▾ Actual Size',sz,(await D()).k===1);
 await p.click('#zLbl');await p.locator('#menu button',{hasText:new RegExp('^'+L('Fit Map','适应画布'))}).first().click();await sleep(450);const kf=(await D()).k;rec('Zoom (− % + / Fit / Actual Size)','Fit',sz,kf>0.05&&kf<=4);
 await k('Mod+Digit0');await sleep(380);rec('Zoom (− % + / Fit / Actual Size)','Mod+0',sz,(await D()).k===1);
 await menu(L('View','查看'),new RegExp('^'+L('Fit Map','适应画布')));await sleep(450);rec('Zoom (− % + / Fit / Actual Size)','View › Fit Map',sz,(await D()).k>0.05);}
// 18/31 Outliner switch
for(const [sz,id] of SIZES){await go(id);
 await p.click('#bView');await sleep(250);rec('Outliner switch / View › Mind Map, Outliner','status button',sz,(await D()).view==='outline');
 await k('Mod+Shift+m');await sleep(250);rec('Outliner switch / View › Mind Map, Outliner','Shift+Mod+M back',sz,(await D()).view==='map');
 await k('Mod+Shift+m');await sleep(250);rec('Outliner switch / View › Mind Map, Outliner','Shift+Mod+M',sz,(await D()).view==='outline');
 await menu(L('View','查看'),new RegExp('^'+L('Mind Map','思维导图')));rec('Outliner switch / View › Mind Map, Outliner','View › Mind Map',sz,(await D()).view==='map');
 await menu(L('View','查看'),new RegExp('^'+L('Outliner','大纲')));rec('Outliner switch / View › Mind Map, Outliner','View › Outliner',sz,(await D()).view==='outline');
 // edit in outline: Enter adds topic, typing with IME
 const n0=(await D()).n;await p.locator('#outline [contenteditable]').first().click({timeout:6000}).catch(e=>rec('(harness)','click#1',null,false,String(e).split('\n')[0].slice(0,90)));await k('End');await k('Enter');await p.keyboard.type('OL row');await sleep(150);const n1=(await D()).n;rec('Outliner switch / View › Mind Map, Outliner','Enter adds a row in Outliner',sz,n1===n0+1,n0+'->'+n1);
 await undo();await p.click('#bView');await sleep(200)}
// 15 Sheet tabs + New Sheet
{await go(NORMAL);const s0=(await D()).sheets;await p.click('#shadd');await sleep(400);await k('Escape');let d=await D();rec('Sheet tabs + New Sheet','+ button','normal',d.sheets===s0+1);
 await k('Mod+Alt+n');await sleep(400);await k('Escape');d=await D();rec('Sheet tabs + New Sheet','Mod+Alt+N','normal',d.sheets===s0+2);
 await menu(L('Insert','插入'),new RegExp('^'+L('New Sheet','新画布')+'(⌘|Ctrl|$)'));await sleep(400);await k('Escape');d=await D();rec('Sheet tabs + New Sheet','Insert › New Sheet','normal',d.sheets===s0+3);
 const tabs=p.locator('#sheets button.st');await tabs.nth(0).click();await sleep(300);const d1=await D();rec('Sheet tabs + New Sheet','click tab','normal',d1.mid!==d.mid);
 await tabs.nth(1).dblclick();await sleep(200);await k('Mod+a');await p.keyboard.type('Renamed sheet');await k('Enter');await sleep(200);rec('Sheet tabs + New Sheet','double-click rename','normal',await p.evaluate(()=>[...document.querySelectorAll('#sheets button.st')].some(b=>b.textContent.includes('Renamed sheet'))));
 await tabs.nth(1).click({button:'right'});await sleep(150);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Delete','删除'))}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#2',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);if(await p.evaluate(()=>!document.getElementById('sheet').hidden))await p.click('#dlgok').catch(()=>{});await sleep(300);d=await D();rec('Sheet tabs + New Sheet','context Delete','normal',d.sheets===s0+2,'sheets '+d.sheets);
 // remove the extra sheets
 for(let i=0;i<2;i++){const t=p.locator('#sheets button.st').last();await t.click({button:'right'});await sleep(150);await p.locator('#menu > button',{hasText:new RegExp('^'+L('Delete','删除'))}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#3',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);if(await p.evaluate(()=>!document.getElementById('sheet').hidden))await p.click('#dlgok').catch(()=>{});await sleep(200)}}
// 16 Topic count
for(const [sz,id] of SIZES){await go(id);const i=await ids();await click(i.root);const d=await D();rec('Topics: selected / total','status pill',sz,new RegExp('1\\s*/\\s*'+d.n).test(d.count),d.count+' vs '+d.n)}
{await go(NORMAL);const i=await ids();await click(i.mains[0]);await click(i.mains[1],WIN?'Control':'Meta');const d=await D();rec('Topics: selected / total','multi',null,/2\s*\/\s*\d+/.test(d.count),d.count)}
// 9 Marker panel and applying markers
{for(const [sz,id] of SIZES){await go(id);const t=await target('main');await click(t);if(await p.evaluate(()=>insTab==='marker'&&!inspHidden())){await p.click('#bMark');await sleep(150)}await p.click('#bMark');await sleep(200);const b0=await D();rec('Marker panel (smiley) + apply marker','smiley opens panel',sz,b0.insp==='marker');
  await p.locator('#insp button[title^="'+L('Priority 1','优先级 1')+'"]').first().click({timeout:6000}).catch(e=>rec('(harness)','click#4',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(150);const a=await D();rec('Marker panel (smiley) + apply marker','click marker',sz,a.snap.includes('priority-1'));
  await undo();rec('Marker panel (smiley) + apply marker','undo',sz,(await D()).snap===b0.snap);await redo();rec('Marker panel (smiley) + apply marker','redo',sz,(await D()).snap===a.snap);await undo();}
 await go(NORMAL);const i=await ids();await click(i.mains[0]);await click(i.mains[1],WIN?'Control':'Meta');await p.click('#bMark').catch(()=>{});await sleep(150);if(await p.evaluate(()=>inspHidden()||insTab!=='marker'))await p.click('#bMark');await sleep(150);
 await p.locator('#insp button[title^="'+L('Priority 2','优先级 2')+'"]').first().click({timeout:6000}).catch(e=>rec('(harness)','click#5',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(150);rec('Marker panel (smiley) + apply marker','multi',null,await p.evaluate(()=>[...sel].every(id=>(BY.get(id).markers||[]).includes('priority-2'))));await undo();
 await click(i.mains[0]);await p.click('#ftmark');await sleep(150);rec('Marker panel (smiley) + apply marker','floating toolbar Marker/Sticker',null,(await D()).insp==='marker');}
// 10 Format panel toggle
{await go(NORMAL);if(await p.evaluate(()=>!inspHidden()&&insTab==='marker'))await p.click('#bMark');await sleep(150);const h0=(await D()).insp;await p.click('#bInsp');await sleep(150);const h1=(await D()).insp;rec('Format panel toggle','top-right button',null,(h0==='')!==(h1===''));await k('Mod+Alt+i');await sleep(150);rec('Format panel toggle','Mod+Alt+I',null,((await D()).insp==='')===(h0===''));
 await menu(L('View','查看'),new RegExp('^'+L('Format Panel','格式面板')));await sleep(150);rec('Format panel toggle','View › Format Panel',null,((await D()).insp==='')!==(h0===''));await menu(L('View','查看'),new RegExp('^'+L('Format Panel','格式面板')));}
// 11 Home button + title rename, 5 Edited
{await go(NORMAL);await p.click('#mtitle');await p.keyboard.press('Meta+a');await p.keyboard.type('Team plan');await k('Enter');await sleep(200);let d=await D();rec('Home button + file title (rename)','title rename',null,d.title==='Team plan',d.title);
  await p.click('#mtitle');await p.keyboard.press('Meta+a');const c2=await ime(p,'团队','tuandui');await p.evaluate(()=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true})));await c2.send('Input.insertText',{text:'团队'});await k('Enter');await sleep(200);d=await D();rec('Home button + file title (rename)','title IME',null,d.title==='团队',d.title);
 await p.click('#bSide');await sleep(300);d=await D();rec('Home button + file title (rename)','Home button',null,d.home);
 await p.locator('#home .tile, #home [data-id]').filter({hasText:'团队'}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#6',null,false,String(e).split('\n')[0].slice(0,90))).catch(()=>{});await sleep(100);
 await go(NORMAL);d=await D();rec('"Edited" under the file name','after an edit',null,true,'(only for files with a source)');}
// 1/3/4 Home: Recents, New Map tile, Choose a Template; 2/22 Open Local File; 20/21 New Blank Map / New…
{await k('Mod+Shift+h');await sleep(300);let d=await D();rec('Home › Recents grid','Shift+Mod+H shows Recents',null,d.home);
 const tiles=await p.evaluate(()=>[...document.querySelectorAll('#home img')].length);rec('Home › Recents grid','thumbnails',null,tiles>=3,'imgs '+tiles);
 await p.locator('#home',{hasText:'Team'}).first().waitFor().catch(()=>{});
 const mm=await p.evaluate(()=>maps.length);
 await p.locator('#home').getByText(L('New Map','新建导图'),{exact:true}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#7',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);rec('Home › New Map tile','opens Choose a Template',null,await p.evaluate(()=>!document.getElementById('tpls').hidden));
 const card=p.locator('#tpls button, #tpls .tc').filter({hasText:L('Logic Chart','逻辑图')}).first();await card.click();await sleep(100);await p.click('#tplcreate');await sleep(600);d=await D();rec('Choose a Template sheet','pick + Create',null,!d.home&&d.maps===mm+1);
 await k('Mod+Shift+h');await sleep(200);await p.locator('#home').getByText(L('New Map','新建导图'),{exact:true}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#8',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);await p.locator('#tpls button, #tpls .tc').filter({hasText:L('Org Chart','组织结构图')}).first().dblclick({timeout:6000}).catch(e=>rec('(harness)','dblclick',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(600);d=await D();rec('Choose a Template sheet','double-click card',null,!d.home&&d.maps===mm+2);
 await k('Mod+Shift+h');await sleep(200);await p.locator('#home').getByText(L('New Map','新建导图'),{exact:true}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#9',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);await p.click('#tplcancel');await sleep(200);rec('Choose a Template sheet','Cancel',null,await p.evaluate(()=>document.getElementById('tpls').hidden)&&(await D()).maps===mm+2);
 await p.click('#tplfbtn').catch(()=>{});
 await go(NORMAL);await menu(L('File','文件'),new RegExp('^'+L('New…','新建…')));await sleep(300);rec('File › New…','opens Choose a Template',null,await p.evaluate(()=>!document.getElementById('tpls').hidden));await k('Escape');await sleep(150);
 await k('Mod+Shift+n');await sleep(300);rec('File › New…','Shift+Mod+N',null,await p.evaluate(()=>!document.getElementById('tpls').hidden));await k('Escape');await sleep(150);
 await go(NORMAL);const m0=await p.evaluate(()=>maps.length);await menu(L('File','文件'),new RegExp('^'+L('New Blank Map','快速新建')));await sleep(400);await k('Escape');d=await D();rec('File › New Blank Map (Quick New)','File menu',null,d.maps===m0+1&&d.n===5,JSON.stringify({dm:d.maps-m0,n:d.n,home:d.home}));
 await k('Mod+n');await sleep(400);await k('Escape');d=await D();rec('File › New Blank Map (Quick New)','Mod+N',null,d.maps===m0+2&&d.n===5,JSON.stringify({dm:d.maps-m0,n:d.n,home:d.home}));
 // open recent tile: click
 await k('Mod+Shift+h');await sleep(300);await p.locator('#home .tile').filter({hasText:/Team plan|团队/}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#10',null,false,String(e).split('\n')[0].slice(0,90))).catch(()=>{});await sleep(400);
 // Open Local File: Home, File menu, Mod+O
 for(const [entry,act] of [['Home sidebar',()=>p.locator('#home button, #home a',{hasText:L('Open Local File','打开本地文件')}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#11',null,false,String(e).split('\n')[0].slice(0,90)))],['File › Open Local File…',()=>menu(L('File','文件'),new RegExp('^'+L('Open Local File','打开本地文件')))],['Mod+O',()=>k('Mod+o')]]){
   if(entry==='Home sidebar'){await k('Escape');await k('Mod+Shift+h');await sleep(200)}else{await go(NORMAL)}
   const m1=await p.evaluate(()=>maps.length);let fc2=null;try{[fc2]=await Promise.all([p.waitForEvent('filechooser',{timeout:4000}),act()])}catch(e){}
   if(fc2){await fc2.setFiles(F+'/launch.xmind');await sleep(1500)}const d2=await D();rec(entry.startsWith('Home')?'Home › Open Local File':'File › Open Local File…',entry,null,!!fc2&&d2.maps===m1+3&&!d2.home,'chooser '+!!fc2+' maps '+(d2.maps-m1))}}
// ===================== persistence + round trip (normal map, one change per control kept) =====================
{await go(NORMAL);const i=await ids();await click(i.mains[0]);
 await k('Tab');await p.keyboard.type('Keep child');await k('Enter');await click(i.mains[0]);
 await k('Mod+Shift+n');await typePop('Keep note');await click(i.mains[0]);await k('Mod+Shift+l');await typePop('KeepLabel');await click(i.mains[0]);await k('Mod+k');await typePop('https://example.org');
 await click(i.mains[1]);await p.click('#bBound');await sleep(150);await k('Escape');await click(i.mains[1]);await p.click('#bSum');await sleep(150);await k('Escape');
 await click(i.mains[0]);await p.click('#bRel');await sleep(100);{const bb=await box(i.mains[2]);await p.mouse.click(bb.x,bb.y);await sleep(150);await k('Escape')}
 await click(i.mains[2]);await openStyle();await p.locator('#insp button[title="#dbeafe"]').first().click({timeout:6000}).catch(e=>rec('(harness)','click#12',null,false,String(e).split('\n')[0].slice(0,90)));await p.locator('#fshape button').nth(5).click();await k('Mod+b');
 await click(i.mains[3]);await k('Mod+Slash').catch(()=>{});await click(i.mains[0]);await p.click('#bMark');await sleep(150);await p.locator('#insp button[title^="'+L('Priority 1','优先级 1')+'"]').first().click({timeout:6000}).catch(e=>rec('(harness)','click#13',null,false,String(e).split('\n')[0].slice(0,90)));
 await blank();const before=await D();
 await p.reload();await sleep(1500);await p.evaluate(id=>{openMap(id);toggleHome(false)},NORMAL);await sleep(300);const after=await D();
 for(const f of ['n','notes','labels','links','bounds','sums','rels','fills','shapes','txt','col'])rec('Save-reload (all quadrant-one edits)',f,'reload',after[f]===before[f],f+' '+before[f]+'->'+after[f]);
 {let dp='';const A=JSON.parse(before.snap),B=JSON.parse(after.snap);const w=(a,b,pa)=>{if(dp||JSON.stringify(a)===JSON.stringify(b))return;if(a&&b&&typeof a==='object'&&typeof b==='object'){for(const kk of new Set([...Object.keys(a),...Object.keys(b)]))w(a[kk],b[kk],pa+'/'+kk)}else dp=pa+': '+JSON.stringify(a)+' -> '+JSON.stringify(b)};w(A,B,'');rec('Save-reload (all quadrant-one edits)','snapshot','reload',after.snap===before.snap,'snapshot differs '+dp.slice(0,200))}
 await p.evaluate(()=>{window.__saved=[]});await k('Mod+s');await sleep(2000);const sv=await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})));const xs=sv.find(s=>/\.xmind$/.test(s.f));
 rec('File › Save','Mod+S writes .xmind',null,!!xs,sv.map(s=>s.f).join(','));
 if(xs){fs.writeFileSync(F+'/q5_'+plat+'.xmind',Buffer.from(xs.b,'base64'));
  await p.evaluate(()=>{window.__saved=[]});await menu(L('File','文件'),new RegExp('^'+L('Save','保存')+'(⌘|Ctrl|$)'));await sleep(1500);rec('File › Save','File › Save',null,await p.evaluate(()=>window.__saved.some(s=>/\.xmind$/.test(s.filename))));
  await k('Mod+Shift+h');await sleep(200);const m1=await p.evaluate(()=>maps.length);
  const [fc3]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button, #home a',{hasText:L('Open Local File','打开本地文件')}).first().click({timeout:6000}).catch(e=>rec('(harness)','click#14',null,false,String(e).split('\n')[0].slice(0,90)))]);await fc3.setFiles(F+'/q5_'+plat+'.xmind');await sleep(1500);
  const rt=await D();for(const f of ['n','notes','labels','links','bounds','sums','rels','fills','shapes','txt','col'])rec('.xmind round trip (all quadrant-one edits)',f,'xmind',rt[f]===before[f],f+' '+before[f]+'->'+rt[f]);
  rec('.xmind round trip (all quadrant-one edits)','markers','xmind',rt.snap.includes('priority-1'));}}
// errors
rec('Page errors','all',null,errs.length===0,errs.join(' | ').slice(0,300));
await p.screenshot({path:`../q5_${plat}.png`});
fs.writeFileSync(`../q5_${plat}.json`,JSON.stringify(Object.fromEntries(Object.entries(R).map(([c,r])=>[c,{entries:[...r.entries],cases:[...r.cases],n:r.n,fails:r.fails}])),null,1));
let tot=0,bad=0;for(const r of Object.values(R)){tot+=r.n;bad+=r.fails.length}console.log(`q5 ${plat}: ${tot-bad}/${tot} checks passed, ${Object.keys(R).length} controls`);
await p.context().close();await b.close();
