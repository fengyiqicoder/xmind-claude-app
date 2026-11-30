# Independent QA re-check of round 3 (2026-11-30). Fixes found with real mouse/keyboard after p21_layout.
import lib
s=lib.load();rep=lib.rep

# --- 1. P1: Cmd/Ctrl+Z after flipping the new Balanced Map / Compact Map switches (or after picking from a panel
#        drop-down) did nothing: focus stayed on the checkbox/select and the undo handler ignored keys from "fields".
#        Switches, radios, sliders and colour inputs are not text fields; panel drop-downs give focus back after a pick.
s=rep(s,'const inField=t=>t&&!(t===editor&&editor.classList.contains("armed"))&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);',
        'const inField=t=>t&&!(t===editor&&editor.classList.contains("armed"))&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable);\nfor(const ev of ["change","click"])document.addEventListener(ev,e=>{const t=e.target;if(ev==="click"&&t&&t.tagName==="SELECT")return;if(t&&(t.tagName==="SELECT"||/^(checkbox|radio)$/i.test(t.type||""))&&t.closest&&t.closest("#insp")&&!(e.detail&&e.detail.keep)){setTimeout(()=>{try{const a=document.activeElement;if(a&&a!==document.body&&a.closest&&a.closest("#insp")&&(a.tagName==="SELECT"||/^(checkbox|radio)$/i.test(a.type||""))){a.blur();if(M&&view==="map")stage.focus({preventScroll:true})}}catch{}},0)}},true);')

# --- 2. Settings › Shortcuts: a rebound command still answered to its old key when another command shared that default
#        (Note and File › New… both list ⇧⌘N): the key now goes to the command that still owns it.
s=rep(s,'if(freed&&!owner){e.preventDefault();e.stopImmediatePropagation()}},true);','if(freed){e.preventDefault();e.stopImmediatePropagation();if(owner&&!owner.disabled)owner.fn()}},true);')
# --- 3. shortcuts must keep a modifier (or be a function key): a bare letter, Tab, Enter, Space, arrows… would steal typing
#        and topic keys. Refused in the recorder, and dropped from stored bindings (poisoned / old storage).
KMOK='function kmOK(v){const n=normCombo(v);if(!n)return true;if(/^(Mod|Ctrl|Alt)\\+/.test(n))return true;return /^(Shift\\+)?F([1-9]|1[0-2])$/.test(n)}'
s=rep(s,'if(o&&typeof o==="object")for(const [k,v] of Object.entries(o))if(typeof k==="string"&&k.length<80&&typeof v==="string"&&v.length<40)out[k]=v;return out})();',
        'if(o&&typeof o==="object"&&!Array.isArray(o))for(const [k,v] of Object.entries(o))if(typeof k==="string"&&k.length<80&&k!=="__proto__"&&typeof v==="string"&&v.length<40&&/^[\\w+\\-=\\[\\];,./`\'\\\\↑↓←→… ]*$/.test(v)&&kmOK(v))out[k]=v;return out})();')
s=rep(s,'var KM=(()=>{',KMOK+'var KM=(()=>{')
s=rep(s,'const c=comboOf(e);if(!c)return;const other=kmList()','const c=comboOf(e);if(!c)return;if(!kmOK(c)){$("kmerr").textContent=tz("Shortcuts need ⌘/Ctrl, ⌥/Alt or a function key, so typing and topic keys keep working.","快捷键需要包含 ⌘/Ctrl、⌥/Alt 或功能键，这样打字和主题按键才不会受影响。");return}const other=kmList()')

# --- 4. layout misses still open after round 3 ---
# 4a Settings › General: Xmind's order is Appearance, Toolbar Button Effect, Language
LANG='<label class="setrow"><span>Language</span><select id="setlang"><option value="auto">Automatic</option><option value="en" data-no-i18n>English</option><option value="zh" data-no-i18n>简体中文</option></select></label>'
TBFX='<label class="setrow"><span>Toolbar Button Effect</span><select id="settbfx"><option value="glass">Glass</option><option value="blur">Blur</option></select></label>'
i=s.index(LANG);j=s.index(TBFX,i);assert 0<j-i-len(LANG)<40
s=s[:i]+TBFX+s[i+len(LANG):j]+LANG+s[j+len(TBFX):]
# 4b Settings › Editor: "Show Floating Toolbar" is a drop-down (Always / Never) as in Xmind
s=rep(s,'<label class="setrow"><span>Show Floating Toolbar</span><input type="checkbox" id="setftb"></label>','<label class="setrow"><span>Show Floating Toolbar</span><select id="setftb"><option value="1">Always</option><option value="0">Never</option></select></label>')
s=rep(s,'$("setftb").checked=store.get("ftb",true);$("setftb").onchange=()=>{store.set("ftb",$("setftb").checked);placeHandles()};','$("setftb").value=store.get("ftb",true)?"1":"0";$("setftb").onchange=()=>{store.set("ftb",$("setftb").value==="1");placeHandles()};')
# 4c Style tab: Colored Branch switch followed by the Color row (rainbow palettes), as in Xmind
s=rep(s,'h+=sec("Colored Branch",`<label class="toggle"><span>Colored Branch</span><input type="checkbox" id="frain" ${M.rainbow?"checked":""}></label>`);',
        'h+=sec("Colored Branch",`<label class="toggle"><span>Colored Branch</span><input type="checkbox" id="frain" ${M.rainbow?"checked":""}></label><div class="setrow"><span>Color</span><button class="csbtn" id="fraincol" style="flex:0 0 auto;width:auto" title="Rainbow colors"><span class="csstrip">${curPal().map(c=>`<i style="background:${c}"></i>`).join("")}</span></button></div><div id="cspop" class="pop" hidden></div>`);')
s=rep(s,'if($("frain"))$("frain").onchange=()=>commit(()=>{M.rainbow=$("frain").checked});','if($("frain"))$("frain").onchange=()=>commit(()=>{M.rainbow=$("frain").checked});if($("fraincol"))$("fraincol").onclick=e=>{e.stopPropagation();const p=$("cspop");$("fraincol").closest(".setrow").after(p);p.hidden=!p.hidden;if(!p.hidden)renderCsPop()};')
# 4d title bar: "Edited" / "Saved on this device" sits under the file name, like Xmind's second line
s=rep(s,'#savest{font-size:11.5px;color:var(--muted);white-space:nowrap;padding:0 4px}','#savest{font-size:11.5px;color:var(--muted);white-space:nowrap;padding:0 4px}\n#ttlwrap{display:flex;flex-direction:column;justify-content:center;min-width:0;line-height:1.1}#ttlwrap #savest{font-size:10.5px;padding:0 7px;margin-top:-3px}#ttlwrap #crumbs{min-height:0}')
# 4e "+ ▾" in the centre toolbar; Outliner: the panel hides and the centre toolbar becomes Indent / Outdent / + ▾
s=rep(s,'.tb{border:0;background:transparent;','#bIns>span{display:flex;flex-direction:row;align-items:center}#bIns>span::after{content:"▾";font-size:9px;margin-left:1px;opacity:.75}\nbody:not(.olmode) .olonly{display:none!important}body.olmode #tools>.tb:not(#bIns):not(.olonly){display:none!important}\n.tb{border:0;background:transparent;')
OL=r'''(function(){try{const w=document.createElement("div");w.id="ttlwrap";const c=$("crumbs"),st=$("savest");if(c&&st){c.before(w);w.append(c,st)}}catch{}
  const tools=$("tools");if(tools){const ins=$("bIns");const svg=d=>`<span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
    const mk=(id,en,zh,d,shift)=>{const b=document.createElement("button");b.className="tb olonly";b.id=id;b.title=tz(en,zh)+(shift?" (Shift+Tab)":" (Tab)");b.innerHTML=svg(d)+`<b>${tz(en,zh)}</b>`;
      b.addEventListener("pointerdown",e=>e.preventDefault());
      b.onclick=()=>{const row=document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#outline")?document.activeElement:null;
        if(row){row.dispatchEvent(new KeyboardEvent("keydown",{key:"Tab",code:"Tab",shiftKey:!!shift,bubbles:true,cancelable:true}))}else{moveLevel(shift?-1:1);renderOutlineIfOpen()}};return b};
    tools.insertBefore(mk("bIndent","Indent","缩进",'<path d="M4 6h16M10 12h10M4 18h16M4 9l3 3-3 3"/>',false),ins);tools.insertBefore(mk("bOutdent","Outdent","减少缩进",'<path d="M4 6h16M10 12h10M4 18h16M7 9l-3 3 3 3"/>',true),ins)}
  var olPanel=null;const sv0=setView;setView=function(v){const was=view;sv0(v);document.body.classList.toggle("olmode",view==="outline");
    if(view==="outline"&&was!=="outline"){olPanel=!inspHidden();if(olPanel){const keep=store.get("insp",true);toggleInsp(false);store.set("insp",keep)}}else if(view==="map"&&was==="outline"){if(olPanel)toggleInsp(true);olPanel=null}};
  document.body.classList.toggle("olmode",typeof view!=="undefined"&&view==="outline")})();
'''
s=rep(s,'var togHov=null;',OL+'var togHov=null;')
lib.save(s)
