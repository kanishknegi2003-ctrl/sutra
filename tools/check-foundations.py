"""Checks that the components follow FOUNDATIONS.md: python3 tools/check-foundations.py
It looks for spacing, corners, sizes, colours, shadows and text styles typed in by hand instead of taken from a token,
for names of tokens that don't exist, for component tokens that nothing uses, and for tokens that no longer match foundations.js."""
import glob, os, re, sys

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
read = lambda path: open(path, encoding='utf-8').read()
tokens = {}
for file in ('tokens/primitive.css', 'tokens/semantic.css', 'tokens/component.css', 'components/tokens.css'):
    tokens.update(re.findall(r'(--su-[\w-]+): ?([^;]+);', re.sub(r'/\*.*?\*/', '', read(file), flags=re.S)))
def value_of(name):  # What is behind a token, through all the layers
    now = tokens.get(name, '')
    while 'var(' in now:
        after = re.sub(r'var\((--su-[\w-]+)\)', lambda m: tokens.get(m[1], ''), now)
        if after == now:
            break
        now = after
    return now.replace(', ', ',')
bad = []

# 1. the tokens against the Foundations pages
js = read('foundations.js')
def same(name, want):
    if value_of(name).lower() != re.sub(r'var\((--su-[\w-]+)\)', lambda m: value_of(m[1]), want).lower():
        bad.append(f'tokens  {name} is {value_of(name) or "missing"}, but foundations.js says {want}')
steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
for ramp, values in re.findall(r"^    '?([a-z-]+)'?: '((?:[0-9a-f]{6} ?){10})'", js, re.M):
    for step, value in zip(steps, values.split()):
        same(f'--su-color-{ramp}-{step}', '#' + value)
for numbers in re.findall(r"\['(?:Mobile|Web|Marketing)[^']*', \[([\d, ]+)\]\]", js):
    for n in numbers.split(','):
        same(f'--su-space-{n.strip()}', n.strip() + 'px')
for n in re.findall(r'\[(\d+), \d+, (?:\d+|Infinity)\]', re.search(r'const RADIUS = (.*)', js)[1]):
    same(f'--su-corner-radius-{n}', n + 'px')
for n in re.findall(r"\[(\d+), '", re.search(r'const SIZE = (.*)', js)[1]):
    same('--su-size-' + ('touch' if n == '44' else n), n + 'px')
same('--su-gutter', re.search(r'GUTTER = (\d+)', js)[1] + 'px')
same('--su-content', re.search(r'CONTENT = (\d+)', js)[1] + 'px')
same('--su-shadow', re.search(r'box-shadow: ([^;]+);', re.search(r"\['Pop-up'.*", js)[0])[1])
same('--su-color-level-page', re.search(r"\['Page'.*?background: ([^;]+);", js)[1])
same('--su-color-level-card', re.search(r"\['Card'.*?background: ([^;]+);", js)[1])

# Motion: the same timing on the page and in the token
for name, time in re.findall(r"^      \['(\w+)', '[^']*', '([^']+)'", js[js.index('const MOTION'):js.index('helpers ----')], re.M):
    same(f'--su-{name.lower()}', time.replace('cubic-bezier(.3,.9,.3,1)', 'var(--su-ease)'))

# The semantic colours
for kind, rows in re.findall(r"^    (text|surface|border): \[\n(.*?)^    \]", js, re.M | re.S):
    for name, base in re.findall(r"\['([\w-]+)', '([^']+)', '[^']+'\]", rows):  # The ones without a use have no token.
        color, _, part = base.partition(' ')
        same(f'--su-color-{kind}-{name}', f'color-mix(in srgb,var(--su-color-{color}) {part},var(--su-color-neutral-900))' if part else f'var(--su-color-{color})')

# 2. the components
SPACING = re.compile(r'(?:padding|margin)(?:-\w+)*|(?:row-|column-)?gap|--btn-(?:pad|side|gap)')
FROM_FIGMA = {('otp.css', 'gap', 'calc(88px/var(--otp-n,4))'), ('otp.css', 'margin', '-11px -1px')}  # The boxes and caret of the OTP design.
HALF = {'1', '2', '6', '10', '11', '14.5', '22.5', '26.5'}  # Half the height of a bar, dot or control, so it is fully round.
own = set()  # Names that the components set and read themselves, such as --su-in
used = set()
for path in glob.glob('components/*.css'):
    own |= set(re.findall(r'[{;\s](--su-[\w-]+):', read(path)))
for path in sorted(glob.glob('components/*.css')):
    name = os.path.basename(path)
    if name in ('tokens.css', 'docs.css', 'demo.css', 'skeleton-docs.css'):  # The website around the components.
        continue
    css = re.sub(r'/\*.*?\*/', lambda m: '\n' * m[0].count('\n'), read(path), flags=re.S)
    css = re.sub(r'@property[^{]*\{[^}]*\}', '', css)  # These can't use tokens.
    for m in re.finditer(r'(?<![\w-])([\w-]+)\s*:\s*([^;{}]+)(?=[;}])', css):
        rule, value = m[1], m[2]
        plain = re.findall(r'(?<![\w.])-?([\d.]+)px', re.sub(r'calc\((?:[^()]|\([^()]*\))*\)', '', value))
        why = None
        used |= set(re.findall(r'var\((--su-[\w-]+)', value))
        if [t for t in re.findall(r'var\((--su-[\w-]+)\)', value) if t not in tokens and t not in own]:
            why = 'no such token'
        elif SPACING.fullmatch(rule) and (name, rule, value) not in FROM_FIGMA and [n for n in plain if float(n) not in (0, 1)]:
            why = 'spacing: use a token of the component, or --su-space-…'
        elif ('radius' in rule or rule == '--btn-r') and [n for n in plain if n not in HALF and float(n)]:
            why = 'corner: use a token of the component, or --su-corner-radius-…'
        elif rule in ('height', 'width', 'min-height', 'min-width') and value in ('29px', '37px', '45px'):
            why = 'size: use a token of the component, or --su-size-control-…'
        elif re.search(r'#[0-9A-Fa-f]{6}\b', value):
            why = 'colour: use a token of the component, or a semantic one'
        elif ('shadow' in rule or rule == 'filter') and 'rgba(0,0,0' in value.replace(' ', ''):
            why = 'shadow: use --su-shadow'
        elif rule == 'font' and re.match(r'\d+ \d+px/\d+px', value):
            why = 'text: use the font tokens'
        if why:
            bad.append(f'{path}:{css[:m.start()].count(chr(10)) + 1}  {rule}:{value[:70]}  → {why}')
for name in re.findall(r'(--su-[\w-]+):', read('tokens/component.css')):
    if name not in used:
        bad.append(f'tokens/component.css  {name} is not used by any component. Use it, or take it out of tools/components.txt')
print('\n'.join(bad) if bad else 'Everything follows the foundations.')
sys.exit(bool(bad))
