"""Localize school media. Python 3 + Pillow. Default reads only the active page catalog.
The JSON mapping is applied to source by the routing migration, never imported by the client.
Use --inventory for a dry run, --exclude-camps during the route migration.
"""
from pathlib import Path
from urllib.parse import urlsplit, parse_qs, unquote, quote, urlunsplit
from urllib.request import Request, urlopen
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image, ImageOps
import argparse, hashlib, io, json, os, re, tempfile, time

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'public/media'
MANIFEST = ROOT / 'src/data/migrated-assets.json'
CACHE = Path(tempfile.gettempdir()) / 'proerudio-migration-media-v1'
REMOTE = re.compile(r"""(?:https?:)?//(?:(?:www\.)?proerudio\.ro/(?:wp-content|wp-includes)/|(?:farm\d+|live)\.staticflickr\.com/)[^\s"'<>)}\\]+""", re.I)
CAMPS = re.compile(r'tabara|tabere|british-camps')
def inventory(exclude_camps):
    catalog = json.loads((ROOT / 'src/data/pages.json').read_text(encoding='utf8'))
    active = {p['folder'] for p in catalog if not exclude_camps or not CAMPS.search(p['folder']) or '8-motive' in p['folder']}
    sources = {}
    for p in (ROOT / 'src').rglob('*'):
        if p.suffix not in {'.tsx','.ts','.json','.css'} or p==MANIFEST: continue
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith('src/pages/') and rel.split('/')[2] not in active: continue
        data = p.read_text(encoding='utf8')
        if rel=='src/data/pages.json': data=json.dumps([page for page in catalog if page['folder'] in active],ensure_ascii=False)
        for url in set(REMOTE.findall(data)):
            sources.setdefault(url,set()).add(rel)
    return sources

def hashed(raw): return hashlib.sha256(raw).hexdigest()[:20]
def cached_bytes(url):
    path = CACHE / hashed(url.encode())
    if path.exists(): return path.read_bytes()
    error = None
    for attempt in range(3):
        try:
            parts=urlsplit(url)
            encoded=urlunsplit(('https',parts.netloc,quote(unquote(parts.path),safe='/-._~'),parts.query,''))
            with urlopen(Request(encoded,headers={'User-Agent':'ProErudioMediaMigration/1.0'}),timeout=14) as response:
                data=response.read(40*1024*1024+1)
            if len(data)>40*1024*1024 or not data: raise ValueError('invalid asset size')
            if data.lstrip().startswith(b'<'): raise ValueError('received markup instead of media')
            with tempfile.NamedTemporaryFile(dir=CACHE,delete=False) as f:
                f.write(data)
                temporary=Path(f.name)
            os.replace(temporary,path)
            return data
        except Exception as exc:
            error=exc
            if '404' in str(exc): break
            time.sleep(.25*(attempt+1))
    raise RuntimeError(str(error))

def destination(data,ext):
    local='/media/'+hashed(data)+'.'+ext
    file=ROOT/'public'/local.lstrip('/')
    if not file.exists(): file.write_bytes(data)
    return local

def migrate(source):
    parts=urlsplit(source)
    thumb=parts.path.endswith('/resize.php')
    origin=parse_qs(parts.query).get('src',[source])[0] if thumb else source
    origin=re.sub(r'^https?://farm\d+\.staticflickr\.com','https://live.staticflickr.com',origin)
    if not REMOTE.fullmatch(origin): raise ValueError('unexpected image source')
    try: data=cached_bytes(origin)
    except RuntimeError as err:
        # Some WordPress intermediate sizes are no longer available. Recreate
        # that size from the actual original rather than substituting another image.
        m=re.search(r'-(\d+)x(\d+)(?=\.[a-z]+$)',origin,re.I)
        if not m: raise
        data=cached_bytes(origin[:m.start()]+origin[m.end():])
    if data.startswith(b'%PDF-'): return destination(data,'pdf')
    with Image.open(io.BytesIO(data)) as original:
        fmt=original.format
        if getattr(original, 'is_animated', False): return destination(data,fmt.lower())
        image=ImageOps.exif_transpose(original)
        if image.mode not in ['RGB','RGBA']: image=image.convert('RGBA' if 'transparency' in image.info else 'RGB')
        dims=re.search(r'-(\d+)x(\d+)(?=\.[a-z]+$)',parts.path,re.I)
        size=(480,240) if thumb else (int(dims[1]),int(dims[2])) if dims else (2560,2560)
        image.thumbnail(size,Image.Resampling.LANCZOS)
        out=io.BytesIO()
        image.save(out,format='WEBP',quality=84,method=4)
        result=out.getvalue()
        if not thumb and image.size==original.size and len(result)>=len(data) and fmt in {'JPEG','PNG','WEBP'}:
            return destination(data,{'JPEG':'jpg','PNG':'png','WEBP':'webp'}[fmt])
        return destination(result,'webp')

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--inventory',action='store_true')
    parser.add_argument('--exclude-camps',action='store_true')
    args=parser.parse_args()
    sources=inventory(args.exclude_camps)
    print(f'{len(sources)} unique assets in currently selected routes',flush=True)
    if args.inventory: return
    MEDIA.mkdir(parents=True,exist_ok=True)
    CACHE.mkdir(exist_ok=True)
    mapping=json.loads(MANIFEST.read_text(encoding='utf8')) if MANIFEST.exists() else {}
    # Source imports already point to local files after migration. Keep the
    # original manifest URLs available for restoring a missing derivative.
    known_urls = set(sources).union(mapping)
    pending = [
        url for url in sorted(known_urls)
        if url not in mapping or not (ROOT / 'public' / mapping[url].lstrip('/')).is_file()
    ]
    failures={}
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures={pool.submit(migrate,url):url for url in pending}
        for i,future in enumerate(as_completed(futures),1):
            url=futures[future]
            try: mapping[url]=future.result()
            except Exception as exc: failures[url]=str(exc)
            if i%50==0: print(f'{i}/{len(pending)}; {len(failures)} failed',flush=True)
    MANIFEST.write_text(json.dumps(mapping,indent=2,sort_keys=True,ensure_ascii=False)+'\n',encoding='utf8')
    report=ROOT/'docs/media-migration-failures.json'
    report.parent.mkdir(exist_ok=True)
    report.write_text(json.dumps(failures,indent=2,sort_keys=True,ensure_ascii=False)+'\n',encoding='utf8')
    print(f'{len(mapping)} mapped; {len(failures)} unresolved')
    if failures: raise SystemExit(1)
if __name__=='__main__': main()
