import {launch,open,sleep} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'dbg3',keepHome:true});
await p.click('#hgen');await p.fill('#genin','Plan a garden');
await p.evaluate(()=>{window.__next={chunks:["Garden plan\n- Beds\n","  - Tomatoes\n  - Herbs\n- Water","ing\n  - Drip line\n- Tools\n"],step:250};window.__t=[];const s0=Date.now();setInterval(()=>window.__t.push([Date.now()-s0,!!GEN,M&&countAll(M),M&&M.root.text]),100)});
await p.click('#gengo');
await sleep(1200);console.log(JSON.stringify(await p.evaluate(()=>window.__t)),errs);await b.close();
