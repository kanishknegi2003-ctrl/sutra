# Sutra

A simple design system for any website or app: tokens and 81 components in plain HTML, CSS and JavaScript. No build step, no framework needed.

**[See it live](https://usesutra.vercel.app)** · [Get started](https://usesutra.vercel.app/getting-started.html) · [Components](https://usesutra.vercel.app/components.html) · [Storybook](https://usesutra.vercel.app/storybook/)

## Use it

With npm:

```bash
npm install usesutra
```

```js
import 'usesutra/sutra.css';
import 'usesutra';
```

New to code? [Download sutra.zip](https://usesutra.vercel.app/package/sutra.zip), open it and double-click `start-here.html`. That's a page you can change right away.

In your own page, without npm:

1. [Download sutra.zip](https://usesutra.vercel.app/package/sutra.zip) and put the `sutra` folder in your project.
2. Add two lines to your page:

```html
<link rel="stylesheet" href="sutra/sutra.css">
<script src="sutra/sutra.js" defer></script>
```

3. Write a component's HTML:

```html
<button type="button" class="btn" data-type="primary" data-size="md">Pay ₹200</button>
```

Sutra is dark only for now, so give your page a dark background: `background: var(--su-color-surface-extra-dark)`.

## Build with your AI

`package/CLAUDE.md` teaches an AI the rules, and `package/components.md` has the HTML of every component. [How to use them](https://usesutra.vercel.app/getting-started/ai.html).

## Work on Sutra

The website has no build step. Serve this folder with any web server, or open `index.html`:

```bash
python3 -m http.server 8010
```

Storybook has its own packages:

```bash
cd storybook
npm install
npm run storybook
```

`CLAUDE.md` says where everything is and which rules Sutra follows, and `FOUNDATIONS.md` has the design rules.

## Licence

[MIT](LICENSE), by Kanishk Negi.

- Icons: [Hugeicons](https://hugeicons.com/icons/stroke-rounded), the free Stroke rounded set, MIT licence.
- Fonts: Istok Web, Space Grotesk and Yatra One, SIL Open Font License. Their licences are in `assets/fonts/LICENSES.txt`.
