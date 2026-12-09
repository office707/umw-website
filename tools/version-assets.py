#!/usr/bin/env python3
"""Hängt an lokale CSS-/JS-Verweise in allen HTML-Dateien einen Inhalts-Hash an.

Beispiel: href="styles.css" -> href="styles.css?v=3f2a9c1b"

So laden Browser nach jedem Deploy sofort die neue Version, statt eine
zwischengespeicherte alte Datei mit neuem HTML zu kombinieren. Läuft im
Deploy-Workflow auf dem Build-Ordner; die Dateien im Repository bleiben
unverändert.

Aufruf: python3 tools/version-assets.py dist
"""
import hashlib
import re
import sys
from pathlib import Path

ASSET_REF = re.compile(r'(?P<attr>href|src)="(?P<path>(?!https?:|//|data:)[^"?#]+\.(?:css|js))"')


def file_hash(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:8]


def resolve(site_root: Path, page: Path, ref: str) -> Path:
    return (site_root / ref.lstrip('/')) if ref.startswith('/') else (page.parent / ref)


def main(site_root: Path) -> None:
    hashes: dict[Path, str] = {}
    for page in site_root.rglob('*.html'):
        html = page.read_text(encoding='utf-8')

        def add_version(match: re.Match) -> str:
            target = resolve(site_root, page, match['path']).resolve()
            if not target.is_file():
                return match[0]
            if target not in hashes:
                hashes[target] = file_hash(target)
            return f'{match["attr"]}="{match["path"]}?v={hashes[target]}"'

        updated = ASSET_REF.sub(add_version, html)
        if updated != html:
            page.write_text(updated, encoding='utf-8')
    for target, digest in sorted(hashes.items()):
        print(f'{target.relative_to(site_root.resolve())}: {digest}')


if __name__ == '__main__':
    main(Path(sys.argv[1] if len(sys.argv) > 1 else 'dist'))
