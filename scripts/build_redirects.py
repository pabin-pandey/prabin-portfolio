"""Regenerates redirects in vercel.json and public/_redirects from the
`legacyPaths` of each project in content/projects.ts plus `retiredPaths`.
Run after renaming a project slug:  python3 scripts/build_redirects.py"""
import json, re
from pathlib import Path
root = Path(__file__).resolve().parents[1]
src = (root / 'content/projects.ts').read_text()
rules = []
for m in re.finditer(r"slug: '([^']+)'.*?legacyPaths: \[([^\]]*)\]", src, re.S):
    slug, legacy = m.group(1), re.findall(r"'([^']+)'", m.group(2))
    rules += [(old, f'/projects/{slug}') for old in legacy]
retired = re.search(r'retiredPaths[^=]*=\s*\[(.*?)\];', src, re.S).group(1)
rules += re.findall(r"from: '([^']+)', to: '([^']+)'", retired)
# Catch-alls last so specific rules win.
rules += [('/excel-projects/:slug', '/projects/:slug'), ('/r-projects/:slug', '/projects/:slug')]
seen, ordered = set(), []
for a, b in rules:
    if a not in seen:
        seen.add(a); ordered.append((a, b))
v = json.loads((root / 'vercel.json').read_text())
v['redirects'] = [{'source': a, 'destination': b, 'permanent': True} for a, b in ordered]
(root / 'vercel.json').write_text(json.dumps(v, indent=2) + '\n')
(root / 'public/_redirects').write_text(''.join(f'{a} {b} 301\n' for a, b in ordered))
print(f'{len(ordered)} redirects written')
