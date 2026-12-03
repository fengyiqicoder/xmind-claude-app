# Ask Claude stays on in Claude windows (2026-12-03): inside a Claude window (window.claude.use exists) the Ask Claude
# button stays visible and the panel opens even when Claude is off (someone else's shared copy), so pressing it or
# sending opens the "make your own copy" dialog (p33 noClaude). Outside Claude it is hidden as before.
import lib
s=lib.load();rep=lib.rep
IN='!!(window.claude&&window.claude.use)'
s=rep(s,'function applyAIVisibility(){$("bAI").hidden=!aiOK;placeHandles();syncNative();if(!aiOK&&insTab==="ai"){insTab="style";renderInsp()}}',
 'function inClaude(){return '+IN+'}\n'
 'function applyAIVisibility(){$("bAI").hidden=!aiOK&&!inClaude();placeHandles();syncNative();if(!aiOK&&!inClaude()&&insTab==="ai"){insTab="style";renderInsp()}else if(!aiOK)renderAIIfOpen()}')
s=rep(s,'$("askbar").hidden=!(insTab==="ai"&&aiOK&&M);','$("askbar").hidden=!(insTab==="ai"&&(aiOK||inClaude())&&M);')
s=rep(s,'function renderAI(){syncAskBar();if(!aiOK){ibody.innerHTML=`<p class="muted">Ask Claude works when this app is open in Claude. Everything else keeps working here.</p>`;return}',
 'function renderAI(){syncAskBar();if(!aiOK){ibody.innerHTML=inClaude()?`<p class="muted" data-no-i18n>${esc(copyMsg())}</p>`:`<p class="muted">Ask Claude works when this app is open in Claude. Everything else keeps working here.</p>`;return}')
s=rep(s,'function toggleChat(){if(!aiOK){toast(noClaude("Claude isn\'t available here. Open the app in Claude to use AI."));return}if(!inspHidden()&&insTab==="ai")toggleInsp(false);else{openInsp("ai");setTimeout(()=>$("askin")?.focus(),30)}}',
 'function toggleChat(){if(!aiOK&&!inClaude()){toast(noClaude("Claude isn\'t available here. Open the app in Claude to use AI."));return}if(!inspHidden()&&insTab==="ai")toggleInsp(false);else{openInsp("ai");if(!aiOK)noClaude();setTimeout(()=>$("askin")?.focus(),30)}}')
lib.save(s)
