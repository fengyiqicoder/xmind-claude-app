# Every Claude call uses the default model tier (2026-12-03): the quick tier is no longer used anywhere.
import lib
s=lib.load();rep=lib.rep
s=rep(s,'modelTier:deep?"default":"quick"','modelTier:"default"')
s=rep(s,'sample(prompt,{signal:my.signal,modelTier:"quick",cache:false,onText:stream(my)})','sample(prompt,{signal:my.signal,modelTier:"default",cache:false,onText:stream(my)})')
s=rep(s,'modelTier:kind==="grow"||kind==="todo"?"quick":"default"','modelTier:"default"')
if '"quick"' in s: raise SystemExit("p31_tier: quick tier still present")
lib.save(s)
