# QA rg4: the home (Recents) window is modal; make the editor behind it inert so it is not
# shown as clickable (smoke: menu bar covered by #home backdrop) and keyboard focus cannot reach it.
import lib
s=lib.load()
s=lib.rep(s,'h.hidden=!show;','h.hidden=!show;$("app").inert=!!show;if(show)$("app").setAttribute("aria-hidden","true");else $("app").removeAttribute("aria-hidden");')
lib.save(s)
