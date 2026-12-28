#!/usr/bin/env python3
"""Change the public site address everywhere (canonical, OG tags, sitemap, robots) in one step.
Usage:  python3 tools/set-domain.py https://www.example.com
        python3 tools/set-domain.py https://USERNAME.github.io/dhikr-wa-nur
The current address is stored in site.json. For a custom domain also set it in
GitHub: Settings -> Pages -> Custom domain. A CNAME file is written for convenience."""
import json,sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv)!=2 or not sys.argv[1].startswith('https://'):sys.exit(__doc__)
new=sys.argv[1].rstrip('/');cfg=root/'site.json';old=json.loads(cfg.read_text())['url']
n=0
for f in ('index.html','read.html','robots.txt','sitemap.xml','privacy.html','terms.html'):
    p=root/f;t=p.read_text(encoding='utf-8')
    if old in t:p.write_text(t.replace(old,new),encoding='utf-8');n+=1
cfg.write_text(json.dumps({'url':new},indent=2)+'\n')
host=new.split('//',1)[1].split('/')[0]
c=root/'CNAME'
if host.endswith('github.io'):
    c.unlink(missing_ok=True)
else:
    c.write_text(host+'\n')
print(f'Updated {n} files: {old} -> {new}')
