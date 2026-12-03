# Attach files to Ask Claude + the one Ask Claude entry (2026-12-03, apps/ASK_ATTACH.md), lane 3.
# Shared module copies (from $S/ask-attach-shared, verbatim): p32_ask-attach.js/.css, p32_ask-entry.js/.css. Adapter below.
import lib, pathlib
H = pathlib.Path(__file__).resolve().parent
s = lib.load(); rep = lib.rep
BUBBLE = 'M5 4.5h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6.2L8 21.2V17.5H5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3zM6.5 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0zM10.5 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0zM14.5 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0z'
# ---------- CSS ----------
css = (H / "p32_ask-attach.css").read_text() + (H / "p32_ask-entry.css").read_text() + """
/* Xmind AI Alt adapter: the Ask Claude panel is the side panel in its AI tab (#insp with #askbar shown) */
#insp{--aa-fg:var(--fg);--aa-muted:var(--muted);--aa-line:var(--line);--aa-chip:var(--bg2,rgba(127,127,127,.08));--aa-hover:var(--hover);--aa-accent:var(--ask-clay-solid);--aa-bg:var(--bg)}
/* inside the panel everything that is Ask Claude's own is clay (part 2, last bullet): the app accent is remapped only while the AI tab is open */
#insp:has(#askbar:not([hidden])){--accent:var(--ask-clay-solid);--accent-soft:var(--ask-clay-bubble)}
#insp:has(#askbar:not([hidden])) #ptitle{color:var(--ask-clay-fg);display:inline-flex;align-items:center;gap:6px}#ptitle .ask-entry-ic{width:16px;height:16px}
#insp:has(#askbar:not([hidden])) a{color:var(--ask-clay-fg)}
.cm.u{background:var(--ask-clay-bubble)}
#askbar .aa-chips{margin:0 0 6px}
.askbox .aa-btn{align-self:flex-end;width:30px;height:30px}
#askgo.ask-clay-send{border-radius:50%;width:30px;height:30px}#askgo.ask-clay-send svg{color:#fff}
.askbox:focus-within{border-color:var(--ask-clay-solid)}
#bAI.ask-entry{height:28px;border-radius:14px;margin-left:4px;padding:0 12px 0 10px;background:var(--ask-clay-bg);color:var(--ask-clay-fg);font-size:13px;font-weight:600}
#bAI.ask-entry:hover{background:var(--ask-clay-hover)}
#bAI.ask-entry.on{background:var(--ask-clay-solid);color:#fff}
#bAI.ask-entry.is-narrow{width:28px;padding:0}#bAI.ask-entry.is-narrow .ask-entry-label{display:none}
#aidot{background:var(--ask-clay-solid)!important;box-shadow:0 2px 6px rgba(217,119,87,.4)!important}
.palrow [data-ic=sparkle]{color:var(--ask-clay-fg)}
html.aa-drag-panel #drop{display:none!important}
"""
i = s.index("</style>"); s = s[:i] + css + s[i:]
# ---------- the shared icon for the other AI entry points (topic AI dot, command palette) ----------
s = rep(s, "sparkle:'<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/>'", "sparkle:'<path fill=\"currentColor\" stroke=\"none\" fill-rule=\"evenodd\" d=\"" + BUBBLE + "\"/>'")
s = rep(s, '<button id="aidot" title="AI (Shift+Cmd+Y)" aria-label="AI" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
           '<button id="aidot" title="AI (Shift+Cmd+Y)" aria-label="AI" hidden><svg viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="' + BUBBLE + '"/></svg>')
# ---------- the one entry: the AI pill at the right end of the top bar ----------
s = rep(s, '<button class="aib" id="bAI" title="AI Chat about this map (Shift+Cmd+Y)"><span data-ic="sparkle"></span><b>AI</b></button>',
           '<button class="ask-entry" id="bAI" title="Ask Claude about this map (Shift+Cmd+Y)" aria-label="Ask Claude" aria-pressed="false"><svg class="ask-entry-ic" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill-rule="evenodd" clip-rule="evenodd" d="' + BUBBLE + '" fill="currentColor"/></svg><span class="ask-entry-label">Ask Claude</span></button>')
s = rep(s, '$("bAI").classList.toggle("on",open&&insTab==="ai")}', '$("bAI").classList.toggle("on",open&&insTab==="ai");$("bAI").setAttribute("aria-pressed",open&&insTab==="ai"?"true":"false")}')
s = rep(s, 'const pt=insTab==="marker"?"Marker":"AI Chat";if($("ptitle").textContent!==pt)$("ptitle").textContent=pt;',
           'const pt=insTab==="marker"?"Marker":"Ask Claude";if($("ptitle").textContent!==pt||(insTab==="ai")!==!!$("ptitle").querySelector("svg")){$("ptitle").textContent=pt;if(insTab==="ai"&&window.AskEntry)$("ptitle").insertAdjacentHTML("afterbegin",AskEntry.ICON)}')
# ---------- send with attachments ----------
s = rep(s, 'function sendAsk(){const t=$("askin");const v=t.value.trim();if(!v||AI.busy)return;t.value="";t.style.height="";store.set("askdraft","");askClaude(v)}',
           'function sendAsk(){const t=$("askin");const v=t.value.trim();const f=!!(window.__att&&__att.count());if((!v&&!f)||AI.busy||window.__attTaking)return;if(!v&&!__att.sendable())return toast(tz("None of the attached files can be read. Remove them or attach other files.","附加的文件都读不了。请移除后换别的文件。"));t.value="";t.style.height="";store.set("askdraft","");askClaude(v,{files:f})}')
s = rep(s, 'async function askClaude(text){text=String(text||"").trim();if(!text)return;',
           'async function askClaude(text,ao){text=String(text||"").trim();const withFiles=!!(ao&&ao.files&&window.__att&&__att.count());if(!text&&!withFiles&&!(ao&&ao.att))return;')
s = rep(s, '\n  if(GH)ghostDiscard();finishEdit();closePop();closeAiMenu();const before=snap(),mapId=M.id;const prompt0=text;',
           '\n  let att=ao&&ao.att||null;if(withFiles){window.__attTaking=true;try{att=await __att.take()}finally{window.__attTaking=false}if(!text&&!(att&&att.count)){CHAT.push({role:"a",text:"",err:tz("None of the attached files could be read, so nothing was sent.","附加的文件都没能读取，所以没有发送。")});renderAIIfOpen();return}}if(att&&!att.count)att=null;if(!text)text=__att.defaultQuestion();\n  if(GH)ghostDiscard();finishEdit();closePop();closeAiMenu();const before=snap(),mapId=M.id;const prompt0=text;')
s = rep(s, 'msg.ask=text;CHAT.push({role:"u",text},msg);', 'msg.ask=text;CHAT.push({role:"u",text,files:att?att.names:null,attBlock:att?att.historyBlock:"",att},msg);')
s = rep(s, 'const prompt=askPrompt(prompt0,withTools);', 'const prompt=askPrompt(prompt0,withTools,att);')
s = rep(s, 'tools:askTools(tx,mapId),onText', 'tools:askTools(tx,mapId),...(att&&att.images.length?{images:att.images}:{}),onText')
s = rep(s, 'const o=await sample.json(prompt,{signal:my.signal,modelTier:"default",cache:false});', 'const o=await sample.json(prompt,{signal:my.signal,modelTier:"default",cache:false,...(att&&att.images.length?{images:att.images}:{})});')
s = rep(s, 'if(u?.role==="u")askClaude(u.text)', 'if(u?.role==="u")askClaude(u.text,u.att?{att:u.att}:undefined)')
# prompt: the block before the request; earlier turns keep their attached text within the budget; the outline shrinks to make room
s = rep(s, 'function askPrompt(text,withTools){', 'function askPrompt(text,withTools,att){')
s = rep(s, 'const hist=CHAT.filter(m=>!m.busy).slice(-6).map(m=>(m.role==="u"?"Person: ":"You: ")+String(m.text||m.err||"").slice(0,500)+(m.chg?` [map: ${m.chg}]`:"")).join("\\n");',
           'const hm=CHAT.filter(m=>!m.busy).slice(-6);const blk=att&&att.block||"";const hfit=window.AskAttach?AskAttach.fitHistory(hm.map(m=>m.role==="u"&&m.attBlock&&m.att!==att?m.attBlock:""),AskAttach.bytes(blk)):[];\n  const hist=hm.map((m,i)=>(m.role==="u"?"Person: ":"You: ")+String(m.text||m.err||"").slice(0,500)+(m.chg?` [map: ${m.chg}]`:"")+(hfit[i]?"\\n"+hfit[i]:"")).join("\\n");')
s = rep(s, '${askOutline()}', '${askOutline(blk?Math.max(15000,Math.min(110000,Math.floor((236000-AskAttach.bytes(blk)-AskAttach.bytes(hist))/1.4))):undefined)}')
s = rep(s, 'Request: ${text}`}', '${blk?"\\n"+blk+"\\n":""}${att&&att.images&&att.images.length?`(${att.images.length} ${att.images.length===1?"image is":"images are"} attached to this request; the attached-files block says which file each one is.)\\n`:""}Request: ${text}`}')
# the person's message shows its files (names only)
s = rep(s, 'CHAT.map((m,i)=>m.role==="u"?`<div class="cm u" data-no-i18n>${esc(m.text)}</div>`', 'CHAT.map((m,i)=>m.role==="u"?`<div class="cm u" data-no-i18n data-ci="${i}">${esc(m.text)}</div>`')
s = rep(s, 'ibody.innerHTML=h;\n  if(n){$("aiexp").onclick', 'ibody.innerHTML=h;if(window.__att)ibody.querySelectorAll(".cm.u[data-ci]").forEach(d=>{const m=CHAT[+d.dataset.ci];if(m&&m.files)d.append(__att.msgChips(m.files))});\n  if(n){$("aiexp").onclick')
# ---------- module + adapter ----------
adapter = r"""
/* Xmind AI Alt adapter for AskAttach: panel = #insp while its AI tab is open, composer = #askbar */
(function(){if(!window.AskAttach||!document.getElementById("askbar"))return;
  window.__att=AskAttach.create({panel:()=>$("insp"),input:()=>$("askin"),sample:async()=>sample,t:(en,zh)=>tz(en,zh),enabled:()=>!$("askbar").hidden&&!$("insp").hidden,
    onDrop:()=>{const d=$("drop");if(d)d.hidden=true}});
  const bar=$("askbar"),box=bar.querySelector(".askbox");bar.insertBefore(__att.chips(),box);box.insertBefore(__att.button(),$("askgo"));$("askgo").classList.add("ask-clay-send");
  const b=$("bAI");if(b){const fit=()=>{b.classList.remove("is-narrow");const bb=$("bar");if(innerWidth<1100||(bb&&bb.scrollWidth>bb.clientWidth+1))b.classList.add("is-narrow")};/* narrow top bar: icon only, so the file name keeps its room */addEventListener("resize",fit);setTimeout(fit,0);setTimeout(fit,600)}
})();
"""
s = s.rstrip("\n") + "\n<script>\n/*ASK_ATTACH_XMIND*/\n" + (H / "p32_ask-attach.js").read_text() + "\n" + (H / "p32_ask-entry.js").read_text() + "\n" + adapter + "</script>\n"
lib.save(s)
