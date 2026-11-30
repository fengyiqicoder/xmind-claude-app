import {launch,open,sleep} from './h.mjs';
const b=await launch();const {p:g,errs}=await open(b,{name:'dbg'});
await g.evaluate(()=>{setSel(M.root.children[1].id);window.__next={json:"garbage"}});await g.evaluate(()=>aiExpand());await g.waitForFunction(()=>!AI.busy);
console.log(await g.evaluate(()=>[M.root.children[1].children.length,AI.status,selId&&BY.get(selId)?.text]),errs);await b.close();
