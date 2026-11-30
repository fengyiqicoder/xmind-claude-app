# builds sample .xmind files to the documented content.json format (xmind-model schemas)
import json,zipfile,base64,sys,os
out=sys.argv[1]
PNG=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAFklEQVR42mP8z8Dwn4EIwDiqkL4KAV6SCAH3Q+ZlAAAAAElFTkSuQmCC")
def T(id,title,**k):
    d={"id":id,"class":"topic","title":title};d.update(k);return d
sheet1={"id":"sheet-aaa-111","class":"sheet","title":"计划 Plan","topicPositioning":"fixed","topicOverlapping":"overlap",
 "theme":{"id":"theme-1","title":"robust","map":{"id":"m1","properties":{"svg:fill":"#FFF8E7","multi-line-colors":"#F04137 #F8932E #FEC938 #A0C347 #06ABD0 #832A96","line-tapered":"none"}},"centralTopic":{"id":"c1","properties":{"fo:font-family":"NeverMind","fo:font-size":"30pt","svg:fill":"#333333"}},"importantTopic":{"id":"i1","properties":{"fo:font-weight":"bold","svg:fill":"#FEFF00"}}},
 "legend":{"visibility":"visible","position":{"x":10,"y":20},"markers":{"priority-1":{"name":"Urgent"}}},
 "settings":{"infoItems/infoItem":[{"type":"org.xmind.ui.infoItem.label","mode":"card"}],"tab-color":[{"rgb":"#ff0000"}]},
 "extensions":[{"provider":"org.xmind.ui.skeleton.structure.style","content":{"centralTopic":"org.xmind.ui.map.clockwise"}}],
 "rootTopic":T("root-1","Product Launch 产品发布",structureClass="org.xmind.ui.map.clockwise",
   extensions=[{"provider":"org.xmind.ui.map.unbalanced","content":[{"name":"right-number","content":"3"}]}],
   children={"attached":[
     T("t-plan","Planning",labels=["Q3","Design"],markers=[{"markerId":"priority-1"},{"markerId":"task-oct"},{"markerId":"c_symbol_heart"}],
       notes={"plain":{"content":"Line one\nLine two"},"realHTML":{"content":"<div><strong>Line one</strong></div><div>Line two</div>"},"ops":{"ops":[{"insert":"Line one","attributes":{"bold":True}},{"insert":"\nLine two\n"}]}},
       href="https://example.com/plan?a=1&b=2",
       style={"id":"s-plan","properties":{"svg:fill":"#DCF5E3","fo:font-weight":"bold","shape-class":"org.xmind.topicShape.cloud","fo:font-family":"Georgia","border-line-width":"3pt","line-class":"org.xmind.branchConnection.roundedElbow"}},
       numbering={"numberFormat":"org.xmind.numbering.arabic","prependingNumbers":"none","suffix":")"},
       boundaries=[{"id":"b-1","class":"boundary","range":"(0,1)","title":"Money & time","style":{"id":"bs1","properties":{"shape-class":"org.xmind.boundaryShape.scallops","svg:fill":"#FFEECC","line-color":"#FF8800"}}}],
       summaries=[{"id":"sm-1","class":"summary","range":"(1,2)","topicId":"sum-topic-1","style":{"id":"ss1","properties":{"shape-class":"org.xmind.summaryShape.curly"}}}],
       children={"attached":[T("t-budget","Budget",customWidth=180,titleUnedited=False,extensions=[{"provider":"org.xmind.ui.taskInfo","content":[{"name":"start-date","content":"2026-12-01"},{"name":"assigned-to","content":"Ann"}]}]),
                             T("t-time","Timeline",structureClass="org.xmind.ui.timeline.horizontal",children={"attached":[T("t-q1","Q1"),T("t-q2","Q2")]}),
                             T("t-risk","Risks",branch="folded",children={"attached":[T("t-r1","Delay",href="xmind:#t-budget"),T("t-r2","Cost")]})],
                 "summary":[T("sum-topic-1","Keep in check",children={"attached":[T("sum-kid","Weekly review")]},style={"id":"st1","properties":{"svg:fill":"#EEEEFF"}})],
                 "callout":[T("co-1","Owner: Li")]}),
     T("t-mkt","Marketing",structureClass="org.xmind.ui.logic.right",style={"id":"s-mkt","properties":{"fo:color":"#D43F9A","fo:text-decoration":"line-through","shape-class":"org.xmind.topicShape.ellipserect","line-color":"#D43F9A","border-line-color":"#D43F9A"}},
       image={"src":"xap:resources/pic1.png","width":64,"height":64,"align":"top"},
       children={"attached":[T("t-social","Social <b>media</b> & \"more\""),T("t-email","Email",href="xap:resources/brief.pdf",comments=[{"author":"Li","content":"check list","time":1700000000}]),T("t-events","Events",labels="single-string-label")]}),
     T("t-prod","Product",children={"attached":[T("t-beta","Beta",markers=[{"markerId":"flag-dark-blue"},{"markerId":"people-red"},{"markerId":"month-jan"}]),T("t-docs","Docs")]}),
   ],"detached":[T("t-float","Parking lot",position={"x":-420,"y":260},children={"attached":[T("t-f1","Later")]})]}),
 "relationships":[{"id":"rel-1","class":"relationship","end1Id":"t-budget","end2Id":"t-events","title":"funds","controlPoints":{"0":{"amount":0.4,"angle":0.8},"1":{"amount":0.3,"angle":-2.1}},"style":{"id":"rs1","properties":{"shape-class":"org.xmind.relationshipShape.curved","line-color":"#FF0000","arrow-end-class":"org.xmind.arrowShape.triangle","line-pattern":"dash"}},"lineEndPoints":{"0":{"x":1,"y":2}}}]}
sheet2={"id":"sheet-bbb-222","class":"sheet","title":"Sheet 2","rootTopic":T("root-2","Second sheet",structureClass="org.xmind.ui.org-chart.down",children={"attached":[T("s2-a","A"),T("s2-b","B",children={"attached":[T("s2-b1","B1")]})]}),"relationships":[]}
sheet3={"id":"sheet-ccc-333","class":"sheet","title":"Matrix","rootTopic":T("root-3","Compare",structureClass="org.xmind.ui.spreadsheet",extensions=[{"provider":"org.xmind.ui.spreadsheet","content":[{"name":"columns","content":[{"name":"column","content":"Pros"},{"name":"column","content":"Cons"}]}]}],children={"attached":[T("m-a","Option A",children={"attached":[T("m-a1","Cheap",labels=["Pros"]),T("m-a2","Slow",labels=["Cons"])]})]})}
sheets=[sheet1,sheet2,sheet3]
with zipfile.ZipFile(out,"w",zipfile.ZIP_DEFLATED) as z:
    z.writestr("content.json",json.dumps(sheets,ensure_ascii=False))
    z.writestr("metadata.json",json.dumps({"creator":{"name":"Vana","version":"25.01.01061"},"dataStructureVersion":"2","layoutEngineVersion":"3"}))
    z.writestr("manifest.json",json.dumps({"file-entries":{"content.json":{},"metadata.json":{},"resources/pic1.png":{},"resources/brief.pdf":{},"Thumbnails/thumbnail.png":{}}}))
    z.writestr("resources/pic1.png",PNG);z.writestr("resources/brief.pdf",b"%PDF-1.4 fake attachment bytes \x00\x01\x02")
    z.writestr("Thumbnails/thumbnail.png",PNG)
    z.writestr("content.xml",'<?xml version="1.0" encoding="UTF-8" standalone="no"?><xmap-content xmlns="urn:xmind:xmap:xmlns:content:2.0" version="2.0"><sheet id="x"><topic id="y"><title>Warning: update Xmind</title></topic><title>Sheet 1</title></sheet></xmap-content>')
json.dump(sheets,open(os.path.splitext(out)[0]+".content.json","w"),ensure_ascii=False,indent=1)
print("wrote",out)
