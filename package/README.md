# Sutra

A simple design system for any website or app: tokens and 81 components in plain HTML, CSS and JavaScript. It works in any project, with or without a framework.

## Use it

```js
import 'sutra-design-system/sutra.css';
import 'sutra-design-system';
```

Without npm, download the files, put the `sutra` folder in your project and add two lines to your page:

```html
<link rel="stylesheet" href="sutra/sutra.css">
<script src="sutra/sutra.js" defer></script>
```

Then write a component's HTML:

```html
<button type="button" class="btn" data-type="primary" data-size="md">Pay ₹200</button>
```

Sutra is dark only for now, so give your page a dark background: `background: var(--su-color-surface-extra-dark)`.

Icons come with it: `<svg aria-hidden="true"><use href="#icon-check"/></svg>`. Components that you add later start by themselves.

## For your AI

`CLAUDE.md` teaches an AI the rules, and `components.md` has the HTML of every component. Add this line to the `CLAUDE.md` in the main folder of your project:

```
@node_modules/sutra-design-system/CLAUDE.md
```

If you downloaded the files, write `@sutra/CLAUDE.md`. Other tools read `AGENTS.md`: tell them there to read and follow this file.

## Only the tokens

`tokens.css` has every colour, size, space, corner and font without the components, and `tokens.json` has the same for tools. Shadow, layout and movement are only in the css.

## Your own colour

```css
:root {
  --su-color-brand-yellow: #5CD662;
  --su-color-brand-ink: #0D0E12;
}
```

## Thanks

- Icons: [Hugeicons](https://hugeicons.com/icons/stroke-rounded), the free Stroke rounded set, MIT licence.
- Font: Istok Web, SIL Open Font License. The licence is in `dist/fonts/LICENSES.txt`.

## Licence

MIT. See `LICENSE`.
