import {launch,open,S,sleep} from './h.mjs';
const b=await launch();
for(const [loc,dark] of [['zh-CN',true],['en-US',false]]){
const {p,errs,ctx}=await open(b,{name:'s0',locale:loc,dark,keepHome:true,width:1024,height:768});
await p.screenshot({path:`${S}/shots/b0/home_${loc}.png`});
await p.evaluate(()=>toggleHome(false));await sleep(300);
await p.screenshot({path:`${S}/shots/b0/editor_${loc}.png`});
console.log(loc,errs);await ctx.close();}
await b.close();
