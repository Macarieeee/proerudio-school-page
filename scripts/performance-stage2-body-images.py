"""Audit image dimensions in prerendered main content. Requires Pillow with AVIF."""
import json
import re
import sys
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

from PIL import Image, UnidentifiedImageError

ROOT = Path(sys.argv[1]).resolve()
PHASE = sys.argv[2]
if PHASE not in ('baseline', 'final'):
    raise SystemExit('Usage: python scripts/performance-stage2-body-images.py <dist> <baseline|final>')
OUTPUT = Path(__file__).resolve().parents[1] / 'docs/final-audit-stage2-2026-12-16/evidence/performance'
VOID = set('area base br col embed hr img input link meta param source track wbr'.split())


@lru_cache(maxsize=None)
def inspect_image(url):
    if not url.startswith('/') or url.startswith('//'):
        return None
    path = (ROOT / unquote(urlsplit(url).path).lstrip('/')).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        return None
    try:
        with Image.open(path) as image:
            width, height = image.size
            if image.getexif().get(274) in (5, 6, 7, 8):
                width, height = height, width
            return {'width': width, 'height': height, 'bytes': path.stat().st_size}
    except UnidentifiedImageError:
        return None


class Inspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.rows = []

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == 'img' and any(t == 'main' for t, _ in self.stack):
            classes = set().union(*(c for _, c in self.stack))
            src = attrs.get('src', '')
            photo = inspect_image(src)
            candidates = [part.strip().split()[0] for part in attrs.get('srcset', '').split(',') if part.strip()]
            variants = [inspect_image(candidate) for candidate in candidates]
            verified = bool(photo and all(variants))
            if verified and photo:
                ratio = photo['width'] / photo['height']
                verified = all(abs(v['width'] / v['height'] / ratio - 1) <= .015 for v in variants)
            self.rows.append({'src': src, 'sized': all(attrs.get(key, '').isdigit() and int(attrs[key]) > 0 for key in ('width', 'height')),
                              'loading': attrs.get('loading', 'auto'), 'bodyArticle': 'page-content' in classes,
                              'hiddenLegacyIntro': 'mobile-page-intro' in classes and 'friendly-course' in classes,
                              'cardOrGallery': bool(classes & {'team-card', 'related-content-card', 'detail-sidebar-card', 'photo-gallery', 'article-card'}),
                              'sourceDimensions': photo, 'srcsetCandidates': len(candidates), 'consistentIntrinsicRatio': verified})
        if tag not in VOID:
            self.stack.append((tag, set(attrs.get('class', '').split())))

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                del self.stack[index:]
                return


results = []
for location in re.findall(r'<loc>([^<]+)</loc>', (ROOT / 'sitemap.xml').read_text(encoding='utf8')):
    route = urlsplit(location).path
    parser = Inspector()
    parser.feed((ROOT / unquote(route).strip('/') / 'index.html').read_text(encoding='utf8'))
    results.append({'route': route, 'mainImages': len(parser.rows),
                    'unsized': [image for image in parser.rows if not image['sized']]})
unsized = [image for result in results for image in result['unsized']]
summary = {'routes': len(results), 'mainImages': sum(result['mainImages'] for result in results),
           'unsizedMainImages': len(unsized), 'unsizedInBodyArticles': sum(row['bodyArticle'] for row in unsized),
           'unsizedHiddenLegacyIntros': sum(row['hiddenLegacyIntro'] for row in unsized),
           'unsizedVerifiedRatio': sum(row['consistentIntrinsicRatio'] for row in unsized)}
report = {'phase': PHASE, 'summary': summary, 'routes': results,
          'scope': 'Only images inside main in indexable SSR HTML. Missing attributes do not establish CLS; CSS boxes and hidden images may already reserve space. Ratio compares canonical original with every local srcset candidate, with 1.5% tolerance for rounding.'}
(OUTPUT / (PHASE + '-body-images.json')).write_text(json.dumps(report, ensure_ascii=False, indent=2)+'\n', encoding='utf8')
print(summary)
