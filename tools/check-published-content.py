#!/usr/bin/env python3
"""Verify the bundled source snapshot; fail closed if a publisher changes the files."""
import argparse,csv,hashlib,json,re,subprocess,tempfile,urllib.request,unicodedata,zipfile,xml.etree.ElementTree as ET
from pathlib import Path
root=Path(__file__).resolve().parents[1]
arg=argparse.ArgumentParser()
arg.add_argument('--local-sources',type=Path,help='Use previously downloaded official source files for offline verification')
args=arg.parse_args()
raw=(root/'meanings.js').read_text(encoding='utf-8')
data=json.loads(raw.split('const data=',1)[1].split(';\n  const key=',1)[0])
md=data['metadata']
def check(ok,message):
 if not ok: raise SystemExit('FAIL: '+message)
def fetch(url,dest):
 req=urllib.request.Request(url,headers={'User-Agent':'DhikrAndNur-content-check/1.0'})
 with urllib.request.urlopen(req,timeout=60) as res, dest.open('wb') as out:
  while chunk:=res.read(2**20):out.write(chunk)
def csvrows(p):
 with p.open(encoding='utf-8-sig',newline='') as f:
  r=csv.reader(f);meta=next(r)[0];header=next(r)
  return meta,{x[0]:dict(zip(header,x)) for x in r if len(x)==len(header) and x[0].isdigit()}
with tempfile.TemporaryDirectory() as tmp:
 path=args.local_sources or Path(tmp)
 urls={f'hisn-{l}.'+('docx' if l=='ar' else 'pdf'):v['download'] for l,v in md['hisn'].items()}
 urls.update({v['key']+'.csv':v['download'] for v in md['quran'].values()})
 urls.update({f'hadeeth-{l}.csv':f'https://hadeethenc.com/en/browse/download/{l}/csv' for l in ['ar','en','nl']})
 urls['quran-versions.json']='https://quranenc.com/api/v1/translations/list'
 urls.update({str(n)+'.json':f'https://quranenc.com/api/v1/translation/sura/english_rwwad/{n}' for n in {r['sura'] for r in data['records'] if r['kind']=='quran'}})
 urls.update({f'book-{k}.pdf':v['download'] for k,v in md.get('arabicBooks',{}).items()})
 urls.update({f'virtue-{k}.doc':v['download'] for k,v in md.get('virtueBooks',{}).items()})
 if not args.local_sources:
  for name,url in urls.items():fetch(url,path/name)
 for name,expected in md['sha256'].items():
  check(hashlib.sha256((path/name).read_bytes()).hexdigest()==expected,'Publisher file changed: '+name)
 versions={x['key']:x['version'] for x in json.loads((path/'quran-versions.json').read_text())['translations']}
 q={};h={};book={}
 for l,m in md['quran'].items():
  check(versions[m['key']]==m['version'],'New Quran translation version '+l)
  meta,items=csvrows(path/(m['key']+'.csv'))
  q[l]={(int(x['sura']),int(x['aya'])):x for x in items.values()}
 for l,m in md['hadith'].items():
  meta,h[l]=csvrows(path/f'hadeeth-{l}.csv')
  check('(v'+m['version']+')' in meta,'New hadith version '+l)
  book[l]=subprocess.check_output(['pdftotext','-layout',str(path/f'hisn-{l}.pdf'),'-']).decode('utf-8').split('\f')
 api={n:{int(v['aya']):v['arabic_text'] for v in json.loads((path/(str(n)+'.json')).read_text())['result']} for n in {r['sura'] for r in data['records'] if r['kind']=='quran'}}
 seen=set()
 for key,entries in data['entries']:
  for lang,i in entries:
   if (lang,i) in seen:continue
   seen.add((lang,i));r=data['records'][i];kind=r['kind']
   if kind=='quran':
    for v in r['verses']:
     x=q[lang][r['sura'],v[0]]
     check(v[1]==api[r['sura']][v[0]],f'Quran Arabic {r["sura"]}:{v[0]}')
     check(v[2]==x['translation'] and v[3]==x['footnotes'],f'Quran {lang} {r["sura"]}:{v[0]}')
   elif kind=='hadith':
    x=h[lang][r['id']]
    for k,j in [('title','title'),('arabicTitle','title_ar'),('arabic','hadith_text_ar'),('text','hadith_text'),('grade','grade'),('gradeAr','grade_ar'),('ref','takhrij'),('refAr','takhrij_ar'),('link','link')]:
     check(r[k]==x[j],f'Hadith {lang} {r["id"]} {k}')
   elif kind=='hisn':
    lines=[]
    for p,a,b in r['spans']:
     for line in book[lang][p-1].splitlines()[a:b+1]:
      line=line.strip()
      if not line or re.fullmatch(r'\d+',line):continue
      line=re.sub(r'^\d+\s{2,}(?=\D)','',line)
      line=re.sub(r'\s{2,}\d+$','',line)
      if r.get('pdfGlyphs'):line=line.replace('\uf067','ﷺ')
      lines.append(line)
    extracted=' '.join(' '.join(lines).split())
    if r.get('clip'):check(r['clip'] in extracted,'PDF excerpt boundary mismatch');extracted=r['clip']
    check(extracted==r['text'],f'Hisn {lang} {r["entry"]}')
   else:check(False,'Unknown record kind')
 armeta,ar=csvrows(path/'hadeeth-ar.csv')
 check('(v'+md['hadithAr']['version']+')' in armeta,'New Arabic hadith version')
 for k,r in data.get('arabicReferences',{}).items():
  a=ar[r['id']]
  for field,col in [('arabic','hadith_text'),('grade','grade'),('ref','takhrij'),('link','link')]:
   check(r[field]==a[col],f'Arabic hadith {r["id"]} {field}')
 print(f'PASS: {len(seen)} language/source records reproduce the published source texts, metadata and source-file fingerprints.')

 # Confirm Arabic evidence's exact source text, selection, and publisher location.
 ev=data['arabicEvidence'];ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
 with zipfile.ZipFile(path/'hisn-ar.docx') as z:
  paragraphs=ET.fromstring(z.read('word/document.xml')).findall('.//w:p',ns)
  texts=[''.join(t.text or '' for t in p.findall('.//w:t',ns)) for p in paragraphs]
  footnotes={v.attrib['{'+ns['w']+'}id']:''.join(t.text or '' for t in v.findall('.//w:t',ns)) for v in ET.fromstring(z.read('word/footnotes.xml')).findall('w:footnote',ns)}
 def norm(t):
  return ''.join(c for c in unicodedata.normalize('NFKC',t).translate(str.maketrans('ٱأإآى','ااااي')) if '\u0621'<=c<='\u064a' and c!='ـ')
 for book,b in md['arabicBooks'].items():
  check(hashlib.sha256((path/f'book-{book}.pdf').read_bytes()).hexdigest()==b['sha256'],'Reviewed PDF changed '+book)
 for text,i in ev['keys'].items():
  r=ev['records'][i];kind=r['kind'];source=''
  if kind=='quran':
   for v in r['verses']:check(v[1]==api[r['sura']][v[0]],'Arabic verse source changed')
  elif kind=='hadith':
   a=ar[r['id']]
   for field,col in [('text','hadith_text'),('grade','grade'),('ref','takhrij'),('link','link')]:check(r[field]==a[col],'Arabic evidence hadith '+r['id']+' '+field)
   source=r['text']
  elif kind=='hisn':
   check(r['text']==[texts[j] for j in r['paragraphs']],'Hisn source paragraph changed')
   for j,entry in zip(r['paragraphs'],r['entries']):check(re.match(r'^'+str(entry)+r'\s*[-–]',texts[j]),'Hisn entry number changed')
   for id,t in r['notes']:check(t==footnotes[id],'Hisn footnote changed')
   source=' '.join(r['text']+[t for _,t in r['notes']])
  elif kind=='bookpdf':
   check(r['book'] in md['arabicBooks'] and all(isinstance(p,int) and p>0 for p in r['pages']),'PDF visual reference invalid')
  else:check(False,'Unknown Arabic evidence type')
  if r['relation']=='wording' and kind in ('hadith','hisn'):check(norm(text) in norm(source),'Arabic wording match missing '+text[:40])
 print(f'PASS: {len(ev["keys"])} Arabic source links; PDF pages are visually reviewed (file hashes checked), and other evidence is compared directly to publisher text.')

 # Exact quotations: HadeethEnc fields, Hisn footnotes and IslamHouse's published Word book.
 # A changed source fails verification instead of silently rewriting a quote.
 import shutil
 source_books={}
 for k,b in md.get('virtueBooks',{}).items():
  original=path/f'virtue-{k}.doc'
  check(hashlib.sha256(original.read_bytes()).hexdigest()==b['sha256'],'Virtue book changed '+k)
  office=shutil.which('soffice') or shutil.which('libreoffice')
  check(office is not None,'LibreOffice required to verify official legacy Word book')
  output=Path(tmp)/'word';output.mkdir(exist_ok=True)
  subprocess.run([office,'-env:UserInstallation='+ (Path(tmp)/'lo').as_uri(),'--headless','--convert-to','docx','--outdir',str(output),str(original.resolve())],check=True,capture_output=True,timeout=120)
  with zipfile.ZipFile(output/f'virtue-{k}.docx') as z:
   source_books[k]=[''.join(t.text or '' for t in p.findall('.//w:t',ns)) for p in ET.fromstring(z.read('word/document.xml')).findall('.//w:p',ns)]
 for k,v in data.get('publishedVirtues',{}).items():
  kind=v['kind']
  if kind=='hadith':
   source=ar[v['id']]
   check(v['grade']==source['grade'] and v['grade'] in ('صحيح','حسن','حسن صحيح'),'Unaccepted grade '+k)
   check(v['ref']==source['takhrij'] and v['link']==source['link'],'Virtue reference mismatch '+k)
   check(v['text'] in source[v['field']],'Virtue quote mismatch '+k)
   if v.get('context'):check(v['context'] in source[v['contextField']],'Virtue context mismatch '+k)
  elif kind=='hisn':
   check(v['link']==md['hisn']['ar']['page'],'Hisn virtue link mismatch '+k)
   if 'footnote' in v: check(v['text'] in footnotes[v['footnote']],'Hisn virtue note mismatch '+k)
   else:check(v['text'] in texts[v['paragraph']],'Hisn virtue passage mismatch '+k)
  elif kind=='bookdoc':
   check(v['link']==md['virtueBooks'][v['book']]['page'],'IslamHouse book link mismatch '+k)
   # Locate by the published entry, not by conversion-specific paragraph numbering.
   check(any(re.match(r'^\s*'+str(v['entry'])+r'\s*[-–]',t) and v['text'] in t for t in source_books[v['book']]),'IslamHouse book excerpt mismatch '+k)
  else:check(False,'Unknown virtue source '+k)
 print(f'PASS: {len(data["publishedVirtues"])} publisher-matched virtue definitions, with exact text, source links and contextual excerpts.')
