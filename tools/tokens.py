"""Makes the primitive, the semantic and the component tokens: python3 tools/tokens.py
Colours and numbers come from foundations.js. Other numbers are a token when at least three components share them.
Semantic colours come from SEMANTIC in foundations.js, and only the ones with a use. The other semantic ones are below, and must be used too.
The component tokens are listed in tools/components.txt.
It writes the css and json files in tokens/ and the rows of the three pages, so these are never typed by hand."""
import glob, html, json, os, re

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
read = lambda path: open(path, encoding='utf-8').read()
bare = lambda css: re.sub(r'/\*.*?\*/', '', css, flags=re.S)
js = read('foundations.js')

# ---------- color ----------
color = []
ramps = {name: values.split() for name, values in re.findall(r"^    '?([a-z-]+)'?: '((?:[0-9a-f]{6} ?){10})'", js, re.M)}
for ramp in 'red orange yellow green cyan sky-blue blue violet purple pink crimson neutral'.split():
    color += [(f'color.{ramp}.{step}', f'#{value}') for step, value in zip((50, *range(100, 1000, 100)), ramps[ramp])]
own = dict(re.findall(r"'([\w-]+)': '(#[0-9a-f]{6})'", re.search(r'Object\.assign\(BASE, .*', js)[0]))
color += [(f'color.{n.replace("-", ".")}', own[n]) for n in ('brand-yellow', 'brand-hover', 'brand-pale', 'brand-ink', 'level-page', 'level-card')]
color += [('color.white', '#ffffff'), ('color.black', '#000000')]
color += [('color.skeleton.base', '#232c35'), ('color.skeleton.shine', '#3d4b59')]
# See-through ones, for the shadow, what is behind a dialog, and layers on pictures. The number is the percentage.
color += [(f'color.alpha.{n}-{a}', f'rgba({rgb},.{a})') for n, rgb, a in
          (('black', '0,0,0', 18), ('black', '0,0,0', 35), ('page', '6,7,19', 72), ('ink', '13,14,18', 75), ('ink', '13,14,18', 80), ('ink', '13,14,18', 90))]
color = [(n, v.lower()) for n, v in color]

# ---------- number ----------
WEBSITE = ('docs.css', 'demo.css', 'skeleton-docs.css')  # The website around the components.
used = {0.0, 13.0, 16.0, 22.0, 23.0, 28.0, 40.0, 48.0, 620.0, 860.0}  # The type sizes, and where the layout changes.
used |= {29.0, 32.0, 37.0, 44.0, 45.0, 9999.0}  # Sizes and the full corner, which the semantic ones below point at.
seen = {}
for path in glob.glob('components/*.css'):
    name = os.path.basename(path)
    if name not in WEBSITE:
        for value in re.findall(r'[\w-]+\s*:\s*([^;{}]+)(?=[;}])', bare(read(path))):
            for n in re.findall(r'(?<![\w.#-])(-?\d*\.?\d+)px', value):
                seen.setdefault(float(n), set()).add(name)
# Everything in the foundations, and whole numbers that at least three components share. The rest are details of one drawing.
used |= {n for n, where in seen.items() if n > 0 and n % 1 == 0 and ('tokens.css' in where or len(where) >= 3)}
used |= {-1.0, -2.0, -5.0, -.25, -.5}  # The only minus ones we keep.
def word(n):  # 8, 1-point-5, point-25, minus-2, minus-point-5
    whole, _, part = f'{abs(n):g}'.partition('.')
    return '-'.join(([ 'minus' ] if n < 0 else []) + ([whole] if whole != '0' or not part else []) + (['point', part] if part else []))
number = [(f'number.{word(n)}', f'{n:g}px') for n in sorted(used, key=lambda n: (n < 0, abs(n)))]

# ---------- font ----------
font = [('font.family.component', 'Istok Web'), ('font.family.display', 'Laila'), ('font.family.body', 'Space Grotesk'), ('font.family.code', 'Menlo'),
        ('font.weight.regular', 400), ('font.weight.medium', 500), ('font.weight.semi-bold', 600), ('font.weight.bold', 700)]
BACKUP = {'Istok Web': 'system-ui, sans-serif', 'Laila': 'serif', 'Space Grotesk': 'system-ui, sans-serif', 'Menlo': 'ui-monospace, Consolas, monospace'}

PRIMITIVE = [('Color', color), ('Number', number), ('Font', font)]
base = {name: value for _, rows in PRIMITIVE for name, value in rows}

# ========== semantic: name, the primitive it points at, what it is for ==========
# ---------- color ----------
OWN = {'white': 'color.white', 'level-card': 'color.level.card', 'level-page': 'color.level.page', **{f'brand-{n}': f'color.brand.{n}' for n in ('yellow', 'hover', 'pale', 'ink')}}
def primitive(short):  # neutral-50 is color.neutral.50
    return OWN.get(short) or 'color.' + '.'.join(short.rsplit('-', 1))
colours = []
for part, rows in re.findall(r'^    (text|surface|border): \[\n(.*?)^    \]', js, re.M | re.S):
    for name, short, why in re.findall(r"\['([\w-]+)', '([^']+)', '([^']+)'\]", rows):  # No use, no token.
        short, _, much = short.partition(' ')
        colours.append((f'color.{part}.{name}', (primitive(short), int(much[:-1]), 'color.neutral.900') if much else primitive(short), why))

# ---------- font: the family and weights of a group, then the size and line height of each style ----------
TEXT = [('display', 'display', {'weight': 'semi-bold'}, [('d48', 48, 48, 'The largest title on the website'), ('d40', 40, 40, 'Page titles on the website')], 'Big titles on the website'),
        ('heading', 'display', {'weight': 'medium'}, [('h28', 28, 36, 'Section titles on the website'), ('h23', 23, 30, 'Card titles on the website')], 'Titles on the website'),
        ('body', 'body', {'weight': 'regular', 'weight-strong': 'medium'}, [('b16', 16, 21, 'Reading text on the website'), ('b13', 13, 17, 'Labels on the website')], 'Words on the website'),
        ('component', 'component', {'weight': 'regular', 'weight-strong': 'bold'},
         [('c28', 28, 36, 'Large titles'), ('c20', 20, 26, 'Titles of dialogs and sheets, prices'), ('c16', 16, 21, 'Normal words'), ('c14', 14, 18, 'Help text, second lines, small controls'), ('c12', 12, 16, 'Tab bar words, small badges')], 'Every word inside a component'),
        ('code', 'code', {'weight': 'regular'}, [('m13', 13, 18, 'Terminal, stack trace, names of files')], 'Code')]
fonts = []
for group, family, weights, styles, why in TEXT:
    fonts.append((f'font.{group}.family', f'font.family.{family}', why))
    fonts += [(f'font.{group}.{w}', f'font.weight.{to}', 'Labels and names that stand out' if 'strong' in w else 'The only weight of these titles' if family == 'display' else 'Normal weight') for w, to in weights.items()]
    for style, size, line, use in styles:
        fonts += [(f'font.{group}.{style}.size', f'number.{size}', use), (f'font.{group}.{style}.line-height', f'number.{line}', '')]

# ---------- numbers ----------
size = [('20', 20, 'Tags, badges, counters'), ('24', 24, 'Larger badges and counters'), ('32', 32, 'Small pictures and round marks'), ('40', 40, 'Pictures in a list'),
        ('icon-16', 16, 'Icons in small controls'), ('icon-20', 20, 'Icons in medium and large controls'), ('icon-24', 24, 'Icons in bars and sheets'),
        ('control-sm', 29, 'Small button, chip and icon button'), ('control-md', 37, 'Button, every field, menu items'), ('control-lg', 45, 'Large button, banner, toast'), ('touch', 44, 'The smallest area to press')]
space = [(2, 'Between items in a list'), (4, 'Above and below in a small button'), (6, 'Between a label, its field and the help text'), (8, 'Text in a field, above and below'), (12, 'Sides of a button'),
         (16, 'Sides of a large button'), (20, 'Sides of dialogs and sheets'), (24, 'Between groups'), (32, 'Around an empty state'), (40, 'Room beside a corner button'), (48, 'Room for a key hint')]
corner = [('4', 4, 'Shorter side up to 24px'), ('8', 8, 'Shorter side 25 to 40px'), ('12', 12, 'Shorter side 41 to 64px'), ('16', 16, 'Shorter side 65 to 80px'), ('24', 24, 'Shorter side over 80px'), ('full', 9999, 'Pills and the search field')]
border = [(1, 'Fields, cards and panels'), (2, 'Errors, focus and the outline button'), (3, 'Chosen pictures')]
SEMANTIC = [('Color', colours), ('Font', fonts),
            ('Size', [(f'size.{n}', f'number.{v}', why) for n, v, why in size]), ('Space', [(f'space.{v}', f'number.{v}', why) for v, why in space]),
            ('Corner radius', [(f'corner-radius.{n}', f'number.{v}', why) for n, v, why in corner]), ('Border size', [(f'border-size.{v}', f'number.{v}', why) for v, why in border])]

# ========== component: tools/components.txt, every one points at a semantic token ==========
meaning = {name: to for _, rows in SEMANTIC for name, to, _ in rows}
# The only values without a semantic name. They belong to one component each.
ALONE = {'neutral.200', 'neutral.600', 'green.900', 'red.500', 'green.800', 'black', 'blue.500', 'violet.400', 'pink.400', 'yellow.600', 'skeleton.base', 'skeleton.shine', 'alpha.page-72'}
lists, parts_of, alone = {}, {}, set()

def target(short):  # What a short name in the file points at: [(end of the name, token)]
    style = re.fullmatch(r'([cm]\d+)(\*?)', short)
    if style:
        kind_ = f"font.{'code' if short[0] == 'm' else 'component'}"
        ends = [('.font-size', f'{kind_}.{style[1]}.size'), ('.line-height', f'{kind_}.{style[1]}.line-height')]
        return ends + ([('.font-weight', f'{kind_}.weight-strong')] if style[2] else [])
    if re.fullmatch(r'f\d+', short):
        return [('', f'font.component.c{short[1:]}.size')]
    if short.startswith('!'):
        alone.add(short[1:])
        return [('', f'color.{short[1:]}')]
    for sign, group in (('s', 'space'), ('r', 'corner-radius'), ('b', 'border-size')):
        if re.fullmatch(sign + r'(\d+|full)', short):
            return [('', f'{group}.{short[1:]}')]
    if short.startswith('size-'):
        return [('', f'size.{short[5:]}')]
    return [('', 'color.' + short.replace('-', '.', 1))]

for line in read('tools/components.txt').splitlines():
    if not line.strip() or line.startswith(';'):
        continue
    if line.startswith('# '):
        now = parts_of.setdefault(line[2:], [])
    elif line.startswith('@'):
        name, pairs = line.split(' ', 1)
        lists[name] = pairs.split()
    else:
        head, _, pairs = line.partition(': ')
        pairs = pairs.split() if pairs else [head]
        for pair in [x for p in pairs for x in (lists[p] if p.startswith('@') else [p])]:
            key, short = pair.split('=')
            name = f'{head}.{key}' if _ else key
            now += [(name + end, to) for end, to in target(short)]
for name, rows in parts_of.items():
    assert len({n for n, _ in rows}) == len(rows), f'{name} has a token twice'
    for n, to in rows:
        assert to in meaning or (to in base and to[6:] in ALONE), f'{name}.{n} points at {to}, which does not exist'
assert alone == ALONE, alone ^ ALONE

def solid(to):  # The value behind a primitive, or behind a mix of two.
    if isinstance(to, str):
        return base[to]
    a, much, b = to
    pair = [[int(base[c][i:i + 2], 16) for i in (1, 3, 5)] for c in (a, b)]
    return '#' + ''.join(f'{int(x * much / 100 + y * (100 - much) / 100 + .5):02x}' for x, y in zip(*pair))
said = lambda to: f'{{{to}}}' if isinstance(to, str) else f'{to[1]}% {{{to[0]}}} + {100 - to[1]}% {{{to[2]}}}'

# ========== files ==========
def kind(name, value):
    return 'color' if name.startswith('color') else 'dimension' if str(value).endswith('px') else 'fontWeight' if isinstance(value, int) else 'fontFamily'
var = lambda name: '--su-' + name.replace('.', '-')
in_css = lambda value: f"'{value}', {BACKUP[value]}" if value in BACKUP else value
points = lambda to: f'var({var(to)})' if isinstance(to, str) else f'color-mix(in srgb, var({var(to[0])}) {to[1]}%, var({var(to[2])}))'

def in_json(value):  # The standard format of design tokens writes a see-through colour as #rrggbbaa.
    m = re.fullmatch(r'rgba\((\d+),(\d+),(\d+),(\.\d+)\)', str(value))
    return '#' + ''.join(f'{n:02x}' for n in (*map(int, m.groups()[:3]), round(float(m[4]) * 255))) if m else value

# Each token becomes: name, type, css value, json value, swatch, what the row says, the line under it, what it is for
def of_primitive(name, value):
    return name, kind(name, value), in_css(value), {'$value': in_json(value)}, value, str(value), '', ''
def of_semantic(name, to, why):
    value = solid(to)
    more = {'$value': said(to)} if isinstance(to, str) else {'$value': value, '$description': 'A mix: ' + re.sub(r'[{}]', '', said(to))}  # The format has no mixes.
    return name, kind(name, value), points(to), more, value, said(to), str(value), why

def of_component(name, to):
    value = solid(meaning.get(to, to))
    return name, kind(to if to.startswith('color') else name, value), points(to), {'$value': f'{{{to}}}'}, value, f'{{{to}}}', str(value), ''

def write(file, page, intro, groups, chapters=None):
    css = f'/* {intro}\n   Made by tools/tokens.py, so change the source and run it again. */\n:root {{\n'
    css += '\n'.join(f'  /* {title} */\n' + '\n'.join(f'  {var(r[0])}: {r[2]};' for r in rows) + '\n' for title, rows in groups) + '}\n'
    tree = {}
    for _, rows in groups:
        for name, type_, _, more, *_ in rows:
            at = tree
            *path, last = name.split('.')
            for step in path:
                at = at.setdefault(step, {})
                assert '$type' not in at, name
            assert last not in at, name
            at[last] = {'$type': type_, **more}
    text = re.sub(r'\{\s+("\$type": "\w+"),\s+("\$value": [^\n]+)(?:\s+("\$description": [^\n]+))?\s+\}', lambda m: '{ ' + ' '.join(filter(None, (m[1] + ',', m[2], m[3]))) + ' }', json.dumps(tree, indent=2)) + '\n'
    assert json.loads(text) == tree
    open(f'tokens/{file}.css', 'w', encoding='utf-8').write(css)
    open(f'tokens/{file}.json', 'w', encoding='utf-8').write(text)

    def row(name, type_, _, more, value, says, under, why):
        dot = f'<i style="--c:{value}"></i>' if type_ == 'color' else ''
        small = lambda s: f'<small>{html.escape(s, False)}</small>' if s else ''
        return f'<button type="button" class="token" data-token="var({var(name)})"><span><code>{name}</code>{small(why)}</span><span>{type_}</span><span>{dot}<span>{says}{small(under)}</span></span></button>'
    HEAD = '<div class="token-head" aria-hidden="true"><span>Token</span><span>Type</span><span>Value</span></div>'
    # The accordion and the counter of the components.
    def part(title, id_, rows, h='h2', words=''):
        find, more = (f' data-name="{html.escape(words)}"', f"""
            <div class="token-one"><button type="button" class="btn" data-type="secondary" data-size="sm" data-one="{id_}"><span class="lab">Copy all {len(rows)}</span></button></div>""") if words else ('', '')
        return f"""        <div class="su-acc-part"{find}>
          <{h}><button type="button" class="su-acc-top" data-fold aria-expanded="false" aria-controls="list-{id_}"><span>{title} <span class="su-count" data-tone="neutral">{len(rows)}</span></span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button></{h}>
          <div class="su-fold" id="list-{id_}"><div class="su-acc-say">{more}
            {HEAD}
""" + '\n'.join('            ' + row(*r) for r in rows) + '\n          </div></div>\n        </div>'
    if chapters:  # A title for each group of the left menu, with its components under it.
        rows_of = dict(groups)
        parts = '\n'.join(f'      <div class="token-kind">\n      <h2>{chapter}</h2>\n      <div class="su-acc">\n' + '\n'.join(part(title, id_, rows_of[title], 'h3', words) for id_, title, words in members) + '\n      </div>\n      </div>' for chapter, members in chapters)
    else:
        parts = '\n'.join(part(t, t.lower().replace(' ', '-'), rows) for t, rows in groups)
    out = read(page)
    for mark, inside in (('rows', '\n' + parts + '\n        '), ('css', html.escape(css, False)), ('json', html.escape(text, False))):
        out, n = re.subn(rf'(<!--{mark}-->).*?(<!--/{mark}-->)', lambda m: m[1] + inside + m[2], out, flags=re.S)
        assert n == 1, mark
    open(page, 'w', encoding='utf-8').write(out)
    print(f'{file}:', f'{sum(len(rows) for _, rows in groups)} in {len(groups)} components' if chapters else ', '.join(f'{len(rows)} {t.lower()}' for t, rows in groups))

write('primitive', 'tokens.html', 'Sutra primitive tokens.', [(t, [of_primitive(*r) for r in rows]) for t, rows in PRIMITIVE])
write('semantic', 'tokens/semantic.html', 'Sutra semantic tokens, for dark. They point at the primitive ones, so load primitive.css first.', [(t, [of_semantic(*r) for r in rows]) for t, rows in SEMANTIC])

# The names, the groups and their order are those of the left menu. The other names to search for come from the overview.
overview = read('components.html')
chapters = []
other = lambda id_: html.unescape(re.search(f'data-card="{id_}" data-words="([^"]*)"', overview)[1])
for chapter, links in re.findall(r'<span class="sub-h">([^<]+)</span>(.*?)(?=<span class="sub-h">|</div>)', overview):
    members = re.findall(r'<a href="components/([\w-]+)\.html">([^<]+)</a>', links)
    chapters.append((chapter, [(id_, title, f'{title} {other(id_)} {chapter}') for id_, title in members]))
order = [m for _, members in chapters for m in members]
assert {m[0] for m in order} == set(parts_of), {m[0] for m in order} ^ set(parts_of)
everything = ''.join(bare(read(p)) for p in glob.glob('components/*.css'))
tokens = [(title, [of_component(f'{id_}.{n}', to) for n, to in parts_of[id_]]) for id_, title, _ in order]
for _, rows in tokens:  # A component file must not have the same name for something else.
    for r in rows:
        assert f'{var(r[0])}:' not in everything, r[0]
write('component', 'tokens/component.html', 'Sutra component tokens. They point at the semantic ones, so load primitive.css and semantic.css first.', tokens, chapters)
