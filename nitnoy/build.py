#!/usr/bin/env python3
"""Builds nitnoy/index.html (one self-contained file) from src/.
Usage: python3 build.py"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
read = lambda *p: open(os.path.join(HERE, *p), encoding='utf-8').read()

js = '\n'.join(read('src', f) for f in ['content.js', 'audio-index.js', 'core.js', 'session.js', 'views.js'])
js = re.sub(r"\nif \(typeof module !== 'undefined'\) module\.exports = .*?;\n", '\n', js)
html = read('src', 'index.template.html').replace('/*__CSS__*/', read('src', 'style.css')).replace('/*__JS__*/', js)
assert '</script>' not in js.lower(), 'a closing script tag inside the JS would break the page'
out = os.path.join(HERE, 'index.html')
open(out, 'w', encoding='utf-8').write(html)
print(f'index.html written: {len(html.encode("utf-8")) / 1024:.0f} KB')
