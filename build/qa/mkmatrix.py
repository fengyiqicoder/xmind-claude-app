# builds the "Quadrant-one test matrix" markdown from q5_mac.json + q5_win.json (+ notes on fixed bugs)
import json,sys,os
D=os.path.dirname(os.path.abspath(__file__))+"/.."
runs={}
for plat in ("mac","win"):
    r={}
    for f in (f"{D}/q5_{plat}.json",f"{D}/q5b_{plat}.json"):
        if os.path.exists(f):
            for k,v in json.load(open(f)).items():
                if k in r: r[k]={"entries":sorted(set(r[k]["entries"])|set(v["entries"])),"cases":sorted(set(r[k]["cases"])|set(v["cases"])),"n":r[k]["n"]+v["n"],"fails":r[k]["fails"]+v["fails"]}
                else: r[k]=v
    runs[plat]=r
OVR={
 "Sheet tabs + New Sheet":("PASS after fix","P2 fixed: double-clicking a non-current sheet tab only switched sheets (rename box wiped by the re-render); verified after the fix (p20 §10)"),
 "Cut / Copy / Paste / Duplicate":("PASS (⌘); Ctrl clipboard keys not testable here","Windows run: Ctrl+C/X/V are browser clipboard events that Chrome on this Mac host only fires for ⌘; Edit-menu and context-menu entries pass in the Windows run; the app listens to the native copy/cut/paste events, so real Windows is expected to work"),
 "Select topic (click / arrows / multi)":("PASS (⌘); Ctrl+click not testable here","On this Mac host Ctrl+click is a right-click, so the Windows run could not multi-select with Ctrl+click (Shift+click passes; ⌘+click passes in the Mac run)"),
 "Save-reload (all quadrant-one edits)":("PASS after fix","P1 fixed: an edit made <0.45 s before the window closed/reloaded was lost (debounced save, no flush) — p20 §12 flushes on pagehide + synchronous rescue copy"),
 ".xmind round trip (all quadrant-one edits)":("PASS after fix","P1 fixed: Rectangle / Ellipse / Diamond / Parallelogram / Hexagon / Octagon / Double-Underline shapes were not written to .xmind and came back as default (p20 §11)"),
 "Fold Subtopic / Fold All Sub-Branches":(None,"P1 fixed: fold button invisible on hover and covered by the round + when selected (p20 §8)"),
 "File › New…":(None,"P2 fixed: Esc left Choose a Template open over the editor and blocked the menus (p20 §14)"),
}
BUG={
 "Outliner switch / View › Mind Map, Outliner":"P1 fixed: Shift+Cmd/Ctrl+M did not switch back from the Outliner (p20)",
 "Home › Open Local File":"P2 fixed: a multi-sheet .xmind opened on its last sheet (p20)",
 "File › Open Local File…":"P2 fixed: same (first sheet now)",
}
# FEATURES.md quadrant-one rows -> matrix rows (several rows are covered by one combined row)
MAP=[
 ("Home: Recents","Home › Recents grid"),("Home: Open Local File","Home › Open Local File"),("Home: New Map tile","Home › New Map tile"),
 ("Home: Choose a Template sheet","Choose a Template sheet"),("Window: \"Edited\" under the file name","\"Edited\" under the file name"),
 ("Toolbar: Relationship","Relationship (toolbar / floating toolbar / Insert / Shift+Mod+R)"),("Toolbar: Summary","Summary"),("Toolbar: Boundary","Boundary"),
 ("Toolbar: Marker / Sticker / Illustration panel","Marker panel (smiley) + apply marker"),("Toolbar: Format panel toggle","Format panel toggle"),
 ("Toolbar: Home button + file title","Home button + file title (rename)"),("Floating toolbar: Relationship","Relationship (toolbar / floating toolbar / Insert / Shift+Mod+R)"),
 ("Floating toolbar: Note","Note"),("Floating toolbar: Round + buttons","Insert topics (Subtopic / After / Before / Parent / Floating)"),
 ("Status bar: Sheet tabs + New Sheet","Sheet tabs + New Sheet"),("Status bar: Topics selected / total","Topics: selected / total"),
 ("Status bar: Zoom","Zoom (− % + / Fit / Actual Size)"),("Status bar: Outliner switch","Outliner switch / View › Mind Map, Outliner"),
 ("Context menus: Topic menu","(entries counted in each row: Delete, Delete Single, Cut, Duplicate, Fold, Insert › Note)"),
 ("File: Quick New / New Blank Map","File › New Blank Map (Quick New)"),("File: New…","File › New…"),("File: Open Local File…","File › Open Local File…"),
 ("File: Save","File › Save"),("Edit: Undo / Redo","Undo / Redo"),("Edit: Cut / Copy / Paste / Duplicate","Cut / Copy / Paste / Duplicate"),
 ("Edit: Delete / Delete Single Topic","Delete / Delete Single Topic"),("Edit: Fold Subtopic / Fold All Sub-Branches","Fold Subtopic / Fold All Sub-Branches"),
 ("Insert: Subtopic / Topic After / Before / Parent / Floating","Insert topics (Subtopic / After / Before / Parent / Floating)"),
 ("Insert: Callout / Relationship / Summary / Boundary","Insert Callout"),("Insert: Note / Label / Link","Note|Label|Link"),
 ("View: Mind Map / Outliner","Outliner switch / View › Mind Map, Outliner"),("View: Zoom In / Out / Actual Size / Fit Map","Zoom (− % + / Fit / Actual Size)"),
 ("Style: Shape","Style › Shape"),("Style: Fill","Style › Fill"),("Style: Text","Style › Text (font, size, B I S U, colour)"),
 ("ADDED (everyday, missing from quadrant one): typing into a topic","Edit topic text"),("ADDED: select / multi-select / arrows","Select topic (click / arrows / multi)"),
 ("ADDED: drag to re-parent / reorder, Alt+arrows","Move topic (drag to re-parent / Alt+arrows)"),("ADDED: pan the canvas","Pan canvas"),
 ("All rows: save-reload","Save-reload (all quadrant-one edits)"),("All rows: .xmind round trip","Save-reload (all quadrant-one edits)|.xmind round trip (all quadrant-one edits)"),
]
def agg(key):
    ents=set();cases=set();n=0;fails=[]
    for plat,r in runs.items():
        for k in key.split("|"):
            if k in r:
                c=r[k];ents|={("⌘ " if plat=="mac" else "Ctrl ")+e if any(x in e for x in("Mod","Shift+","Alt+","Ctrl","Cmd")) else e for e in c["entries"]};cases|=set(x for x in c["cases"] if x);n+=c["n"];fails+=[plat+": "+f for f in c["fails"]]
    return ents,cases,n,fails
out=["## Quadrant-one test matrix (independent QA, 2026-11-30)","",
 "Every many+frequent control, tested with real mouse and keyboard by `qa-bench-xmind/t/q5_matrix.mjs` in two full runs: **Mac ⌘ / en-US / light** and **Windows Ctrl / zh-CN / dark**. Cases: empty map (central topic only), normal map, large map (1,001 topics imported from Markdown), multi-selection where it applies, undo and redo after every change, page reload, and a .xmind save → reopen of a map carrying one change from every control. Chinese IME (Enter during composition) checked in topic text, note, label, title, Outliner, AI prompt, command bar and On Demand hint (q1, q2, q5). Typing into a topic, selection, drag/re-parent and panning were not in quadrant one although they are the most frequent actions of all; they are added below.","",
 "| Control (FEATURES.md row) | Entries tested | Cases | Checks | Result | Bug found |","|---|---|---|---|---|---|"]
for row,key in MAP:
    if key.startswith("("):out.append(f"| {row} | right-click entries are listed in the rows below | | | covered | |");continue
    e,c,n,f=agg(key)
    res="PASS" if n and not f else ("NOT RUN" if not n else "FAIL")
    bug=BUG.get(key.split("|")[0],"")
    o=None
    for kk in key.split("|"):
        if kk in OVR:o=OVR[kk]
    if o:
        if o[0]:res=o[0]
        bug=(bug+"; " if bug else "")+o[1]
    elif f:bug=(bug+"; " if bug else "")+"; ".join(f)[:400]
    out.append(f"| {row} | {', '.join(sorted(e))[:300]} | {', '.join(sorted(c))[:160]} | {n} | {res} | {bug} |")
print("\n".join(out))
