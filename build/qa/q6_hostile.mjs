// hostile imports, poisoned storage, two tabs, storage throwing
import {launch,open,sleep,ok,done,topicBox} from './h.mjs';
import fs from 'fs';
const E='$SCRATCH/qa-bench-xmind/files/evil';
const b=await launch();
let {p,errs}=await open(b,{locale:'en-US',name:'q6',keepHome:true});
p.on('dialog',d=>{ok(false,'dialog opened: '+d.message());d.dismiss()});
const openFile=async f=>{await p.evaluate(()=>toggleHome(true));await sleep(150);const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.locator('#home button, #home a',{hasText:'Open Local File'}).first().click()]);const t0=Date.now();await fc.setFiles(f);
  await sleep(500);let alive=false;for(let i=0;i<60&&!alive;i++){alive=await Promise.race([p.evaluate(()=>1).then(()=>true),sleep(1000).then(()=>false)])}return {alive,ms:Date.now()-t0}};
for(const f of ['evil.xmind','notzip.xmind','badjson.xmind','evil.md','evil.opml','evil.docx','huge.md']){
  const m0=await p.evaluate(()=>maps.length);const r=await openFile(E+'/'+f);await sleep(f==='huge.md'?4000:800);
  const st=await p.evaluate(()=>({pwn:window.__pwn,maps:maps.length,toast:document.getElementById('toastt').textContent,n:M&&!document.getElementById('home').hidden?null:(M?countAll(M):null),scripts:document.querySelectorAll('#stage script, #svg script, #outline script').length,imgs:[...document.querySelectorAll('#stage img, #svg image')].map(i=>i.getAttribute('src')||i.getAttribute('href')).filter(s=>/^javascript|^data:text/i.test(s||'')).length}));
  ok(r.alive&&r.ms<30000,f+': page stays responsive ('+r.ms+'ms)');ok(!st.pwn,f+': nothing executed');ok(st.scripts===0&&st.imgs===0,f+': no script/javascript: in DOM');
  console.log('  ',f,JSON.stringify({maps:st.maps-m0,n:st.n,toast:st.toast.slice(0,140)}));
  if(st.maps>m0&&f.startsWith('evil')){ // poke at it: hover, click topics, outline view, link icons
    await p.evaluate(()=>{toggleHome(false)});await sleep(200);await p.mouse.move(400,300);await p.mouse.click(400,300);
    const links=await p.evaluate(()=>[...BY.values()].map(n=>n.link).filter(Boolean));ok(links.every(l=>!/^\s*(javascript|data|vbscript):/i.test(l)),f+': no dangerous links kept: '+JSON.stringify(links).slice(0,120));
    await p.evaluate(()=>setView('outline'));await sleep(500);await p.evaluate(()=>setView('map'));await sleep(300);
    ok(!(await p.evaluate(()=>window.__pwn)),f+': outline/map render safe');
    // export + reimport
    await p.evaluate(()=>{window.__saved=[]});await p.evaluate(()=>doExport('md'));await sleep(1500);
  }}
ok(errs.length===0,'errors: '+errs.slice(0,5).join(' | '));
await p.context().close();
// poisoned localStorage + IDB
{const init=`try{for(const k of ['view','tabs','tabbar','bring','askdraft','markgroups','theme','lang','profile','recent','zoom'])localStorage.setItem('mindmap.'+k,k==='tabs'?'{"__proto__":{"x":1},"length":1e9}':k==='markgroups'?'[{"name":"<img src=x onerror=window.__pwn=20>","items":["<script>"]}]':'"<img src=x onerror=window.__pwn=21>"');localStorage.setItem('mindmap.profile','{"name":"<img src=x onerror=window.__pwn=22>","color":"red;}</style><script>window.__pwn=23</script>"}')}catch(e){}`;
 const {p,errs}=await open(b,{locale:'en-US',name:'q6p',keepHome:true,init});
 await sleep(600);ok(await p.evaluate(()=>!window.__pwn),'poisoned localStorage: nothing executed');ok(await p.evaluate(()=>!!document.getElementById('home')&&document.body.innerText.length>50),'poisoned localStorage: app still renders');
 // poison IDB: write a bad record through the app's DB then reload
 const r=await p.evaluate(async()=>{try{await DB.put({id:'evil1',title:'<img src=x onerror=window.__pwn=30>',root:{id:'r',text:'<script>window.__pwn=31</script>',children:[{id:'r',text:'dup id',children:'notarray'}],fill:'url(javascript:alert(1))',link:'javascript:window.__pwn=32'},updated:'NaN',layout:'<b>'});await DB.put({id:'evil2',root:null});return 'ok'}catch(e){return String(e)}});
 await p.reload();await sleep(1500);
 ok(await p.evaluate(()=>!window.__pwn&&document.body.innerText.length>50),'poisoned IndexedDB: renders, nothing executed ('+r+')');
 const tiles=await p.evaluate(()=>maps.map(m=>m.id));
 if(tiles.includes('evil1')){await p.evaluate(()=>{openMap('evil1');toggleHome(false)});await sleep(500);ok(await p.evaluate(()=>!window.__pwn&&!/javascript/.test(JSON.stringify(M.root))),'poisoned record opens safely')}
 ok(errs.length===0,'poison errors: '+errs.slice(0,3).join(' | '));await p.context().close()}
// storage throwing
{const {p,errs}=await open(b,{locale:'en-US',name:'q6s',storageThrow:true,keepHome:true});await sleep(500);
 await p.keyboard.press('Meta+n');await sleep(400);await p.keyboard.type('Works');await p.keyboard.press('Enter');
 ok(await p.evaluate(()=>M&&M.root.text==='Works'),'storage throwing: editing still works');ok(errs.length===0,'storage-throw errors: '+errs.slice(0,3).join(' | '));await p.context().close()}
// two tabs on the same profile
{const ctx=await b.newContext({locale:'en-US',viewport:{width:1280,height:800}});
 const app=fs.readFileSync('$STORE_REPO/apps/mind-map/index.html','utf8');
 const h=fs.readFileSync('./h.mjs','utf8');
 const pA=await ctx.newPage();const pB=await ctx.newPage();const er=[];for(const pp of [pA,pB])pp.on('pageerror',e=>er.push(e.message));
 const file='$SCRATCH/qa-bench-xmind/t/q6.html';
 await pA.goto('file://'+file);await sleep(1200);await pB.goto('file://'+file);await sleep(1200);
 await pA.evaluate(()=>{const m=maps.find(x=>mapName(x)==='Welcome')||maps[0];openMap(m.id);toggleHome(false)});await pB.evaluate(()=>{const m=maps.find(x=>mapName(x)==='Welcome')||maps[0];openMap(m.id);toggleHome(false)});await sleep(300);
 await pA.evaluate(()=>{setSel(M.root.id)});await pA.keyboard.press('Tab');await pA.keyboard.type('From A');await pA.keyboard.press('Enter');await sleep(1500);
 await pB.evaluate(()=>{setSel(M.root.id)});await pB.keyboard.press('Tab');await pB.keyboard.type('From B');await pB.keyboard.press('Enter');await sleep(2000);
 const pC=await ctx.newPage();await pC.goto('file://'+file);await sleep(1500);
 const both=await pC.evaluate(()=>{const s=JSON.stringify(maps);return {a:s.includes('From A'),b:s.includes('From B')}});
 ok(both.a&&both.b,'two tabs editing the same map: both edits survive '+JSON.stringify(both));ok(er.length===0,'two-tab errors '+er.join('|'));await ctx.close()}
await b.close();done('q6');
