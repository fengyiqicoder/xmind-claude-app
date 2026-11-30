/* QA rg4 (2026-11-28) Windows / Linux shortcut labels: the UI text is written for a Mac (⌘K, Shift+Cmd+Z,
   Option+Cmd+F). Off a Mac, rewrite labels, tooltips and placeholders to Ctrl / Alt / Shift, including UI added
   later. Runs after the Chinese UI pass (its observer was registered first), so dictionary lookups still match.
   User content (canvas, outline, notes, chat, card fields) is skipped. */
(()=>{
  const plat=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"";
  if(/Mac|iPhone|iPad|iPod/i.test(plat))return;
  const KEYW={"↩":"Enter","⏎":"Enter","⌫":"Backspace","⇥":"Tab","⎋":"Esc"};
  const ORDER=[["Ctrl","Ctrl"],["⌃","Ctrl"],["Control","Ctrl"],["⌘","Ctrl"],["Cmd","Ctrl"],["Command","Ctrl"],["⌥","Alt"],["Option","Alt"],["Opt","Alt"],["Alt","Alt"],["⇧","Shift"],["Shift","Shift"]];
  const combo=(mods,key)=>{const out=[];for(const [g,n] of ORDER)if(mods.includes(g)&&!out.includes(n))out.push(n);return out.sort((a,b)=>["Ctrl","Alt","Shift"].indexOf(a)-["Ctrl","Alt","Shift"].indexOf(b)).join("+")+"+"+(KEYW[key]||(key.length===1?key.toUpperCase():key))};
  const conv=s=>{if(!/[⌘⌥⇧⌃]|\b(Cmd|Option|Opt|Command)\+/.test(s))return null;
    return s.replace(/((?:[⌘⌥⇧⌃])+)([↩⏎⌫⇥⎋]|\\|[^\s()（），,、。:：])/g,(m,mods,key)=>combo([...mods],key))
      .replace(/\b((?:(?:Shift|Option|Opt|Cmd|Command|Ctrl|Control|Alt)\+)+)([^\s)）,，、。:：]+)/g,(m,mods,key)=>/Cmd|Option|Opt|Command/.test(mods)?combo(mods.split("+").filter(Boolean),key):m)};
  const SKIP='script,style,textarea,input,code,pre,[contenteditable]:not([contenteditable="false"]),[data-mac],#stage,#odoc,.ot,.cm,#aiLog,.aimsg,.shadowcard,.rich,#brEd,.card,#pvQ,#pvA,#chatlog,.brrow,.decktbl,#maplist,#sheets';
  const ATTRS=["title","placeholder","aria-label","data-tip"];
  const skip=el=>{try{return !!(el&&el.closest&&el.closest(SKIP))}catch{return false}};
  const doText=n=>{const p=n.parentElement;if(!p||skip(p))return;const v=conv(n.nodeValue);if(v!=null&&v!==n.nodeValue)n.nodeValue=v};
  const doAttrs=el=>{if(el.nodeType!==1)return;for(const a of ATTRS){const x=el.getAttribute(a);if(!x)continue;const v=conv(x);if(v!=null&&v!==x)el.setAttribute(a,v)}};
  const walk=root=>{if(root.nodeType===3)return doText(root);if(root.nodeType!==1&&root.nodeType!==11)return;if(root.nodeType===1){doAttrs(root);if(skip(root))return}
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode(n){if(n.nodeType===1){doAttrs(n);return skip(n)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP}return NodeFilter.FILTER_ACCEPT}});let n;while((n=w.nextNode()))doText(n)};
  const start=()=>{walk(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="childList")m.addedNodes.forEach(walk);else if(m.type==="characterData")doText(m.target);else if(m.type==="attributes")doAttrs(m.target)}})
    .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS})};
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
  window.__keyLabel=s=>conv(String(s))??s;
})();
