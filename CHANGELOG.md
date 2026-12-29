# Changelog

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
