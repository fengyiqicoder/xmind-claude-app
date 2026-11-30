from lib import *
s=load()
s=rep(s,'const markerTitle=id=>id.replace(/^symbol-|^smiley-|^c_symbol_/,"").replace(/[-_]/g," ");','''const MK_COLZH={red:"红色",orange:"橙色",yellow:"黄色",green:"绿色",blue:"蓝色",purple:"紫色",gray:"灰色","dark-blue":"深蓝色","dark-green":"深绿色","dark-gray":"深灰色"};
function markerTitle(id){let m;if((m=/^priority-(\\d)$/.exec(id)))return tz("Priority "+m[1],"优先级 "+m[1]);
  if(id.startsWith("task-")){const f={"task-start":"0","task-oct":"1/8","task-quarter":"1/4","task-3oct":"3/8","task-half":"1/2","task-5oct":"5/8","task-3quar":"3/4","task-7oct":"7/8"}[id];return id==="task-done"?tz("Task done","任务完成"):id==="task-pause"?tz("Task paused","任务暂停"):tz("Task progress "+f,"任务进度 "+f)}
  if((m=/^(flag|star|people)-([\\w-]+)$/.exec(id))){const c=m[2].replace("-"," ");return tz(c[0].toUpperCase()+c.slice(1)+" "+({flag:"flag",star:"star",people:"person"})[m[1]],(MK_COLZH[m[2]]||m[2])+({flag:"旗帜",star:"星标",people:"人物"})[m[1]])}
  if((m=/^arrow-([\\w-]+)$/.exec(id)))return tz("Arrow "+m[1].replace(/-/g," "),"箭头："+({left:"左",right:"右",up:"上",down:"下","left-right":"左右","up-down":"上下",refresh:"循环"}[m[1]]||m[1]));
  if((m=/^month-(\\w+)$/.exec(id))){const i=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"].indexOf(m[1]);return tz(m[1][0].toUpperCase()+m[1].slice(1),(i+1)+" 月")}
  if((m=/^week-(\\w+)$/.exec(id))){const i=["sun","mon","tue","wed","thu","fri","sat"].indexOf(m[1]);return tz(m[1][0].toUpperCase()+m[1].slice(1),"周"+"日一二三四五六"[i])}
  return id.replace(/^symbol-|^smiley-|^c_symbol_|^emoji:/,"").replace(/[-_]/g," ")}''')
save(s)
