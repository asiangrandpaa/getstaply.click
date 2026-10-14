from pathlib import Path
from html.parser import HTMLParser
import re,json
root=Path(__file__).resolve().parents[1]
dist=root/'dist'
class Check(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.refs=[];self.assets=[];self.h1=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag=='h1':self.h1+=1
  if tag=='img':assert 'alt' in a,'Image has no alt text'
  for k in ('src','href'):
   v=a.get(k,'')
   if v.startswith('#') and len(v)>1:self.refs.append(v[1:])
   elif v and not re.match(r'^(https?:|mailto:|data:|#)',v):self.assets.append(v)
p=Check();p.feed((dist/'index.html').read_text())
assert len(p.ids)==len(set(p.ids)),'Duplicate HTML IDs'
assert p.h1==1,'Expected one page heading'
assert set(p.refs)<=set(p.ids),f'Missing anchor targets: {set(p.refs)-set(p.ids)}'
for asset in p.assets:
 path=asset.split('#')[0].lstrip('/') or 'index.html'
 assert (dist/path).is_file() or (dist/(path+'.html')).is_file(),f'Missing asset {asset}'  # /terms → terms.html (clean URLs)
for asset in re.findall(r'url\([\'"]?([^\)\'\"]+)',(dist/'style.css').read_text()):assert (dist/asset).is_file(),f'Missing CSS asset {asset}'
assert 'https://getstaply.click/' in (dist/'index.html').read_text()
assert '₹999' in (dist/'index.html').read_text()
print(f'PASS: {len(p.ids)} unique IDs, {len(p.refs)} anchor links, {len(p.assets)} HTML assets, CSS fonts, image alt attributes and canonical domain.')
