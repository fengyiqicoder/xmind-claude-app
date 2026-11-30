import {launch,open,sleep,S} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'zh',locale:'zh-CN',keepHome:true});
await p.screenshot({path:`${S}/shots/zh_home.png`});await p.evaluate(()=>toggleHome(false));
await p.click('#menubar [data-m="Insert"]');await sleep(100);await p.screenshot({path:`${S}/shots/zh_insert.png`});
console.log(await p.title(),errs);await b.close();
