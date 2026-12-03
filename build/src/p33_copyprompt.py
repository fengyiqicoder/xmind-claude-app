# Claude off inside a Claude window (2026-12-03): the person opened someone else's shared copy, where the platform
# switches Claude off (sample is null, or a call rejects with not_granted). Every Claude entry then opens the shared
# "make your own copy" dialog (data/install-prompt.js, window.AppStoreCopyPrompt) and says Share > Create a copy.
# Outside a Claude window (plain browser) the old wording stays. rate_limited and other errors are unchanged.
import lib
s=lib.load();rep=lib.rep
A='const AIERR={rate_limited:'
s=rep(s,A,'/* Claude off inside a Claude window = someone else\'s shared copy: open the "make a copy" dialog and say how */\n'
 'function copyMsg(){return tz("Claude is switched off in this shared copy. Click Share at the top right, then Create a copy. Ask Claude works in your own copy.","这是别人分享的副本，里面的 Claude 是关着的。点右上角的「分享」，再选「创建副本」，在你自己的副本里就能用 Ask Claude。")}\n'
 'function noClaude(old){if(!window.claude)return old;window.AppStoreCopyPrompt&&AppStoreCopyPrompt.show();return copyMsg()}\n'
 'const errOf=c=>c==="not_granted"?noClaude(AIERR.not_granted):AIERR[c];\n'+A)
s=rep(s,'toast("Claude isn\'t available here. Open the app in Claude to use Ask Claude.")','toast(noClaude("Claude isn\'t available here. Open the app in Claude to use Ask Claude."))',2)
s=rep(s,'toast("Claude isn\'t available here. Open the app in Claude to use AI.")','toast(noClaude("Claude isn\'t available here. Open the app in Claude to use AI."))',4)
s=rep(s,'$("generr").textContent=tz("Claude isn\'t available here. Open this app in Claude to create maps with AI.","这里用不了 Claude。请在 Claude 里打开这个 app 再用 AI 生成。")',
 '$("generr").textContent=noClaude(tz("Claude isn\'t available here. Open this app in Claude to create maps with AI.","这里用不了 Claude。请在 Claude 里打开这个 app 再用 AI 生成。"))')
s=rep(s,'toast(tz("This control is done by AI, and Claude isn\'t available here. Open the app in Claude to use it.","这个功能由 AI 完成，这里用不了 Claude。请在 Claude 里打开这个 app。"))',
 'toast(noClaude(tz("This control is done by AI, and Claude isn\'t available here. Open the app in Claude to use it.","这个功能由 AI 完成，这里用不了 Claude。请在 Claude 里打开这个 app。")))')
# a call rejected with not_granted: same dialog and message (inspector status, chat message, generate)
s=rep(s,'AI.status=AIERR[e?.code]||"Something went wrong. Try again.";','AI.status=errOf(e?.code)||"Something went wrong. Try again.";')
s=rep(s,'msg.err=AIERR[err.code]||(err.code==="tools_unavailable"?','msg.err=errOf(err.code)||(err.code==="tools_unavailable"?')
s=rep(s,'my.err=AIERR[err.code]||tz("Something went wrong. Try again.","出了点问题，请重试。");','my.err=errOf(err.code)||tz("Something went wrong. Try again.","出了点问题，请重试。");')
s=rep(s,'m.err&&m.err!==AIERR.not_granted?','m.err&&m.err!==AIERR.not_granted&&m.err!==copyMsg()?')
lib.save(s)
