import {launch,open,S,sleep} from './h.mjs';
const b=await launch();const O=`${S}/compare/ours`;
for(const loc of ['zh-CN','en-US']){const L=loc.slice(0,2);const {p,ctx,errs}=await open(b,{name:'r3',locale:loc,dark:true,width:1280,height:900});
 const txt=async()=>p.evaluate(()=>[...ibody.querySelectorAll(':scope > .sec > h3')].map(h=>h.textContent).join(' | '));
 await p.evaluate(async()=>{await quickNew();finishEdit();setSel(M.root.children[0].id);openInsp('style')});await sleep(300);console.log(L,'STYLE',await txt());await p.screenshot({path:`${O}/r3_style_${L}.png`});
 await p.evaluate(()=>openInsp('pitch'));await sleep(150);console.log(L,'PITCH',await txt());await p.screenshot({path:`${O}/r3_pitch_${L}.png`});
 await p.evaluate(()=>{sel=new Set();selId=null;draw();openInsp('map')});await sleep(150);console.log(L,'MAP',await txt());await p.screenshot({path:`${O}/r3_canvas_${L}.png`});
 await p.evaluate(()=>{setSel(M.root.children[0].id);markTab='marker';openInsp('marker')});await sleep(100);await p.screenshot({path:`${O}/r3_marker_${L}.png`});
 for(const t of ['general','editor','calendar','shortcuts']){await p.evaluate(t=>showSettings(t),t);await sleep(150);await p.screenshot({path:`${O}/r3_set_${t}_${L}.png`})}await p.evaluate(()=>closeSheet());
 await p.click('#zLbl');await sleep(100);await p.screenshot({path:`${O}/r3_zoom_${L}.png`});await p.keyboard.press('Escape');
 await p.evaluate(()=>startPresent());await sleep(500);await p.screenshot({path:`${O}/r3_pitch_tour_${L}.png`});await p.click('#pExpand');await sleep(400);await p.screenshot({path:`${O}/r3_pitch_full_${L}.png`});await p.keyboard.press('Escape');
 console.log(errs);await ctx.close()}
await b.close();
