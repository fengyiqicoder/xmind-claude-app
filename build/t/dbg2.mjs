import {launch,open} from './h.mjs';
const b=await launch();for(const w of [900,1280]){const {p}=await open(b,{name:'dbg2',width:w,stub:{tools:true,desktop:true}});
console.log(w,await p.evaluate(()=>[...document.querySelectorAll('#bar button')].filter(b=>b.offsetParent).map(b=>b.id+':'+Math.round(b.getBoundingClientRect().top)+'-'+Math.round(b.getBoundingClientRect().bottom)).join(' ')), await p.evaluate(()=>getComputedStyle(bar).padding+' h'+bar.offsetHeight+' cls '+document.body.className));await p.context().close()}
await b.close();
