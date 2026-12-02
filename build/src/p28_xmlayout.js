/* Xmind window layout (interface pass 2026-12-02): DOM moves and the right panel in Xmind's control types.
   Every control keeps its id and handler; panel rows are drop-downs / colour wells / switches that drive the same
   (hidden) buttons the panel used before, so behaviour, undo and tests stay the same. */
(function(){
  const XSVG={
    keys:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M7 10h10M7 14h6"/></svg>',
    list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.6" cy="6.5" r=".9" fill="currentColor"/><circle cx="4.6" cy="12" r=".9" fill="currentColor"/><circle cx="4.6" cy="17.5" r=".9" fill="currentColor"/></svg>',
    mapv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 7c3 0 3 5 6 5M3 17c3 0 3-5 6-5M21 7c-3 0-3 5-6 5M21 17c-3 0-3-5-6-5M9 12h6"/></svg>',
    full:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="13" rx="2"/><path d="M10.5 8.5v5l4-2.5z" fill="currentColor"/><path d="M8 20.5h8"/></svg>',
    al:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M4 10h10M4 14h16M4 18h10"/></svg>',
    ac:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M7 10h10M4 14h16M7 18h10"/></svg>',
    ar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h16M10 10h10M4 14h16M10 18h10"/></svg>',
    pl1:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 5c-2 0-2 3-2 7s0 7 2 7M10 7h10M10 12h10M10 17h10"/></svg>',
    pl2:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="5" cy="6" r=".9" fill="currentColor"/><circle cx="5" cy="12" r=".9" fill="currentColor"/><circle cx="5" cy="18" r=".9" fill="currentColor"/></svg>',
    pl3:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h16M8 12h12M8 18h12"/></svg>',
    pl4:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 12h7M10 12c2 0 2-5 5-5h5M10 12c2 0 2 5 5 5h5"/></svg>',
    pl5:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 9h16M12 9v10M8 4h8"/></svg>'};
  window.XSVG=XSVG;
  /* --- window chrome --- */
  function chrome(){const main=$("main"),bar=$("bar"),st=$("status");if(!main||!bar||!st)return;
    if(bar.parentElement!==main)main.prepend(bar);
    if(st.parentElement!==main)main.append(st);
    // bottom-right group: topic count | zoom | shortcuts, outline, ZEN, pitch
    if(!$("sright")){const g=document.createElement("div");g.id="sright";const sep=()=>{const s=document.createElement("span");s.className="vsep";return s};
      g.append($("tcount"),sep(),$("zoom"),sep(),$("bKeys"),$("bView"),$("bZen"),$("bPresent"));st.append(g)}
    $("bKeys").innerHTML=XSVG.keys;$("bZen").innerHTML=XSVG.full;$("bPresent").innerHTML=XSVG.play;xmViewBtn();
    // the right group in the top bar: sticker/marker, panel toggle, then Ask Claude at the end
    const t2=$("tools2");if(t2&&$("bAI")&&$("bAI").parentElement!==t2)t2.append($("bAI"));}
  window.xmViewBtn=function(){const b=$("bView");if(!b)return;const map=view!=="outline";b.innerHTML=map?XSVG.list:XSVG.mapv;b.title=map?tz("Outliner (Shift+Cmd+M)","大纲 (Shift+Cmd+M)"):tz("Mind Map (Shift+Cmd+M)","思维导图 (Shift+Cmd+M)");b.setAttribute("aria-label",b.title)};
  chrome();
  /* --- generic converters --- */
  const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
  function segSel(seg,cls,labels){if(!seg)return null;const bs=[...seg.querySelectorAll("button")];const s=el("select","xsel"+(cls?" "+cls:""));
    bs.forEach((b,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=(labels&&labels[i])||b.textContent.trim()||b.title;s.append(o)});
    const on=bs.findIndex(b=>b.classList.contains("on"));s.selectedIndex=on;s.onchange=()=>bs[+s.value]?.click();if(seg.id)s.id=seg.id+"-sel";s.title=seg.title||"";seg.hidden=true;return s}
  function well(sw,extra,title,auto){const w=el("div","xwrap");const b=el("button","xwell");b.type="button";b.title=title||"";const on=sw?.querySelector(".sw.on");const v=on?.dataset.v||"";
    if(v)b.style.background=v;else if(auto){b.style.background=auto;b.classList.add("auto")}else b.classList.add("none");const pop=el("div","xpop");pop.hidden=true;if(sw)pop.append(sw);if(extra)pop.append(extra);
    b.onclick=e=>{e.stopPropagation();const o=pop.hidden;document.querySelectorAll(".xpop").forEach(p=>p.hidden=true);pop.hidden=!o};w.append(b,pop);if(sw?.id)b.id=sw.id+"-well";return w}
  document.addEventListener("pointerdown",e=>{if(!e.target.closest(".xpop,.xwell"))document.querySelectorAll(".xpop").forEach(p=>p.hidden=true)},true);
  function row(label,...ctl){const r=el("div","xr");if(label!=null){const l=el("span","xl");l.textContent=label;r.append(l)}for(const c of ctl)if(c)r.append(c);return r}
  function section(key,title,headCtl){const s=el("div","xs");s.dataset.k=key;if(store.get("xc_"+key,false))s.classList.add("closed");const h=el("div","xh");const cv=el("button","xcv","▼");cv.type="button";cv.title=tz("Collapse","折叠");
    cv.onclick=()=>{s.classList.toggle("closed");store.set("xc_"+key,s.classList.contains("closed"))};const t=el("span");t.textContent=title;h.append(cv,t,el("span","xsp"));if(headCtl)h.append(headCtl);const b=el("div","xb");s.append(h,b);return {s,b}}
  /* --- Style tab --- */
  const FAM=()=>[["map",tz("Mind Map","思维导图"),[["map",tz("Clockwise","顺时针")]]],["logic",tz("Logic Chart","逻辑图"),[["right",tz("Rightward","向右")],["left",tz("Leftward","向左")]]],["brace",tz("Brace Map","括号图"),[["brace",tz("Rightward","向右")]]],["org",tz("Org Chart","组织结构图"),[["org",tz("Downward","向下")],["orgup",tz("Upward","向上")]]],["tree",tz("Tree Chart","树形图"),[["tree",tz("Rightward","向右")]]],["treetable",tz("Tree Table","树型表格"),[["treetable",tz("Downward","向下")]]],["matrix",tz("Matrix","矩阵图"),[["matrix",tz("By Row","按行")],["matrixcol",tz("By Column","按列")]]],["timeline",tz("Timeline","时间轴"),[["timeline",tz("Horizontal","水平")],["vtimeline",tz("Vertical","垂直")]]],["fishbone",tz("Fishbone","鱼骨图"),[["fishbone",tz("Head Right","鱼头向右")],["fishleft",tz("Head Left","鱼头向左")]]]];
  function styleTab(){const n=primary();if(!n||selObj||insTab!=="style"||!ibody.querySelector("#fshape"))return;
    const hold=el("div");hold.hidden=true;hold.id="xhold";[...ibody.childNodes].forEach(c=>hold.append(c));const q=id=>hold.querySelector("#"+id);const root=el("div","xstyle");
    // Shape
    {const {s,b}=section("shape",tz("Shape","形状"),segSel(q("fshape"),"",null));
      const ff=q("ffill");const fillOn=!!n.fill;const ft=el("select","xsel sm");ft.innerHTML=`<option value="0">${tz("None","无")}</option><option value="1">${tz("Solid","纯色")}</option>`;ft.value=fillOn?"1":"0";ft.id="ffilltype";
      ft.onchange=()=>{if(ft.value==="0")ff.querySelector('.sw[data-v=""]')?.click();else{const c=[...ff.querySelectorAll(".sw")].find(x=>x.dataset.v);c?.click()}};
      b.append(row(tz("Fill","填充"),ft,well(ff,q("ffillc"),tz("Fill color","填充颜色"))));
      b.append(row(tz("Border","边框"),segSel(q("fbdash"),"sm"),well(q("fcolor"),null,tz("Border and branch color","边框和分支颜色"),(n===M.root?themeColors().rootStroke:null)||G.get(n.id)?.color||"#888")));
      root.append(s)}
    // Width
    {const g=G.get(n.id);const box=el("div","xnum");const inp=el("input");inp.type="number";inp.id="fwnum";inp.min=40;inp.max=1200;inp.value=String(n.w||Math.round(g?.w||0)||"");box.append(inp,el("span","",'PX'));
      inp.onchange=()=>{const v=parseInt(inp.value,10);setProp("w",isFinite(v)&&v>=40?Math.min(1200,v):null)};inp.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();inp.blur()}};
      const fit=el("button","xbtn");fit.type="button";fit.id="fwfit";fit.textContent=tz("Fit","适应");fit.onclick=()=>setProp("w",null);if(!n.w)fit.disabled=false;
      const s=el("div","xs");s.dataset.k="width";s.append(row(tz("Width","宽度"),box,fit));root.append(s)}
    // Text
    {const {s,b}=section("text",tz("Text","文本"),null);const font=q("ffont");if(font){font.className="xsel";}
      b.append(row(null,font,segSel(q("fsize"),"sm",(()=>{const d=DEPTH.get(n.id)||0;const base=d===0?30:d===1?18:14;return [base-2,base,base+4,base+9].map(String)})())));
      const wt=el("select","xsel");wt.id="fweight";const bold=n.bold??(DEPTH.get(n.id)===0);wt.innerHTML=`<option value="0">${tz("Regular","常规")}</option><option value="1">${tz("Bold","粗体")}</option>`;wt.value=bold?"1":"0";wt.onchange=()=>setProp("bold",wt.value==="1");
      b.append(row(null,wt,well(q("ftc"),null,tz("Text color","文字颜色"),themeColors().fg)));
      const bar=el("div","xbar");for(const id of ["fb","fi","fs","fu"]){const x=q(id);if(x)bar.append(x)}const cs=segSel(q("fcase"),"",["Aa","AA","aa","Tt"]);if(cs){cs.className="";cs.title=tz("Text case","大小写");bar.append(cs)}b.append(bar);
      const al=q("falign");if(al){const bar2=el("div","xbar");[...al.querySelectorAll("button")].forEach((x,i)=>{x.title=x.textContent.trim();x.innerHTML=[XSVG.al,XSVG.ac,XSVG.ar][i]||x.innerHTML;bar2.append(x)});bar2.id="falign2";b.append(bar2)}
      root.append(s)}
    // Structure
    if(n===LROOT&&n===M.root){const fams=FAM();const cur=fams.find(f=>f[2].some(v=>v[0]===M.layout))||fams[0];const fs=el("select","xsel");fs.id="fstructroot";fams.forEach(f=>{const o=el("option");o.value=f[0];o.textContent=f[1];fs.append(o)});fs.value=cur[0];
      fs.onchange=()=>{const f=fams.find(x=>x[0]===fs.value);commit(()=>{M.layout=f[2][0][0]});fit()};
      const {s,b}=section("struct",tz("Structure","结构"),fs);const ds=el("select","xsel");ds.id="fdirroot";cur[2].forEach(v=>{const o=el("option");o.value=v[0];o.textContent=v[1];ds.append(o)});ds.value=M.layout;ds.disabled=cur[2].length<2;
      ds.onchange=()=>{commit(()=>{M.layout=ds.value});fit()};b.append(row(null,ds));root.append(s)}
    else if(q("fstruct")){const {s,b}=section("struct",tz("Structure","结构"),segSel(q("fstruct")));const sd=q("fside");if(sd)b.append(row(null,segSel(sd,"",[tz("Auto","自动"),tz("Left","左侧"),tz("Right","右侧")])));else s.querySelector(".xb").remove();root.append(s)}
    // Branch
    {const line=q("fbline")||q("mline");const {s,b}=section("branch",tz("Branch","分支"),segSel(line));
      if(q("fdash")){const sub=el("div","xsub");sub.innerHTML=`<span>${tz("Line","线条")}</span><span>${tz("End","终点")}</span>`;b.append(sub,row(null,segSel(q("fdash")),segSel(q("fearrow"))),row(null,segSel(q("fbw"))))}
      const rain=q("frain");if(rain){const r=row(tz("Colored Branch","彩虹分支"),el("span","xsp"),rain);r.querySelector(".xl").classList.add("wide");b.append(r)}
      const rc=q("fraincol");if(rc){const r=row(tz("Color","颜色"),el("span","xsp"),rc);r.classList.add("setrow");b.append(r);const cp=q("cspop");if(cp)r.after(cp)}
      if(!b.children.length)b.remove();root.append(s)}
    // Numbering, Image, Matrix column: kept, in Xmind's look
    if(q("fnum")){const {s}=section("num",tz("Numbering","编号"),segSel(q("fnum")));s.querySelector(".xb").remove();root.append(s)}
    for(const id of ["fimg","fcol"]){const x=q(id);if(x){const sc=x.closest(".sec");if(sc)root.append(sc)}}
    const rs=q("freset");if(rs){rs.className="xbtn full xreset";root.append(rs)}
    ibody.append(root,hold)}
  /* --- Map (Canvas) tab --- */
  function mapTab(){if(insTab!=="map"||!ibody.querySelector("#mbw"))return;
    const bw=$("mbw");bw.after(segSel(bw));const sp=$("mspace");if(sp)sp.after(segSel(sp));
    const mb=$("mbg");if(mb){const sec=mb.closest(".sec");const h3=sec?.querySelector("h3");const r=row(h3?h3.textContent:tz("Background Color","背景颜色"),el("span","xsp"));const rw=mb.closest(".row2");r.append(well(mb,$("mbgc"),"",themeColors().bg));r.querySelector(".xl").classList.add("wide");if(rw)rw.replaceWith(r);if(h3)h3.remove()}
    for(const id of ["mfont","mcjk"]){const x=$(id);if(x)x.className="xsel"}}
  /* --- Pitch tab --- */
  function pitchTab(){if(insTab!=="pitch"||!$("ppgo"))return;const secs=[...ibody.querySelectorAll(":scope > .sec")];const first=secs[0];
    if(first){const h=first.querySelector("h3");if(h)h.textContent=tz("Pitch Mode Preview","演说模式预览");first.querySelector("p.small")?.remove();$("ppgo").hidden=true}
    const th=$("ppth");if(th){const bs=[...th.querySelectorAll("button")];const b=el("button","xbtn full");b.type="button";b.id="ppth-btn";b.textContent=tz("Change Theme","更换风格");b.onclick=()=>{const i=bs.findIndex(x=>x.classList.contains("on"));bs[(i+1)%bs.length].click()};th.hidden=true;const sc=th.closest(".sec");sc?.querySelector("h3")?.remove();th.after(b)}
    const inline=(id,lab)=>{const sg=$(id);if(!sg)return;const sc=sg.closest(".sec");const h3=sc?.querySelector("h3");const r=row(h3?h3.textContent:lab,el("span","xsp"),segSel(sg,"sm"));r.querySelector(".xl").classList.add("wide");sg.after(r);h3?.remove()};
    inline("ppar");inline("ppdet");
    const sub=secs.find(e=>e.querySelector(".small.muted")&&!e.querySelector(".seg,button"));if(sub){const h3=sub.querySelector("h3");const s=el("select","xsel sm");s.innerHTML=`<option>${tz("Auto","自动")}</option>`;s.title=sub.querySelector(".small")?.textContent||"";const r=row(h3?h3.textContent:"",el("span","xsp"),s);r.querySelector(".xl").classList.add("wide");sub.innerHTML="";sub.append(r)}
    const md=$("ppmode");if(md)md.after(segSel(md));
    const pl=$("pplay");if(pl){pl.classList.add("xbar");pl.classList.remove("seg");[...pl.querySelectorAll("button")].forEach((b,i)=>{b.title=b.textContent.trim();b.innerHTML=[XSVG.pl1,XSVG.pl2,XSVG.pl3,XSVG.pl4,XSVG.pl5][i]||b.innerHTML})}}
  const wrap=(name,after)=>{const f=window[name];if(typeof f!=="function")return;window[name]=function(){const r=f.apply(this,arguments);try{after()}catch(e){console.warn("layout",name,e)}return r}};
  try{renderTopicTab=(f=>function(){const r=f.apply(this,arguments);try{styleTab()}catch(e){console.warn(e)}return r})(renderTopicTab)}catch(e){wrap("renderTopicTab",styleTab)}
  try{renderMapTab=(f=>function(){const r=f.apply(this,arguments);try{mapTab()}catch(e){console.warn(e)}return r})(renderMapTab)}catch(e){wrap("renderMapTab",mapTab)}
  try{renderPitchTab=(f=>function(){const r=f.apply(this,arguments);try{pitchTab()}catch(e){console.warn(e)}return r})(renderPitchTab)}catch(e){wrap("renderPitchTab",pitchTab)}
  try{if(typeof M!=="undefined"&&M&&!inspHidden())renderInsp()}catch{}
  try{if(typeof applyCanvasTheme==="function")applyCanvasTheme()}catch{}
})();
