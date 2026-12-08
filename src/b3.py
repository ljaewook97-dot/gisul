import json,shutil
exec(open('c3.py').read())
exec(open('c5.py').read())
exec(open('d3.py').read())
for x in B:
  if x['id'] in D and D[x['id']][0]['정의']: x['d'],x['gl']=D[x['id']]
  assert x['d'] and x['gl'],('d 없음',x['id'])
  assert set(x['gl'])==set(x['keys']),(x['id'],set(x['keys'])^set(x['gl']))
Q=json.load(open('/home/claude/site/q.json'))
KM={3:2,5:3,7:4}
def nid(i):
  r,k,n=map(int,i.split('-'))
  return f"{r}-{KM.get(k,k) if r<=127 else k}-{n}"
for q in Q:
  if q['r']<=127: q['k']=KM.get(q['k'],q['k'])
for x in B: x['qs']=[nid(i) for i in x['qs']]
ids={f"{q['r']}-{q['k']}-{q['n']}" for q in Q}
for x in B:
  for i in x['qs']: assert i in ids,(x['id'],i)
  if x['fig']: assert x['fig']['at']<=len(x['sec'])
# 묶음에 쓴 기출은 해당 주제로 분류 보정
own={i:x['topic'] for x in B for i in x['qs']}
for q in Q:
  k=f"{q['r']}-{q['k']}-{q['n']}"
  if k in own: q['t']=own[k]
  q.pop('ref',None)
assert sorted(i for s in P for i in s['ids'])==sorted(x['id'] for x in B)
h=open('t4.html').read().replace('__P__',json.dumps(P,ensure_ascii=False)).replace('__Q__',json.dumps(Q,ensure_ascii=False)).replace('__B__',json.dumps(B,ensure_ascii=False)).replace('__GATE__',open('gate.js').read())
open('/mnt/user-data/outputs/기술사 공부방.html','w').write(h)
shutil.copy('/mnt/user-data/outputs/기술사 공부방.html','/home/claude/v2/up/index.html')
from collections import Counter
print(len(B),'bundles',len({i for x in B for i in x['qs']}),'qs', Counter(x['topic'] for x in B))
