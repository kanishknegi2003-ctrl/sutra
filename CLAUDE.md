# SUTRA

SUTRA is a design system and the website that shows it. Plain HTML, CSS and JavaScript: no build step, no packages (only `storybook/` has them, and the website never needs it). Every page must also work opened straight from the folder (`file://`).

These rules are what we have agreed so far. Follow them for every new or changed component. When something isn't covered, copy how the closest existing component does it.

## Where things are

| Path | What it is |
|---|---|
| `index.html`, `styles.css`, `script.js` | Home page, and the styles every page shares |
| `foundations.html`, `foundations/`, `foundations.css`, `foundations.js` | The Foundations pages. Their numbers are in `foundations.js` |
| `FOUNDATIONS.md` | The rules: sizing, radius, elevation, spacing, layout, colours, typography, motion |
| `getting-started.html`, `getting-started/` | The Getting started pages: start here, install, first screen, tokens, icons and teach your AI. `page.css` and `page.js` are only for them. An example there is drawn from the code beside it with the real package, so what people see is what they copy |
| `components.html`, `components.css`, `components.js` | The Components overview: a card for every component, in the groups of the left menu, and a search |
| `tokens.html`, `tokens/` | The Tokens page, and the token files people copy: `primitive`, `semantic` and `component`, each as css and json. `tools/tokens.py` makes the files and the rows of the pages. `page.css` and `page.js` are only for the page |
| `components/tokens.css` | What the three token files don't have: page sections, the shadow, layout, movement and nested corners. Loaded after them and before every component |
| `components/shared.css`, `shared.js` | What the small components share: tones, close button, folding, rolling numbers |
| `components/NAME.css`, `NAME.js` | The component itself |
| `components/NAME.html`, `NAME-docs.js` | Its page on the website |
| `components/docs.css`, `docs-kit.js`, `demo.css` | Only for the website around the components |
| `assets/icons/` | The icons, one file each |
| `assets/logo.svg`, `assets/favicon.png` | The logo, and the square tab icon: the whole logo with slightly thicker lines, so it stays visible at 16px |
| `intro/` | The old intro that wove the first logo. Not on the website for now |
| `package/` | What other people install: `dist/sutra.css`, `dist/sutra.js` and the font, made by `tools/package.py`. `package.json`, `README.md` and the words of `CLAUDE.md` are written by hand; `components.md` is made. `start-here.html` is only in the zip: the page a beginner opens first, which the Install page shows. The master files `dist/tokens.css`, `dist/tokens.json` and `sutra.zip` are what the buttons on the Tokens pages download |
| `storybook/` | The Storybook, with its own packages. `guide.mjs` writes what an AI reads. `make.mjs` writes `stories/` from the component pages. `kit.js` turns a page's description into stories |
| `404.html`, `vercel.json`, `tools/site.mjs` | Going live: a push to `main` on GitHub updates the website by itself. Vercel runs `site.mjs`, which puts the website and Storybook (at `/storybook`) in `site-build/`. A new top folder must be added to its list. `assets/share.png` is what people see when they share a link |
| `tools/` | `stamp.py`, `check-foundations.py`, `tokens.py`, `icons.py` and `package.py`, see below |

`field.css` holds the look of all fields: text, phone, search, select, date picker, slider, checkbox, radio and switch build on it. Dialog, the sheets and the image viewer share `overlay.css` and `overlay.js`. The filters in the bottom and side sheet are in `filter.css` and `filter.js`. File upload builds on `field.css` too. The date picker's range is two halves, such as Check in and Check out (`.su-date-half`); a range in one box (`data-range` with `.field-pick`, from 1.2.0) still works. The carousel's dots and the line under an uploading file are in `progress.css`. Swipe actions and pull to refresh hold list items. Menu and tooltip share `float.js`. Bill summary and accordion fold with `data-fold` in `shared.css` and `shared.js`. Card and list item hold other components, so their pages load those files too. So do order tracker, chat, payment method, address picker and bottom action bar. The AI components share `ai.css` (the container, the shining words, the marks for waiting, running, done and failed) and `ai.js` (writing word by word). Voice input is a part of the prompt input: its row takes the place of the foot. It has two buttons, one that writes down what you say and one to talk with the AI. Everything under AI activity, and the queue, has no fill, border or padding (`data-plain` on `.su-ai`), 14px words and 29px rows. Inline citation and Sources share `sources.css`. The rows people choose from in payment method and address picker are `.su-pick`, in `radio.css`.

## After every change

1. `python3 tools/check-foundations.py` must say that everything follows the foundations.
2. `python3 tools/stamp.py` after any css or js change, so browsers don't show the old file.
3. `python3 tools/tokens.py` when a colour, a px value, a font or `tools/components.txt` changed, so the Tokens page has it too. Never type in its files by hand.
4. `python3 tools/package.py` after any change to a component, its tokens or the icons.
5. Look at the page in dark mode (keep the light styles working, they return later), and at 1440, 900, 390 and 320px wide.

Port 8000 on this computer belongs to another project. Use another port, such as 8010.

## Foundations

Sizing, radius, elevation, spacing, layout, colours, typography and motion are in FOUNDATIONS.md. Read it before building or changing anything, and always use its tokens:

@FOUNDATIONS.md

When a foundation changes, change the numbers in `foundations.js` and `FOUNDATIONS.md` together, and in `components/tokens.css` for the shadow, layout and movement. Then run `tools/tokens.py`.

## Tokens

- Three layers: primitive (raw values), semantic (what a value is for), component (one part of one component). All three are built.
- A semantic token points at a primitive, never at a value. No use, no token: the Colours page also lists the names that wait for light mode, the Tokens page doesn't.
- A component token points at a semantic one. The few without a semantic colour, such as the middle step of a button, are in `ALONE` in `tools/tokens.py`; don't add to them without telling the user.
- Component tokens are listed in `tools/components.txt`, one block for each component. When a component changes, or a new one is added, change its block too. A size that only one component has, such as an 80px avatar, gets no token.
- Their names go from the component to the part, what it is and its state: `chip.fill.hover`, `button.primary.fill.from`. The words are fill, color, border, border-width, radius, padding-x, padding-y, gap, height and size.
- Names have dots: `color.red.50`, `number.8`, `font.weight.bold`. In CSS they are `--su-color-red-50`. Minus and the decimal point are words: -0.5 is `number.minus-point-5`.
- Only values that we use become a primitive. A number must be in the foundations or shared by at least three components. The minus ones are only -0.25, -0.5, -1, -2 and -5.
- The components read these tokens: their own first, then a semantic one, and a primitive one only when nothing else fits. Every component token must be used by its component. `check-foundations.py` says which ones aren't.
- Every page loads `tokens/primitive.css`, `semantic.css`, `component.css` and then `components/tokens.css`, before the components.
- Files that several components share, such as `field.css`, `ai.css`, `overlay.css` and `radio.css`, read short names like `--f-fill`, `--ai-pad`, `--panel-r` and `--pick-fill`. Each component gives them its own tokens, at the end of that file or of its own.
- A corner that follows the size, such as a tooltip's, has no token. `--r-max` is the most it can be.
- `var()` is worked out where a token is written, on `:root`. To recolour one part of a page, set the component tokens there, as `.kit` in `styles.css` does.

## Icons

All icons in components come from Hugeicons, the free "Stroke rounded" set: https://hugeicons.com/icons/stroke-rounded. Don't draw your own or mix in another set.

- To add or swap one, change the list in `tools/icons.py` and run `python3 tools/icons.py`. It downloads the icon and puts it into every component page.
- They are lines, not filled shapes, so give an icon its colour with `color`, never with `fill`.
- One exception: the rating's star is the same Hugeicons star filled in, because a line can't show 4.6. Its shape is in `rating.css`.
- Sizes are in the Sizing part of the foundations.
- The checkbox's tick draws itself, so it stays its own drawing. The arrows of the website itself come from the Figma file.

## The website uses its own components

- Whenever the website needs a control, use the component we show: Select, Segmented control, Slider, Switch, Text field, Button. Never draw a second version of one.
- This is also for whole parts of a page, such as folding rows (Accordion) and small numbers (Counter). Look through the component list before building anything.
- When there is no component for something, don't make one just for that page. Tell the user, build it in the component library first, then use it.
- In "Try it" panels `docs-kit.js` makes them. `choose()` in `foundations.js` makes a Select and `segment()` a Segmented control.
- `docs.css` may place them, but not change how they look.
- The top bar, the left menu, the cards, the code box and the frosted "Copied" message belong to the website and have no component.

## Going from page to page

- The **top bar** (`.top`, `#090F16` written as HSL, in both themes) is the main navigation: Getting started, Foundations, Tokens, Components, with GitHub and Storybook on the right. The **left bar** holds only the pages inside the open part. Its background is `#332D24` written as HSL, the website's own colour, in both themes. A page without any, such as Home, has `data-empty` on `.side`, and the bar slides away. The website is dark only for now: the theme button in the top bar only opens a popup that says light mode is still to come: a dark room with a torch. It is our Dialog; only the picture (`.torch` in `styles.css`) is its own. It is in `script.js`, which also says how to switch light mode on. So every page loads `shared`, `button` and `overlay`. On phones both are in the Menu button.
- The top bar and the left menu are never loaded again. `script.js` fetches the next page, swaps `<main>` and the styles, runs that page's scripts from the start, and lets the dot travel to the open link. A link in the left menu is only words: lighter under the mouse, and brand yellow with a dot when it is open.
- So a page's scripts must work when they run a second time: wrap them in a function, and add listeners to `document`, `window` or inside `<main>`. What they add to the page's `<body>` is removed when the page leaves.
- The menu keeps its scroll position. It only scrolls by itself when the new link is out of view.
- Opened from the folder (`file://`) a page can't be fetched, so links load the page the normal way. The menu keeps its position there too.

## Behaviour

- The whole component can be pressed, never just its text or icon.
- It works with a keyboard and a screen reader: real buttons and inputs, visible focus, Escape closes.
- A press on a dialog, sheet, menu or tooltip in the playground opens it for real. Dialogs and sheets cover the whole website.

## Component pages

- **Try it:** controls on the left, live preview on the dotted panel on the right, code to copy below. On phones the preview comes first.
- Controls in this order: dropdowns for type and state (with coloured dots), segments and switches, then text inputs. Example text in an input is a placeholder.
- Below that: every state, ways to use it, what it is made of (sizes, padding, colours, corners). These examples can't be pressed (`inert`).
- The numbers written on the page must match the CSS. Change both.
- A box with `overflow:hidden` cuts off borders and focus rings, which are drawn up to 5px outside a component. Give such a box room: the same padding and negative margin, as `.way` in `getting-started/page.css` does. The picture at the top of a page and on its card shows the component whole and in the middle, also a sheet that belongs at the edge of a screen. Make a big one smaller.
- Every page has “What it is made of”: size, padding, gaps, corners and text first, then every colour, hover, chosen, focus, error and disabled, and motion last. Colours there have their semantic name and hex, such as `surface-default #1D242B`. Only a colour without a semantic name, such as the middle steps of a button, keeps its base name.
- **Reset** sits on the line of "Try it", at the right end of the controls (`#reset`). It puts every control and the preview back. `docs-kit.js` does it for its pages, `foundations.js` for the others. If a page's preview keeps something of its own, check that Reset clears it.
- The top bar and the left menu are written in every page. A new component needs a link in all of them, and in the previous and next links.
- It also needs a card in its group on `components.html`: a copy of the picture at the top of its page, without ids, its name, its description, and in `data-words` other names people may search for. When one of these changes on its page, change the card too. The page also loads the component's css.
- Page ids such as `side`, `code` and `live` are taken. Don't use them for controls.

## The package

- One css and one js file hold everything. The icons are inside the js, which puts them on the page.
- A component may only count on the token files, `components/tokens.css`, `shared.css` and what its page loads, never on `styles.css`, `docs.css` or `foundations.css`. The browser's own look of buttons, titles and links is taken away at the end of `components/tokens.css`, only for Sutra's components.
- Components that are added later, such as by React, are started by `components/start.js`. It is only in the package. A new component whose js must start each element needs a line there.
- Sutra is on npm as `usesutra`, because `sutra` is taken. A new version: raise the number in `package/package.json`, add it to `CHANGELOG.md`, run the tools (`stamp.py` puts the number in every footer), then `npm publish` in `package/`. The user confirms it in the browser. A published version can never be changed.
- Say that the icons come from Hugeicons, with the link, wherever Sutra is shown: it is in every footer, the README, Storybook and the first line of both files.

## The guide for other people's AI

- `package/CLAUDE.md` teaches an AI to build with Sutra. It isn't this file: this one is for building Sutra itself, and never goes out. When a rule here or in FOUNDATIONS.md changes for the people who use Sutra, change it there too.
- `package/components.md` has the real HTML, options, events and functions of every component. `storybook/guide.mjs` makes it from the component pages, and also the lists of components, colours and icons in `package/CLAUDE.md`. `tools/package.py` runs it and puts `CLAUDE.md` on the Teach your AI page, so never change those by hand.
- It reads the notes at the top of a component's css and js files. Write its attributes, events and functions there.

## Storybook

- `cd storybook`, `npm install` the first time, then `npm run storybook`: http://localhost:6006. `npm run build` puts a finished copy in `storybook/site/`.
- Nothing is written twice. The controls, HTML and examples come from the `NAME-docs.js` of each component, the groups, names and descriptions from `components.html`. Both commands write `stories/` anew, so never change those files by hand.
- A new component gets its stories by itself when its page uses `SutraPage`. A page written by hand, such as Select, calls `window.SutraStory` with the same description and stops there.
- What a docs file does besides that must also work without the page around it: use `?.` for a control or `.hero-btn` that may not be there.
- `npm run storybook` must run again after a new component. Other changes show at once.

## Names in CSS

- Give a component and a rule the name the industry uses, such as Nested corner radius or Chain of thought, not a home-made one.
- New classes and tokens start with `su-`. Older ones (`field`, `btn`, `otp`, `flip`, `tick`) stay as they are.
- States use attributes, such as `data-open` or `aria-current`, not short class names like `held`: the website's own styles can have the same name and break the component.

## Words

- Fun, playful and about food, delivery and money, like a real app: "Leave your biryani behind?", "Your bank is watching".
- Plain and short. Sentence case. No capitals for whole words.

## Don't touch

These were made by hand and are the source for the designs: `Button.svg/png`, `Frame 2.svg/png`, `opt.svg/png`, the logo PNGs, `A2 · Home with light beams-html/` and `Foundations 1 · Specimens-html/`.
