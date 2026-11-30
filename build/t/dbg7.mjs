import {launch,open,sleep,topicBox} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'dbg5',width:1280,height:860});
await p.evaluate(async()=>{await quickNew();finishEdit()});
await p.evaluate(()=>{commit(()=>{M.floats=[Object.assign(N('Float A'),{fx:300,fy:260})]})});await sleep(100);
const ref=await p.evaluate(()=>G.get(M.root.children[0].id).x);const fg=await topicBox(p,'Float A');
await p.mouse.move(fg.x,fg.y);await p.mouse.down();
for(let dx=0;dx>-200;dx-=4){await p.mouse.move(fg.x+dx,fg.y+30);const r=await p.evaluate(()=>({fx:M.floats[0].fx,glh:(drag?.glh||'').length,ov:document.getElementById('ov').innerHTML.length}));if(r.glh||Math.abs(r.fx-ref)<8)console.log(dx,r,ref)}
await p.mouse.up();console.log(errs);await b.close();
