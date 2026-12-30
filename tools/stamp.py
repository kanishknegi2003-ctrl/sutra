"""Run after changing any css or js file, from anywhere: python3 tools/stamp.py
Puts a new ?v= on every link to a changed file, so browsers don't show the old one. Also puts the version of package/package.json in every footer."""
import glob, hashlib, json, os, re

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
version = json.load(open('package/package.json'))['version']
for page in ['index.html', 'foundations.html', 'components.html', 'tokens.html', 'getting-started.html'] + glob.glob('getting-started/*.html') + glob.glob('foundations/*.html') + glob.glob('tokens/*.html') + glob.glob('components/*.html'):
    old = open(page, encoding='utf-8').read()
    def fresh(m):
        path = os.path.normpath(os.path.join(os.path.dirname(page), m[2]))
        return f'{m[1]}="{m[2]}?v={hashlib.md5(open(path, "rb").read()).hexdigest()[:8]}"'
    new = re.sub(r'(href|src)="([^"?:]+\.(?:css|js))\?v=\w+"', fresh, old)
    new = re.sub(r'(<a class="ver"[^>]*aria-label="Version )[\d.]+([^>]*>v)[\d.]+', rf'\g<1>{version}\g<2>{version}', new)
    if new != old:
        open(page, 'w', encoding='utf-8').write(new)
