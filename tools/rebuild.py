"""Rebuild data JS, cache version and standalone HTML after editing content/code.
Python 3.10+; standard library only. Does not publish the app on the internet.
"""
from pathlib import Path
import argparse,hashlib,json,re
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--standalone',type=Path,default=ROOT/'ANSOAIN_Reto_OPE.html')
args=parser.parse_args()
data=json.loads((ROOT/'data/content.json').read_text(encoding='utf-8'))
qids=[q['id'] for q in data['questions']]
assert len(qids)==len(set(qids)), 'Duplicate question IDs'
for unit in data['units']:
 assert all(q in qids for q in unit['question_ids']),unit['id']
for question in [*data['questions'],*data['cases']]:
 assert question['source_refs'],question['id']
 for ref in question['source_refs']:
  assert str(ref['article']) in data['articles'],question['id']
# Editorial approval and legal completeness are NOT inferred from these checks.
payload=json.dumps(data,ensure_ascii=False,separators=(',',':'))
(ROOT/'data/content.js').write_text('window.OPE_CONTENT='+payload+';\n',encoding='utf-8')
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link[^>]+(?:manifest|icon)[^>]*>','',html)
html=html.replace('<link rel="stylesheet" href="./styles.css">','<style>'+(ROOT/'styles.css').read_text(encoding='utf-8')+'</style>')
html=html.replace('<script src="./data/content.js"></script>','<script>window.OPE_STANDALONE=true;</script><script>'+ (ROOT/'data/content.js').read_text(encoding='utf-8').replace('</script','<\\/script')+'</script>')
for name in ['engine.js','app.js']:
 html=html.replace('<script src="./'+name+'"></script>','<script>'+(ROOT/name).read_text(encoding='utf-8').replace('</script','<\\/script')+'</script>')
args.standalone.parent.mkdir(parents=True,exist_ok=True)
args.standalone.write_text(html,encoding='utf-8')
sw=(ROOT/'sw.js').read_text(encoding='utf-8')
core=json.loads(re.search(r'const CORE=(\[.*?\]);',sw).group(1))
version=hashlib.sha256(b''.join((ROOT/f.removeprefix('./')).read_bytes() for f in core if f!='./')).hexdigest()[:10]
sw=re.sub(r"const CACHE='ansoain-ope-[^']+';","const CACHE='ansoain-ope-"+version+"';",sw)
(ROOT/'sw.js').write_text(sw,encoding='utf-8')
print('Built standalone:',args.standalone)
print('Cache version:',version)
