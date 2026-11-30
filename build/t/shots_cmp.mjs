import {launch,open,S,sleep} from './h.mjs';
const b=await launch();const O=`${S}/compare/ours`;import fs from 'fs';fs.mkdirSync(O,{recursive:true});
for(const loc of ['zh-CN','en-US'])for(const dark of [true,false]){const L=loc.slice(0,2),D=dark?'dark':'light';
 const {p,ctx}=await open(b,{name:'cmp',locale:loc,dark,keepHome:true,width:1024,height:768});
 await p.evaluate(()=>{store.set('bring',true);renderHome()});await sleep(1500);
 await p.screenshot({path:`${O}/home_${L}_${D}.png`});
 await p.click('#tnew');await sleep(1200);await p.click('#tplbody .ttile >> nth=0');await p.screenshot({path:`${O}/templates_${L}_${D}.png`});await p.evaluate(()=>closeTplSheet());
 await p.click('#hgen');await p.fill('#genin',loc==='zh-CN'?'开一家咖啡车':'Launch a coffee cart');await sleep(100);await p.screenshot({path:`${O}/ai1_prompt_${L}_${D}.png`});
 const ch=loc==='zh-CN'?["咖啡车开业\n- 菜单\n  - 意式浓缩\n  - 拿铁\n","- 选址\n  - 写字楼\n  - 公园\n- 许可证\n","  - 营业执照\n  - 卫生许可\n- 预算\n  - 设备\n  - 原料\n"]:["Coffee cart launch\n- Menu\n  - Espresso\n  - Latte\n","- Location\n  - Office park\n  - Market\n- Permits\n","  - Business license\n  - Health check\n- Budget\n  - Equipment\n  - Beans\n"];
 await p.evaluate(c=>{window.__next={chunks:c,step:600}},ch);await p.click('#gengo');await sleep(1450);await p.screenshot({path:`${O}/ai2_generating_${L}_${D}.png`});
 await p.waitForFunction(()=>!GEN);await sleep(500);await p.screenshot({path:`${O}/ai3_generated_${L}_${D}.png`});
 // editor + AI at the topic
 await p.evaluate(()=>{setSel(M.root.children.find(c=>/Permit|许可/.test(c.text)).id)});await sleep(200);await p.screenshot({path:`${O}/editor_${L}_${D}.png`});
 await p.click('#ftgrow');await sleep(100);await p.screenshot({path:`${O}/ai4_topic_menu_${L}_${D}.png`});await p.keyboard.press('Escape');
 const g=loc==='zh-CN'?"- 食品经营许可\n- 消防检查\n- 占道经营审批\n":"- Food handler card\n- Fire inspection\n- Street vending permit\n";
 await p.evaluate(g=>{window.__next={chunks:[g.split('\n').slice(0,1).join('\n')+'\n',g.split('\n').slice(1).join('\n')],step:500};runTopicAI("grow")},g);await sleep(650);await p.screenshot({path:`${O}/ai5_ghost_writing_${L}_${D}.png`});
 await p.waitForFunction(()=>GH&&!GH.busy);await sleep(100);await p.screenshot({path:`${O}/ai6_ghost_review_${L}_${D}.png`});
 await p.keyboard.press('Enter');await sleep(200);await p.screenshot({path:`${O}/ai7_accepted_${L}_${D}.png`});
 await p.evaluate(()=>{window.__next={calls:[{name:"apply_operations",input:{operations:[{op:"set_where",where:{depth:1},set:{shape:"pill"}},{op:"add_topic",parent_id:"root",title:tz("Marketing","营销"),children:[{title:tz("Social posts","社交媒体")},{title:tz("Opening coupon","开业优惠券")}]}]}}],text:tz("Made the main topics capsules and added a Marketing branch.","已把分支主题改成胶囊形，并加了营销分支。")}});
 await p.keyboard.press('Meta+Shift+k');await p.keyboard.type(loc==='zh-CN'?'把分支主题改成胶囊形，再加一个营销分支':'make main topics capsules and add a marketing branch');await sleep(150);await p.screenshot({path:`${O}/ai8_command_bar_${L}_${D}.png`});
 await p.evaluate(()=>{const i=palList.findIndex(x=>x.ask&&x.typed);runPalette(i)});await p.waitForFunction(()=>!AI.busy);await sleep(300);await p.screenshot({path:`${O}/ai9_command_result_${L}_${D}.png`});
 await p.keyboard.press('Meta+j');await sleep(300);await p.screenshot({path:`${O}/ai10_chat_panel_${L}_${D}.png`});
 await p.evaluate(()=>{toggleInsp(false);openInsp('style')});await sleep(200);await p.screenshot({path:`${O}/format_style_${L}_${D}.png`});
 await ctx.close()}
await b.close();console.log('ok');
