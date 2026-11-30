import {launch,open,sleep} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'i18nr3',locale:'zh-CN'});
const scan=async sel=>p.evaluate(sel=>{const out=[];const root=document.querySelector(sel);if(!root)return out;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-no-i18n],select option[data-no-i18n]'))continue;const t=n.nodeValue.trim();const r=t.replace(/Xmind|Claude|AI|Esc|Backspace|Shift|Ctrl|Cmd|Alt|Option|ZEN|PNG|PDF|SVG|JPEG|OPML|Markdown|TextBundle|Word|Excel|PowerPoint|Tab|Enter|[⌘⇧⌥↵⌫⇥]/g,'');if(/[A-Za-z]{3,}/.test(r))out.push(t)}for(const el of root.querySelectorAll('[title],[placeholder]')){for(const a of ['title','placeholder']){const v=el.getAttribute(a);if(v&&/[A-Za-z]{4,}/.test(v.replace(/Xmind|Claude|Shift|Ctrl|Cmd|Option|Alt|Esc/g,'')))out.push(a+':'+v)}}return [...new Set(out)]},sel);
await p.evaluate(async()=>{await quickNew();finishEdit();setSel(M.root.children[0].id);openInsp('style')});await sleep(200);console.log('style',await scan('#insp'));
await p.evaluate(()=>openInsp('pitch'));await sleep(100);console.log('pitch',await scan('#insp'));
await p.evaluate(()=>{sel=new Set();selId=null;openInsp('map')});await sleep(100);console.log('map',await scan('#insp'));
await p.evaluate(()=>{setSel(M.root.children[0].id);markTab='marker';openInsp('marker')});await sleep(80);console.log('marker',(await scan('#insp')).filter(x=>!/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Sun|Mon|Tue|Wed|Thu|Fri|Sat)$/.test(x)));
for(const t of ['general','editor','calendar','share','shortcuts']){await p.evaluate(t=>showSettings(t),t);await sleep(100);console.log('set',t,await scan('#sheetin'))}
await p.evaluate(()=>closeSheet());await p.click('#zLbl');console.log('zoom',await scan('#menu'));await p.keyboard.press('Escape');
await p.evaluate(()=>startPresent());await sleep(300);console.log('pitchmode',await scan('#prcard'),await scan('#present'));await p.evaluate(()=>stopPresent());
console.log(errs);await b.close();
