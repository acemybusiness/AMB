import re,sys,json,datetime as dt,pathlib
def parse(s,w):
 if 'Pick Distribution - Week '+str(w)+'<' not in s: raise ValueError('wrong week')
 def norm(t):return {'WSH':'WAS','LAR':'LA','JAX':'JAC'}.get(t.upper(),t.upper())
 for r in s.split('<div class="ysf-matchup-dist yspmainmodule">')[1:]:
  r=r.split('</table>')[0]
  f,u=map(norm,re.findall('<th>([^<>]+)</th>',r))
  line=re.search(r'<td>([0-9]+(?:\.\d+)?) pts</td>\s*<td class="label">Favorite</td>',r)
  votes=re.findall(r'<dd class="percent">(\d+)%</dd>',r)
  share=int(votes[1]) if len(votes)==2 and sum(map(int,votes))==100 else None
  if line and 0<float(line[1])<50:yield f,u,float(line[1]),share
def ingest(data,games,w,s,at,archive=False):
 lookup={frozenset((a,h)):(id,utc) for week,a,h,id,utc in games if week==w}
 seen=set()
 for f,u,line,share in parse(s,w):
  gid,utc=lookup[frozenset((f,u))]
  if gid in seen:raise ValueError('duplicate')
  seen.add(gid)
  if not archive and utc<=at:continue
  hist=data['lines'].setdefault(gid,[])
  if share is not None:data.setdefault('publicPicks',{})[gid]=[at,u,share]
  entry=[at,f,line]
  if not hist or (not archive and at>hist[-1][0] and hist[-1][1:]!=entry[1:]):hist.append(entry)
 if not seen or any(id in data["lines"] and id not in seen and utc>at for id,utc in lookup.values()):raise ValueError('Incomplete lines')
 data['checked'][str(w)]=at

# Update public spread observations only. No user data, credentials or selections.
if __name__=='__main__':
 import urllib.request,copy
 filepath=pathlib.Path('public/football/yahoo-2026.json')
 data=json.loads(filepath.read_text())
 games=json.loads(pathlib.Path('tools/remaining-2026.json').read_text())
 now=dt.datetime.now(dt.timezone.utc)
 ts=lambda t:t.strftime('%Y-%m-%dT%H:%M:%SZ')
 weeks=sorted({w for w,a,h,id,k in games if ts(now)<k<=ts(now+dt.timedelta(days=7))})
 updated=0
 for w in weeks:
  try:
   url='https://football.fantasysports.yahoo.com/pickem/pickdistribution?week='+str(w)
   with urllib.request.urlopen(url,timeout=20) as response:
    page=response.read(3000000).decode('utf-8')
   newer=copy.deepcopy(data)
   ingest(newer,games,w,page,ts(dt.datetime.now(dt.timezone.utc)))
   data=newer
   updated+=1
  except (OSError,ValueError,KeyError) as e:
   print('Week',w,'not updated',e)
 if weeks and not updated:raise SystemExit('No verified lines available')
 if updated:filepath.write_text(json.dumps(data,separators=(',',':'))+'\n')
