// test harness: wraps the app into a page with stubbed claude capabilities
import { chromium } from '$SCRATCH/pw/node_modules/playwright-core/index.mjs';
import fs from 'fs';
export const S='$SCRATCH/qa-bench-xmind';
export const APP='$STORE_REPO/apps/mind-map/index.html';
const STUB=`<script>
window.__saved=[];window.__prompts=[];window.__next=null;window.__toolLog=[];
window.__mk=(o)=>{const sample=Object.assign(async(p,opt={})=>{window.__prompts.push(typeof p==="string"?p:JSON.stringify(p));const nx=window.__next||{};
    const wait=(ms)=>new Promise((res,rej)=>{const t=setTimeout(res,ms);opt.signal?.addEventListener("abort",()=>{clearTimeout(t);rej({code:"cancelled",message:"x",text:nx.partial||""})})});
    if(opt.signal?.aborted)throw {code:"cancelled"};
    if(nx.delay)await wait(nx.delay);
    if(nx.chunks){let acc="";for(const c of nx.chunks){try{await wait(nx.step||60)}catch(e){throw {code:"cancelled",text:acc}}acc+=c;opt.onText?.({text:acc,delta:c})}if(nx.error)throw {code:nx.error,message:nx.error,text:acc};return {text:acc,truncated:!!nx.truncated}}
    if(nx.error)throw {code:nx.error,message:nx.error,text:nx.partial};
    if(opt.tools&&nx.calls){for(const c of nx.calls){const tool=opt.tools.find(t=>t.name===c.name);let r;try{r=await tool.execute(c.input,{signal:opt.signal||new AbortController().signal})}catch(e){r="Error: "+(e.message||e)}window.__toolLog.push({name:c.name,result:r})}}
    const text=nx.text??"Done.";opt.onText?.({text,delta:text});return {text,truncated:!!nx.truncated}},
   {json:async(p,opt={})=>{window.__prompts.push(p);const nx=window.__next||{};if(nx.delay)await new Promise((res,rej)=>{const t=setTimeout(res,nx.delay);opt.signal?.addEventListener("abort",()=>{clearTimeout(t);rej({code:"cancelled"})})});if(nx.error)throw {code:nx.error};if(nx.badjson)throw {code:"invalid_json"};return nx.json},
    limits:async()=>({maxPromptBytes:262144,...(o.tools?{tools:{maxCount:8}}:{})})});
  const downloads={save:async({filename,data})=>{if(o.rejectExt&&/\\.(xmind|opml|mm|textpack)$/.test(filename))throw {code:"rejected_extension"};let b64;if(data instanceof Blob){const ab=new Uint8Array(await data.arrayBuffer());let s="";for(let i=0;i<ab.length;i+=8192)s+=String.fromCharCode(...ab.subarray(i,i+8192));b64=btoa(s)}else{b64=btoa(unescape(encodeURIComponent(String(data))))}window.__saved.push({filename,b64});return {}}};
  const desktop=o.desktop?{tray:{},fs:{},app:{dock:{setIcon:()=>{}}},window:{setOptions:async(x)=>{window.__winopts=x}},install:{state:async()=>"installed",request:async()=>{}},os:{platform:async()=>o.plat||"darwin"},Menu:{setApplicationMenu:async(t)=>{window.__appmenu=t;window.__appmenuN=(window.__appmenuN||0)+1}}}:null;
  return {use:async n=>n==="sample"?(o.noai?null:sample):n==="downloads"?downloads:n==="desktop"?desktop:null}};
window.claude=window.__mk(window.__STUBOPTS||{tools:true});
</script>`;
export async function launch(){return chromium.launch({channel:'chrome',headless:true})}
export async function open(b,{locale='en-US',width=1280,height=800,stub={tools:true},nostub=false,dark=false,name='page',storageThrow=false,keepHome=false,init=null}={}){
  const app=fs.readFileSync(APP,'utf8');
  const html=`<!doctype html><html><head><meta charset="utf-8"></head><body><script>window.__STUBOPTS=${JSON.stringify(stub)};${storageThrow?'Object.defineProperty(window,"localStorage",{get(){throw new Error("no ls")}});Object.defineProperty(window,"indexedDB",{get(){throw new Error("no idb")}});':''}</script>${nostub?'':STUB}${app}</body></html>`;
  const f=`${S}/t/${name}.html`;fs.writeFileSync(f,html);
  const ctx=await b.newContext({locale,viewport:{width,height},colorScheme:dark?'dark':'light'});
  if(init)await ctx.addInitScript(init);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.message||e)));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|favicon/.test(m.text()))errs.push('console: '+m.text())});
  await p.goto('file://'+f);await p.waitForTimeout(900);
  if(!keepHome)await p.evaluate(()=>{if(!document.getElementById('home').hidden)toggleHome(false)});
  return {p,ctx,errs};
}
export const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let pass=0,fail=0;export const fails=[];
export function ok(c,msg){if(c){pass++}else{fail++;fails.push(msg);console.log('  FAIL',msg)}}
export function done(tag){console.log(`${tag}: ${pass} passed, ${fail} failed`);if(fails.length)console.log(fails.map(f=>' - '+f).join('\n'))}
export async function ime(p,text,py='ni'){const c=await p.context().newCDPSession(p);await c.send('Input.imeSetComposition',{text:py,selectionStart:py.length,selectionEnd:py.length});await c.send('Input.imeSetComposition',{text,selectionStart:text.length,selectionEnd:text.length});return c}
export async function topicBox(p,textOrId){return p.evaluate(t=>{const n=[...BY.values()].find(n=>n.id===t||n.text===t);if(!n)return null;const g=G.get(n.id);const r=stage.getBoundingClientRect();return {id:n.id,x:r.left+(g.x+g.w/2)*V.k+V.x,y:r.top+(g.y+g.h/2)*V.k+V.y,w:g.w*V.k,h:g.h*V.k}},textOrId)}
