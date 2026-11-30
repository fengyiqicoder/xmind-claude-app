// owner rule: networked controls are removed (not disabled) — every surface in en and zh; menus without orphan separators
const {launch,open,sleep,ok,done,topicBox}=await import(process.env.OLD?'./h_old.mjs':'./h.mjs');
const b=await launch();
const BAD={en:/(^|\n|\| )(Sign In|Log In|News|Feedback|Evernote|Connect to Evernote|Send Usage Statistics|Launch Quick Entry at Login|Minimize|Bring All to Front|Upgrade|Share Link|Invite|Publish)(\n|$| \||\s*[⌘⇧⌥])/,zh:/(^|\n|\| )(登录|资讯|反馈|印象笔记|连接到印象笔记|自动发送使用统计|进入系统后启动快捷输入|最小化|前置全部窗口|升级|分享链接|邀请|发布)(\n|$| \|)/};
for(const loc of ['en-US','zh-CN']){const zh=loc==='zh-CN';const bad=zh?BAD.zh:BAD.en;
 const {p,errs}=await open(b,{locale:loc,name:'q8'+loc,keepHome:true,height:900});
 const k=async c=>{await p.keyboard.press(c);await sleep(150)};
 const texts=[];const grab=async w=>{texts.push([w,await p.evaluate(()=>document.body.innerText)])};
 await grab('home');
 await p.locator('#home').getByText(zh?'新建导图':'New Map',{exact:true}).first().click();await sleep(300);await grab('templates');await k('Escape');
 await p.evaluate(()=>toggleHome(false));await sleep(200);await grab('editor');
 const walk=async(depth=0)=>{const items=await p.evaluate(()=>[...document.querySelectorAll('#menu > *')].map(e=>e.tagName==='HR'?'-':e.textContent));
   texts.push(['menu',items.join(' | ')]);
   for(const x of items)ok(!/^(Sign In|News|Feedback|Upgrade|Minimize|Bring All to Front|登录|资讯|反馈|升级|最小化|前置全部窗口)/.test(x),loc+' menu item removed: '+x);
   const body=items[0]&&items[0].startsWith('‹')?items.slice(2):items;
   ok(body[0]!=='-'&&body[body.length-1]!=='-'&&!body.some((x,i)=>x==='-'&&body[i+1]==='-'),loc+' no orphan separators: '+body.slice(0,3).join('|'));
   const subs=await p.evaluate(()=>[...document.querySelectorAll('#menu > button')].map((b,i)=>[i,/›$/.test(b.textContent)&&!b.disabled&&!b.textContent.startsWith('‹')]).filter(x=>x[1]).map(x=>x[0]));
   if(depth<2)for(const i of subs){await p.locator('#menu > button').nth(i).click();await sleep(80);await walk(depth+1);await p.locator('#menu > button').first().click();await sleep(80)}};
 for(const mb of await p.$$('#menubar .mb')){await mb.click();await sleep(150);await walk();await p.evaluate(()=>closeMenu())}
 const id=await p.evaluate(()=>M.root.children[0]?.id||M.root.id);const bb=await topicBox(p,id);await p.mouse.click(bb.x,bb.y,{button:'right'});await sleep(150);await walk();await p.evaluate(()=>closeMenu());
 await p.mouse.click(30,850,{button:'right'});await sleep(150);await walk();await p.evaluate(()=>closeMenu());
 for(const i of [0,1,2]){if(await p.evaluate(()=>inspHidden()||!['style','pitch','map'].includes(insTab)))await p.click('#bInsp');await p.locator('#ftabs button').nth(i).click();await sleep(150);await grab('panel'+i)}
 await p.click('#bMark');await sleep(150);await grab('marker');
 await k('Meta+Comma');await sleep(300);
 for(const n of (zh?['常规','编辑器','日历','分享','快捷键']:['General','Editor','Calendar','Share','Shortcuts'])){await p.locator('#sheet button',{hasText:new RegExp('^'+n+'$')}).first().click();await sleep(200);await grab('settings '+n);
   if(n==='分享'||n==='Share'){const t=await p.evaluate(()=>document.getElementById('sheetin').innerText);ok(/E-mail|邮件|Email|邮箱/.test(t),loc+' Share tab keeps Email')}
   if(n==='常规'||n==='General'){const d=await p.evaluate(()=>[...document.querySelectorAll('#sheetin [disabled]')].map(e=>e.closest('label')?.innerText.trim()));ok(d.length===0,loc+' nothing disabled in General: '+JSON.stringify(d))}}
 await k('Escape');
 await p.click('#bAI');await sleep(200);await grab('ai');
 for(const [w,t] of texts){const m=t.match(bad);ok(!m,loc+' '+w+': no removed control ('+(m?m[0]:'')+')')}
 const disMenu=[];for(const mb of await p.$$('#menubar .mb')){await mb.click();await sleep(120);disMenu.push(...await p.evaluate(()=>[...document.querySelectorAll('#menu > button[disabled]')].map(b=>b.textContent)));await p.evaluate(()=>closeMenu())}
 console.log('  ',loc,'disabled menu items now:',JSON.stringify(disMenu));ok(!disMenu.some(x=>/Minimize|Bring All|最小化|前置全部/.test(x)),loc+' Window menu has no disabled items');ok(await p.evaluate(()=>!document.querySelector('#sheetin .disabledsw, .disabledsw')),loc+' no disabled switch rows anywhere');
 ok(errs.length===0,loc+' errors '+errs.join('|'));await p.context().close()}
await b.close();done('q8 removed');
