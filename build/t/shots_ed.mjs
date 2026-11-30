import {launch,open,S,sleep} from './h.mjs';
const b=await launch();const O=`${S}/compare/ours`;
for(const loc of ['zh-CN','en-US'])for(const dark of [true,false]){const L=loc.slice(0,2),D=dark?'dark':'light';
 const {p,ctx}=await open(b,{name:'ced',locale:loc,dark,width:1280,height:830});
 await p.evaluate(async()=>{await quickNew();finishEdit();setSel(M.root.children[0].id);openInsp('style')});await sleep(400);await p.screenshot({path:`${O}/ed_style_${L}_${D}.png`});
 await p.evaluate(()=>{const g=G.get(primary().id);const r=stage.getBoundingClientRect();topicMenu({x:r.left+(g.x+g.w)*V.k+V.x,y:r.top+(g.y+g.h)*V.k+V.y})});await sleep(150);await p.screenshot({path:`${O}/ed_context_${L}_${D}.png`});await p.keyboard.press('Escape');
 await p.evaluate(()=>{sel=new Set();selId=null;draw();openInsp('map')});await sleep(200);await p.screenshot({path:`${O}/ed_canvas_${L}_${D}.png`});
 await p.click('#csbtn');await sleep(100);await p.screenshot({path:`${O}/ed_colorscheme_${L}_${D}.png`});await p.keyboard.press('Escape');
 await p.evaluate(()=>showSettings('general'));await sleep(150);await p.screenshot({path:`${O}/ed_settings_${L}_${D}.png`});
 await ctx.close()}
await b.close();console.log('ok');
