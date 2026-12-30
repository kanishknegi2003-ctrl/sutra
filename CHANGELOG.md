# Changelog

## 1.4.0

Buttons that answer when you press them.

- **Button:** a pressed state. Every type turns darker and gets a little smaller while it is pressed. You don't have to change anything. New tokens, such as `button.primary.fill.pressed.from`.
- **Button:** `data-press="bounce"` makes it grow a little and bounce instead. It works together with the slide arrow.
- A new movement for the bounce: `--su-bounce`.
- On the website: the version is at the bottom of every page.

## 1.3.0

Seven new components, for apps of every kind: travel, music, money, shopping and chat. There are 88 now.

- **New:** Tabs, Carousel, Image viewer, File upload, Chart, Swipe actions and Pull to refresh.
- **Date picker:** a range can have two halves, such as Check in and Check out, each with its own day. It counts the nights, or the days with `data-unit="day"`. New: `data-taken` for days that can't be chosen, `data-least` and `data-most` for how long, and `data-quick` for ready ranges such as Weekend. A range in one box still works. For a range, `date:change` also says the `count`.
- **Bottom sheet and Side sheet:** filters that work. They count what is on, also on the button that opens them, show how many results are left, can be cleared, and come back when you close the sheet without pressing Show.
- New component tokens for all of these, such as `date-picker.half.fill.hover` and `bottom-sheet.part.border`.
- Six new icons: `archive`, `arrow_down`, `image`, `pause`, `pin` and `upload`.

## 1.2.0

Things move more, and Tasks got a new look.

- **Tasks:** a ring at the top fills up, the running task shines, and a badge with the percentage glides from row to row. Copy the new HTML and put `data-now` on the running row. The old HTML still works, but its ticks are grey now.
- **Button:** `data-motion="slide-arrow"` lets the icon slide away and an arrow slide in.
- **Message and Selection toolbar:** new words start in the brand colour and quickly fade to the colour of the text.
- **Image generation:** an uneven wave of colour passes over the dots while the picture is made.
- New component tokens for these, such as `image-generation.wave.fill`, `message.new-word.color` and `tasks.ring.done.fill`. `tasks.mark.color.done` is `text-muted`, it was `text-success-primary`.
- On the website: a new left menu with a ball that jumps to the open page, and Body B2 is called Body B1.

## 1.1.0

New titles, a new logo and a warmer menu.

- `font.family.display` is Laila, in place of Yatra One. Display is semi-bold, headings are medium.
- A new token: `font.weight.semi-bold`, 600.
- Titles inside components no longer pick up the letter spacing of your page.
- On the website: the new logo, a brown menu with yellow group names, and no intro for now.

Your components look the same. If you use `--su-font-family-display` yourself, load Laila from Google Fonts: only Istok Web comes with the package.

## 1.0.0

The first version: tokens at three levels, 81 components, the foundations behind them, and two files that teach your AI to build with Sutra. Dark only. Light mode is still asleep.
