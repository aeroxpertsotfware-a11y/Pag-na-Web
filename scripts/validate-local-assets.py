"""Check that the public page loads local assets and has no reference-site links."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []
checked = set()
CSS_URL = re.compile(r'url\(\s*([\'"]?)(.*?)\1\s*\)', re.I)
FORBIDDEN = re.compile(r'myairops', re.I)


def check_asset(value, parent):
    if not value or value.startswith(('data:', '#')):
        return
    url = urlsplit(value)
    if url.scheme or url.netloc:
        errors.append(f'External asset: {value}')
        return
    file = ((ROOT if url.path.startswith('/') else parent) / unquote(url.path).lstrip('/')).resolve()
    if not file.is_relative_to(ROOT) or not file.is_file():
        errors.append(f'Missing asset: {value} (from {parent.relative_to(ROOT)})')
        return
    checked.add(file)


class Page(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for name in ('src', 'poster', 'data-src', 'data-menu-img-src', 'data-bg', 'data-bg-image'):
            if name in attrs:
                check_asset(attrs[name], ROOT)
        if tag == 'link' and attrs.get('rel') in ('stylesheet', 'preload', 'icon', 'shortcut icon', 'apple-touch-icon'):
            check_asset(attrs.get('href'), ROOT)
        for name in ('srcset', 'data-srcset'):
            for candidate in (attrs.get(name) or '').split(','):
                if candidate.strip():
                    check_asset(candidate.strip().split()[0], ROOT)
        for match in CSS_URL.finditer(attrs.get('style') or ''):
            check_asset(match[2], ROOT)


page = Page()
page.feed((ROOT / 'index.html').read_text(encoding='utf-8'))
for folder in ('css', 'js', 'assets'):
    for file in (ROOT / folder).rglob('*'):
        if file.suffix not in ('.css', '.js', '.svg', '.html'):
            continue
        text = file.read_text(encoding='utf-8-sig')
        if FORBIDDEN.search(text):
            errors.append(f'Reference-site URL/name: {file.relative_to(ROOT)}')
        if file.suffix == '.css':
            for match in CSS_URL.finditer(text):
                check_asset(match[2], file.parent)
for file in ROOT.rglob('*.html'):
    if FORBIDDEN.search(file.read_text(encoding='utf-8')):
        errors.append(f'Reference-site URL/name: {file.relative_to(ROOT)}')

if errors:
    print('\n'.join(sorted(set(errors))))
    sys.exit(1)
print(f'OK: {len(checked)} local assets; no external asset URLs or reference-site links.')
