"""Reproduce local preview and hero variants from a built site (authoring tool).

Usage: python scripts/performance-stage2-media.py path/to/dist
Encoder version: Pillow 12.2.0 with WebP and AVIF support. Generated files are
checked in; deployment needs no image tools.
"""
import hashlib
import io
import json
import os
import re
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

from PIL import Image, ImageOps, __version__ as pillow_version

PROJECT = Path(__file__).resolve().parents[1]
BUILD = Path(sys.argv[1] if len(sys.argv) > 1 else 'dist').resolve()
OUTPUT = PROJECT / 'public/media/responsive-v1'
# An original's content hash, this version, and its pixel width identify the
# derivative. Change the directory version if the encoder recipe changes.
REGISTRY = PROJECT / 'src/data/responsive-media.generated.json'
REPORT = PROJECT / 'docs/final-audit-stage2-2026-12-16/evidence/performance/media-generation.json'
HERO_CLASSES = {'desktop-page-hero', 'page-hero', 'contact-portrait'}
CARD_CLASSES = {'article-card-media', 'detail-sidebar-card', 'related-content-media', 'registration-course-media'}
VOID_TAGS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'}
HERO_WIDTHS = (480, 768, 1024, 1440, 1920)
CARD_WIDTHS = (320, 480, 768)
PORTRAIT_WIDTHS = (112, 224, 336)


class MediaParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.photos = {}

    def add_photo(self, src, role):
        if not src or not src.startswith('/') or src.startswith('//'):
            return
        path = unquote(urlsplit(src).path)
        if Path(path).suffix.lower() in {'.png', '.jpeg', '.jpg', '.webp', '.avif'}:
            self.photos.setdefault(path, set()).add(role)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        classes = set(attrs.get('class', '').split())
        inherited = self.stack[-1][1] if self.stack else None
        role = inherited
        if classes & HERO_CLASSES:
            role = 'hero'
        elif classes & CARD_CLASSES:
            role = 'card'
        elif 'team-card' in classes:
            role = 'portrait'
        if tag == 'img' and role:
            self.add_photo(attrs.get('src'), role)
        if 'related-content-media' in classes:
            for value in re.findall(r'url\(["\']?(/[^"\')]+)["\']?\)', attrs.get('style', '')):
                self.add_photo(value, 'card')
        if tag not in VOID_TAGS:
            self.stack.append((tag, role))

    def handle_endtag(self, tag):
        if tag in VOID_TAGS:
            return
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                del self.stack[index:]
                return


def atomic_write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.read_bytes() == data:
        return
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
        handle.write(data)
        scratch = handle.name
    os.replace(scratch, path)


def encode_photo(item):
    url, roles = item
    path = (BUILD / url.lstrip('/')).resolve()
    if not path.is_relative_to(BUILD):
        raise ValueError(f'Outside requested build: {url}')
    original = path.read_bytes()
    key = hashlib.sha256(original).hexdigest()[:20]
    with Image.open(io.BytesIO(original)) as decoded:
        if getattr(decoded, 'is_animated', False):
            return url, None, []
        image = ImageOps.exif_transpose(decoded)
        if image.mode not in {'RGB', 'RGBA'}:
            image = image.convert('RGBA' if 'transparency' in image.info else 'RGB')
        widths = set()
        if 'card' in roles:
            widths.update(min(image.width, width) for width in CARD_WIDTHS)
        if 'hero' in roles:
            widths.update(min(image.width, width) for width in HERO_WIDTHS)
        if 'portrait' in roles:
            widths.update(min(image.width, width) for width in PORTRAIT_WIDTHS)
        generated = []
        for width in sorted(widths):
            height = max(1, round(image.height * width / image.width))
            resized = image.resize((width, height), Image.Resampling.LANCZOS)
            buffer = io.BytesIO()
            options = {'quality': 78, 'method': 4}
            profile = image.info.get('icc_profile')
            if profile:
                options['icc_profile'] = profile
            resized.save(buffer, 'WEBP', **options)
            encoded = buffer.getvalue()
            if len(encoded) >= len(original):
                continue
            destination = OUTPUT / str(width) / (key + '.webp')
            atomic_write(destination, encoded)
            generated.append({'width':width, 'height':height, 'bytes':len(encoded),
                              'sha256':hashlib.sha256(encoded).hexdigest()})
        record = {'id':key, 'width':image.width, 'height':image.height, 'variants':[variant['width'] for variant in generated]}
    return url, record, generated


def main():
    if pillow_version != '12.2.0':
        raise RuntimeError('Use Pillow 12.2.0 for the responsive-v1 encoder recipe.')
    parser = MediaParser()
    sitemap = (BUILD / 'sitemap.xml').read_text(encoding='utf8')
    for location in re.findall(r'<loc>([^<]+)</loc>', sitemap):
        route = unquote(urlsplit(location).path).lstrip('/')
        parser.stack.clear()
        parser.feed((BUILD / route / 'index.html').read_text(encoding='utf8'))
    registry = {}
    rows = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for url, record, generated in pool.map(encode_photo, sorted(parser.photos.items())):
            if record is None:
                continue
            # Vite hashes and materialized media hashes are part of the key.
            # A replaced photo falls back to its new original until regeneration.
            name = Path(url).name
            if name in registry and registry[name] != record:
                raise ValueError(f'Ambiguous source filename: {name}')
            registry[name] = record
            rows.append({'source':url, 'bytes':(BUILD / url.lstrip('/')).stat().st_size,
                         'roles':sorted(parser.photos[url]), 'variants':generated})
    atomic_write(REGISTRY, (json.dumps(registry, ensure_ascii=False, sort_keys=True, indent=2)+'\n').encode())
    atomic_write(REPORT, (json.dumps(rows, ensure_ascii=False, indent=2)+'\n').encode())
    print(f'{len(registry)} originals, {sum(len(row["variants"]) for row in rows)} WebP variants.')


if __name__ == '__main__':
    main()
