"""Build responsive derivatives for first-party assets. No originals are modified.
--apply rewrites static imports and adds sizes to heroes whose assets were optimized.
Run --apply only after code changes in page modules have been serialized.
"""
import argparse, re, hashlib
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/assets'
OUT = ASSETS/'optimized'
IMPORT = re.compile(r"""import\s+([A-Za-z_$][\w$]*)\s+from\s+(['"])(@/assets/[^'"]+)\2""")
def process():
    parser=argparse.ArgumentParser()
    parser.add_argument('--apply',action='store_true')
    args=parser.parse_args()
    OUT.mkdir(exist_ok=True)
    total=0
    inventory={}
    sources=list((ROOT/'src').rglob('*.tsx'))+list((ROOT/'src').rglob('*.ts'))
    for src in sources:
        text=src.read_text(encoding='utf-8')
        for match in list(IMPORT.finditer(text)):
            identifier, quote, reference = match.groups()
            image=ASSETS/reference.removeprefix('@/assets/')
            if 'optimized/' in reference or image.suffix.lower() not in {'.png','.jpg','.jpeg','.webp'} or not image.exists() or image.stat().st_size<250_000: continue
            if reference not in inventory:
                with Image.open(image) as original:
                    first=ImageOps.exif_transpose(original)
                    if first.mode not in ['RGB','RGBA']:first=first.convert('RGB')
                    variants={}
                    for width in [640,1280,1920]:
                        variant=first.copy()
                        variant.thumbnail((width,width),Image.Resampling.LANCZOS)
                        key=hashlib.sha256(image.read_bytes()).hexdigest()[:14]
                        name=f'{key}-{variant.width}w.webp'
                        asset=OUT/name
                        if not asset.exists():variant.save(asset,quality=84,method=4)
                        variants[variant.width]='@/assets/optimized/'+name
                    inventory[reference]=variants
                total+=image.stat().st_size
            variants=inventory[reference]
            primary=variants[max(variants)]
            text=text.replace(match[0],match[0].replace(reference,primary))
            # Only full-width hero tags receive viewport-width hints. Smaller
            # inline uses still benefit from the optimized primary derivative.
            hero=re.compile(r'<img\b[^>]*\bsrc=\{'+re.escape(identifier)+r'(?:\s*\+\s*"")?\}[^>]*>',re.S)
            hero_tags=[m[0] for m in hero.finditer(text) if 'absolute inset-0' in m[0] and 'srcSet=' not in m[0]]
            if hero_tags and len(variants)>1:
                parts=[]
                imports=[]
                for width, spec in sorted(variants.items()):
                    var=identifier if spec==primary else f'{identifier}{width}w'
                    if spec!=primary: imports.append(f'import {var} from {quote}{spec}{quote};')
                    parts.append('${'+var+'} '+str(width)+'w')
                for tag in hero_tags:
                    addition='srcSet={`'+', '.join(parts)+'`} sizes="100vw" '
                    text=text.replace(tag,tag.replace('src={',addition+'src={',1))
                text='\n'.join(imports)+'\n'+text
        if args.apply and text!=src.read_text(encoding='utf-8'):src.write_text(text,encoding='utf-8')
    print(f'{len(inventory)} originals, {total} source bytes, {sum(x.stat().st_size for x in OUT.glob("*.webp"))} responsive derivative bytes')
if __name__=='__main__':process()
