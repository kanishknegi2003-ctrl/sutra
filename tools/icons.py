#!/usr/bin/env python3
"""Puts the icons into every component page. They come from Hugeicons, "Stroke rounded": https://hugeicons.com/icons/stroke-rounded

To add or swap one, change the list below and run: python3 tools/icons.py
An icon that isn't in assets/icons yet is downloaded once. On the page, use it as #icon-NAME.
"""
import glob, os, re, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FROM = 'https://cdn.jsdelivr.net/npm/@hugeicons/core-free-icons@4.5.1/dist/esm/%sIcon.js'

# Our name, then the name on hugeicons.com without spaces or dashes.
ICONS = dict(line.split() for line in '''
add Add01
audio_wave AudioWave01
arrow_back ArrowLeft02
arrow_forward ArrowRight02
bank Bank
bolt Flash
bookmark Bookmark02
broken_image ImageNotFound01
calendar Calendar03
call Call02
cash Cash01
chat BubbleChat
check Tick02
check_circle CheckmarkCircle02
chevron_left ArrowLeft01
chevron_right ArrowRight01
close Cancel01
cloud_off CloudOff
content_copy Copy01
credit_card CreditCard
delete Delete02
download Download04
done_all TickDouble02
down ArrowDown01
edit PencilEdit01
error AlertCircle
expand_more ArrowDown01
eye View
favorite Favourite
food Restaurant01
help HelpCircle
home Home03
info InformationCircle
left ArrowLeft01
local_offer DiscountTag01
local_shipping DeliveryTruck01
location_on Location01
lock Lock
logout Logout01
menu Menu01
my_location Gps01
more_horiz MoreHorizontal
notifications Notification02
person User
play_arrow Play
receipt_long Invoice01
remove Remove01
replay Refresh01
restaurant Restaurant01
right ArrowRight01
sad Sad01
schedule Clock01
search Search01
send Sent
smartphone SmartPhone01
settings Settings01
share Share08
shopping_bag ShoppingBag01
star Star
takeout_dining Package
tune FilterHorizontal
two_wheeler Scooter01
wallet Wallet01
warning Alert02
work Briefcase01
attach Attachment01
brain Brain02
file File01
flag Flag01
folder Folder01
globe Globe02
mic Mic01
mic_off MicOff01
moon Moon02
sparkles Sparkles
stop Stop
sun Sun03
terminal ComputerTerminal01
thumb_down ThumbsDown
thumb_up ThumbsUp
up ArrowUp02
archive Archive02
arrow_down ArrowDown02
image Image02
pause Pause
pin Pin
upload Upload04
'''.split('\n') if line.strip())

LINES = {'stroke': 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'}
HEAD = ' '.join(f'{k}="{v}"' for k, v in LINES.items())


def shapes(name):
    """The shapes of one icon, from assets/icons or else from Hugeicons."""
    path = f'{ROOT}/assets/icons/{name}.svg'
    if not os.path.exists(path):
        code = urllib.request.urlopen(FROM % name, timeout=30).read().decode()
        out = ''
        for tag, props in re.findall(r'\["(path|circle|rect|ellipse|line|polyline|polygon)", \{(.*?)\}\]', code, re.S):
            pairs = [(re.sub('[A-Z]', lambda c: '-' + c[0].lower(), k), v) for k, v in re.findall(r'"?(\w+)"?: "([^"<>&]*)"', props) if k != 'key']
            out += f'<{tag} ' + ' '.join(f'{k}="{v}"' for k, v in pairs if LINES.get(k) != v) + '/>'
        if not out:
            raise SystemExit(f'No shapes found in {name}')
        with open(path, 'w') as f:
            f.write(f'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" {HEAD}>{out}</svg>\n')
        print('Downloaded', name)
    return re.search(r'<svg[^>]*>(.*)</svg>', open(path).read(), re.S)[1]


def main():
    os.makedirs(f'{ROOT}/assets/icons', exist_ok=True)
    drawn = {k: f'<symbol id="icon-{k}" viewBox="0 0 24 24" fill="none" {HEAD}>{shapes(v)}</symbol>' for k, v in ICONS.items()}
    old, changed = re.compile(r'<symbol id="icon-([^"]+)"[^>]*>.*?</symbol>', re.S), 0
    for page in [f'{ROOT}/components.html', f'{ROOT}/tokens.html', *glob.glob(f'{ROOT}/tokens/*.html'), f'{ROOT}/getting-started.html', *glob.glob(f'{ROOT}/getting-started/*.html'), *glob.glob(f'{ROOT}/components/*.html')]:
        html = open(page).read()
        has = old.findall(html)
        for k in set(has) - set(drawn):
            raise SystemExit(f'{os.path.basename(page)} has icon-{k}, which is not in the list')
        new = old.sub(lambda m: drawn[m[1]], html)
        # Pages with the whole set also get the icons that were added to the list.
        if len(has) > 20:
            more = ''.join(drawn[k] for k in drawn if k not in has)
            last = list(old.finditer(new))[-1].end()
            new = new[:last] + more + new[last:]
        if new != html:
            open(page, 'w').write(new)
            changed += 1
    print(f'{len(ICONS)} icons, {changed} pages changed')


if __name__ == '__main__':
    main()
