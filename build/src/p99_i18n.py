# last step: embed data/i18n/mind-map.json (same logic as data/i18n/apply.py, in-place branch), so rebuild == apply.py output
from lib import *
import json,pathlib
ROOT=pathlib.Path("$STORE_REPO")
RT=(ROOT/"data/i18n/runtime.js").read_text()
def js(o): return json.dumps(o,ensure_ascii=False).replace("</","<\\/")
s=load()
d=json.loads((ROOT/"data/i18n/mind-map.json").read_text())
skip=d.get("skip","").strip()
rt=(RT.replace("/*I18N_DICT*/{}/*END_I18N_DICT*/",js(d.get("dict",{})))
      .replace("/*I18N_PATTERNS*/[]/*END_I18N_PATTERNS*/",js(d.get("patterns",[])))
      .replace('/*I18N_SKIP*/""/*END_I18N_SKIP*/',js(("," + skip) if skip else ""))).strip()
a=s.index("/*I18N_RUNTIME*/");b=s.index("/*END_I18N_RUNTIME*/")+len("/*END_I18N_RUNTIME*/")
own=s.rfind("<script>",0,a)
assert s[own:a].strip()=="<script>" and s[b:].lstrip().startswith("</script>")
s=s[:a]+rt+s[b:]
save(s)
