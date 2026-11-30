import {launch,open,ok,done,S} from './h.mjs';
const b=await launch();
for(const loc of ['en-US','zh-CN']){const {p,errs}=await open(b,{locale:loc,keepHome:true,name:'load_'+loc});
  await p.screenshot({path:`${S}/shots/home_${loc}.png`});
  await p.evaluate(()=>toggleHome(false));await p.waitForTimeout(300);
  await p.screenshot({path:`${S}/shots/main_${loc}.png`});
  console.log(loc,'errors:',errs);ok(!errs.length,'no errors '+loc);await p.context().close()}
await b.close();done('load');
