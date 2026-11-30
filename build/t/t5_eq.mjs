import {launch,open,ok,done,sleep,topicBox,S} from './h.mjs';
const b=await launch();const {p,errs}=await open(b,{name:'eq'});
const M=k=>p.keyboard.press(k);
await p.evaluate(()=>{setSel(M.root.children[0].id)});
await p.click('#bIns');await p.click('#menu button:has-text("Equation")');await sleep(100);
ok(await p.evaluate(()=>document.activeElement.id==='feq'),'equation field focused');
await p.keyboard.type('\\frac{a}{b}+\\sqrt{x^2}');await M('Enter');
for(let i=0;i<60;i++){await sleep(250);if(await p.evaluate(()=>!!M.root.children[0].image))break}
const r=await p.evaluate(()=>({img:M.root.children[0].image,eq:M.root.children[0].eq,url:(M.images[M.root.children[0].image?.id]||'').slice(0,30),st:document.getElementById('feqst')?.textContent}));
console.log(r);ok(r.img&&r.eq==='\\frac{a}{b}+\\sqrt{x^2}'&&r.url.startsWith('data:image/png'),'equation inserted as image');
await p.screenshot({path:`${S}/shots/equation.png`});
await M('Meta+z');ok(await p.evaluate(()=>!M.root.children[0].image),'undo equation');
// bad latex
await p.evaluate(()=>eqPop());await p.keyboard.type('\\frac{');await M('Enter');await sleep(1500);
const st=await p.evaluate(()=>document.getElementById('feqst')?.textContent);console.log(st);ok(/LaTeX/.test(st),'bad LaTeX explained');
await M('Escape');
console.log(errs);ok(!errs.length,'no errors');done('eq');await b.close();
