#!/usr/bin/env python3
"""Makes the package that other people plug into their project: one css file, one js file, and the font.
Also the master files of the tokens, what an AI reads (components.md, and the lists in CLAUDE.md), and sutra.zip with all of it.
The Tokens and Getting started pages have buttons to download them.

Run: python3 tools/package.py. It writes package/dist/ anew. Never change those files by hand.
package/package.json, package/README.md, package/start-here.html and the words of package/CLAUDE.md are written by hand.
It needs node, and once: cd storybook && npm install.
"""
import glob, html, json, os, re, shutil, subprocess, zipfile

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = 'package/dist'
read = lambda f: open(f, encoding='utf-8').read()
VERSION = re.search(r'"version": "([^"]+)"', read('package/package.json'))[1]
HEAD = f'/* Sutra {VERSION}, MIT licence. Icons by Hugeicons (MIT): https://hugeicons.com/icons/stroke-rounded. Font: Istok Web (SIL Open Font License), see fonts/LICENSES.txt. */\n'
SITE = {'styles.css', 'foundations.css', 'components.css', 'assets/fonts/fonts.css', 'components/docs.css', 'components/demo.css', 'components/skeleton-docs.css'}
TOKENS = ['tokens/primitive.css', 'tokens/semantic.css', 'tokens/component.css', 'components/tokens.css']

shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(f'{OUT}/fonts')

# The font of the components. The website's own two stay out.
faces = [f for f in re.findall(r'@font-face\s*\{[^}]*\}', read('assets/fonts/fonts.css')) if 'Istok Web' in f]
for name in re.findall(r'url\(([^)]+)\)', ''.join(faces)):
    shutil.copy(f'assets/fonts/{name}', f'{OUT}/fonts/{name}')
shutil.copy('assets/fonts/LICENSES.txt', f'{OUT}/fonts/LICENSES.txt')
font = '\n'.join(faces).replace('url(', 'url(fonts/')

# The styles, in the order of the Components page.
order = [f for f in re.findall(r'<link rel="stylesheet" href="([^"?]+)', read('components.html')) if f not in SITE]
missing = set(glob.glob('components/*.css')) - set(order) - SITE
assert not missing and order[:4] == TOKENS, f'Not on components.html: {missing}'
part = lambda f: f'\n/* ===== {os.path.basename(f)} ===== */\n{read(f).strip()}\n'
open(f'{OUT}/sutra.css', 'w', encoding='utf-8').write(HEAD + font + '\n' + ''.join(map(part, order)))

# The behaviour. What others need comes first, and start.js last. button.js is only for the website.
first, last = ['shared', 'ai', 'float'], ['start']
names = sorted(os.path.basename(f)[:-3] for f in glob.glob('components/*.js'))
names = [n for n in names if not n.endswith('-docs') and n not in ['button', 'docs-kit', *first, *last]]
code = ''.join(part(f'components/{n}.js') for n in first + names + last)
symbols = ''.join(dict((re.search(r'id="([^"]+)"', s)[1], s) for f in sorted(glob.glob('components/*.html')) for s in re.findall(r'<symbol id="icon-[^>]*>.*?</symbol>', read(f), re.S)).values())
assert '`' not in symbols and '${' not in symbols
open(f'{OUT}/sutra.js', 'w', encoding='utf-8').write(HEAD + f'''(() => {{
if (typeof document === 'undefined' || window.SutraReady) return; // On a server there is no page yet, and twice is once too often.
window.SutraReady = true;
const run = () => {{
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true" data-sutra-icons>{symbols}</svg>`);
{code}
}};
if (document.body && document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
}})();
''')
# Every token in one file: the three layers, and the shadow, layout and movement from components/tokens.css.
bare = lambda f: re.sub(r'^/\*.*?\*/\s*', '', read(f).strip(), flags=re.S)
rest = re.search(r':root\{.*?\n\}', read(TOKENS[3]), re.S)[0]
layers = ['Primitive: the raw values', 'Semantic: what each value is for', 'Component: one part of one component']
open(f'{OUT}/tokens.css', 'w', encoding='utf-8').write(f'/* Sutra {VERSION}, every token. Without the components. */\n' + ''.join(f'\n/* ===== {n} ===== */\n{bare(f)}\n' for n, f in zip(layers, TOKENS)) + f'\n/* ===== Shadow, layout and movement ===== */\n{rest}\n')
def join(a, b, at=''):
    for k, v in b.items():
        if k not in a: a[k] = v
        elif '$value' in a[k] or '$value' in v: raise SystemExit(f'Two tokens are called {at}{k}')
        else: join(a[k], v, f'{at}{k}.')
    return a
tokens = {}
for layer in ('primitive', 'semantic', 'component'): join(tokens, json.loads(read(f'tokens/{layer}.json')))
json.dump(tokens, open(f'{OUT}/tokens.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

# What an AI reads: storybook/guide.mjs writes it from the components. The Teach your AI page shows CLAUDE.md, also without a server.
subprocess.run(['node', 'storybook/guide.mjs'], check=True)
page = read('getting-started/ai.html')
shown = re.sub(r'(<!--guide-->).*?(<!--/guide-->)', lambda m: m[1] + html.escape(read('package/CLAUDE.md').strip(), quote=False) + m[2], page, flags=re.S)
if shown != page: open('getting-started/ai.html', 'w', encoding='utf-8').write(shown)

# The Install page shows start-here.html, the page in the zip that beginners open first.
start = read('package/start-here.html')
style = re.sub(r'\s*body \{.*?\}', '', re.search(r'<style>(.*?)</style>', start, re.S)[1], flags=re.S).strip()
piece = f'<style>{style}</style>' + re.sub(r'\s*<!--.*?-->', '', re.search(r'<main.*?</main>', start, re.S)[0], flags=re.S)
page = read('getting-started/install.html')
shown = re.sub(r'(<!--start-->).*?(<!--/start-->)', lambda m: m[1] + piece + m[2], page, flags=re.S)
if shown != page: open('getting-started/install.html', 'w', encoding='utf-8').write(shown)

# Everything in one download. The fixed date keeps the file the same when nothing changed.
with zipfile.ZipFile('package/sutra.zip', 'w', zipfile.ZIP_DEFLATED) as box:
    for f in sorted(glob.glob(f'{OUT}/**/*.*', recursive=True)) + [f'package/{n}.md' for n in ('CLAUDE', 'README', 'components')] + ['package/LICENSE', 'package/start-here.html']:
        box.writestr(zipfile.ZipInfo('sutra/' + (f[len(OUT) + 1:] if f.startswith(OUT) else os.path.basename(f)), (2026, 1, 1, 0, 0, 0)), open(f, 'rb').read(), zipfile.ZIP_DEFLATED)

for f in ('css', 'js'):
    print(f'sutra.{f}: {os.path.getsize(f"{OUT}/sutra.{f}") // 1024} KB')
print(f'{len(order) - 4} component css files, {len(first + names + last)} js files, {symbols.count("<symbol")} icons')
