import re,json,sys
s=open('$STORE_REPO/apps/mind-map/index.html').read()
a=s.index('/*END_I18N_RUNTIME*/');s=s[a:]
d=json.load(open('$STORE_REPO/data/i18n/mind-map.json'))
pats=[re.compile('^(?:'+p[0].replace('(?<','(?P<')+')$') for p in d['patterns']]
dyn=set(t for t,_ in json.load(open(sys.argv[1]))) if len(sys.argv)>1 else set()
cands=set()
for m in re.finditer(r'(?:toast|label:|title:|status=|AI\.status=|textContent=|msg\.err=|err:)\s*\(?\s*"([^"\\$]{3,300})"',s):cands.add(m.group(1))
for m in re.finditer(r'(?:title|placeholder|aria-label)="([^"$<>{}]{2,200})"',s):cands.add(m.group(1))
for m in re.finditer(r'>([^<>{}$`"\n]{3,300})<',s):
  t=m.group(1).strip()
  if re.search(r'[A-Za-z]{3,}',t):cands.add(t)
out=[]
for t in sorted(cands):
  t=re.sub(r'\s+',' ',t).strip()
  if not re.search(r'[A-Za-z]{2,}',t) or re.search(r'[一-鿿]',t):continue
  if t in d['dict'] or t in dyn or any(p.match(t) for p in pats):continue
  if re.search(r'[=;(){}]|&&|\|\|',t):continue
  out.append(t)
print(len(out))
for t in out:print(t)
