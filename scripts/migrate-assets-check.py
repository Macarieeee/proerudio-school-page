"""Verify every migration manifest target against its content hash and file type."""
import hashlib
import json
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'src/data/migrated-assets.json').read_text(encoding='utf8'))
targets = sorted(set(manifest.values()))
total = 0
for target in targets:
    file = (root / 'public' / target.lstrip('/')).resolve()
    if not file.is_relative_to((root / 'public/media').resolve()):
        raise ValueError(f'Unexpected asset path {target}')
    data = file.read_bytes()
    if hashlib.sha256(data).hexdigest()[:20] != file.stem:
        raise ValueError(f'Content hash mismatch: {target}')
    if file.suffix == '.pdf':
        if not data.startswith(b'%PDF-') or b'%%EOF' not in data[-2048:]:
            raise ValueError(f'Invalid PDF: {target}')
    else:
        with Image.open(file) as img:
            img.verify()
    total += len(data)
print(f'{len(manifest)} source URLs, {len(targets)} validated files, {total:,} bytes.')
