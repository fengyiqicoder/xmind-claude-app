# Independent QA r2, two open P1s (2026-12-02).
import lib
s=lib.load();rep=lib.rep
# 1. Transient bars sat under the floating top bar / bottom groups after the interface pass: the Find & Replace bar
#    (Previous, Next, Replace, Close under the right pill), the relationship-mode hint with Cancel and the AI status chip
#    (under the centre toolbar), the generating bar with Stop (under the bottom groups on narrow windows). They now sit
#    directly below the top bar / above the bottom groups, above both in z-order.
i=s.index('/* ---- Xmind window layout (interface pass 2026-12-02) ---- */');j=s.index('</style>',i)
s=s[:j]+('body:not(.zen):not(.presenting) #find,body:not(.zen):not(.presenting) #modehint,body:not(.zen):not(.presenting) #aichip{top:70px!important;z-index:8!important}\n'
         'body:not(.zen):not(.presenting) #genbar{bottom:70px!important;z-index:8!important}\n')+s[j:]
# 2. Enter / Space / Tab / arrows on a keyboard-focused control (reached by keyboard, not by a mouse click: a clicked toolbar button keeps the map keys) (panel colour wells, swatches, buttons, segmented tabs, sheet pills) press
#    that control instead of adding a topic or editing the selected one; Esc in the panel closes an open colour popover
#    (focus back to its well) or else returns focus to the canvas. Map keys still work with focus on the canvas.
s=rep(s,'  if(inField(e.target))return;\n  if(!M)return;\n  if(view!=="map")return;',
        '  if(inField(e.target))return;\n  if(!m&&e.target&&e.target!==stage&&e.target.closest&&e.target.closest("button,[role=button],a[href],summary")&&window.__kbFocus===e.target&&!e.target.closest("#stage"))return;\n  if(!M)return;\n  if(view!=="map")return;')
s=rep(s,'/*XM_LAYOUT*/\n','/*XM_LAYOUT*/\nlet __ptrEl=null;addEventListener("pointerdown",e=>{__ptrEl=e.target;window.__kbFocus=null},true);addEventListener("focusin",e=>{const t=e.target,q=__ptrEl;window.__kbFocus=q&&q.nodeType===1&&(t===q||t.contains(q))?null:t;__ptrEl=null},true);\naddEventListener("keydown",e=>{if(e.key!=="Escape"||e.isComposing)return;const p=[...document.querySelectorAll(".xpop")].find(x=>!x.hidden);if(p){e.preventDefault();e.stopImmediatePropagation();p.hidden=true;p.parentElement?.querySelector(".xwell")?.focus();return}const t=e.target;if(t&&t.closest&&t.closest("#insp")&&t.id!=="askin"){e.preventDefault();e.stopImmediatePropagation();try{t.blur()}catch{}if(typeof M!=="undefined"&&M&&view==="map")stage.focus();else if(view==="outline")$("outline").focus()}},true);\n')
lib.save(s)

# 3. Replace All replaced only every other matching topic: the global regex used in .test() kept lastIndex from the previous
#    topic. The test now starts at 0 for every topic.
s=lib.load()
s=rep(s,'const ns=ids.map(i=>BY.get(i)).filter(n=>n&&re.test(n.text||""));','const ns=ids.map(i=>BY.get(i)).filter(n=>{if(!n)return false;re.lastIndex=0;return re.test(n.text||"")});')
lib.save(s)
