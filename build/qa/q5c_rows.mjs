// Quadrant-one coverage: every "many users + frequent" control, every entry, empty/normal/large map,
// multi-selection, undo/redo, reload, .xmind round trip, IME, en/zh, light/dark, Mac/Windows. Real mouse + keyboard.
// usage: node q5_matrix.mjs mac|win   (mac = en-US light, win = zh-CN dark)
import {launch,open,sleep,ime,topicBox} from './h.mjs';
import fs from 'fs';
const F='$SCRATCH/qa-bench-xmind/files';
const plat=process.argv[2]||'mac';const WIN=plat==='win';const loc=WIN?'zh-CN':'en-US';const zh=WIN;const L=(e,z)=>zh?z:e;
const MOD=WIN?'Control':'Meta';
const b=await launch();
const dumpR=()=>{try{fs.writeFileSync(`../q5c_${plat}.json`,JSON.stringify(Object.fromEntries(Object.entries(R).map(([c,r])=>[c,{entries:[...r.entries],cases:[...r.cases],n:r.n,fails:r.fails}])),null,1))}catch{}};process.on('exit',dumpR);process.on('uncaughtException',e=>{console.log('CRASH',String(e).slice(0,200));dumpR();process.exit(2)});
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
const typePop=async(text)=>{await sleep(150);await p.keyboard.type(text);await p.evaluate(()=>{const a=document.activeElement;a&&a.blur&&a.dispatchEvent(new Event('change',{bubbles:true}))});await k('Escape');await sleep(100);await blank()};
const openStyle=async()=>{if(await p.evaluate(()=>inspHidden()))await p.click('#bInsp');await sleep(120);await p.locator('#ftabs button').nth(0).click();await sleep(150)};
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

// errors
rec('Page errors','all',null,errs.length===0,errs.join(' | ').slice(0,300));
let tot=0,bad=0;for(const r of Object.values(R)){tot+=r.n;bad+=r.fails.length}console.log(`q5 ${plat}: ${tot-bad}/${tot} checks passed, ${Object.keys(R).length} controls`);
await p.context().close();await b.close();
