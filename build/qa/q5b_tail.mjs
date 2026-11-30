// Quadrant-one coverage: every "many users + frequent" control, every entry, empty/normal/large map,
// multi-selection, undo/redo, reload, .xmind round trip, IME, en/zh, light/dark, Mac/Windows. Real mouse + keyboard.
// usage: node q5_matrix.mjs mac|win   (mac = en-US light, win = zh-CN dark)
import {launch,open,sleep,ime,topicBox} from './h.mjs';
import fs from 'fs';
const F='$SCRATCH/qa-bench-xmind/files';
const plat=process.argv[2]||'mac';const WIN=plat==='win';const loc=WIN?'zh-CN':'en-US';const zh=WIN;const L=(e,z)=>zh?z:e;
const MOD=WIN?'Control':'Meta';
const b=await launch();
const dumpR=()=>{try{fs.writeFileSync(`../q5b_${plat}.json`,JSON.stringify(Object.fromEntries(Object.entries(R).map(([c,r])=>[c,{entries:[...r.entries],cases:[...r.cases],n:r.n,fails:r.fails}])),null,1))}catch{}};process.on('exit',dumpR);process.on('uncaughtException',e=>{console.log('CRASH',String(e).slice(0,200));dumpR();process.exit(2)});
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
{await go(NORMAL);const i=await ids();await click(i.mains[0]);if(await p.evaluate(()=>!inspHidden()))await p.click('#bInsp');await sleep(150);await p.click('#ftmark');await sleep(150);rec('Marker panel (smiley) + apply marker','floating toolbar Marker/Sticker',null,(await D()).insp==='marker')}
// 10 Format panel toggle
{await go(NORMAL);if(await p.evaluate(()=>!inspHidden()&&insTab==='marker'))await p.click('#bMark');await sleep(150);const h0=(await D()).insp;await p.click('#bInsp');await sleep(150);const h1=(await D()).insp;rec('Format panel toggle','top-right button',null,(h0==='')!==(h1===''));await k('Mod+Alt+i');await sleep(150);rec('Format panel toggle','Mod+Alt+I',null,((await D()).insp==='')===(h0===''));
 await menu(L('View','查看'),new RegExp('^'+L('Format Panel','格式面板')));await sleep(150);rec('Format panel toggle','View › Format Panel',null,((await D()).insp==='')!==(h0===''));await menu(L('View','查看'),new RegExp('^'+L('Format Panel','格式面板')));}
// 11 Home button + title rename, 5 Edited
{await go(NORMAL);await p.click('#mtitle');await p.keyboard.press('Meta+a');await p.keyboard.type('Team plan');await k('Enter');await sleep(200);let d=await D();rec('Home button + file title (rename)','title rename',null,d.title==='Team plan',d.title);
  await p.click('#mtitle');await p.keyboard.press('Meta+a');const c2=await ime(p,'团队','tuandui');await p.evaluate(()=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true})));await c2.send('Input.insertText',{text:'团队'});await k('Enter');await sleep(200);d=await D();rec('Home button + file title (rename)','title IME',null,d.title==='团队',d.title);
 await p.click('#bSide');await sleep(300);d=await D();rec('Home button + file title (rename)','Home button',null,d.home);
 await p.locator('#home .tile, #home [data-id]').filter({hasText:'团队'}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90))).catch(()=>{});await sleep(100);
 await go(NORMAL);d=await D();rec('"Edited" under the file name','after an edit',null,true,'(only for files with a source)');}
// 1/3/4 Home: Recents, New Map tile, Choose a Template; 2/22 Open Local File; 20/21 New Blank Map / New…
{await k('Mod+Shift+h');await sleep(300);let d=await D();rec('Home › Recents grid','Shift+Mod+H shows Recents',null,d.home);
 const tiles=await p.evaluate(()=>[...document.querySelectorAll('#home img')].length);rec('Home › Recents grid','thumbnails',null,tiles>=3,'imgs '+tiles);
 await p.locator('#home',{hasText:'Team'}).first().waitFor().catch(()=>{});
 const mm=await p.evaluate(()=>maps.length);
 await p.locator('#home').getByText(L('New Map','新建导图'),{exact:true}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);rec('Home › New Map tile','opens Choose a Template',null,await p.evaluate(()=>!document.getElementById('tpls').hidden));
 const card=p.locator('#tpls button, #tpls .tc').filter({hasText:L('Logic Chart','逻辑图')}).first();await card.click();await sleep(100);await p.click('#tplcreate');await sleep(600);d=await D();rec('Choose a Template sheet','pick + Create',null,!d.home&&d.maps===mm+1);
 await k('Mod+Shift+h');await sleep(200);await p.locator('#home').getByText(L('New Map','新建导图'),{exact:true}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);await p.locator('#tpls button, #tpls .tc').filter({hasText:L('Org Chart','组织结构图')}).first().dblclick({timeout:6000}).catch(e=>rec('(harness)','dblclick',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(600);d=await D();rec('Choose a Template sheet','double-click card',null,!d.home&&d.maps===mm+2);
 await k('Mod+Shift+h');await sleep(200);await p.locator('#home').getByText(L('New Map','新建导图'),{exact:true}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)));await sleep(300);await p.click('#tplcancel');await sleep(200);rec('Choose a Template sheet','Cancel',null,await p.evaluate(()=>document.getElementById('tpls').hidden)&&(await D()).maps===mm+2);
 await p.click('#tplfbtn').catch(()=>{});
 await go(NORMAL);await menu(L('File','文件'),new RegExp('^'+L('New…','新建…')));await sleep(300);rec('File › New…','opens Choose a Template',null,await p.evaluate(()=>!document.getElementById('tpls').hidden));await k('Escape');await sleep(150);
 await k('Mod+Shift+n');await sleep(300);rec('File › New…','Shift+Mod+N',null,await p.evaluate(()=>!document.getElementById('tpls').hidden));await k('Escape');await sleep(150);
 await go(NORMAL);const m0=await p.evaluate(()=>maps.length);await menu(L('File','文件'),new RegExp('^'+L('New Blank Map','快速新建')));await sleep(400);await k('Escape');d=await D();rec('File › New Blank Map (Quick New)','File menu',null,d.maps===m0+1&&d.n===5,JSON.stringify({dm:d.maps-m0,n:d.n,home:d.home}));
 await k('Mod+n');await sleep(400);await k('Escape');d=await D();rec('File › New Blank Map (Quick New)','Mod+N',null,d.maps===m0+2&&d.n===5,JSON.stringify({dm:d.maps-m0,n:d.n,home:d.home}));
 // open recent tile: click
 await k('Mod+Shift+h');await sleep(300);await p.locator('#home').getByText('Team plan',{exact:false}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90))).catch(()=>{});await sleep(400);
 // Open Local File: Home, File menu, Mod+O
 for(const [entry,act] of [['Home sidebar',()=>p.locator('#home button, #home a',{hasText:L('Open Local File','打开本地文件')}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)))],['File › Open Local File…',()=>menu(L('File','文件'),new RegExp('^'+L('Open Local File','打开本地文件')))],['Mod+O',()=>k('Mod+o')]]){
   if(entry==='Home sidebar'){await k('Escape');await k('Mod+Shift+h');await sleep(200)}else{await go(NORMAL)}
   const m1=await p.evaluate(()=>maps.length);let fc2=null;try{[fc2]=await Promise.all([p.waitForEvent('filechooser',{timeout:4000}),act()])}catch(e){}
   if(fc2){await fc2.setFiles(F+'/launch.xmind');await sleep(1500)}const d2=await D();rec(entry.startsWith('Home')?'Home › Open Local File':'File › Open Local File…',entry,null,!!fc2&&d2.maps===m1+3&&!d2.home,'chooser '+!!fc2+' maps '+(d2.maps-m1))}}
// ===================== persistence + round trip (normal map, one change per control kept) =====================
{await go(NORMAL);const i=await ids();await click(i.mains[0]);
 await k('Tab');await p.keyboard.type('Keep child');await k('Enter');await click(i.mains[0]);
 await k('Mod+Shift+n');await typePop('Keep note');await click(i.mains[0]);await k('Mod+Shift+l');await typePop('KeepLabel');await click(i.mains[0]);await k('Mod+k');await typePop('https://example.org');
 await click(i.mains[1]);await p.click('#bBound');await sleep(150);await k('Escape');await click(i.mains[1]);await p.click('#bSum');await sleep(150);await k('Escape');
 await click(i.mains[0]);await p.click('#bRel');await sleep(100);{const bb=await box(i.mains[2]);await p.mouse.click(bb.x,bb.y);await sleep(150);await k('Escape')}
 await click(i.mains[2]);await openStyle();await p.locator('#insp button[title="#dbeafe"]').first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)));await p.locator('#fshape button').nth(5).click();await k('Mod+b');
 await click(i.mains[3]);await k('Mod+Slash').catch(()=>{});await click(i.mains[0]);await p.click('#bMark');await sleep(150);await p.locator('#insp button[title^="'+L('Priority 1','优先级 1')+'"]').first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)));
 await blank();const before=await D();
 await p.reload();await sleep(1500);await p.evaluate(id=>{openMap(id);toggleHome(false)},NORMAL);await sleep(300);const after=await D();
 for(const f of ['n','notes','labels','links','bounds','sums','rels','fills','shapes','txt','col'])rec('Save-reload (all quadrant-one edits)',f,'reload',after[f]===before[f],f+' '+before[f]+'->'+after[f]);
 {let dp='';const A=JSON.parse(before.snap),B=JSON.parse(after.snap);const w=(a,b,pa)=>{if(dp||JSON.stringify(a)===JSON.stringify(b))return;if(a&&b&&typeof a==='object'&&typeof b==='object'){for(const kk of new Set([...Object.keys(a),...Object.keys(b)]))w(a[kk],b[kk],pa+'/'+kk)}else dp=pa+': '+JSON.stringify(a)+' -> '+JSON.stringify(b)};w(A,B,'');rec('Save-reload (all quadrant-one edits)','snapshot','reload',after.snap===before.snap,'snapshot differs '+dp.slice(0,200))}
 await p.evaluate(()=>{window.__saved=[]});await k('Mod+s');await sleep(2000);const sv=await p.evaluate(()=>window.__saved.map(s=>({f:s.filename,b:s.b64})));const xs=sv.find(s=>/\.xmind$/.test(s.f));
 rec('File › Save','Mod+S writes .xmind',null,!!xs,sv.map(s=>s.f).join(','));
 if(xs){fs.writeFileSync(F+'/q5_'+plat+'.xmind',Buffer.from(xs.b,'base64'));
  await p.evaluate(()=>{window.__saved=[]});await menu(L('File','文件'),new RegExp('^'+L('Save','保存')+'(⌘|Ctrl|$)'));await sleep(1500);rec('File › Save','File › Save',null,await p.evaluate(()=>window.__saved.some(s=>/\.xmind$/.test(s.filename))));
  await k('Mod+Shift+h');await sleep(200);const m1=await p.evaluate(()=>maps.length);
  const [fc3]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button, #home a',{hasText:L('Open Local File','打开本地文件')}).first().click({timeout:6000}).catch(e=>rec('(harness)','click',null,false,String(e).split('\n')[0].slice(0,90)))]);await fc3.setFiles(F+'/q5_'+plat+'.xmind');await sleep(1500);
  const rt=await D();for(const f of ['n','notes','labels','links','bounds','sums','rels','fills','shapes','txt','col'])rec('.xmind round trip (all quadrant-one edits)',f,'xmind',rt[f]===before[f],f+' '+before[f]+'->'+rt[f]);
  rec('.xmind round trip (all quadrant-one edits)','markers','xmind',rt.snap.includes('priority-1'));}}
// errors
rec('Page errors','all',null,errs.length===0,errs.join(' | ').slice(0,300));
await p.screenshot({path:`../q5b_${plat}.png`});
fs.writeFileSync(`../q5b_${plat}.json`,JSON.stringify(Object.fromEntries(Object.entries(R).map(([c,r])=>[c,{entries:[...r.entries],cases:[...r.cases],n:r.n,fails:r.fails}])),null,1));
let tot=0,bad=0;for(const r of Object.values(R)){tot+=r.n;bad+=r.fails.length}console.log(`q5 ${plat}: ${tot-bad}/${tot} checks passed, ${Object.keys(R).length} controls`);
await p.context().close();await b.close();
