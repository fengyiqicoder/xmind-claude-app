// Round 3: the 10 layout misses (Style/Pitch/Canvas order and rows, Tag markers, Settings General/Editor/Calendar/Shortcuts,
// "100% ▾" zoom menu, Pitch chrome) + Home menu button + large-file note.
import {launch,open,ok,done,S,sleep,topicBox} from './h.mjs';
const b=await launch();const ev=(p,f,a)=>p.evaluate(f,a);
const secs=p=>ev(p,()=>[...ibody.querySelectorAll(':scope > .sec > h3')].map(h=>h.textContent.trim()));
for(const [loc,dark,plat] of [['en-US',false,'mac'],['zh-CN',true,'win']]){
 const zh=loc==='zh-CN';const WIN='Object.defineProperty(Navigator.prototype,"platform",{get:()=>"Win32"});';const MOD=plat==='win'?'Control':'Meta';const tag=`[${loc} ${dark?'dark':'light'} ${plat}]`;
 const {p,errs}=await open(b,{name:'r3'+plat,locale:loc,dark,init:plat==='win'?WIN:null,width:1280,height:860});
 await ev(p,async()=>{await quickNew();finishEdit();setSel(M.root.children[0].id);openInsp('style')});await sleep(200);
 // 1 Style: Shape (with Fill, Border) then Width
 let st=await secs(p);const iS=st.indexOf(zh?'形状':'Shape');ok(iS>=0&&st[iS+1]===(zh?'宽度':'Width')&&!st.includes(zh?'填充':'Fill'),tag+' 1 Style: Width right after Shape (Fill/Border inside Shape): '+st.join('|'));
 ok(await ev(p,()=>!!document.querySelector('.sec #ffill')&&document.querySelector('#ffill').closest('.sec')===document.querySelector('#fshape').closest('.sec')),tag+' 1 Fill lives in the Shape section');
 await p.click('#fwid [data-v="220"]');ok(await ev(p,()=>primary().w===220),tag+' 1 Width still works');await p.keyboard.press(MOD+'+z');
 // 2 Pitch tab order
 await ev(p,()=>openInsp('pitch'));await sleep(80);st=await secs(p);ok(st.join('|')===(zh?'演说模式|更换风格|长宽比|主题幻灯片|列表幻灯片|演说方式|布局':'Pitch Mode|Change Theme|Aspect Ratio|Topic as a Slide|Subtopics as a Slide|Delivery|Layout'),tag+' 2 Pitch tab order: '+st.join('|'));
 ok(await ev(p,()=>!!ibody.querySelector('.ppreview')),tag+' 2 preview thumbnail');
 // 3 Canvas: Balanced Map + Compact switches under Map Style, Color row, CJK Font
 await ev(p,()=>{sel=new Set();selId=null;draw();openInsp('map')});await sleep(80);st=await secs(p);
 ok(await ev(p,()=>{const ms=[...ibody.querySelectorAll('.sec')].find(s=>s.querySelector('#mbalsw'));return !!ms&&!!ms.querySelector('#mcompact')&&!document.querySelector('#mbal')}),tag+' 3 Balanced Map is a switch under Map Style');
 await p.click('#mbalsw');ok(await ev(p,()=>M.unbal===true&&M.root.children.every(c=>G.get(c.id).x>G.get(M.root.id).x)),tag+' 3 Balanced off: main topics clockwise on the right');await p.click('#mbalsw');ok(await ev(p,()=>!M.unbal&&M.root.children.some(c=>G.get(c.id).x<G.get(M.root.id).x)),tag+' 3 Balanced on again');
 await p.click('#mcompact');ok(await ev(p,()=>M.spacing===.75),tag+' 3 Compact Map switch');await p.keyboard.press(MOD+'+z');
 await p.click('#mraincol');ok(await ev(p,()=>!cspop.hidden),tag+' 3 Color row opens the rainbow palettes');await p.click('#cspop [data-pal="Berry"]');ok(await ev(p,()=>M.pal[0]==='#b5179e'),tag+' 3 picking recolours the branches');
 await p.selectOption('#mcjk','kai');ok(await ev(p,()=>M.cjk==='kai'&&/Kaiti SC/.test(document.querySelector('#svg .n text').getAttribute('font-family'))),tag+' 3 CJK Font applies to topic text');
 ok(st.indexOf(zh?'中日韩字体':'CJK Font')>st.indexOf(zh?'高级选项':'Advanced Options'),tag+' 3 CJK Font after Advanced Options (Xmind order)');
 // 4 Marker panel: Tag dots first
 await ev(p,()=>{setSel(M.root.children[0].id);markTab='marker';openInsp('marker')});await sleep(60);
 ok(await ev(p,zh=>[...ibody.querySelectorAll('.small.muted')].map(x=>x.textContent.trim()).find(t=>t)?.match(zh?/^标签$/:/^Tag$/)!==null,zh),tag+' 4 Tag group first');
 await p.click('[data-mk="tag-blue"]');ok(await ev(p,()=>primary().markers?.includes('tag-blue')),tag+' 4 tag marker applies');await p.click('[data-mk="tag-red"]');ok(await ev(p,()=>primary().markers.includes('tag-red')&&!primary().markers.includes('tag-blue')),tag+' 4 one tag colour at a time');
 const xm=await ev(p,async()=>{const z=await JSZip.loadAsync(await toXmind([M]));const j=JSON.parse(await z.file('content.json').async('string'));return JSON.stringify(j).includes('tag-red')});ok(xm,tag+' 4 tag marker saved in .xmind');
 // 5 Settings › General
 await ev(p,()=>showSettings('general'));await sleep(60);
 ok(await ev(p,()=>['settbfx','setweek','setspell'].every(id=>!!document.getElementById(id))&&[...sheetin.querySelectorAll('.disabledsw input, input[disabled]')].length===0),tag+' 5 General rows present, nothing disabled (Usage Statistics and Launch Quick Entry at Login removed)');
 await p.selectOption('#settbfx','blur');ok(await ev(p,()=>document.body.classList.contains('tbfx-blur')),tag+' 5 Toolbar Button Effect works');await p.selectOption('#settbfx','glass');
 await p.click('#setspell');ok(await ev(p,()=>store.get('spell')===false&&editor.spellcheck===false),tag+' 5 Spell check off');await p.click('#setspell');
 await p.selectOption('#setweek','0');await ev(p,()=>showSettings('calendar'));await sleep(60);ok(await ev(p,zh=>document.querySelector('.calgrid b').textContent===(zh?'日':'Sun'),zh),tag+' 5 Week Starts On changes the calendar');
 // 7 Calendar
 await p.selectOption('#calbase','six');ok(await ev(p,()=>store.get('cal').work[6]===true&&store.get('cal').work[0]===false),tag+' 7 base calendar sets working days');
 await p.click('[data-wd="6"]');ok(await ev(p,()=>store.get('cal').work[6]===false),tag+' 7 working-day toggle');
 await p.fill('#calexd','2026-12-25');await p.click('#calexadd');ok(await ev(p,()=>store.get('cal').ex.includes('2026-12-25')&&/2026-12-25/.test(document.querySelector('.exlist').textContent)),tag+' 7 add exception');
 await p.click('#calnext');ok(await ev(p,()=>!!document.querySelector('.calgrid .ex')),tag+' 7 exception shown in the month grid');await p.click('[data-exdel="0"]');ok(await ev(p,()=>!store.get('cal').ex.length),tag+' 7 remove exception');
 ok(await ev(p,()=>/Working days: Monday/.test(calText())),tag+' 7 calendar feeds the Task AI request');await ev(p,()=>{store.set('weekstart','sys');store.set('cal',{})});
 // 6 Settings › Editor
 await ev(p,()=>showSettings('editor'));await sleep(60);await p.selectOption('#setzoom','150');await p.click('#setlast');await p.selectOption('#setcjk','serif');
 ok(await ev(p,()=>store.get('defzoom')==='150'&&store.get('uselast')===true&&store.get('cjkdef')==='serif'),tag+' 6 Editor settings saved');await ev(p,()=>closeSheet());
 await ev(p,()=>{commit(()=>{M.layout='right';M.theme='ocean';delete M.cjk})});await sleep(600);await ev(p,async()=>{await quickNew();finishEdit()});await sleep(200);
 ok(await ev(p,()=>M.layout==='right'&&M.theme==='ocean'&&Math.abs(V.k-1.5)<.01),tag+' 6 new map uses the last skeleton/theme and the default zoom');
 ok(await ev(p,()=>/Songti SC/.test(document.querySelector('#svg .n text').getAttribute('font-family'))),tag+' 6 Default CJK Font');await ev(p,()=>{store.set('defzoom','fit');store.set('uselast',false);store.set('cjkdef','')});
 // smart guides: drag a floating topic near another topic's left edge -> snaps
 await ev(p,()=>{commit(()=>{M.layout='map';M.floats=[Object.assign(N('Float A'),{fx:300,fy:260})]})});await sleep(100);
 await ev(p,()=>fit(false));await sleep(50);const ref=await ev(p,()=>G.get(M.root.children[0].id).x);const g0x=await ev(p,()=>G.get(M.floats[0].id).x);const vk=await ev(p,()=>V.k);const fg=await topicBox(p,'Float A');
 await p.mouse.move(fg.x,fg.y);await p.mouse.down();await p.mouse.move(fg.x+6,fg.y+6,{steps:2});for(let dx=0;dx>-400;dx-=4){await p.mouse.move(fg.x+dx,fg.y+30);if(await ev(p,()=>!!(drag&&drag.glh)))break}await sleep(40);
 ok(await ev(p,()=>/stroke="#e5484d"/.test(document.getElementById('ov').innerHTML)),tag+' 6 smart guide shown while dragging');await p.mouse.up();await sleep(80);
 ok(await ev(p,r=>Math.abs(G.get(M.floats[0].id).x-r)<1,ref),tag+' 6 floating topic snapped to the guide');
 // 8 Shortcuts: filter, search, Reset All, rebinding
 await ev(p,()=>showSettings('shortcuts'));await sleep(60);ok(await ev(p,()=>!!kmfilt&&!!kmq&&!!kmreset&&document.querySelectorAll('#kmlist [data-km]').length>40),tag+' 8 filter, search, Reset All, list');
 await p.fill('#kmq',zh?'联系':'Relationship');await sleep(40);ok(await ev(p,()=>[...document.querySelectorAll('#kmlist [data-km]')].every(b=>b.dataset.km==='Relationship'||b.dataset.km==='Insert Relationship'||/Relationship/.test(b.dataset.km))),tag+' 8 search filters');
 await p.click('#kmlist [data-km="Relationship"]');await p.keyboard.press(MOD+'+Shift+B');ok(await ev(p,()=>/already used/.test(kmerr.textContent)||/已被/.test(kmerr.textContent)),tag+' 8 conflict detected (Boundary)');
 await p.keyboard.press(MOD+'+Alt+G');await sleep(40);ok(await ev(p,()=>KM.Relationship==='Mod+Alt+G'&&store.get('keymap').Relationship==='Mod+Alt+G'),tag+' 8 rebound and saved');
 await ev(p,()=>closeSheet());await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press(MOD+'+Shift+R');await sleep(60);ok(await ev(p,()=>!relFrom),tag+' 8 the old key no longer starts a relationship');
 await p.keyboard.press(MOD+'+Alt+G');await sleep(60);ok(await ev(p,()=>!!relFrom),tag+' 8 the new key does');await p.keyboard.press('Escape');
 await p.click('#menubar [data-m="Insert"]');ok(await ev(p,plat=>{const b=[...document.querySelectorAll('#menu button')].find(x=>/Relationship|联系/.test(x.textContent));return plat==='win'?/Ctrl\+Alt\+G/.test(b.textContent):/⌘⌥G|⌥⌘G/.test(b.textContent)},plat),tag+' 8 the menu shows the new key');await p.keyboard.press('Escape');
 await p.reload();await sleep(1200);await ev(p,()=>{if(!home.hidden)toggleHome(false)});await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press(MOD+'+Alt+G');await sleep(60);ok(await ev(p,()=>!!relFrom),tag+' 8 survives reload');await p.keyboard.press('Escape');
 await ev(p,()=>showSettings('shortcuts'));await p.click('#kmreset');ok(await ev(p,()=>!Object.keys(store.get('keymap')).length),tag+' 8 Reset All');await ev(p,()=>closeSheet());await ev(p,()=>setSel(M.root.children[0].id));await p.keyboard.press(MOD+'+Shift+R');await sleep(60);ok(await ev(p,()=>!!relFrom),tag+' 8 default key back after reset');await p.keyboard.press('Escape');
 // 9 zoom "100% ▾"
 ok(await ev(p,()=>getComputedStyle(zOut).display==='none'&&getComputedStyle(zIn).display==='none'&&/%/.test(zLbl.textContent)),tag+' 9 status shows only "100% ▾"');
 await p.click('#zLbl');const zm=await ev(p,()=>[...document.querySelectorAll('#menu button span:first-child')].map(s=>s.textContent));ok(zm.length>=10&&zm.includes('100%'),tag+' 9 dropdown items: '+zm.join('|'));
 await p.click('#menu button:has-text("200%")');ok(await ev(p,()=>Math.abs(V.k-2)<.01&&/200%/.test(zLbl.textContent)),tag+' 9 pick 200%');
 await p.click('#zLbl');await p.click(`#menu button:has-text("${zh?'缩小':'Zoom Out'}")`);ok(await ev(p,()=>V.k<1.9),tag+' 9 Zoom Out');await p.click('#zLbl');await p.click(`#menu button:has-text("${zh?'适应画布':'Fit Map'}")`);await sleep(400);ok(await ev(p,()=>V.k>.2),tag+' 9 Fit Map');
 await p.keyboard.press(MOD+'+0');ok(await ev(p,()=>Math.abs(V.k-1)<.01),tag+' 9 keys still work');
 for(const [nm,mk] of [['empty',async()=>{const m=await createMap();toggleHome(false)}],['large',async()=>{const md='# L\n'+Array.from({length:1000},(_,i)=>'- t'+i).join('\n');const t=parseTextTree(md,'L');await createMap(t.root);toggleHome(false)}]]){await ev(p,mk);await sleep(200);
   await p.click('#zLbl');await p.click('#menu button:has-text("50%")');ok(await ev(p,()=>Math.abs(V.k-.5)<.01),tag+' 9 '+nm+' map: 50%');await p.click('#zLbl');await p.click(`#menu button:has-text("${zh?'放大':'Zoom In'}")`);ok(await ev(p,()=>V.k>.55),tag+' 9 '+nm+' map: Zoom In');await p.click('#zLbl');await p.click(`#menu button:has-text("${zh?'实际大小':'Actual Size'}")`);ok(await ev(p,()=>Math.abs(V.k-1)<.01),tag+' 9 '+nm+' map: Actual Size')}
 // 10 Pitch chrome
 await ev(p,()=>startPresent());await sleep(500);
 const pc=await ev(p,()=>{const a=present.getBoundingClientRect(),c=prcard.getBoundingClientRect();return {pill:a.left<40&&a.top<40,card:c.right>innerWidth-40&&c.top<40,thumb:prthumb.textContent.length>0,bottom:[...document.querySelectorAll('#present,#prcard')].every(e=>e.getBoundingClientRect().bottom<innerHeight/2)}});ok(pc.pill&&pc.card&&pc.thumb&&pc.bottom,tag+' 10 top-left pill + top-right preview card: '+JSON.stringify(pc));
 await p.click('#pNext');await sleep(200);ok(await ev(p,()=>presenting.i===1&&!!dimOthers),tag+' 10 next dims the other topics');
 await p.click('#pExpand');await sleep(300);ok(await ev(p,()=>!pitch.hidden&&!!pitching&&pitching.i===1&&ptcard.getBoundingClientRect().top<40&&pbar.getBoundingClientRect().left<40),tag+' 10 expand plays full screen at the same slide with the same chrome');
 await p.click('#ptMap');await sleep(300);ok(await ev(p,()=>!!presenting&&pitch.hidden),tag+' 10 back to the map');await p.click('#pExit');await sleep(200);ok(await ev(p,()=>!presenting&&!pitching),tag+' 10 exit');
 // Home: menus reachable in a browser tab
 await ev(p,()=>toggleHome(true));await p.click('#hmenu');ok(await ev(p,()=>!menu.hidden&&menu.querySelectorAll('button').length>=7),tag+' Home ☰ shows the menus');await p.keyboard.press('Escape');
 console.log(tag,'errs',errs);ok(!errs.length,tag+' no page errors');await p.context().close()}
// large file: a busy note appears
{const {p,errs}=await open(b,{name:'r3big',keepHome:true});const md='# Big\n'+Array.from({length:30000},(_,i)=>'- item '+i).join('\n');
 await p.evaluate(md=>{window.__tl=[];const _t=window.toast;window.toast=(m,...r)=>{window.__tl.push(String(m));return _t(m,...r)};importFiles([new File([md],'big.md')])},md);await sleep(150);ok(await p.evaluate(()=>window.__tl.some(t=>/large file|大文件/.test(t))),'large file: busy note shown');await p.waitForFunction(()=>M&&M.root.text==='Big',null,{timeout:60000});ok(await p.evaluate(()=>countAll(M)>29000),'large file opened');ok(!errs.length,'no errors (large)');await p.context().close()}
await b.close();done('layout');
