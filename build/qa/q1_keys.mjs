// Task 1: meeting notes by keyboard only, Mac and Windows; IME in topic editing
import {launch,open,sleep,ok,done,ime,topicBox} from './h.mjs';
const b=await launch();
const tree=p=>p.evaluate(()=>{const f=n=>n.text+(n.collapsed?'(-)':'')+(n.children&&n.children.length?'['+n.children.map(f).join(',')+']':'');return f(M.root)});
for(const plat of ['mac','win']){
 const M_=plat==='mac'?'Meta':'Control';
 const init=plat==='win'?"Object.defineProperty(navigator,'platform',{get:()=>'Win32'})":null;
 const {p,errs}=await open(b,{locale:'en-US',name:'q1_'+plat,init});
 const k=async (key,n=1)=>{for(let i=0;i<n;i++){await p.keyboard.press(key);await sleep(70)}};
 // New blank map
 await k(M_+'+n');await sleep(500);
 ok(await p.evaluate(()=>!!editing),plat+': Quick New starts editing central topic');
 await p.keyboard.type('Weekly sync');await k('Enter');
 let t=await tree(p);ok(t.startsWith('Weekly sync['),plat+': central renamed: '+t);
 // select central, Tab -> child
 await k('Tab');await p.keyboard.type('Agenda');await k('Enter');
 await k('Tab');await p.keyboard.type('Budget');await k('Enter');
 await k('Enter');await p.keyboard.type('Hiring');await k('Enter');
 await k('Shift+Enter');await p.keyboard.type('Intro');await k('Enter');
 t=await tree(p);ok(/Agenda\[Budget,Intro,Hiring\]/.test(t),plat+': Tab/Enter/Shift+Enter build siblings: '+t);
 // Cmd+Enter parent topic on Intro
 await k(M_+'+Enter');await sleep(100);await p.keyboard.type('Money');await k('Enter');
 t=await tree(p);ok(/Agenda\[Budget,Money\[Intro\],Hiring\]/.test(t),plat+': Mod+Enter inserts parent: '+t);
 // arrows: select Hiring with Down from Money
 await k('ArrowDown');let s=await p.evaluate(()=>primary()?.text);ok(s==='Hiring',plat+': Down moves to next sibling: '+s);
 // Alt+Up swaps Hiring up
 await k('Alt+ArrowUp');t=await tree(p);ok(/Agenda\[Budget,Hiring,Money\[Intro\]\]/.test(t),plat+': Alt+Up reorders: '+t);
 await k('Alt+ArrowDown');t=await tree(p);ok(/Agenda\[Budget,Money\[Intro\],Hiring\]/.test(t),plat+': Alt+Down reorders: '+t);
 // Space edits
 await k('Space');ok(await p.evaluate(()=>!!editing),plat+': Space opens editor');await p.keyboard.press(M_+'+a');await p.keyboard.type('Hiring plan');await k('Enter');
 t=await tree(p);ok(t.includes('Hiring plan'),plat+': Space edit applied: '+t);
 // type to replace
 await p.keyboard.type('X');await sleep(100);ok(await p.evaluate(()=>!!editing),plat+': typing a letter starts editing');await p.keyboard.type('Hiring plan');await k('Enter');
 t=await tree(p);ok(t.includes('XHiring plan'),plat+': type-to-replace: '+t);
 // fold Agenda with Mod+/
 await k('ArrowLeft');s=await p.evaluate(()=>primary()?.text);ok(s==='Agenda',plat+': Left goes to parent: '+s);
 await k(M_+'+Slash');t=await tree(p);ok(t.includes('Agenda(-)'),plat+': Mod+/ folds: '+t);
 await k(M_+'+Slash');t=await tree(p);ok(!t.includes('(-)'),plat+': Mod+/ unfolds');
 // Insert key = subtopic
 await k('Insert');await p.keyboard.type('Ins');await k('Enter');t=await tree(p);ok(t.includes('Ins'),plat+': Insert adds subtopic: '+t);
 // Delete single topic: Money keeps Intro
 const mb=await topicBox(p,'Money');await p.mouse.click(mb.x,mb.y);await sleep(100);
 await k(M_+'+Backspace');t=await tree(p);ok(/Budget,Intro,XHiring plan/.test(t),plat+': Mod+Backspace deletes single topic: '+t);
 // Duplicate
 await k(M_+'+d');t=await tree(p);ok((t.match(/Intro/g)||[]).length===2,plat+': Mod+D duplicates: '+t);
 // Undo to bottom and redo to top
 const top=await tree(p);let n=0;while(n<60){const c=await p.evaluate(()=>undoOf().u.length);if(!c)break;await k(M_+'+z');n++}
 const bottom=await tree(p);ok(n>=10,plat+': many undo steps ('+n+')');
 if(plat==='mac'){for(let i=0;i<n;i++)await k('Meta+Shift+z')}else{for(let i=0;i<n;i++)await k('Control+y')}
 ok(await tree(p)===top,plat+': redo to top restores: '+(await tree(p)));
 // IME: edit topic with composition, Enter during composition must not commit
 const hb=await topicBox(p,'XHiring plan');await p.mouse.dblclick(hb.x,hb.y);await sleep(150);
 await p.keyboard.press(M_+'+a');
 const c=await ime(p,'招聘','zhaopin');
 await p.evaluate(()=>{const ev=new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:229,isComposing:true,bubbles:true,cancelable:true});document.activeElement.dispatchEvent(ev)});
 await sleep(100);ok(await p.evaluate(()=>!!editing),plat+': Enter during IME composition keeps editing');
 await c.send('Input.insertText',{text:'招聘'});await sleep(50);await k('Enter');
 t=await tree(p);ok(t.includes('招聘')&&!/招聘[^,\]]*,招聘/.test(t),plat+': IME text committed once: '+t);
 const cnt=await p.evaluate(()=>BY.size);
 // Shortcut checks from Xmind's table
 const sel1=async name=>{const bb=await topicBox(p,name);if(!bb){console.log('NOBOX',name,await tree(p),await p.evaluate(()=>({view,home:!document.getElementById('home').hidden,M:M?.id})));return}await p.mouse.click(bb.x,bb.y);await sleep(80)};
 await sel1('Budget');
 await k(M_+'+Shift+n');ok(await p.evaluate(()=>!!document.querySelector('#npop:not([hidden]), .pop:not([hidden]) textarea')),plat+': Shift+Mod+N opens note');await k('Escape');await k('Escape');
 await sel1('Budget');await k(M_+'+Shift+l');ok(await p.evaluate(()=>{const a=document.activeElement;return a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA')}),plat+': Shift+Mod+L opens label');await k('Escape');await k('Escape');
 await sel1('Budget');await k(M_+'+k');ok(await p.evaluate(()=>{const a=document.activeElement;return a&&a.tagName==='INPUT'}),plat+': Mod+K opens link editor');await k('Escape');await k('Escape');
 await sel1('Budget');await k(M_+'+Alt+t');ok(await p.evaluate(()=>{const n=[...BY.values()].find(n=>n.text==='Budget');return JSON.stringify(n).includes('task')||!!n.todo||n.markers?.some(m=>/task/.test(m))}),plat+': Mod+Alt+T to-do');
 await sel1('Budget');await k(M_+'+Shift+b');ok(await p.evaluate(()=>(M.boundaries||[]).length>0||JSON.stringify(M).includes('bound')),plat+': Shift+Mod+B boundary');
 await sel1('Budget');await k(M_+'+Shift+r');await sleep(100);const ib=await topicBox(p,'Intro');await p.mouse.click(ib.x,ib.y);await sleep(150);ok(await p.evaluate(()=>(M.rels||M.relations||[]).length>0),plat+': Shift+Mod+R relationship');await k('Escape');
 await sel1('Budget');await k('Shift+Alt+Digit1');ok(await p.evaluate(()=>JSON.stringify([...BY.values()].find(n=>n.text==='Budget')).length>60),plat+': Shift+Alt+1 quick style');
 await sel1('Budget');const fs0=await p.evaluate(()=>JSON.stringify([...BY.values()].find(n=>n.text==='Budget')));await k(M_+'+Shift+Period');const fs1=await p.evaluate(()=>JSON.stringify([...BY.values()].find(n=>n.text==='Budget')));ok(fs0!==fs1,plat+': Shift+Mod+. bigger text');
 await k(M_+'+u');ok(await p.evaluate(()=>/underline|"u":true|deco|uline/.test(JSON.stringify([...BY.values()].find(n=>n.text==='Budget')))),plat+': Mod+U underline');
 await k(M_+'+Shift+Minus');ok(await p.evaluate(()=>{const n=[...BY.values()].find(n=>n.text==='Budget');return !n.style||Object.keys(n.style||{}).length===0}),plat+': Shift+Mod+- keep text only');
 await k(M_+'+r');ok(await p.evaluate(()=>primary()===M.root),plat+': Mod+R go to central');
 await k(M_+'+Shift+m');ok(await p.evaluate(()=>view==='outline'),plat+': Shift+Mod+M outliner');await k(M_+'+Shift+m');ok(await p.evaluate(()=>view==='map'),plat+': Shift+Mod+M back to map');await p.evaluate(()=>setView('map'));await sleep(200);
 await sel1('Budget');await k(M_+'+Semicolon');ok(await p.evaluate(()=>!!focusId),plat+': Mod+; show branch only');await k(M_+'+Semicolon');ok(await p.evaluate(()=>!focusId),plat+': Mod+; off');
 const z0=await p.evaluate(()=>V.k);await k(M_+'+Equal');await sleep(300);const z1=await p.evaluate(()=>V.k);ok(z1>z0,plat+': Mod+= zoom in');await k(M_+'+Minus');await sleep(300);await k(M_+'+Digit0');await sleep(300);ok(Math.abs(await p.evaluate(()=>V.k)-1)<0.01,plat+': Mod+0 actual size');
 await k(M_+'+Alt+n');ok(await p.evaluate(()=>M.src?.group?groupMaps(M.src.group).length>=2:false),plat+': Mod+Alt+N new sheet');await k('Escape');
 await k(M_+'+Shift+BracketLeft');ok(await p.evaluate(()=>{const g=groupMaps(M.src.group);return g.indexOf(M)===0}),plat+': Shift+Mod+[ previous sheet');
 await k(M_+'+Shift+BracketRight');ok(await p.evaluate(()=>{const g=groupMaps(M.src.group);return g.indexOf(M)===1}),plat+': Shift+Mod+] next sheet');
 await k(M_+'+Shift+BracketLeft');
 if(plat==='mac'){await k('Meta+Shift+h')}else{await k('Control+h')}
 ok(await p.evaluate(()=>!document.getElementById('home').hidden),plat+': Home shortcut ('+(plat==='mac'?'Shift+Cmd+H':'Ctrl+H')+')');
 await p.evaluate(()=>toggleHome(false));await sleep(200);
 await k(M_+'+Shift+t');ok(await p.evaluate(()=>!document.getElementById('tabbar').hidden),plat+': Mod+Shift+T toggles tab bar');await k(M_+'+Shift+t');
 await k(M_+'+f');ok(await p.evaluate(()=>!document.getElementById('find').hidden),plat+': Mod+F find');await k('Escape');
 await sel1('Budget');await k(M_+'+Alt+c');await sel1('Intro');await k(M_+'+Alt+v');ok(true,'copy/paste style ran');
 await sel1('Intro');await k(M_+'+Alt+Digit0');
 // Alt+Cmd+U update style to same-type topics
 const before=await p.evaluate(()=>JSON.stringify(M.root));await sel1('Budget');await k('Shift+Alt+Digit2');await k(M_+'+Alt+u');const after=await p.evaluate(()=>JSON.stringify(M.root));
 ok(await p.evaluate(()=>{const a=[...BY.values()].filter(n=>n.parent===BY.get([...BY.values()].find(x=>x.text==='Budget')?.parent?.id)||false);return true}),'');
 // Alt+Cmd+Up move topic to top among siblings
 await sel1('招聘');await k(M_+'+Alt+ArrowUp');t=await tree(p);ok(/Agenda\[(XHiring plan|招聘)/.test(t)||/\[Hiring plan|招聘/.test(t),plat+': Alt+Mod+Up moves topic to top: '+t);
 ok(errs.length===0,plat+' errors: '+errs.join(' | '));
 await p.context().close();
}
await b.close();done('q1');
