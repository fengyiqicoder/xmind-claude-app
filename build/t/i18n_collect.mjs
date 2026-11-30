// walks many UI states and reports UI strings that have no Chinese translation yet
import {launch,open,S,sleep} from './h.mjs';import fs from 'fs';
const LOC=process.argv[2]||'en-US';
const d=JSON.parse(fs.readFileSync('$STORE_REPO/data/i18n/mind-map.json','utf8'));
const pats=d.patterns.map(([a])=>new RegExp('^(?:'+a+')$'));
const b=await launch();const {p,errs}=await open(b,{name:'i18n_'+LOC,keepHome:true,locale:LOC});
const SKIP='script,style,textarea,input,code,pre,[contenteditable]:not([contenteditable="false"]),[data-no-i18n],'+d.skip+',#pslide,.cm .ct,#chat .u';
const seen=new Map();
const grab=async tag=>{const arr=await p.evaluate(SKIP=>{const out=[];const vis=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(e.hidden||getComputedStyle(e).display==='none')return false}return true};
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const pe=n.parentElement;if(!pe||pe.closest(SKIP)||!vis(pe))continue;const t=n.nodeValue.replace(/\s+/g,' ').trim();if(t)out.push(t)}
  for(const el of document.querySelectorAll('[title],[placeholder],[aria-label]')){if(!vis(el))continue;for(const a of ['title','placeholder','aria-label']){const v=el.getAttribute(a);if(v&&!(a!=='title'&&el.closest('[data-no-i18n]')))out.push(v.replace(/\s+/g,' ').trim())}}return out},SKIP);
  for(const t of arr)if(!seen.has(t))seen.set(t,tag)};
const esc=async()=>{await p.keyboard.press('Escape');await sleep(40)};
await p.evaluate(()=>{const _t=window.toast;window.__toasts=[];window.toast=(m,a,...r)=>{window.__toasts.push(m);if(a)window.__toasts.push(a);return _t(m,a,...r)}});
await grab('home recents');await p.click('#hsbtn');await p.fill('#mapq','zzqq');await grab('home search none');await p.fill('#mapq','');await p.click('#hsbtn');
await p.click('#maplist [data-mid]',{button:'right'});await grab('tile menu');await p.click('#menu button:has(.r:text("›"))');await grab('tile export');await esc();
await p.click('#tnew');await sleep(300);await grab('templates');await p.click('#tplfbtn');await grab('tpl filter');await p.click('#tplfilt [data-f="basic"]');await grab('tpl basic');await p.click('#tplfbtn');await p.click('#tplfilt [data-f="all"]');await p.click('[data-more]');await grab('tpl more');await p.click('#tplcancel');
await p.click('#hgen');await grab('gen');await p.click('#gengo');await grab('gen empty');await p.keyboard.press('Escape');
await p.click('#hset');await grab('settings');await p.evaluate(()=>closeSheet());
await p.evaluate(()=>{showQuickEntry()});await grab('quick entry');await p.evaluate(()=>closeSheet());await p.evaluate(()=>{showAbout()});await grab('about');await p.evaluate(()=>closeSheet());
await p.click('#maplist [data-mid]');await sleep(200);
await grab('main');
for(const m of ['Xmind AI Alt','File','Edit','Insert','Tools','View','Help']){await p.click(`#menubar [data-m="${m}"]`);await grab('menu '+m);const n=await p.evaluate(()=>[...document.querySelectorAll('#menu button')].map((b,i)=>b.querySelector('span.r')?.textContent==='›'&&!b.disabled?i:-1).filter(i=>i>=0));for(const i of n){await p.click(`#menu button >> nth=${i}`);await grab('menu '+m+' sub');await p.click('#menu button >> nth=0')}await esc()}
const sel=async t=>{await p.evaluate(t=>{const n=[...BY.values()].find(n=>n.text.includes(t));setSel(n.id)},t)};
await p.evaluate(()=>openInsp('style'));await grab('style none');await p.evaluate(()=>setSel(M.root.id));await grab('style root');
await sel(LOC==='zh-CN'?'带上你的':'Bring your');await grab('style topic');await p.evaluate(()=>{sel=new Set(M.root.children.slice(0,2).map(c=>c.id));selId=[...sel][0];draw();renderInsp()});await grab('style multi');
await p.evaluate(()=>selObjSet({t:"rel",id:M.rels[0].id}));await grab('rel');await p.evaluate(()=>{const n=M.root.children.find(c=>c.bounds);selObjSet({t:"bound",pid:n.id,i:0})});await grab('bound');await p.evaluate(()=>{const n=M.root.children.find(c=>c.sums);selObjSet({t:"sum",pid:n.id,i:0})});await grab('sum');
await p.evaluate(()=>{setSel(M.floats[0].id);addZone()});await sleep(80);await grab('zone');
await p.evaluate(()=>{setSel(M.root.children[0].id);openInsp('map')});await grab('map tab');await p.evaluate(()=>{commit(()=>{M.layout="matrix"});renderInsp()});await grab('map tab matrix');await p.evaluate(()=>{setSel(M.root.children[0].children[0].id);openInsp('style')});await grab('style matrix');await p.evaluate(()=>{undo();openInsp('pitch')});await grab('pitch tab');
await p.evaluate(()=>{setSel(M.root.children[0].id);markTab='marker';openInsp('marker')});await grab('marker');await p.evaluate(()=>{markTab='sticker';renderInsp()});await grab('sticker');await p.evaluate(()=>{sel=new Set();selId=null;renderInsp()});await grab('marker none');
await p.evaluate(()=>{setSel(M.root.children[0].id);markTab='illus';openInsp('marker')});await grab('illus');
await p.evaluate(()=>{setSel(M.root.children[0].id)});await sleep(50);await grab('handles');await p.click('#bIns');await grab('insert menu');await p.click('#menu button:has(.r:text("›"))');await grab('insert link');await esc();
await p.evaluate(()=>aiTopicMenu(primary()));await grab('ai menu');await p.click('[data-ak="translate"]');await grab('ai langs');await esc();await p.evaluate(()=>closeAiMenu());
for(const [k,nx] of [["grow",{text:"- A\n  - B\n- C"}],["summary",{text:"Short."}],["translate",{text:"0\tX\n1\tY"}],["grow",{error:"rate_limited"}],["grow",{text:"- Cut",truncated:true}],["grow",{delay:3000,text:"- A"}]]){await p.evaluate(([k,n])=>{window.__next=n;setSel(M.root.children[0].id);runTopicAI(k,{lang:"French"})},[k,nx]);await sleep(150);await grab('ghost '+k);await p.waitForFunction(()=>!GH||!GH.busy,null,{timeout:6000}).catch(()=>{});await sleep(50);await grab('ghost done '+k);await p.evaluate(()=>{if(GH){GH.pick.add(ghostIds()[0]);renderGhostBar()}});await grab('ghost pick');await p.evaluate(()=>ghostDiscard())}
for(const nx of [{calls:[{name:"apply_operations",input:{operations:[{op:"add_topic",parent_id:"root",title:"X"},{op:"zz"}]}}],text:"Done."},{text:"Done, I added it."},{error:"rate_limited"},{delay:2500}]){await p.evaluate(n=>{window.__next=n;askClaude("go")},nx);await sleep(150);await grab('chip busy');await p.waitForFunction(()=>!AI.busy,null,{timeout:6000}).catch(()=>{});await grab('chip')}
await p.evaluate(()=>{setSel(M.root.children[0].id);openInsp('ai')});await grab('ai');
for(const nx of [{calls:[{name:"apply_operations",input:{operations:[{op:"add_topic",parent_id:"root",title:"X"},{op:"zz"}]}}],text:"Done. ".repeat(60)},{error:"rate_limited"},{text:"t",truncated:true},{error:"refused"},{error:"prompt_too_large"},{error:"session_expired"},{error:"zzz"}]){await p.evaluate(n=>{window.__next=n},nx);await p.fill('#askin','go');await p.keyboard.press('Enter');await p.waitForFunction(()=>!AI.busy);await grab('ai chat')}
await p.evaluate(()=>{window.__next={delay:3000}});await p.fill('#askin','slow');await p.keyboard.press('Enter');await sleep(200);await grab('ai busy');await p.click('#askstop');await sleep(100);await grab('ai stopped');
await p.click('.cm.a [data-rev]');await sleep(100);await grab('ai reverted');
await p.evaluate(()=>{window.__next={json:[{i:0,text:"New"}]}});await p.evaluate(()=>aiRewrite());await p.waitForFunction(()=>!AI.busy);await grab('ai review');await p.click('#rvok');await grab('ai applied');
await p.evaluate(()=>{window.__next={text:"Sum"}});await p.evaluate(()=>aiSummarize());await p.waitForFunction(()=>!AI.busy);await grab('ai summary');await p.evaluate(()=>aiConvert("article"));await p.waitForFunction(()=>!AI.busy);await grab('ai convert');await p.click('#aiol');await grab('ai outline');
await p.evaluate(()=>{window.__next={json:[{title:"A"}]};aiExpand()});await p.waitForFunction(()=>!AI.busy);await grab('ai expand');
await p.evaluate(()=>showHelp());await grab('help');await esc();await p.evaluate(()=>showSaveHelp());await grab('savehelp');await esc();await p.evaluate(()=>showHistory());await sleep(200);await grab('history');await esc();
await p.evaluate(()=>{recordHistory(M,true)});await sleep(200);await p.evaluate(()=>showHistory());await sleep(200);await grab('history2');await esc();
await p.evaluate(()=>openFind());await p.click('#findr');await p.fill('#findq','e');await sleep(50);await grab('find');await p.click('#findn');await grab('find step');await p.fill('#findq','zzzzqq');await grab('find none');await p.click('#replall');await p.click('#repl1');await esc();
await p.keyboard.press('Meta+Shift+k');await grab('palette');await p.keyboard.type('fo');await sleep(50);await grab('palette typed');await esc();
for(const k of ['note','link','label','callout']){await p.evaluate(k=>{setSel(M.root.children[1].id);fieldPop(k)},k);await grab('pop '+k);await esc()}
await p.evaluate(()=>{setSel(M.root.children[2].children[3].id);fieldPop("link")});await grab('pop link has');await esc();
await p.evaluate(()=>{setSel(M.root.children[0].id);topicMenu({x:300,y:200})});await grab('topic menu');await esc();await p.mouse.click(60,700,{button:'right'});await grab('canvas menu');await esc();
await p.click('#sheets .st',{button:'right'});await grab('sheet menu');await esc();
await p.evaluate(()=>setView('outline'));await grab('outline');await p.evaluate(()=>setView('map'));
await p.evaluate(()=>startPresent('slides'));await sleep(100);await grab('pitch');await p.click('#ptSet');await grab('pitch settings');await esc();await p.keyboard.press('?');await p.keyboard.press('a');await p.keyboard.press('a');await p.keyboard.press('q');
await p.evaluate(()=>startPresent('tour'));await sleep(200);await grab('tour');await p.keyboard.press('Escape');
await p.evaluate(()=>toggleZen());await grab('zen');await p.evaluate(()=>toggleZen());
await p.evaluate(()=>startRel());await grab('relmode');await esc();await p.evaluate(()=>startTopicLink());await grab('linkmode');await esc();
// toasts: trigger a batch of commands with nothing selected, then with the central topic
await p.evaluate(async()=>{sel=new Set();selId=null;for(const f of [deleteSingle,()=>quickStyle("vi"),addBoundary,addSummary,startRel,startTopicLink,pasteStyle,menuPaste,()=>fieldPop("note"),sheetFromTopic,addZone,()=>menuCopy(false),detachSel,undo]){try{f()}catch(e){}}setSel(M.root.id);deleteSel();deleteSingle();copyStyle();menuCopy(false);menuPaste();setSel(M.root.children[0].id);detachSel();duplicate();document.getElementById("tcount").click();await sheetFromTopic()});await sleep(300);
await p.evaluate(async()=>{await doExport("md");await saveOriginal();await duplicateMap(M)});await sleep(300);
await p.evaluate(()=>showEmpty());await sleep(100);await grab('empty');
const toasts=await p.evaluate(()=>window.__toasts);for(const t of toasts)if(typeof t==='string'&&!seen.has(t.replace(/\s+/g,' ').trim()))seen.set(t.replace(/\s+/g,' ').trim(),'toast');
const miss=[];for(const [t,tag] of seen){if(LOC==='zh-CN'){if(/[A-Za-z]{4,}/.test(t))miss.push([t,tag])}else{if(!/[A-Za-z]{2,}/.test(t))continue;if(d.dict[t]!=null)continue;if(pats.some(r=>r.test(t)))continue;miss.push([t,tag])}}
fs.writeFileSync(`${S}/t/i18n_missing_${LOC}.json`,JSON.stringify(miss,null,1));console.log(LOC,'strings seen',seen.size,'missing',miss.length,'errors',errs);
await b.close();
