# Sutra: rules for AI

This file teaches you to design and build with Sutra, a design system for any website or app. Its examples are about food, delivery and money. Follow it whenever you make or change something people see. If the project's own instructions say something else, they win.

## Which file to read for what

The files are together in one folder: `sutra/` when it was downloaded, `node_modules/usesutra/` when it came from npm. From npm, everything but the two `.md` files is in `dist/` inside it.

| You need | Read | When |
|---|---|---|
| The rules, the list of components, colours and icons | This file | Always |
| The HTML, options, events and functions of a component | `components.md` | Before you use, change or copy any component. Search for `## Name`, such as `## Bill summary`, and read only that part |
| The name or value of a token | `tokens.css` | Before you write any colour, size, space, corner, font or time. Search for the name, such as `--su-chip-` |
| The same tokens for a tool, such as Figma or Style Dictionary | `tokens.json` | Only when a tool asks for JSON. Shadow, layout and movement are not in it |
| How a component is really styled or behaves | `sutra.css`, `sutra.js` | Only when the files above don't answer it. Search for `===== chip.css` |

**Never guess.** If you haven't read a component's part of `components.md` in this chat, you don't know its HTML. If a token isn't in `tokens.css`, it doesn't exist. Never change any of these files: an update would undo it.

## What Sutra is made of

- Plain HTML, CSS and JavaScript. No framework, no build step, no other packages. It works inside React, Vue, Svelte or anything else that ends up as HTML.
- `sutra.css` and `sutra.js` hold all 88 components, the tokens, the icons and the font.
- The font in components is **Istok Web**. It is in the package.
- The icons are **Hugeicons, Stroke rounded**, free and MIT: https://hugeicons.com/icons/stroke-rounded.
- Dark only for now. Don't build a light version from it yet.
- Corners are smoothed with `corner-shape: superellipse()`. Browsers that don't know it show normal round corners.

## Set it up

```html
<link rel="stylesheet" href="sutra/sutra.css">
<script src="sutra/sutra.js" defer></script>
```

With npm: `import 'usesutra/sutra.css'` and `import 'usesutra'`, once, where the app starts.

Then give the page its ground. Sutra styles only its own components, never the rest of the page:

```css
body {
  margin: 0;
  background: var(--su-color-surface-extra-dark);
  color: var(--su-color-text-default);
  font: var(--su-font-component-weight) var(--su-font-component-c16-size)/var(--su-font-component-c16-line-height) var(--su-font-component-family);
}
```

If the page already has a `sutra.css`, it is set up. Don't add it twice.

## How to work

For everything you are asked to build, in this order:

1. **Use a component.** Look in the list below, also under other names: a stepper is a Quantity stepper, a modal is a Dialog, a snackbar is a Toast.
2. **Put components together.** Cards, lists, dialogs and sheets hold other components.
3. **Build a new one** only when neither works. Say so first, then follow "Build a component".

Do one component at a time, from end to end: read, build, all states, test. Don't start the next one before the last one is finished.

## Do

- Copy the HTML from `components.md` exactly: classes, `data-` attributes, `aria-` attributes and the order of the parts.
- Change how a component looks with its options, then with its own tokens.
- Use brand yellow for what is chosen, on, or the one thing to press. One primary button per screen.
- Listen to the component's events, such as `text:change`.
- For filters, use the bottom sheet on a phone and the side sheet on a computer, with their Filters type. For a first and last day, such as check in and check out, use the date picker with `data-range`.
- Give a chart its numbers in a table and let it choose the colours. No more than five, and always in the same order.
- Before a form is sent, call `element.field.check()` on fields that must be filled in. It shows the error itself, and gives back `true` when all is well. Put `novalidate` on the `<form>`, or the browser shows its own message first.
- Make the whole component react to a press, not only its words or icon, on an area of at least 44px.
- Let everything that changes move there smoothly: colour, size, position, opening and closing.
- Write short, plain, friendly words in sentence case: "Leave your biryani behind?", not "Confirm cart abandonment".

## Don't

- Don't type a colour, px size, corner, shadow or time by hand. Take a token.
- Don't draw a second version of a component Sutra already has.
- Don't invent classes, attributes, tokens or icon names.
- Don't override Sutra's classes with your own CSS, and never use `!important` on them.
- Don't use blue or white for something chosen.
- Don't put a shadow on cards, buttons, chips or fields.
- Don't mix in other icon sets, emoji as icons, or icons you drew.
- Don't use colour as the only sign. Add a word or an icon.
- Don't use capitals for whole words.
- Don't remove the focus ring.
- Don't put a component flush against the edge of a box with `overflow: hidden`. Borders and focus rings are drawn up to 5px outside it and would be cut off. Give the box padding.

## Tokens: three levels

Every value has a name. There are three levels, and each one points at the one before:

| Level | Answers | Example | Use it |
|---|---|---|---|
| 1. Primitive | What is the value? | `--su-color-neutral-800`, `--su-number-8` | Almost never. Only when nothing at level 2 fits |
| 2. Semantic | What is it for? | `--su-color-surface-extra-bold`, `--su-space-8` | For pages and layouts, and as the source of level 3 |
| 3. Component | Which part of which component? | `--su-chip-fill-hover` | Inside that component only |

So `--su-chip-fill-hover` → `--su-color-surface-extra-bold` → `--su-color-neutral-800` → a colour. Change one level and everything after it follows.

- **Names** go from the component to the part, what it is, and its state: `--su-chip-fill-hover`. The words are fill, color, border, border-width, radius, padding-x, padding-y, gap, height and size.
- In `tokens.json` the same names have dots: `chip.fill.hover`.
- **Choosing a colour:** decide what it is for, then find that in the lists below. Never choose by how it looks. `surface-` is for fills, `text-` for words and icons, `border-` for lines.
- **Another brand colour:** after `sutra.css`, set these on `:root`. Check that the ink can be read on the colour, at least 4.5 to 1.

```css
:root {
  --su-color-brand-yellow: #5CD662; /* the brand colour */
  --su-color-brand-ink: #0D0E12;    /* words on it */
  --su-color-brand-hover: #89E18D;  /* under the mouse, a little lighter */
  --su-color-brand-pale: #A9E9AD;   /* where a slider starts, lighter still */
}
```

- **One component different:** set its own tokens where it is, such as `.checkout { --su-chip-radius: var(--su-corner-radius-12); }`. A token that others point at must be changed on `:root`, because CSS works out `var()` where it is written.

### Colours and what they are for

<!--colours-->
**`--su-color-text-…`**

- `default`: Main words and values
- `heading`: Titles
- `sub-heading`: The name above a field
- `body-1`: Second lines, menu items and chips
- `body-2`: Help text, times and quiet icons
- `muted`: Placeholders, old prices, steps not reached yet
- `subtle`: Suggestions waiting in the search field
- `on-surface`: On solid blue and red, and on pictures
- `on-surface-dark`: On solid green, yellow and grey
- `on-brand-primary`: On brand yellow
- `brand-primary`: Icons that are on, a code to copy, someone typing
- `error-light`: Words taken out in a diff
- `error-primary`: Something went wrong, or can’t be undone
- `warning-primary`: Look out: running late, nearly full
- `info-light`: A link inside text
- `info-primary`: Good to know
- `info-extrabold`: The read ticks on a chat bubble
- `success-light`: Words added in a diff
- `success-primary`: It worked, or you saved money
- `disabled-light`: The label and help of a disabled field
- `disabled-primary`: Words and icons inside something disabled

**`--su-color-surface-…`**

- `default`: Fields, panels, menus, lists and chips
- `subtle`: The outline button, and the caret of the OTP
- `light`: The outline and ghost button under the mouse
- `muted`: The knob of a switch under the mouse
- `medium`: The dots while someone is typing
- `semi-bold`: Small dots, and the knob of a switch that is off
- `bold`: A sheet’s grip, empty stars, small picture boxes
- `extra-bold`: Under the mouse. Also chat bubbles, rails and lines between rows
- `dark`: Cards and boxed empty states
- `extra-dark`: The page, under everything
- `brand-primary-extralight`: Where the slider’s fill starts
- `brand-primary-light`: Brand yellow under the mouse
- `brand-primary`: Chosen, on, or the one thing to press
- `brand-primary-extrabold`: Behind a quiet brand message
- `error-light`: Dots, and bars that failed
- `error-primary`: Loud problems and unread counts
- `error-bold`: The error button under the mouse
- `error-extrabold`: Behind a quiet error
- `warning-extralight`: The egg mark
- `warning-primary`: Loud warnings, and the away dot
- `warning-extrabold`: Behind a quiet warning
- `info-light`: Dots, and today in the calendar
- `info-primary`: Loud news
- `info-extrabold`: Behind quiet news
- `success-light`: Dots, and the discount tag
- `success-primary`: Done and paid. Finished progress
- `success-bold`: The middle of the success button
- `success-extrabold`: Behind quiet good news
- `disabled-extralight`: The knob of a disabled slider or switch
- `disabled-light`: Chosen, but can’t be changed
- `disabled-primary`: Anything that can’t be used

**`--su-color-border-…`**

- `default`: Panels, menus, lists, chips and the search field
- `medium`: Fields, checkboxes and switches under the mouse
- `semi-bold`: The primary button
- `bold`: Fields. Chips and cards under the mouse
- `dark`: Between the parts of one panel
- `extra-dark`: The gap between something chosen and its focus ring
- `focus-primary`: Reached with the keyboard, or being typed in
- `focus-bold`: The same, on brand yellow
- `brand-primary`: Chosen
- `brand-primary-bold`: Around a quiet brand message
- `error-primary`: A wrong answer, 2px wide
- `error-bold`: Around a quiet error
- `warning-bold`: Around a quiet warning
- `info-light`: Around a button or a calendar day reached with the keyboard
- `info-bold`: Around quiet news
- `success-primary`: The veg mark
- `success-bold`: Around quiet good news
- `disabled-primary`: Anything that can’t be used
<!--/colours-->

## Foundations

**Size.** A control is its padding plus one line of text.

| Token | Height | For |
|---|---|---|
| `--su-size-control-sm` | 29px | Small button, chip and icon button |
| `--su-size-control-md` | 37px | Buttons, every field, menu items, list rows |
| `--su-size-control-lg` | 45px | Large button, banner, toast |
| `--su-size-touch` | 44px | The smallest area to press. When the control is smaller, make the area larger with an invisible `::before` |

Icons: `--su-size-icon-16` in small controls, `--su-size-icon-20` in others, `--su-size-icon-24` in bars and sheets.

**Space.** Only 2, 4, 6, 8, 12, 16, 20, 24, 32, 40 and 48, as `--su-space-8`. For page sections also 64, 80, 96, 128, 160 and 256. In between label, field and help: 6. Sides of dialogs and sheets: 20.

**Corners.** The shorter side decides: up to 24px → `--su-corner-radius-4`, up to 40 → `-8`, up to 64 → `-12`, up to 80 → `-16`, larger → `-24`. Pills → `-full`.

- Something you can press inside a container: inner corner = outer corner − the padding between them, never less than 4. The Button (`.btn`) is the exception: it always keeps its own corner, 8 or 12 for the large one, wherever it is.
- Something that opens or grows keeps the corner it starts with.
- For smooth corners, write the plain corner first, then inside `@supports (corner-shape: superellipse(2))` write twice the corner with `corner-shape: superellipse(2.13)`. Twice the corner can't be more than half the height: a 29px control stops at 14.5px with `superellipse(1.975)`.

**Height above the page.** Higher is lighter.

| Level | Fill | Border | Shadow |
|---|---|---|---|
| Page | `--su-color-surface-extra-dark` | None | None |
| Card | `--su-color-surface-dark` | 1px `--su-color-border-dark` | None |
| Pop-up: menu, list, toast, tooltip | `--su-color-surface-default` | 1px `--su-color-border-default` | `--su-shadow` |

Dialogs and sheets darken the page behind them, so they have no shadow.

**Text.** Sizes come with their line height: `--su-font-component-c16-size` and `--su-font-component-c16-line-height`.

| Style | Size / line | For |
|---|---|---|
| `c12` | 12 / 16 | Tab bar, small badges |
| `c14` | 14 / 18 | Help, second lines, small controls |
| `c16` | 16 / 21 | Normal words |
| `c20` | 20 / 26 | Titles of dialogs and sheets, prices |
| `c28` | 28 / 36 | Large titles |
| `--su-font-code-m13-…` | 13 / 18 | Code |

Weights: `--su-font-component-weight` and `--su-font-component-weight-strong`.

**Layout.** Up to 620px: 4 columns, 20px outside. 621 to 860px: 8 columns, 20px. Wider: 12 columns, 48px. Always 24px between columns, `--su-gutter`. Content is at most `--su-content`, 1040px. Media queries can't read tokens, so write 620px and 860px there.

**Movement.** Each token already has a time and a curve: `transition: background var(--su-quick)`.

| Token | For |
|---|---|
| `--su-quick` | Colour, hover, borders |
| `--su-fade` | Coming into view and leaving |
| `--su-expand` | Folding open, growing |
| `--su-roll` | Numbers that change |
| `--su-slide` | Things that travel, such as tabs |
| `--su-enter`, `--su-exit` | Dialogs and sheets |
| `--su-shake` | Something is wrong, once |
| `--su-pulse`, `--su-spin`, `--su-shimmer` | Happening now, saving, loading. Add `infinite` |

Always respect `prefers-reduced-motion`.

## Icons

They are in `sutra.js`, which puts them on the page. Use one by its name:

```html
<svg aria-hidden="true"><use href="#icon-check"/></svg>
```

- They are lines. Give them their colour with `color`, never with `fill`.
- Outside a component, give the `<svg>` a width and height from `--su-size-icon-…`.
- A button with only an icon needs an `aria-label`.
- These are all of them. When one is missing, take it from Hugeicons, Stroke rounded, and nowhere else.

<!--icons-->
`add`, `archive`, `arrow_back`, `arrow_down`, `arrow_forward`, `attach`, `audio_wave`, `bank`, `bolt`, `bookmark`, `brain`, `broken_image`, `calendar`, `call`, `cash`, `chat`, `check_circle`, `check`, `chevron_left`, `chevron_right`, `close`, `cloud_off`, `content_copy`, `credit_card`, `delete`, `done_all`, `down`, `download`, `edit`, `error`, `expand_more`, `eye`, `favorite`, `file`, `flag`, `folder`, `food`, `globe`, `help`, `home`, `image`, `info`, `left`, `local_offer`, `local_shipping`, `location_on`, `lock`, `logout`, `menu`, `mic_off`, `mic`, `moon`, `more_horiz`, `my_location`, `notifications`, `pause`, `person`, `pin`, `play_arrow`, `receipt_long`, `remove`, `replay`, `restaurant`, `right`, `sad`, `schedule`, `search`, `send`, `settings`, `share`, `shopping_bag`, `smartphone`, `sparkles`, `star`, `stop`, `sun`, `takeout_dining`, `terminal`, `thumb_down`, `thumb_up`, `tune`, `two_wheeler`, `up`, `upload`, `wallet`, `warning`, `work`
<!--/icons-->

## The components

Read a component's part of `components.md` before you use it.

<!--components-->
**Actions**

- **Button** `.btn`: Starts an action. Use one primary button per screen, and a quieter type for everything else.
- **Chip** `.su-chips`: A small thing to press: a filter to choose, an extra to remove or a shortcut to use.
- **Quantity stepper** `.su-stepper`: Starts as an Add button. Press it to choose how many.
- **Bottom action bar** `.su-actions`: What to do next, always in reach of your thumb.
- **Swipe actions** `.su-list`: Swipe a row to archive, pin or delete it.
- **Pull to refresh** `.su-pull`: Pull a list down and it fetches what is new.

**Typing**

- **Text field** `.field`: Asks for words: a name, an address, a note. One line for short answers, many lines for longer ones.
- **Phone field** `.field`: Asks for a mobile number. The country code is already there, so people type only their ten digits.
- **OTP** `.otp`: Asks for the code sent to someone’s phone. Each digit gets its own box, and the next box is always ready.
- **Search field** `.field`: Finds things. While it waits, it suggests what to look for, one idea at a time.
- **File upload** `.field`: A place to drop files, with a row for each one.

**Choosing**

- **Select** `.field`: Opens a list to choose from. Use it when the answers are known and there are more than a few.
- **Date picker** `.field`: Opens a calendar to choose a day, or a first and last day. Use it for bookings, deliveries and stays.
- **Time slot** `.field`: Shows the times people can book, all at once. Use it after a date picker, for tables, deliveries and visits.
- **Checkbox** `.field`: Turns one thing on, or picks several from a short list. Every choice stays in view.
- **Radio** `.field`: Picks one from a short list, with every choice in view. For more than about six, use Select.
- **Switch** `.field`: Turns a setting on or off right away. If people have to press Save first, use a checkbox.
- **Segmented control** `.su-segments`: Two to five short choices side by side, with one always chosen.
- **Slider** `.field`: Pick a rough amount by dragging. For an exact number, use a text field.

**Labels**

- **Badge** `.su-badge`: A word or two about something, such as new or sold out. It can’t be pressed.
- **Counter** `.su-count-on`: How many, as a small number on something. To let people choose how many, use a quantity stepper.
- **Status** `.su-status`: How something is doing right now, in a word and a colour.
- **Live indicator** `.su-live`: Shows that something is happening this very moment.

**Messages**

- **Progress** `.su-progress`: How far along something is. Seven kinds, from a bar to an order tracker.
- **Skeleton** `.su-load`: Holds the place of something still loading, so the page doesn’t jump.
- **Alert** `.su-alert`: A message that stays on the page, next to what it is about.
- **Toast** `SutraToast()`: A short answer to something you just did. It comes, waits and leaves.
- **Banner** `.su-banner`: News for everyone, across the top of the page.

**Pictures**

- **Avatar** `.su-avatar`: A person, as a picture, their initials or an icon.
- **Thumbnail** `.su-thumb`: A small picture you can choose, play or remove.
- **Carousel** `.su-carousel`: Things side by side that you swipe through.
- **Image viewer** `.su-thumbs`: A picture over the whole screen, with zoom.

**Content**

- **Card** `.su-card`: One dish, place or order, with a picture, a few words and something to do.
- **List item** `.su-list`: A row with something in front, words, and something at the end. For settings, dishes and people.
- **Accordion** `.su-acc`: Questions that open to show their answer, so a long page stays short.
- **Rating** `.su-rate`: Give stars, or show how many something has.
- **Chart** `.su-chart`: Numbers as bars, a line or a donut.
- **Empty state** `.su-empty`: What people see when there is nothing: why, and what to do next.

**Food**

- **Veg marker** `.su-veg`: Veg, non-veg or has egg, at a glance. The square mark people know from Indian menus.
- **Price** `.su-price`: What it costs, and how good the deal is. Ten ways to show it.
- **Offer tag** `.su-offer`: Tells people about a deal. A tag, a ribbon, a strip or a coupon to copy.
- **Coupon card** `.su-coupon`: A discount to use, with its rules folded away.

**Paying and delivery**

- **Cart bar** `.su-cart`: What is in the cart, and the way to pay. It stays at the bottom while people shop.
- **Bill summary** `.su-bill`: What the food costs, what is added, what comes off and what is left to pay.
- **Payment method** `.field`: How people want to pay. One choice, and only the questions it needs.
- **Address picker** `.su-address`: Where the food should go.
- **Order tracker** `.su-order`: Where the food is, when it comes and who brings it.
- **Chat** `.su-chat`: Talk to the rider, the kitchen or us. Mostly about the cat.

**Finding the way**

- **Tabs** `.su-tabset`: Parts of one page that take turns.
- **Tab bar** `.su-tabs`: The main places in an app, at the bottom of the screen. Three to five of them.
- **App bar** `.su-appbar`: The top of a screen: where you are, the way back and one or two actions.
- **Breadcrumbs** `.su-crumbs`: The way back up, one step at a time.
- **Pagination** `.su-pages`: Moves through a long list, one page at a time.
- **Side navigation** `.su-side`: The places in a bigger app, down the side. On phones it opens as a drawer.

**On top of the page**

- **Dialog** `.btn`: Stops everything to ask one question. Use it when the answer matters.
- **Bottom sheet** `.btn`: Slides up from the bottom with more to choose or read.
- **Side sheet** `.btn`: Slides in from the side, for a cart, news or filters.
- **Action sheet** `.btn`: A short list of things to do with something, on a phone.
- **Menu** `.btn`: A short list of things to do that opens beside a button.
- **Tooltip** `.btn`: A few extra words when you point at something.

**AI input**

- **Prompt input** `.su-ai`: Ask the AI for anything, and bring your own files.
- **Model selector** `.su-model`: Pick who answers: the quick one or the clever one.
- **Suggestions** `.su-ideas`: For when the page is empty and so is your stomach.
- **Voice input** `.su-ai`: Say it with your mouth full. It understands.
- **Ghost text** `.field`: It finishes your sentences, like an old couple.
- **Selection toolbar** `.su-ai`: Select some words and make them behave.
- **Queue** `.su-queue`: Keep asking. It will get to you.

**AI activity**

- **Reasoning** `.su-reasoning`: What it’s thinking, out loud.
- **Chain of thought** `.su-ai`: Every step it takes, and what it found there.
- **Plan** `.su-ai`: What it wants to do, before it does it.
- **Tasks** `.su-ai`: A to-do list that does itself.
- **Tool** `.su-ai`: One tool it used, and what came out.
- **Subagents** `.su-ai`: Many cooks. This time it helps.
- **Confirmation** `.su-ai`: It asks before it touches your money.
- **Image generation** `.su-picture`: Watch it paint your dinner.

**AI output**

- **Message** `.su-answer`: What it says, and what you can do about it.
- **Inline citation** `.su-sources`: Says who? Says them.
- **Sources** `.su-sources`: Everyone it asked before it answered.
- **Confidence score** `.su-sure`: How sure it is. Sometimes it’s just hungry.
- **Response comparison** `.su-compare`: Two answers walk into a kitchen.
- **Diff** `.su-ai`: What it changed, and whether you like it.
- **Checkpoint** `.su-checkpoint`: Go back to before the onions.

**AI coding**

- **File tree** `.su-ai`: Where it keeps the recipes.
- **Terminal** `.su-ai`: What it types when it thinks nobody is looking.
- **Stack trace** `.su-ai`: Who dropped the plate.
- **Test runner** `.su-ai`: Is the rice hot? Prove it.

**AI memory**

- **Memory** `.su-ai`: What it knows about you. Awkward.
- **Context** `.su-ai`: How much still fits in its head.
<!--/components-->

## Components and JavaScript

- Components start by themselves, also when they are added to the page later. Don't start them by hand.
- Events are CustomEvents named `component:what`. What happened is in `event.detail`:

```js
document.querySelector('#city').addEventListener('select:change', e => save(e.detail.value));
```

- Functions start with `Sutra` and are on `window`, such as `SutraToast('Added to cart')` and `SutraOpen(dialog)`. `components.md` says which component has which.
- **In React and other frameworks:** write the same HTML in your component. Add events with `addEventListener` on a ref, inside an effect, and take them away when it leaves. A Sutra component changes its own HTML, such as `aria-expanded`, so let it keep its own state, and give it a new `key` when it must start again. Functions on `window` exist only in the browser, not on the server.

## Build a component

For something Sutra doesn't have, or when you build Sutra's components in another technology. Every single one goes through all of these steps.

1. **Check** that it isn't in the list, also under another name. Use the name the industry uses.
2. **Look at the closest component** in `components.md` and `sutra.css`, and do what it does.
3. **Write down its parts** (container, icon, words, end) **and its states**: normal, hover, focus, pressed or chosen, disabled, error, loading and empty. Leave out only what can't happen.
4. **Give it tokens** at level 3, each pointing at level 2. A component of your own gets your own prefix, such as `app-`, so it never collides with Sutra.
5. **Write the HTML** with real elements: `button`, `a`, `input`, `label`, `dialog`. States are attributes, such as `aria-expanded`, `disabled` or `data-state`, not classes.
6. **Write the CSS** with only its own tokens. A transition on everything that changes.
7. **Write JavaScript** only for what HTML and CSS can't do. Send events, and let the page decide.
8. **Test it**, with the list below.

When you build one of Sutra's own components in another technology, keep its HTML, attributes, events and token names the same.

### An example from start to finish

A seat picker, because Sutra has none. It is a group of radio buttons, so the browser does the choosing, the arrow keys and the form.

```html
<fieldset class="app-seats">
  <legend>Where do you want to sit?</legend>
  <div class="app-seats-list">
    <label class="app-seat"><input type="radio" name="seat" value="1" checked><span>1</span></label>
    <label class="app-seat"><input type="radio" name="seat" value="2"><span>2</span></label>
    <label class="app-seat"><input type="radio" name="seat" value="3" disabled><span>3</span></label>
  </div>
</fieldset>
```

```css
/* Level 3 points at level 2. No value is typed in. */
:root {
  --app-seat-size: var(--su-size-touch);
  --app-seat-gap: var(--su-space-8);
  --app-seat-radius: var(--su-corner-radius-12);
  --app-seat-fill-default: var(--su-color-surface-default);
  --app-seat-fill-hover: var(--su-color-surface-extra-bold);
  --app-seat-fill-chosen: var(--su-color-surface-brand-primary);
  --app-seat-fill-disabled: var(--su-color-surface-disabled-primary);
  --app-seat-color-default: var(--su-color-text-default);
  --app-seat-color-chosen: var(--su-color-text-on-brand-primary);
  --app-seat-color-disabled: var(--su-color-text-disabled-primary);
  --app-seat-border-default: var(--su-color-border-default);
  --app-seat-border-hover: var(--su-color-border-bold);
  --app-seat-border-chosen: var(--su-color-border-brand-primary);
  --app-seat-border-disabled: var(--su-color-border-disabled-primary);
  --app-seat-focus-color: var(--su-color-border-focus-primary);
}
.app-seats { margin: 0; padding: 0; border: 0; }
.app-seats legend { padding: 0; margin-bottom: var(--app-seat-gap); color: var(--su-color-text-sub-heading); }
.app-seats-list { display: flex; flex-wrap: wrap; gap: var(--app-seat-gap); }
.app-seat {
  position: relative; box-sizing: border-box; display: grid; place-items: center;
  width: var(--app-seat-size); height: var(--app-seat-size);
  border: var(--su-border-size-1) solid var(--app-seat-border-default); border-radius: var(--app-seat-radius);
  background: var(--app-seat-fill-default); color: var(--app-seat-color-default); cursor: pointer;
  transition: background var(--su-quick), color var(--su-quick), border-color var(--su-quick);
}
/* The real radio button covers the whole seat, so all of it can be pressed. */
.app-seat input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.app-seat:hover { background: var(--app-seat-fill-hover); border-color: var(--app-seat-border-hover); }
.app-seat:has(:checked) { background: var(--app-seat-fill-chosen); color: var(--app-seat-color-chosen); border-color: var(--app-seat-border-chosen); }
.app-seat:has(:focus-visible) { outline: var(--su-border-size-2) solid var(--app-seat-focus-color); outline-offset: var(--su-space-2); }
.app-seat:has(:disabled) { background: var(--app-seat-fill-disabled); color: var(--app-seat-color-disabled); border-color: var(--app-seat-border-disabled); cursor: not-allowed; }
@supports (corner-shape: superellipse(2)) { .app-seat { border-radius: calc(var(--app-seat-radius) * 2); corner-shape: superellipse(2.13); } }
@media (prefers-reduced-motion: reduce) { .app-seat { transition: none; } }
```

## Test every component

Test each one by itself, in a real browser when you have one, before you say it is done. Test the ones you only put on a page too.

- [ ] **States:** every state and option from step 3, and every way from one to the next. Nothing jumps.
- [ ] **Mouse and touch:** a press anywhere on it works, also a slow one. The area is at least 44px.
- [ ] **Keyboard:** Tab reaches it, the focus can be seen, Enter and Space press it, arrow keys move inside groups, Escape closes.
- [ ] **Screen reader:** it has a name, a role and a state. Errors are read out.
- [ ] **Words:** very long, very short and none. Nothing is cut off or overlaps.
- [ ] **Widths:** 320, 390, 900 and 1440px. The page never scrolls sideways.
- [ ] **Twice:** two on one page work apart from each other. One that is added later works too.
- [ ] **Reduced motion:** it still works without movement.
- [ ] **Tokens:** no typed-in colour, px, corner or time. Every `var(--su-…)` exists in `tokens.css`: a wrong name fails without a message.
- [ ] **Icons:** every `#icon-…` is in the list above.
- [ ] **Console:** no errors.

Then say what you built, what you tested and what you couldn't test. Never say something works when you haven't tried it.
