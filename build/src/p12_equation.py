from lib import *
s=load()
# Insert > Equation: LaTeX rendered by MathJax (SVG, loaded on first use from jsdelivr), stored on the topic as a PNG image + the LaTeX source
s=rep(s,'{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage(),disabled:!has}];','{label:"Local Image",kbd:"Mod+Shift+I",fn:()=>pickImage(),disabled:!has},{label:"Equation",fn:()=>eqPop(),disabled:!has}];')
s=rep(s,'for(const k of ["note","link","callout"])if(o[k]!=null&&o[k]!=="")n[k]=cStr(o[k],k==="note"?200000:4000);','for(const k of ["note","link","callout","eq"])if(o[k]!=null&&o[k]!=="")n[k]=cStr(o[k],k==="note"?200000:4000);')
eq=r'''
/* ---------- equation (Insert › Equation) ---------- */
let MJP=null;
function loadMathJax(){if(window.MathJax?.tex2svgPromise)return Promise.resolve(window.MathJax);if(MJP)return MJP;
  MJP=new Promise((res,rej)=>{const to=setTimeout(()=>{MJP=null;rej(new Error("timeout"))},25000);
    window.MathJax={startup:{typeset:false,ready(){try{window.MathJax.startup.defaultReady()}catch{}clearTimeout(to);res(window.MathJax)}},svg:{fontCache:"none"},options:{enableMenu:false}};
    const sc=document.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js";sc.async=true;sc.onerror=()=>{clearTimeout(to);MJP=null;rej(new Error("load"))};document.head.appendChild(sc)});return MJP}
async function eqImage(tex){const MJ=await loadMathJax();const node=await MJ.tex2svgPromise(tex,{display:true});const svg=node.querySelector("svg");if(!svg)throw new Error("render");
  const er=svg.querySelector("[data-mjx-error]");if(er)throw new Error(er.getAttribute("data-mjx-error")||"error");
  const px=9;const w=Math.max(6,Math.round(parseFloat(svg.getAttribute("width"))*px)),h=Math.max(6,Math.round(parseFloat(svg.getAttribute("height"))*px));
  svg.setAttribute("width",w);svg.setAttribute("height",h);svg.setAttribute("color","#1d1d1f");svg.setAttribute("xmlns","http://www.w3.org/2000/svg");svg.removeAttribute("style");
  const img=await loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(svg)));
  const k=2,c=document.createElement("canvas");c.width=w*k;c.height=h*k;const g=c.getContext("2d");g.scale(k,k);g.drawImage(img,0,0,w,h);
  const f=Math.min(1,480/w);return {url:c.toDataURL("image/png"),w:Math.round(w*f),h:Math.round(h*f)}}
function eqPop(id){const n=BY.get(id||selId);if(!M||!n)return toast("Select a topic first.");if(view!=="map")setView("map");closePop();if(selId!==n.id||sel.size!==1)setSel(n.id);
  const el=$("npop");el.innerHTML=`<h4><span>Equation</span>${n.eq&&n.image?`<button class="btn" id="npdel">Remove</button>`:""}<button class="ib" id="npx" title="Close (Esc)">${ic("x")}</button></h4><input class="fld" id="feq" placeholder="LaTeX, e.g. E = mc^2" autocomplete="off" spellcheck="false"><span class="small muted" id="feqst">Press Enter to insert. The equation is placed on the topic as an image.</span>`;
  const f=$("feq");f.value=n.eq||"";popFor=n.id;el.hidden=false;const g=G.get(n.id),r=stage.getBoundingClientRect();let x=(g?g.x*V.k+V.x:20),y=(g?(g.y+g.h)*V.k+V.y+10:20);x=clamp(x,8,Math.max(8,r.width-el.offsetWidth-8));if(y+el.offsetHeight>r.height-8)y=Math.max(8,(g?g.y*V.k+V.y:0)-el.offsetHeight-10);el.style.left=x+"px";el.style.top=y+"px";
  $("npx").onclick=()=>{popFor=null;el.hidden=true;stage.focus()};
  if($("npdel"))$("npdel").onclick=()=>{popFor=null;el.hidden=true;if(BY.get(n.id))commit(()=>{delete n.eq;delete n.image});stage.focus()};
  let busy=false;const go=async()=>{const v=f.value.trim();if(busy)return;if(!v){popFor=null;el.hidden=true;stage.focus();return}if(v===n.eq&&n.image){popFor=null;el.hidden=true;stage.focus();return}
    busy=true;$("feqst").textContent=tz("Rendering…","正在排版…");
    try{const r=await eqImage(v);if(!BY.get(n.id)||!M)return;const mid=uid();commit(()=>{(M.images||(M.images={}))[mid]=r.url;n.image={id:mid,w:r.w,h:r.h};n.eq=v.slice(0,4000)});popFor=null;el.hidden=true;stage.focus();toast("Equation inserted","Undo",undo)}
    catch(e){const m=String(e?.message||"");$("feqst").textContent=m==="load"||m==="timeout"?tz("The equation renderer couldn't load. Check your connection and try again.","公式排版组件加载失败。请检查网络后重试。"):tz("That LaTeX couldn't be read: ","这段 LaTeX 无法识别：")+m.slice(0,120)}
    finally{busy=false}};
  f.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();go()}};f.focus();f.select()}
'''
s=rep(s,'\n/* ---------- command search + Ask Claude (Cmd/Ctrl+K) ---------- */',eq+'\n/* ---------- command search + Ask Claude (Cmd/Ctrl+K) ---------- */')
save(s)
