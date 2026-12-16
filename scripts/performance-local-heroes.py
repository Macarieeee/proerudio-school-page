"""Prepare and optionally apply responsive sources to migrated full-width hero images."""
import argparse
import hashlib
import io
import re
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'public/media'
IMG = re.compile(r'<img\b[^>]+>', re.DOTALL)
LOCAL = re.compile(r'''\bsrc=\{?["'](/media/[a-f0-9]+\.(?:webp|jpg|png))["']\}?''')
parser = argparse.ArgumentParser()
parser.add_argument('--apply', action='store_true')
args = parser.parse_args()
processed = {}
pages = 0

def variants(local):
    if local in processed:
        return processed[local]
    with Image.open(ROOT / 'public' / local.lstrip('/')) as image:
        if image.width <= 640:
            processed[local] = []
            return []
        rows = []
        for width in (640, 1280):
            if width >= image.width:
                continue
            resized = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
            buffer = io.BytesIO()
            resized.save(buffer, format='WEBP', quality=82)
            data = buffer.getvalue()
            name = hashlib.sha256(data).hexdigest()[:20] + '.webp'
            file = MEDIA / name
            if not file.exists():
                file.write_bytes(data)
            rows.append(('/media/' + name, width))
        rows.append((local, image.width))
    processed[local] = rows
    return rows

def responsive(match):
    tag = match[0]
    value = LOCAL.search(tag)
    if not value or 'absolute inset-0' not in tag or 'srcSet=' in tag:
        return tag
    rows = variants(value[1])
    if not rows:
        return tag
    # Public assets resolve under the configured Vite base, including subdirectory previews.
    srcset = ', '.join('${import.meta.env.BASE_URL}' + name.lstrip('/') + ' ' + str(w) + 'w' for name,w in rows)
    return tag.replace(value[0],value[0] + ' srcSet={`' + srcset + '`} sizes="100vw"')

for file in (ROOT / 'src/pages').glob('*/index.tsx'):
    old = file.read_text(encoding='utf8')
    replacement = IMG.sub(responsive, old)
    if replacement != old:
        pages += 1
        if args.apply:
            file.write_text(replacement, encoding='utf8')
print(f'{pages} responsive page heroes; {len(processed)} source images inspected.')
