# Sutra foundations

The rules under every component, one section for each Foundations page on the website. The numbers live in `foundations.js`, which the pages show. The tokens must match them: `tools/tokens.py` makes the files in `tokens/`, and the shadow, layout and movement are in `components/tokens.css`. A component uses its own token, such as `--su-chip-fill-hover`, that points at one from these pages. When it has none for something, use the semantic one from here. Never write the number.

`python3 tools/check-foundations.py` checks both.

## Sizing

Steps from the Sizing page, `--su-size-20` to `--su-size-40`, and `--su-size-touch` for 44:

| Height | For | Corner | Icon |
|---|---|---|---|
| 20 | Tags, badges, counters | 4 | 12 |
| 24 | Icons inside other controls, larger badges and counters | 4 | 14 |
| 32 | Toolbars and dense tables | 8 | 16 |
| 40 | Buttons and fields | 8 | 18 |
| 44 | Anything used by thumb | 12 | 20 |

**The built components differ from this page.** Their height is the padding we chose plus one line of text:

| Token | Height | Made of | Used by |
|---|---|---|---|
| `--su-size-control-sm` | 29 | 4 + 21 + 4 | Small button, small chip, icon buttons, small steppers |
| `--su-size-control-md` | 37 | 8 + 21 + 8 | Button, every field, chip, menu items, list rows |
| `--su-size-control-lg` | 45 | 12 + 21 + 12 | Large button, banner, toast |

Use these three for new controls, so they line up with the ones we have. With a second line of 14px text a control grows by 18: 37 becomes 55.

- **Icons:** `--su-size-icon-16` in small controls, `--su-size-icon-20` in medium and large ones, `--su-size-icon-24` in bars and sheets.
- **Thumbs:** everything needs `--su-size-touch`, 44px, to press. When the control looks smaller, make the area larger with an invisible `::before`. One exception: in the compact lists of AI activity and the queue, rows lie close together, so a row's area is as tall as the row.

## Radius

The **shorter side** decides. A box 90 wide and 70 tall follows 70, so it gets 16.

| Shorter side | Token |
|---|---|
| Up to 24px | `--su-corner-radius-4` |
| 25 to 40px | `--su-corner-radius-8` |
| 41 to 64px | `--su-corner-radius-12` |
| 65 to 80px | `--su-corner-radius-16` |
| Over 80px | `--su-corner-radius-24` |
| Pills | `--su-corner-radius-full` |

- Fully round: the search field, switches and dots. A slider's knob is square, with 4px corners.
- A part that touches the edge of the screen is square on that side, like the bottom of a bottom sheet.
- **Corner smoothing is 100%.** Write the plain radius first. Then, inside `@supports (corner-shape:superellipse(2))`, write twice the radius and add the shape:

```css
.su-thing{border-radius:var(--su-corner-radius-8)}
@supports (corner-shape:superellipse(2)){.su-thing{border-radius:calc(var(--su-corner-radius-8)*2);corner-shape:superellipse(2.13)}}
```

- Twice the radius can't be more than half the height. A 29px control stops at 14.5px with `superellipse(1.975)`, and a 45px one at 22.5px with `superellipse(2.029)`.
- When the size depends on the words inside, add `data-corners`: `shared.js` applies the rule. Not for things that open or stretch, see below.

### Nested corner radius

**Inner radius = outer radius − padding.** The outer radius belongs to the container, the inner radius to the element inside it.

| Nested element | Inner radius | Example |
|---|---|---|
| Interactive, like a row or a close button | Outer radius − padding | Cart bar: outer radius 16, padding 4, inner radius 12 |
| The Button component | Its own, always: 8, or 12 for the large one | Dialog: outer radius 24, padding 20, the buttons keep 8 |
| Static, only to read or look at | Its own shorter side, whatever the outer radius is | Bill summary: outer radius 24, the green savings strip is 26 tall, so 8 |

- **The Button component (`.btn`) never follows its container.** It looks the same wherever it is, so never set its `--btn-r` from outside. Other things you can press, such as the close button, rows, chips and the cart bar's own button, do follow.
- Padding is the distance between the two edges, so a border counts too when it takes up space.
- When the padding is as big as the outer radius or bigger, the corners don't meet and the nested element follows its own shorter side.
- The cart bar's frame stays 16, also when the free delivery line makes it taller than 80px.
- The nearest corner of the container decides. A square corner, like the bottom of a bottom sheet, gives nothing to follow, so a close button there keeps its own.
- Rows of one kind, like the items in a menu, all get the same corner, also the ones in the middle. The days of a calendar are not near a corner and keep 8.
- Never less than 4.
- In CSS: add the class to the list at the end of `tokens.css` and set `--su-in`, the radius, and `--su-half`, half its height. When the frame uses `data-corners`, work it out from `--r`, so it follows when the frame changes size.

### Expandable and resizable components

The size a component starts with decides its corner. While it opens, grows or gets narrow, the corner stays the same, and so do the corners inside it.

| Component | Starts as | Corner it keeps |
|---|---|---|
| Accordion, apart | Closed, 53 tall | 12, and 4 inside |
| Accordion, together | All closed, over 80 tall | 24, and 16 inside |
| Text box with many lines | Its smallest height, 79 | 16 |
| Side navigation | Wide | 24, and 16 inside, also when narrow |
| Bill summary | Closed, over 80 tall | 24, and 16 inside |
| Coupon card | Closed, over 80 tall | 24, and 8 for the button |
| Payment method, one row | Closed, 56 tall | 12 |
| Address picker, short | Closed, 72 tall | 16, and 8 inside |

- Set the corner in the CSS of the component. Don't use `data-corners` for these, because it follows every change in size.

## Elevation

Higher things are lighter. Only what floats over the page casts a shadow.

| Level | What it is | Fill | Border | Shadow |
|---|---|---|---|---|
| 0 Page | The ground everything sits on | `--su-color-surface-extra-dark` | None | None |
| 1 Card | Lighter than the page | `--su-color-surface-dark` | 1px `--su-color-border-dark` | None |
| 2 Pop-up | Floats over the page | `--su-color-surface-default` | 1px `--su-color-border-default` | `--su-shadow` |

- **Pop-ups that cast the shadow:** dropdown list, calendar, menu, tooltip, toast, and the app bar once the page scrolls under it.
- **Dialogs and sheets** cover the page with `--su-color-alpha-page-72` and a 3px blur. That lifts them, so they need no shadow.
- The website's own pop-ups are frosted glass, as on the Elevation page. In components a pop-up is solid, so its words stay easy to read over anything.
- Chips, cards, fields and other things on the page never have a shadow.
- `box-shadow` may also draw a ring, for focus or a border. That isn't elevation.
- One shadow only. Don't invent softer or stronger ones.

## Spacing

Padding, margin and gap only use the Mobile scale: **2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64**, as `--su-space-8` and so on. If something seems to need a value in between, take the nearest step.

| Where | Value |
|---|---|
| Small, medium, large button: above and below | 4, 8, 12 |
| Small, medium, large button: sides | 6, 12, 16 |
| Small, medium, large button: icon to words | 2, 4, 6 |
| Text in a field, above and below | 8 |
| Counter, sides | 4, or 2 on an icon |
| Between a label, its field and the help text | 6 |
| Items in a list or menu | 2 between them, 6 or 8 around them |
| Dialogs and sheets, sides | 20 |
| Links in the left navigation | 2 between them |

- `calc()` is only for working out where something sits from its size, such as centring an icon.
- 80 to 256 are for page sections only. The Web scale is 4, 8, 16, 20, 24, 32, 48, 64, 80, 96. The Marketing scale is 4, 8, 16, 24, 48, 64, 80, 96, 128, 160, 256.
- Two exceptions come from the Figma file: the gap between the OTP boxes, and its caret.

## Layout

The gutter never changes. Only the number of columns and the outer margin do.

| Screen | Width | Columns | Gutter | Outer margin |
|---|---|---|---|---|
| Phone | Up to 620px | 4 | 24 | 20 |
| Tablet | 621 to 860px | 8 | 24 | 20 |
| Desktop | Wider than 860px | 12 | 24 | 48 |

Content is at most 1040px wide. Tokens: `--su-gutter`, `--su-margin-small`, `--su-margin-desktop`, `--su-content`. CSS can't use a token in a media query, so write 620 and 860 there.

## Colours

### Base palette

Twelve colours with ten steps each, 50 (lightest) to 900 (deepest), as `--su-color-neutral-900`: red, orange, yellow, green, cyan, sky-blue, blue, violet, purple, pink, crimson, neutral.

Brand yellow is not in the palette. It has its own tokens: `--su-color-brand-yellow` `#F2A541`, `--su-color-brand-ink` `#0D0E12` for what is on it, `--su-color-brand-hover` `#F6BF72`, and `--su-color-brand-pale` `#F9D29B` for the start of the slider.

The components use about a quarter of the palette: every neutral, and a few steps of blue, green, red and yellow. The rest is for pictures and charts.

### Semantic colours

What each colour is for. Each name is a token, such as `--su-color-text-muted`, that points at a base colour, and a variable with the same name in Figma. For something new, find what it is for in these tables and use that token, never a step of your own. The values are for dark. Light mode will give the same names other values.

Names are `text-`, `surface-` or `border-`, then what it is, then how strong: `text-disabled-light`. In the tables a tone has five strengths, from lightest to darkest: **extralight**, **light**, **primary**, **bold**, **extrabold**. The primary brand colour has no strength in its name: `surface-brand-primary`. "15% red-400 + 85% neutral-900" is a mix of the two, for soft backgrounds and borders. The result is a solid colour, not a see-through one. brand-hover and brand-pale are brand yellow with 11 and 19 more lightness in HSL. brand-yellow, brand-ink, level-card and level-page are our own colours, not steps of the palette. "Not used yet" means that no component needs it on dark, so it has no token yet.

**Text**

| `--su-color-text-` | Colour | For |
|---|---|---|
| default | neutral-50 | Main words and values |
| heading | neutral-50 | Titles |
| sub-heading | neutral-100 | The name above a field |
| body-1 | neutral-300 | Second lines, menu items and chips |
| body-2 | neutral-400 | Help text, times and quiet icons |
| muted | neutral-500 | Placeholders, old prices, steps not reached yet |
| subtle | neutral-600 | Suggestions waiting in the search field |
| on-surface | white | On solid blue and red, and on pictures |
| on-surface-dark | neutral-900 | On solid green, yellow and grey |
| on-brand-primary | brand-ink | On brand yellow |
| brand-primary-extralight | brand-pale | Not used yet |
| brand-primary-light | brand-hover | Not used yet |
| brand-primary | brand-yellow | Icons that are on, a code to copy, someone typing |
| brand-primary-bold | 70% brand-yellow + 30% neutral-900 | Not used yet |
| brand-primary-extrabold | 45% brand-yellow + 55% neutral-900 | Not used yet |
| error-extralight | red-200 | Not used yet |
| error-light | red-300 | Words taken out in a diff |
| error-primary | red-400 | Something went wrong, or can’t be undone |
| error-bold | red-500 | Not used yet |
| error-extrabold | red-600 | Not used yet |
| warning-extralight | yellow-300 | Not used yet |
| warning-light | yellow-500 | Not used yet |
| warning-primary | yellow-700 | Look out: running late, nearly full |
| warning-bold | yellow-800 | Not used yet |
| warning-extrabold | yellow-900 | Not used yet |
| info-extralight | blue-200 | Not used yet |
| info-light | blue-300 | A link inside text |
| info-primary | blue-400 | Good to know |
| info-bold | blue-500 | Not used yet |
| info-extrabold | blue-700 | The read ticks on a chat bubble |
| success-extralight | green-200 | Not used yet |
| success-light | green-300 | Words added in a diff |
| success-primary | green-500 | It worked, or you saved money |
| success-bold | green-600 | Not used yet |
| success-extrabold | green-700 | Not used yet |
| disabled-extralight | neutral-500 | Not used yet |
| disabled-light | neutral-600 | The label and help of a disabled field |
| disabled-primary | neutral-700 | Words and icons inside something disabled |
| disabled-bold | neutral-800 | Not used yet |
| disabled-extrabold | neutral-900 | Not used yet |

**Surface**

| `--su-color-surface-` | Colour | For |
|---|---|---|
| default | neutral-900 | Fields, panels, menus, lists and chips |
| subtle | neutral-50 | The outline button, and the caret of the OTP |
| light | neutral-100 | The outline and ghost button under the mouse |
| muted | neutral-300 | The knob of a switch under the mouse |
| medium | neutral-400 | The dots while someone is typing |
| semi-bold | neutral-500 | Small dots, and the knob of a switch that is off |
| bold | neutral-700 | A sheet’s grip, empty stars, small picture boxes |
| extra-bold | neutral-800 | Under the mouse. Also chat bubbles, rails and lines between rows |
| dark | level-card | Cards and boxed empty states |
| extra-dark | level-page | The page, under everything |
| on-surface | white | Not used yet |
| brand-primary-extralight | brand-pale | Where the slider’s fill starts |
| brand-primary-light | brand-hover | Brand yellow under the mouse |
| brand-primary | brand-yellow | Chosen, on, or the one thing to press |
| brand-primary-bold | 45% brand-yellow + 55% neutral-900 | Not used yet |
| brand-primary-extrabold | 15% brand-yellow + 85% neutral-900 | Behind a quiet brand message |
| error-extralight | red-300 | Not used yet |
| error-light | red-400 | Dots, and bars that failed |
| error-primary | red-600 | Loud problems and unread counts |
| error-bold | red-700 | The error button under the mouse |
| error-extrabold | 15% red-400 + 85% neutral-900 | Behind a quiet error |
| warning-extralight | yellow-500 | The egg mark |
| warning-light | yellow-600 | Not used yet |
| warning-primary | yellow-700 | Loud warnings, and the away dot |
| warning-bold | yellow-800 | Not used yet |
| warning-extrabold | 15% yellow-700 + 85% neutral-900 | Behind a quiet warning |
| info-extralight | blue-300 | Not used yet |
| info-light | blue-400 | Dots, and today in the calendar |
| info-primary | blue-700 | Loud news |
| info-bold | blue-800 | Not used yet |
| info-extrabold | 15% blue-400 + 85% neutral-900 | Behind quiet news |
| success-extralight | green-300 | Not used yet |
| success-light | green-500 | Dots, and the discount tag |
| success-primary | green-600 | Done and paid. Finished progress |
| success-bold | green-700 | The middle of the success button |
| success-extrabold | 15% green-500 + 85% neutral-900 | Behind quiet good news |
| disabled-extralight | neutral-700 | The knob of a disabled slider or switch |
| disabled-light | neutral-800 | Chosen, but can’t be changed |
| disabled-primary | neutral-900 | Anything that can’t be used |
| disabled-bold | level-card | Not used yet |
| disabled-extrabold | level-page | Not used yet |

**Border**

| `--su-color-border-` | Colour | For |
|---|---|---|
| default | neutral-700 | Panels, menus, lists, chips and the search field |
| subtle | neutral-50 | Not used yet |
| light | neutral-100 | Not used yet |
| muted | neutral-300 | Not used yet |
| medium | neutral-400 | Fields, checkboxes and switches under the mouse |
| semi-bold | neutral-500 | The primary button |
| bold | neutral-600 | Fields. Chips and cards under the mouse |
| extra-bold | neutral-700 | Not used yet |
| dark | neutral-800 | Between the parts of one panel |
| extra-dark | neutral-900 | The gap between something chosen and its focus ring |
| focus-primary | blue-500 | Reached with the keyboard, or being typed in |
| focus-bold | blue-700 | The same, on brand yellow |
| brand-primary-extralight | brand-pale | Not used yet |
| brand-primary-light | brand-hover | Not used yet |
| brand-primary | brand-yellow | Chosen |
| brand-primary-bold | 45% brand-yellow + 55% neutral-900 | Around a quiet brand message |
| brand-primary-extrabold | 25% brand-yellow + 75% neutral-900 | Not used yet |
| error-extralight | red-300 | Not used yet |
| error-light | red-400 | Not used yet |
| error-primary | red-500 | A wrong answer, 2px wide |
| error-bold | 45% red-400 + 55% neutral-900 | Around a quiet error |
| error-extrabold | 25% red-400 + 75% neutral-900 | Not used yet |
| warning-extralight | yellow-500 | Not used yet |
| warning-light | yellow-600 | Not used yet |
| warning-primary | yellow-700 | Not used yet |
| warning-bold | 45% yellow-700 + 55% neutral-900 | Around a quiet warning |
| warning-extrabold | 25% yellow-700 + 75% neutral-900 | Not used yet |
| info-extralight | blue-300 | Not used yet |
| info-light | blue-400 | Around a button or a calendar day reached with the keyboard |
| info-primary | blue-500 | Not used yet |
| info-bold | 45% blue-400 + 55% neutral-900 | Around quiet news |
| info-extrabold | 25% blue-400 + 75% neutral-900 | Not used yet |
| success-extralight | green-300 | Not used yet |
| success-light | green-500 | Not used yet |
| success-primary | green-600 | The veg mark |
| success-bold | 45% green-500 + 55% neutral-900 | Around quiet good news |
| success-extrabold | 25% green-500 + 75% neutral-900 | Not used yet |
| disabled-extralight | neutral-600 | Not used yet |
| disabled-light | neutral-700 | Not used yet |
| disabled-primary | neutral-800 | Anything that can’t be used |
| disabled-bold | neutral-900 | Not used yet |
| disabled-extrabold | level-card | Not used yet |

**Buttons** fade from top to bottom through three steps. Under the mouse each one moves a step on. While it is pressed each one is darker than at rest and 97% of its size, or 104% with `data-press="bounce"`.

| Button | Steps | With |
|---|---|---|
| Primary | neutral-700, neutral-800, neutral-900 | white words, neutral-500 border |
| Secondary | neutral-100, neutral-200, neutral-300 | black words |
| Outline | neutral-50 | black words, 2px neutral-700 border |
| Error | red-400, red-500, red-600 | white words |
| Success | green-600, green-700, green-800 | white words |

- Chosen or on is always brand yellow with brand ink. Never blue or white.
- Use `data-tone` for tones: neutral, brand, info, success, warning, error. `shared.css` then gives the words, the full or soft background and its border.
- **Charts** take their colours always in this order: brand yellow, blue-500, pink-400, violet-400, and `surface-semi-bold` for the rest. Never more than five. Words never wear the colour of a bar, and two or more always have their names under the chart.
- Colours outside these are only for one thing each: the parts of the context bar (blue-500, violet-400), the wave over a picture the AI is painting (pink-400, violet-400), and the dark see-through layer on pictures.

## Typography

**The website**

| Style | Font | Size and line |
|---|---|---|
| Display D1, D2 | Laila 600 | 48, 40 / 100%, letter spacing -.01em |
| Heading H1, H2 | Laila 500 | 28, 23 / 130%, letter spacing .01em |
| Body B1, B1 bold | Space Grotesk 400, 500 | 16 / 130% |
| Label L1, L1 bold | Space Grotesk 400, 500 | 13 / 130% |
| Label L1 mono | Menlo | 13 / 130% |

**Inside components** the font is Istok Web. A style is a size and a line height, such as `--su-font-component-c16-size` and `--su-font-component-c16-line-height`, with `--su-font-component-family` and `--su-font-component-weight`. Code uses `--su-font-code-m13-size` and so on:

| Style | Size and line | For |
|---|---|---|
| `c16` | 16 / 21 | Normal words |
| `c14` | 14 / 18 | Help text, second lines, small controls |
| `c12` | 12 / 16 | Tab bar words, small badges |
| `m13` | 13 / 18, Menlo | Code: terminal, stack trace, names of tools and files |
| `c20` | 20 / 26 | Titles of dialogs and sheets, prices |
| `c28` | 28 / 36 | Large titles |

**Icons and words must look level.** Istok Web's letters sit too high in their line, so `assets/fonts/fonts.css` lowers them for all components (`ascent-override`). Don't nudge words or icons in single components for this. Use `align-items:center`, and measure: the middle of the icon and the middle of the capitals should be within 0.2px on a 2x screen.

## Motion

Nothing jumps. Everything that changes travels there: colour, size, position, opening and closing.

**When something changes**

| Name | Token | For |
|---|---|---|
| Quick | `--su-quick`, .2s ease | Colour, hover, borders |
| Fade | `--su-fade`, .25s ease | Coming into view and leaving it |
| Expand | `--su-expand`, .3s with `--su-ease` | Folding open, growing, small moves |
| Roll | `--su-roll`, .28s with `--su-ease` | Numbers, like a quantity or a total |
| Slide | `--su-slide`, .4s with `--su-ease` | Tabs, anything that travels |
| Spring | `--su-spring`, .52s, goes a little too far | The switch. Its front side takes .32s with the same curve |
| Bounce | `--su-bounce`, .5s, goes well too far and comes back | A button with `data-press="bounce"`, while it is pressed |
| Enter | `--su-enter`, .45s | Dialogs and sheets coming in |
| Exit | `--su-exit`, .28s | Dialogs and sheets going away |
| Wave | `--su-wave`, 1.1s | The theme change |

**When something needs you**

| Name | Token | For |
|---|---|---|
| Shake | `--su-shake`, .55s, once | Something is wrong, like a wrong code. The keyframes are in `shake.css` |
| Pulse | `--su-pulse`, 1.8s, again and again | Happening right now: the current step of an order or progress |
| Blink | `--su-blink`, 1.1s, again and again | The caret of the OTP |

**While you wait**, again and again

| Name | Token | For |
|---|---|---|
| Spin | `--su-spin`, .8s | Spinner, and a switch that is saving |
| Shimmer | `--su-shimmer`, 1.8s | Skeletons. Shining words and pictures use 1.5 to 2.2s, by their size |
| Loading | `--su-loading`, 1.4s | A progress bar that can't say how long |
| Typing | `--su-typing`, 1.2s, each dot .15s later | Someone is writing back |

- Small movements may take .25 to .35s and large ones up to .5s, with `--su-ease`.
- Closing is quicker than opening.
- A switch's knob stretches to about 20px, goes 1px too far and settles, exactly the same in both directions.
- Test with a real, slow mouse press as well as a click. Holding something down must not change its shape by accident.
- Respect `prefers-reduced-motion`.
