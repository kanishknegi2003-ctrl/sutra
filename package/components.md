# Sutra: every component

The real HTML of all 88 components, their options, events and functions. The rules are in CLAUDE.md, next to this file. Don't read all of this at once: search for `## Name` and read that part.

- Copy the HTML as it is and change the words, ids, names and values. Every `id`, and what points at it (`for`, `aria-*`, `data-opens`, `popovertarget`), must be yours and unique on the page.
- "Options" says what to add to that HTML. "without" means: leave it out.
- File names in the notes, such as shared.css or overlay.js, are parts of sutra.css and sutra.js. They are all there already.
- An event is a CustomEvent on the component. What is in { } is in `event.detail`.
- "Tokens" is how the names of its own tokens start. Find them all in tokens.css.
- Made by a script from the components themselves, so don't change it by hand.

# Actions

## Button

Starts an action. Use one primary button per screen, and a quieter type for everything else. Also called: cta press tap submit.

Button. Corners follow the radius rule: 8px up to 40px tall, 12px above. <button class="btn" data-type="primary" data-size="md">Pay ₹200</button>
data-type: primary, secondary, outline, ghost, error, success   data-size: sm, md, lg
data-motion="slide-arrow": under the mouse the first icon slides away, the words take its place and an arrow slides in after them. Write three parts, in this order: an icon, the words in a span with the class "lab", and the arrow_forward icon. The button keeps its width. For buttons that lead somewhere, one on a screen.
data-press="bounce": while it is pressed the button grows a little, goes too far and settles, and bounces back when you let go. Without it the button gets a little smaller. It also works together with slide-arrow. Pressed: the button turns darker, whatever its type. shared.js keeps it pressed for a moment after a very quick tap or the Enter key, with data-pressed, so it can be seen.

Options:

- Type: secondary: `data-type="secondary"`; outline: `data-type="outline"`; ghost: `data-type="ghost"`; error: `data-type="error"`; success: `data-type="success"`; disabled: `disabled`
- Size: sm: `data-size="sm"`; lg: `data-size="lg"`
- Press: bouncy: `data-press="bounce"`
- Left icon: on: with the `<svg>` icon
- Right icon: on: with the `<svg>` icon
- Slide arrow: on: `data-motion="slide-arrow"` `class="lab"`

```html
<button type="button" class="btn" data-type="primary" data-size="md">
  Pay ₹200
</button>
```

Tokens: `--su-button-…`

## Chip

A small thing to press: a filter to choose, an extra to remove or a shortcut to use. Also called: filter tag pill choice.

Chip.  A choice is a label with a checkbox inside. One that can be removed, or that does something, is a button.
Chip behaviour. Choosing works without this file. It removes a chip with data-remove when it is pressed, and moves the focus to the next one. Event: "chip:remove" with { value }. Call preventDefault() to keep the chip.

Options:

- State: chosen: `checked`; disabled: `disabled`
- Type: remove: see below; action: see below
- Size: small: `data-size="small"`
- Icons: on: with the `<svg>` icon
- Counts: on: other words or numbers

```html
<div class="su-chips" role="group" aria-label="Filters">
  <label class="su-chip">
    <input type="checkbox" name="example" value="Pure veg">
    <svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Pure veg</span>
  </label>
  <label class="su-chip">
    <input type="checkbox" name="example" value="Under 30 min">
    <svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Under 30 min</span>
  </label>
  <label class="su-chip">
    <input type="checkbox" name="example" value="Extra spicy">
    <svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Extra spicy</span>
  </label>
  <label class="su-chip">
    <input type="checkbox" name="example" value="Offers">
    <svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Offers</span>
  </label>
</div>
```

Type: remove:

```html
<div class="su-chips" role="group" aria-label="Your extras">
  <button type="button" class="su-chip" data-remove="Paneer" aria-label="Remove Paneer"><span>Paneer</span><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
  <button type="button" class="su-chip" data-remove="Extra cheese" aria-label="Remove Extra cheese"><span>Extra cheese</span><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
  <button type="button" class="su-chip" data-remove="No onions" aria-label="Remove No onions"><span>No onions</span><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
</div>
```

Type: action:

```html
<div class="su-chips" role="group" aria-label="Shortcuts">
  <button type="button" class="su-chip"><span>Track order</span></button>
  <button type="button" class="su-chip"><span>Reorder</span></button>
  <button type="button" class="su-chip"><span>Get help</span></button>
</div>
```

Tokens: `--su-chip-…`

## Quantity stepper

Starts as an Add button. Press it to choose how many. Also called: counter amount number plus minus add.

Quantity stepper.  Minus, a number and plus. It starts at zero as one Add button, .su-stepper-add. Leave that out where there is always at least one, such as in a cart.
Quantity stepper behaviour.  It works for steppers added later too. The buttons have data-by. data-min and data-max on the .su-stepper set the limits. It keeps a hidden input up to date. SutraStepper(element, 3) sets it from code. Event: "stepper:change" with { value }.

Options:

- State: disabled: `data-disabled`
- Size: small: `data-size="small"`
- Add button at zero: off: `data-value="1"` `data-min="1"`

```html
<div class="su-stepper" role="group" aria-label="Butter naan" data-value="0" data-min="0" data-max="10">
  <button type="button" data-by="-1" aria-label="One less"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button>
  <output aria-live="polite">0</output>
  <button type="button" data-by="1" aria-label="One more"><svg aria-hidden="true"><use href="#icon-add"/></svg></button>
  <input type="hidden" name="example" value="0">
  <button type="button" class="su-stepper-add" data-by="1"><svg aria-hidden="true"><use href="#icon-add"/></svg>Add</button>
</div>
```

Tokens: `--su-stepper-…`

## Bottom action bar

What to do next, always in reach of your thumb. Also called: footer cta sticky bottom.

Bottom action bar.  What to do next, always in reach at the bottom of the screen. It touches three edges of the screen, so it has no round corners. The main button is on the right and takes the room that is left.
data-hides lets it slide away while people scroll down; action-bar.js brings it back when they scroll up.
Bottom action bar behaviour, only for bars with data-hides. Scrolling down hides the bar, and scrolling up or reaching the end brings it back. It stays when something in it has the keyboard focus.

Options:

- Type: one: see below; two: see below; icons: see below
- State: loading: `aria-busy="true"` `class="su-spin"`; disabled: `disabled`
- Line above: on: `class="su-actions-note"` `data-tone="success"`
- Hide on scroll: on: `data-hides`

```html
<div class="su-actions" role="group" aria-label="What next">
  <div class="su-actions-row"><span class="su-actions-sum"><small>To pay</small><b>₹540</b></span><button type="button" class="btn" data-type="secondary" data-size="lg" data-main><span class="lab">Pay now</span></button></div>
</div>
```

Type: one:

```html
<div class="su-actions" role="group" aria-label="What next">
  <div class="su-actions-row"><button type="button" class="btn" data-type="secondary" data-size="lg" data-main><span class="lab">Place order</span></button></div>
</div>
```

Type: two:

```html
<div class="su-actions" role="group" aria-label="What next">
  <div class="su-actions-row"><button type="button" class="btn" data-type="primary" data-size="lg"><span class="lab">Add more</span></button><button type="button" class="btn" data-type="secondary" data-size="lg" data-main><span class="lab">Place order</span></button></div>
</div>
```

Type: icons:

```html
<div class="su-actions" role="group" aria-label="What next">
  <div class="su-actions-row"><button type="button" class="btn" data-type="primary" data-size="lg" data-icon aria-label="Save"><svg aria-hidden="true"><use href="#icon-bookmark"/></svg></button><button type="button" class="btn" data-type="primary" data-size="lg" data-icon aria-label="Share"><svg aria-hidden="true"><use href="#icon-share"/></svg></button><button type="button" class="btn" data-type="secondary" data-size="lg" data-main><span class="lab">Add to cart</span></button></div>
</div>
```

Tokens: `--su-action-bar-…`

## Swipe actions

Swipe a row to archive, pin or delete it. Also called: swipe row delete archive gesture list mail.

Swipe actions.  Swipe a row to the side and what you can do with it appears: archive, pin, delete. The .su-swipe holds the .su-swipe-row, which moves, and after it, so Tab gets there next, a .su-swipe-acts for the left, the right or both, each with one to three buttons and a data-tone on each.
data-full on the .su-swipe-acts: swipe all the way to do the outer one at once.
Swipe actions behaviour.  It works for every .su-swipe on the page, also ones added later. Only one row is open at a time. Swipe with a finger or a mouse. With a keyboard, Tab goes from the row to its buttons and opens it, and Escape closes it. Event: "swipe:action" with { name, full }: the data-do of the button, and whether it was a full swipe. A button with data-gone also takes the row away; preventDefault() keeps it. From code: SutraSwipe(row, 'right') opens a side, SutraSwipe(row) closes it.

Options:

- Left side: off: see below
- Right side: off: see below
- Full swipe: off: without `data-full`

```html
<ul class="su-list" data-corners>
  <li class="su-swipe">
    <div class="su-swipe-row"><button type="button" class="su-item"><span class="su-avatar" data-size="40" aria-hidden="true"><img src="../assets/samples/face-2.svg" alt="" draggable="false"></span><span class="su-item-words">Meera<small>Did you eat? Call me</small></span><span class="su-item-end">9:41</span></button></div>
    <div class="su-swipe-acts" data-side="left" data-full><button type="button" data-do="read" data-tone="info"><svg aria-hidden="true"><use href="#icon-done_all"/></svg><span>Read</span></button><button type="button" data-do="pin" data-tone="brand"><svg aria-hidden="true"><use href="#icon-pin"/></svg><span>Pin</span></button></div>
    <div class="su-swipe-acts" data-side="right" data-full><button type="button" data-do="archive" data-tone="neutral" data-gone><svg aria-hidden="true"><use href="#icon-archive"/></svg><span>Archive</span></button><button type="button" data-do="delete" data-tone="error" data-gone><svg aria-hidden="true"><use href="#icon-delete"/></svg><span>Delete</span></button></div>
  </li>
</ul>
```

Left side: off:

```html
<ul class="su-list" data-corners>
  <li class="su-swipe">
    <div class="su-swipe-row"><button type="button" class="su-item"><span class="su-avatar" data-size="40" aria-hidden="true"><img src="../assets/samples/face-2.svg" alt="" draggable="false"></span><span class="su-item-words">Meera<small>Did you eat? Call me</small></span><span class="su-item-end">9:41</span></button></div>
    <div class="su-swipe-acts" data-side="right" data-full><button type="button" data-do="archive" data-tone="neutral" data-gone><svg aria-hidden="true"><use href="#icon-archive"/></svg><span>Archive</span></button><button type="button" data-do="delete" data-tone="error" data-gone><svg aria-hidden="true"><use href="#icon-delete"/></svg><span>Delete</span></button></div>
  </li>
</ul>
```

Right side: off:

```html
<ul class="su-list" data-corners>
  <li class="su-swipe">
    <div class="su-swipe-row"><button type="button" class="su-item"><span class="su-avatar" data-size="40" aria-hidden="true"><img src="../assets/samples/face-2.svg" alt="" draggable="false"></span><span class="su-item-words">Meera<small>Did you eat? Call me</small></span><span class="su-item-end">9:41</span></button></div>
    <div class="su-swipe-acts" data-side="left" data-full><button type="button" data-do="read" data-tone="info"><svg aria-hidden="true"><use href="#icon-done_all"/></svg><span>Read</span></button><button type="button" data-do="pin" data-tone="brand"><svg aria-hidden="true"><use href="#icon-pin"/></svg><span>Pin</span></button></div>
  </li>
</ul>
```

Tokens: `--su-swipe-…`

## Pull to refresh

Pull a list down and it fetches what is new. Also called: reload update gesture list feed.

Pull to refresh.  Pull a list down from its top and it fetches what is new. The .su-pull holds the mark and the .su-pull-list, which scrolls. data-state is pull, ready, busy or done, --y how far it is pulled in px, and --p how close that is to enough, from 0 to 1. There is also a button for people who don't pull. It shows when they reach it with the keyboard.
Pull to refresh behaviour.  It works for every .su-pull, also ones added later: run SutraPull(element) for those. When it is pulled far enough and let go, or its button is pressed, it sends "pull:refresh". Fetch what is new, then call element.pull.done(), or element.pull.done('3 new') to say what came.
element.pull.start() does the same from code. The words are in data-words, with a comma between them: while pulling, when it is enough, while fetching, and at the end.

```html
<div class="su-pull" data-words="Pull for gossip, Let go, Asking around, 1 new thing">
  <button type="button" class="btn" data-type="secondary" data-size="sm"><span class="lab">Refresh</span></button>
  <div class="su-pull-mark">
    <span class="su-pull-ring"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" pathLength="100"/><circle cx="12" cy="12" r="10.5" pathLength="100"/></svg><svg class="su-pull-way" aria-hidden="true"><use href="#icon-arrow_down"/></svg><svg class="su-pull-tick" aria-hidden="true"><use href="#icon-check"/></svg></span>
    <span class="su-pull-words">Pull for gossip</span>
  </div>
  <div class="su-pull-list">
    <ul class="su-list" data-plain>
      <li><button type="button" class="su-item"><img src="your-pictures/record.jpg" alt="" draggable="false"><span class="su-item-words">Aisha made a playlist<small>Songs to avoid emails to</small></span></button></li>
      <li><button type="button" class="su-item"><img src="your-pictures/sneakers.jpg" alt="" draggable="false"><span class="su-item-words">Your sneakers left the shop<small>They’re faster than you</small></span></button></li>
      <li><button type="button" class="su-item"><img src="your-pictures/beach.jpg" alt="" draggable="false"><span class="su-item-words">Goa is ₹800 cheaper<small>So is your self-control</small></span></button></li>
      <li><button type="button" class="su-item"><img src="your-pictures/biryani.jpg" alt="" draggable="false"><span class="su-item-words">Biryani is on its way<small>Act natural</small></span></button></li>
      <li><button type="button" class="su-item"><img src="your-pictures/mountains.jpg" alt="" draggable="false"><span class="su-item-words">Dev added 41 photos<small>All of the same mountain</small></span></button></li>
      <li><button type="button" class="su-item"><img src="your-pictures/chai.jpg" alt="" draggable="false"><span class="su-item-words">Chai at five?<small>Meera is asking. Say yes</small></span></button></li>
    </ul>
  </div>
</div>
```

Tokens: `--su-pull-refresh-…`

# Typing

## Text field

Asks for words: a name, an address, a note. One line for short answers, many lines for longer ones. Also called: input textarea form text box.

Text field behaviour. It changes no styles: it grows a many-line field with its text, keeps the count, and sets aria-invalid. Runs on every .field[data-text]. A textarea makes it many lines: rows is the smallest height, data-max-rows the largest (6 if left out). A .field-eye button hides and shows the text. Start hidden with type="password", or data-hidden on the field for a textarea. Events: "text:change" with { value, invalid }. A required field is only marked wrong if the person typed something, then left it empty. Before sending a form, call element.field.check().

Options:

- State: error: `aria-invalid="true"`; disabled: `disabled`
- Many lines: on: `rows="3"`
- Count: on: `maxlength="40"` `class="field-count"`
- Left icon: on: `class="field-icon"`
- Right icon: on: `type="button"` `class="field-eye"` `aria-label="Hide text"`

```html
<div class="field" data-text>
  <label class="field-label" for="example">Your full name</label>
  <div class="field-box">
    <input class="field-input" id="example" type="text" autocomplete="name" placeholder="Asha Rao"
      aria-describedby="example-help" required>
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">The name on your coffee</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Enter your full name</span>
  </div>
</div>
```

Tokens: `--su-text-field-…`

## Phone field

Asks for a mobile number. The country code is already there, so people type only their ten digits. Also called: input number mobile form.

Phone field behaviour. It changes no styles: it keeps the value to digits and sets aria-invalid. Runs on every .field[data-phone]. The field sends "phone:change" with { value, complete, invalid }. An unfinished number is only marked wrong after the person leaves the field, and is cleared once it is complete.

Options:

- State: error: `aria-invalid="true"`; disabled: `disabled`

```html
<div class="field" data-phone="+91">
  <label class="field-label" for="example">Mobile number</label>
  <div class="field-box">
    <span class="field-prefix">+91</span>
    <input class="field-input" id="example" type="tel" inputmode="numeric" autocomplete="tel-national"
      placeholder="8882388628" aria-describedby="example-help">
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">Your trusty number</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Enter a 10-digit mobile number</span>
  </div>
</div>
```

Tokens: `--su-phone-field-…`

## OTP

Asks for the code sent to someone’s phone. Each digit gets its own box, and the next box is always ready. Also called: code pin verification password.

OTP. One real input lies over the drawn boxes, so pasting, message autofill and screen readers work as in any field. Without data-theme="light" on the page, the words around the boxes are light, for a dark page.
OTP behaviour. Runs on every .otp. The number of boxes is the input's maxlength. Events: "otp:change" and "otp:complete" with { value }, "otp:edit", "otp:resend". When the server says a code is wrong, call element.otp.fail(): the boxes turn red and shake, and the next digit starts over.
data-resend on .otp is the wait in seconds before a new code can be asked for.

Options:

- Digits: 6: `maxlength="6"` `aria-label="6-digit code"`

```html
<div class="otp" role="group" aria-labelledby="example-title" data-resend="24">
  <span class="otp-title" id="example-title">Enter verification code</span>
  <span class="otp-sent">Sent to <button type="button" class="otp-edit" aria-label="Change the number 2382173212">2382173212<svg aria-hidden="true"><use href="#icon-edit"/></svg></button></span>
  <div class="otp-boxes"><input class="otp-input" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="4" aria-label="4-digit code"></div>
  <div class="otp-error" role="alert"><span><svg aria-hidden="true"><use href="#icon-info"/></svg><b>That code isn’t right. Try again.</b></span></div>
  <button type="button" class="otp-resend"></button>
</div>
```

Tokens: `--su-otp-…`

## Search field

Finds things. While it waits, it suggests what to look for, one idea at a time. Also called: find input.

Search field behaviour. Runs on every .field[data-search]. The suggestions in .field-rolls take turns: the next one rises from below as the last one leaves upwards.
data-every on the field is the wait between them in seconds (3 if left out, 0 to stand still). They stop when the field is in use, disabled or off screen, and for people who turn off motion. Pressing Enter in an empty field searches for the suggestion in view: its data-search, or its words. Event: "search:go" with { query }.

Options:

- State: disabled: `disabled`
- Seconds between suggestions: 2: `data-every="2"`; 4: `data-every="4"`

```html
<div class="field" data-search data-every="3" role="search">
  <label class="field-label quiet" for="example">Search for food</label>
  <div class="field-box">
    <svg class="field-icon" aria-hidden="true"><use href="#icon-search"/></svg>
    <input class="field-input" id="example" type="search" enterkeyhint="search" autocomplete="off" placeholder="Search for food">
    <ul class="field-rolls" aria-hidden="true">
      <li data-search="chole bhature">Want to try chole bhature?</li>
      <li data-search="paneer tikka">Craving paneer tikka?</li>
      <li data-search="masala dosa">Masala dosa for breakfast</li>
      <li data-search="biryani">Biryani for two tonight</li>
      <li data-search="gulab jamun">Gulab jamun for dessert</li>
      <li data-search="chai and samosa">Chai and samosa, anyone?</li>
    </ul>
    <button type="button" class="field-clear" aria-label="Clear the search"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
  </div>
</div>
```

Tokens: `--su-search-field-…`

## File upload

A place to drop files, with a row for each one. Also called: attach drop photo document input dropzone.

File upload.  A place to drop files or choose them, and a row for each file.
data-look="row" makes it one line. data-over is on it while files hang above it. A row is busy, done or failed (data-state on the .su-upload-file), and --p is how far it is, from 0 to 1.
File upload behaviour.  Runs on every .field[data-upload]. For one added later, run SutraUpload(element). In a normal form the chosen files go along with it, and there is nothing else to do. With data-send your own code sends them. Listen for "upload:add" with { file, row }, then call element.upload.progress(row, 0.4), element.upload.done(row) or element.upload.fail(row, 'No internet'). "upload:again" with { file, row } asks to try once more.
"upload:remove" with { file } comes when one is taken away.
data-most="4" is how many files, data-max="5" how many MB each may be. The accept attribute of the input says which kinds. What doesn't fit is not added, and the help line says why.

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled` `disabled`
- Type: papers: `accept=".pdf"`
- Look: row: `data-look="row"`

```html
<div class="field su-upload" data-upload data-send data-max="5" data-most="4" data-required>
  <label class="field-label" for="example">Show us the damage</label>
  <div class="su-upload-drop">
    <svg aria-hidden="true"><use href="#icon-upload"/></svg>
    <span><b>Add photos</b> or drop them here</span>
    <small>JPG or PNG, up to 5 MB each</small>
    <input type="file" id="example" name="example" accept="image/*" multiple aria-describedby="example-help">
  </div>
  <ul class="su-upload-list" aria-label="Your files"></ul>
  <div class="field-foot">
    <span class="field-help" id="example-help">Up to 4 photos</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Add at least one photo</span>
  </div>
</div>
```

Tokens: `--su-file-upload-…`

# Choosing

## Select

Opens a list to choose from. Use it when the answers are known and there are more than a few. Also called: dropdown drop-down combobox picker list.

Select.
data-many-choices on the field lets people choose more than one.
Select behaviour. Runs on every .field[data-select]. With data-many-choices, people can choose more than one. Each option is an <li>: its words are shown, and data-value is what is sent (its words if left out). aria-disabled="true" switches one off. Event: "select:change" with { value }: one value, or a list when many can be chosen. A hidden input in the field is kept up to date for forms. Before sending a form, call element.field.check().

Options:

- State: error: `aria-invalid="true"`; disabled: `disabled`
- Many: on: `data-many-choices`
- Left icon: on: `class="field-icon"`

```html
<div class="field" data-select data-required>
  <label class="field-label" for="example" id="example-label">How spicy?</label>
  <div class="field-box">
    <button type="button" class="field-input field-pick" id="example" role="combobox" aria-haspopup="listbox" aria-expanded="false"
      aria-controls="example-list" aria-labelledby="example-label example-value" aria-describedby="example-help"><span class="field-value" id="example-value">Choose one</span></button>
    <svg class="field-arrow" aria-hidden="true"><use href="#icon-down"/></svg>
    <ul class="field-list" id="example-list" role="listbox" aria-labelledby="example-label">
      <li>Mild</li>
      <li>Medium</li>
      <li>Spicy</li>
      <li>Extra spicy</li>
      <li>Surprise me</li>
    </ul>
    <input type="hidden" name="example">
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">You can change it later</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Choose how spicy</span>
  </div>
</div>
```

Tokens: `--su-select-…`

## Date picker

Opens a calendar to choose a day, or a first and last day. Use it for bookings, deliveries and stays. Also called: calendar day range check in out nights trip booking period statement.

Date picker.
data-range on the field lets people choose a first and a last day. Put two .su-date-half buttons in the box to give each its own place, such as Check in and Check out. For ready ranges (data-quick) add chip.css too.
Date picker behaviour. Runs on every .field[data-date].
data-range: choose a first and a last day. With two .su-date-half buttons in the box, such as Check in and Check out, each shows its own day, and a press on one changes that day.
data-min and data-max: "2026-12-26" or "today". data-taken: days that can't be chosen, with a space between them. data-week-start: 0 for Sunday, 1 for Monday (the default). For a range: data-least and data-most say how long it may be. The two halves count nights, and with data-unit="day" days. A range can't run through a taken day.
data-quick puts ready ranges on top, with a space between them: weekend, next-week, this-month, next-7, last-7 (or any number after next- and last-). Only those that are possible show. Event: "date:change" with { value }: "2026-12-26", or ["2026-12-26", "2026-12-30"] for a range, and then also { count }: how many nights or days. It is empty after Clear. A hidden input in the field is kept up to date for forms. A range is written "2026-12-26/2026-12-30". Before sending a form, call element.field.check().

Options:

- State: filled: `data-filled`; error: `aria-invalid="true"`; disabled: `disabled`
- Type: one day: see below
- Block past: off: without `data-min="today"`
- Taken days: on: `data-taken="2027-01-17 2027-01-18 2027-01-19"`
- Quick picks: on: `data-quick="weekend next-week"`

```html
<div class="field" data-date data-range data-min="today" data-required role="group" aria-labelledby="example-label">
  <span class="field-label" id="example-label">When are you escaping?</span>
  <div class="field-box">
    <button type="button" class="su-date-half" id="example-from" aria-haspopup="dialog" aria-expanded="false" aria-describedby="example-help"><small>Check in</small><span>Add a day</span></button>
    <svg aria-hidden="true"><use href="#icon-arrow_forward"/></svg>
    <button type="button" class="su-date-half" id="example-to" aria-haspopup="dialog" aria-expanded="false" aria-describedby="example-help"><small>Check out</small><span>Add a day</span></button>
    <input type="hidden" name="example">
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">Free cancellation, if your boss says no</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Choose both days</span>
  </div>
</div>
```

Type: one day:

```html
<div class="field" data-date data-min="today" data-required>
  <label class="field-label" for="example" id="example-label">When are you coming?</label>
  <div class="field-box">
    <button type="button" class="field-input field-pick" id="example" aria-haspopup="dialog" aria-expanded="false"
      aria-labelledby="example-label example-value" aria-describedby="example-help"><span class="field-value" id="example-value">Choose a day</span></button>
    <svg class="field-icon" aria-hidden="true"><use href="#icon-calendar"/></svg>
    <input type="hidden" name="example">
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">We keep your table for 15 minutes</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Choose a day</span>
  </div>
</div>
```

Tokens: `--su-date-picker-…`

## Time slot

Shows the times people can book, all at once. Use it after a date picker, for tables, deliveries and visits. Also called: booking hour schedule.

Time slot.
data-many on the slots lets people choose more than one. data-disabled on the field switches everything off.
Time slot behaviour. Runs on every .field[data-slots] and fills its .slots with times.
data-hours: "Lunch 12:00-14:30, Dinner 19:00-22:00". Each part has the first and last slot; the name can be left out. A part can start with a date: "2026-11-25 19:00-21:00". The date is shown above its slots, and the value becomes "2026-11-25T19:00".
data-length: how many minutes each slot lasts, shown once above the slots.
data-extra: "19:00-20:00 ₹100, 21:30 ₹50" shows an extra cost on those slots. data-full and data-extra can start with a date too.
data-every: minutes between slots, 30 if left out. data-full: "19:30, 20:00" can't be chosen. data-min="now" also blocks times that have passed.
data-clock="24" shows 19:30 instead of 7:30 PM. data-many lets people choose several. data-disabled switches everything off. Event: "slots:change" with { value }: "19:30", or a list with data-many. Forms receive the same under data-name. Before sending a form, call element.field.check().

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled`
- Many: on: `data-many`
- 24 hour: on: `data-clock="24"`
- Dates: on: `data-hours="2026-12-31 Dinner 19:00-21:30, 2027-01-01 Dinner 19:00-21:30"`
- Minutes: on: `data-length="25"`
- Extra cost: on: `data-extra="19:30-21:00 ₹100"`
- Minutes between slots: 15: `data-every="15"`; 60: `data-every="60"`

```html
<div class="field" data-slots data-name="example" data-required
  data-hours="Lunch 12:00-14:00, Dinner 19:00-21:30" data-every="30" data-full="12:30, 20:00, 20:30">
  <span class="field-label" id="example-label">What time?</span>
  <div class="slots" aria-labelledby="example-label" aria-describedby="example-help"></div>
  <div class="field-foot">
    <span class="field-help" id="example-help">Crossed out times are full</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Choose a time</span>
  </div>
</div>
```

Tokens: `--su-time-slot-…`

## Checkbox

Turns one thing on, or picks several from a short list. Every choice stays in view. Also called: tick multiple form.

Checkbox. One checkbox needs only this file. checkbox.js adds "tick all", checking and the error.
Checkbox behaviour. Runs on every .field[data-ticks], with one checkbox or a group. An input with data-all ticks and clears the others, and shows a short line when only some are ticked. It is never sent with a form.
data-some on an input shows the short line from the start. data-required on the field: at least one must be ticked. Event: "ticks:change" with { value }, a list of what is ticked. Before sending a form, call element.field.check().

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled`
- Box: ticked: `checked`; some: `data-some`
- Group: on: see below
- Second line: on: other words or numbers

```html
<div class="field" data-ticks data-required>
  <label class="tick">
    <input type="checkbox" id="example" name="example" value="yes">
    <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
    <span class="tick-text">Save this card for next time</span>
  </label>
  <div class="field-foot">
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Tick the box to continue</span>
  </div>
</div>
```

Group: on:

```html
<div class="field" data-ticks data-required>
  <span class="field-label" id="example-label">Send order updates by</span>
  <div class="ticks" role="group" aria-labelledby="example-label">
    <label class="tick">
      <input type="checkbox" data-all>
      <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
      <span class="tick-text">All of these</span>
    </label>
    <label class="tick">
      <input type="checkbox" name="example" value="WhatsApp">
      <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
      <span class="tick-text">WhatsApp</span>
    </label>
    <label class="tick">
      <input type="checkbox" name="example" value="SMS">
      <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
      <span class="tick-text">SMS</span>
    </label>
    <label class="tick">
      <input type="checkbox" name="example" value="Email">
      <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
      <span class="tick-text">Email</span>
    </label>
    <label class="tick">
      <input type="checkbox" name="example" value="App notification">
      <span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/><path class="some" pathLength="1" d="M5.5 10h9"/></svg></span>
      <span class="tick-text">App notification</span>
    </label>
  </div>
  <div class="field-foot">
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Choose at least one</span>
  </div>
</div>
```

Tokens: `--su-checkbox-…`

## Radio

Picks one from a short list, with every choice in view. For more than about six, use Select. Also called: option single form.

Radio.
data-cards on the field puts each choice in a box of its own.
Radio behaviour. Runs on every .field[data-radios]. The browser already handles choosing and the arrow keys; this adds checking and the error.
data-required on the field: one must be chosen. data-disabled switches everything off. Event: "radios:change" with { value }. Before sending a form, call element.field.check().

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled`
- Cards: on: `data-cards`
- Second line: on: other words or numbers

```html
<div class="field" data-radios data-required>
  <span class="field-label" id="example-label">How would you like to lose money?</span>
  <div class="radios" role="radiogroup" aria-labelledby="example-label" aria-describedby="example-help">
    <label class="radio">
      <input type="radio" name="example" value="UPI">
      <span class="radio-dot"></span>
      <span class="radio-text">UPI</span>
    </label>
    <label class="radio">
      <input type="radio" name="example" value="Credit or debit card">
      <span class="radio-dot"></span>
      <span class="radio-text">Credit or debit card</span>
    </label>
    <label class="radio">
      <input type="radio" name="example" value="Net banking">
      <span class="radio-dot"></span>
      <span class="radio-text">Net banking</span>
    </label>
    <label class="radio">
      <input type="radio" name="example" value="Cash on delivery">
      <span class="radio-dot"></span>
      <span class="radio-text">Cash on delivery</span>
    </label>
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">Your wallet is safe for now</span>
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Pick one, it won’t lose itself</span>
  </div>
</div>
```

Tokens: `--su-radio-…`

## Switch

Turns a setting on or off right away. If people have to press Save first, use a checkbox. Also called: toggle on off.

Switch.
data-cards on the field puts each row in a box. data-first puts the switch before the words. The class is "flip" because .switch is already used by the site around these pages.
Switch behaviour. Runs on every .field[data-flips], with one switch or a list. Event: "flips:change" with { name, on, wait }. If the change has to be saved, pass the promise to wait:
field.addEventListener('flips:change', e => e.detail.wait(save(e.detail.name, e.detail.on)));
The switch shows it is loading until then. If saving fails it goes back and shows the error.
data-disabled on the field switches everything off.

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled`
- On: on: `checked`
- Card: on: `data-cards`
- Second line: on: other words or numbers
- Switch first: on: `data-first`

```html
<div class="field" data-flips>
  <div class="flips">
    <label class="flip">
      <input type="checkbox" role="switch" name="example">
      <span class="flip-text">Do not disturb</span>
      <span class="flip-track"><span class="flip-knob"></span></span>
    </label>
  </div>
  <div class="field-foot">
    <span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>That didn’t save. Try again</span>
  </div>
</div>
```

Tokens: `--su-switch-…`

## Segmented control

Two to five short choices side by side, with one always chosen. Also called: tabs toggle control.

Segmented control. It is for two to five short choices. data-wide on it fills the space it is in.

Options:

- State: disabled: `disabled`
- Size: small: `data-size="small"`
- Icons: on: with the `<svg>` icon
- Full width: on: `data-wide`

```html
<div class="su-segments" role="radiogroup" aria-label="How would you like it?">
  <label class="su-segment"><input type="radio" name="example" value="Delivery" checked><span>Delivery</span></label>
  <label class="su-segment"><input type="radio" name="example" value="Pickup"><span>Pickup</span></label>
  <label class="su-segment"><input type="radio" name="example" value="Dine in"><span>Dine in</span></label>
</div>
```

Tokens: `--su-segmented-…`

## Slider

Pick a rough amount by dragging. For an exact number, use a text field. Also called: range volume.

Slider. One input makes a slider, two make a range. slider.js sets --a and --b, from 0 to 1.
data-size on the field: small, large, or nothing for medium. The track is 4, 6 or 8px thick.
Slider behaviour. It works for any .field[data-slide], also ones added later. Run SutraSlide(field) after changing a value from code.
data-before and data-after add words around the number, such as ₹ or km. data-words="Mild,Medium,Spicy" shows a word for each step instead. Event: "slide:change" with { value }: a number, or [from, to] with two inputs.

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled` `disabled`
- Type: range: see below; steps: `data-words="None,Mild,Medium,Hot,Call an ambulance"` `max="4"` `step="1"`
- Size: small: `data-size="small"`; large: `data-size="large"`
- Marks: on: `class="su-slide-marks"`

```html
<div class="field" data-slide data-before="₹">
  <div class="su-slide-top"><label class="field-label" for="example">How much will you spend?</label><output for="example"></output></div>
  <div class="su-slide">
    <div class="su-slide-track"></div>
    <input type="range" id="example" name="example" min="0" max="2000" step="50" value="650" aria-describedby="example-help">
    <span class="su-slide-knob"></span>
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">Your bank is watching</span>
    <span class="field-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>That won’t even cover delivery</span>
  </div>
</div>
```

Type: range:

```html
<div class="field" data-slide data-before="₹">
  <div class="su-slide-top"><label class="field-label" for="example">Price for two</label><output for="example"></output></div>
  <div class="su-slide" role="group" aria-label="Price for two">
    <div class="su-slide-track"></div>
    <input type="range" id="example" name="example" min="0" max="3000" step="100" value="400" aria-label="From" aria-describedby="example-help">
    <input type="range" id="example-to" name="example-to" min="0" max="3000" step="100" value="1500" aria-label="To" aria-describedby="example-help">
    <span class="su-slide-knob first"></span>
    <span class="su-slide-knob"></span>
  </div>
  <div class="field-foot">
    <span class="field-help" id="example-help">Dessert not included</span>
    <span class="field-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Nothing nearby costs this little</span>
  </div>
</div>
```

Tokens: `--su-slider-…`

# Labels

## Badge

A word or two about something, such as new or sold out. It can’t be pressed. Also called: tag label new.

Badge.  A short word about something: new, sold out, 20% off. It can't be pressed; use a chip for that.
data-look="solid" or "outline" changes how loud it is.

Options:

- Colour: neutral: `data-tone="neutral"`; info: `data-tone="info"`; success: `data-tone="success"`; warning: `data-tone="warning"`; error: `data-tone="error"`
- Look: solid: `data-look="solid"`; outline: `data-look="outline"`
- Size: small: `data-size="small"`; large: `data-size="large"`
- Icon: on: with the `<svg>` icon

```html
<span class="su-badge" data-tone="brand"><span>Bestseller</span></span>
```

Tokens: `--su-badge-…`

## Counter

How many, as a small number on something. To let people choose how many, use a quantity stepper. Also called: number notification badge.

Counter.  A small number on something. It rolls when it changes. To let people choose how many, use stepper.css.
Counter behaviour.  It works for counters added later too. SutraCount(element, 12) rolls to a new number. data-most="99" shows 99+ above it. At 0 it shrinks away.

Options:

- Colour: neutral: `data-tone="neutral"`; info: `data-tone="info"`; success: `data-tone="success"`; warning: `data-tone="warning"`; error: `data-tone="error"`
- Counter size: large: `data-size="large"`
- Icon size: 16: `data-icon="16"`; 20: `data-icon="20"`
- On an icon: off: without `class="su-count-on"` `role="img"` `aria-label="3 unread"`
- Only a dot: on: `data-dot`

```html
<span class="su-count-on" role="img" aria-label="3 unread"><svg aria-hidden="true"><use href="#icon-notifications"/></svg><span class="su-count" data-tone="brand" data-value="3" data-most="99">3</span></span>
```

Tokens: `--su-counter-…`

## Status

How something is doing right now, in a word and a colour. Also called: dot online state.

Status.  Says how something is doing. Always use a word with it, so colour is never the only sign.

Options:

- Status: neutral: `data-tone="neutral"`; brand: `data-tone="brand"`; info: `data-tone="info"`; warning: `data-tone="warning"`; error: `data-tone="error"`
- In a box: on: `data-boxed`
- Icon: on: with the `<svg>` icon
- Second part: on: other words or numbers

```html
<span class="su-status" data-tone="success"><i></i><span>Delivered</span></span>
```

Tokens: `--su-status-…`

## Live indicator

Shows that something is happening this very moment. Also called: dot pulse now recording.

Live indicator.  Shows that something is happening right now. It rests when the state is not "on".

Options:

- State: waiting: `data-state="waiting"`; over: `data-state="over"`
- Colour: neutral: `data-tone="neutral"`; brand: `data-tone="brand"`; info: `data-tone="info"`; success: `data-tone="success"`; warning: `data-tone="warning"`
- Mark: bars: see below
- In a box: on: `data-boxed`
- Second part: on: other words or numbers

```html
<span class="su-live"><i></i><b>Live</b></span>
```

Mark: bars:

```html
<span class="su-live"><span class="su-live-bars" aria-hidden="true"><em></em><em></em><em></em></span><b>Live</b></span>
```

Tokens: `--su-live-…`

# Messages

## Progress

How far along something is. Seven kinds, from a bar to an order tracker. Also called: loader loading bar ring spinner steps stepper.

Progress.  Seven kinds:
.su-progress (bar, or data-busy when the end is unknown), .su-steps, .su-ring, .su-track, .su-dots and .su-spin.
--p is how far it is, from 0 to 1. data-state="done" turns it green and "error" red.
Progress behaviour. SutraProgress(element, 65) moves any kind that has a number to 65 out of 100, and updates what screen readers hear. SutraProgress(element, 40, 'error') also sets the state. At 100 the state becomes "done".

Options:

- Type: steps: see below; ring: see below; tracker: see below; dots: see below; loading: see below; spinner: see below
- State: done: `data-state="done"` `aria-valuenow="100"`; error: `data-state="error"`
- Size: small: `data-size="small"`; large: `data-size="large"`
- Second line: on: other words or numbers

```html
<div class="su-progress" style="--p:0.65">
  <div class="su-progress-top"><span id="example-name">Baking your pizza</span><b class="su-progress-now">65%</b></div>
  <div class="su-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65" aria-labelledby="example-name"></div>
</div>
```

Type: steps:

```html
<div class="su-steps">
  <div class="su-progress-top"><span id="example-name">Baking your pizza</span><b>3 of 5</b></div>
  <div class="su-steps-row" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65" aria-valuetext="3 of 5" aria-labelledby="example-name"><i data-on></i><i data-on></i><i data-on></i><i></i><i></i></div>
</div>
```

Type: ring:

```html
<div class="su-ring" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65" aria-label="Baking your pizza" style="--p:0.65">
  <svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25" pathLength="100"/><circle cx="28" cy="28" r="25" pathLength="100"/></svg>
  <span class="su-progress-now">65%</span>
</div>
```

Type: tracker:

```html
<ol class="su-track" aria-label="Baking your pizza">
  <li data-on><span><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span>Placed</li>
  <li data-on aria-current="step"><span><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span>Cooking</li>
  <li><span><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span>On the way</li>
  <li><span><svg aria-hidden="true"><use href="#icon-home"/></svg></span>Delivered</li>
</ol>
```

Type: dots:

```html
<div class="su-dots" role="img" aria-label="Page 4 of 5"><i></i><i></i><i></i><i data-on></i><i></i></div>
```

Type: loading:

```html
<div class="su-progress" data-busy style="--p:1">
  <div class="su-progress-top"><span id="example-name">Baking your pizza</span></div>
  <div class="su-progress-track" role="progressbar" aria-labelledby="example-name"></div>
</div>
```

Type: spinner:

```html
<span class="su-spin" role="status"><i></i>Baking your pizza</span>
```

Tokens: `--su-progress-…`

## Skeleton

Holds the place of something still loading, so the page doesn’t jump. Also called: loading placeholder shimmer.

Skeleton.  Grey shapes that hold the place of something still loading.
.su-load holds both the shapes (.su-bones) and the real thing. Set aria-busy="false" and one fades into the other, with no jump.

Options:

- Type: profile: see below
- Movement: pulse: `data-look="pulse"`; still: `data-look="still"`
- Loaded: on: `aria-busy="false"`

```html
<div class="su-load" aria-busy="true">
  <div class="su-bones" aria-hidden="true">
    <span class="su-bone" data-shape="line" style="width:62%"></span>
    <span class="su-bone" data-shape="small" style="width:44%"></span>
  </div>
  <div>The real thing goes here</div>
</div>
```

Type: profile:

```html
<div class="su-load" aria-busy="true">
  <div class="su-bones" aria-hidden="true">
    <span class="su-bone" data-shape="round" style="width:56px;height:56px"></span>
    <span class="su-bone" data-shape="line" style="width:62%"></span>
    <span class="su-bone" data-shape="small" style="width:44%"></span>
  </div>
  <div>The real thing goes here</div>
</div>
```

Tokens: `--su-skeleton-…`

## Alert

A message that stays on the page, next to what it is about. Also called: message warning error notice inline.

Alert.  A message that stays on the page, next to what it is about.

Options:

- Type: info: `data-tone="info"` `role="status"`; success: `data-tone="success"` `role="status"`; error: `data-tone="error"`; brand: `data-tone="brand"` `role="status"`; neutral: `data-tone="neutral"` `role="status"`
- Look: solid: `data-look="solid"`
- Second line: off: other words or numbers
- Button: on: see below
- Close: off: without `type="button"` `class="su-x"` `data-close` `aria-label="Close"`

```html
<div class="su-alert" data-tone="warning" data-corners data-closable role="alert">
  <svg class="su-icon" aria-hidden="true"><use href="#icon-warning"/></svg>
  <div class="su-alert-text">
    <div>It’s raining on your biryani</div>
    <p>Riders are going slowly. Add 15 minutes.</p>
  </div>
  <button type="button" class="su-x" data-close aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
</div>
```

Button: on:

```html
<div class="su-alert" data-tone="warning" data-corners data-closable role="alert">
  <svg class="su-icon" aria-hidden="true"><use href="#icon-warning"/></svg>
  <div class="su-alert-text">
    <div>It’s raining on your biryani</div>
    <p>Riders are going slowly. Add 15 minutes.</p>
    <button type="button" class="btn" data-type="secondary" data-size="sm"><span class="lab">Change time</span></button>
  </div>
  <button type="button" class="su-x" data-close aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
</div>
```

Tokens: `--su-alert-…`

## Toast

A short answer to something you just did. It comes, waits and leaves. Also called: snackbar notification message pop-up.

Toast.  A short message that comes, waits and leaves by itself. toast.js makes them.
Toast behaviour. SutraToast('Added to cart')
SutraToast({ title, text, tone, icon, action: 'Undo', onAction() {}, time: 5000, place: 'top' }) gives back a function that closes it. It waits 5 seconds, or 8 with a button. time: 0 keeps it until it is closed. Pointing at it or tabbing to it stops the clock. At most three show at once.

Options:

- Type: neutral: other words or numbers; brand: other words or numbers; info: other words or numbers; warning: other words or numbers; error: other words or numbers
- Place: top: other words or numbers
- Second line: off: other words or numbers
- Button: off: other words or numbers

```js
SutraToast({
  title: 'Added to cart',
  text: 'Your diet will understand',
  tone: 'success',
  action: 'View cart',
  onAction() { /* what the button does */ },
});
```

Tokens: `--su-toast-…`

## Banner

News for everyone, across the top of the page. Also called: announcement notice.

Banner.  News for the whole page, across the top of it.
data-edge removes the corners, for a banner that touches both sides of the screen.

Options:

- Type: info: `data-tone="info"`; success: `data-tone="success"`; warning: `data-tone="warning"`; error: `data-tone="error"`; neutral: `data-tone="neutral"`
- Look: soft: `data-type="secondary"`
- Where the words go: middle: `data-middle`
- Button: off: see below
- Close: off: without `type="button"` `class="su-x"` `data-close` `aria-label="Close"`
- Edge to edge: on: `data-edge`

```html
<div class="su-banner" data-tone="brand" data-look="solid" data-corners data-closable role="region" aria-label="News">
  <svg class="su-icon" aria-hidden="true"><use href="#icon-local_offer"/></svg>
  <div class="su-banner-text">Free delivery all weekend. Your sofa agrees.</div>
  <button type="button" class="btn" data-type="primary" data-size="sm"><span class="lab">Order now</span></button>
  <button type="button" class="su-x" data-close aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
</div>
```

Button: off:

```html
<div class="su-banner" data-tone="brand" data-look="solid" data-corners data-closable role="region" aria-label="News">
  <svg class="su-icon" aria-hidden="true"><use href="#icon-local_offer"/></svg>
  <div class="su-banner-text">Free delivery all weekend. Your sofa agrees.</div>
  <button type="button" class="su-x" data-close aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
</div>
```

Tokens: `--su-banner-…`

# Pictures

## Avatar

A person, as a picture, their initials or an icon. Also called: profile picture photo user initials.

Avatar.  The initials sit under the picture, so they show while it loads or if it fails.
data-size: 24, 32, 40, 56 or 80. data-shape="square" uses the radius rule.
Avatar behaviour: a picture that can't load fades away and shows the initials under it.

Options:

- Type: initials: see below; icon: see below
- Size: 24: `data-size="24"`; 32: `data-size="32"`; 40: `data-size="40"`; 80: `data-size="80"`
- Shape: square: `data-shape="square"`
- Around or not: around: `aria-label="Meera Shah, around"` `class="su-avatar-mark"` `data-is="around"`; busy: `aria-label="Meera Shah, busy"` `class="su-avatar-mark"` `data-is="busy"`; away: `aria-label="Meera Shah, away"` `class="su-avatar-mark"` `data-is="away"`
- Group: on: see below

```html
<span class="su-avatar" data-size="56" role="img" aria-label="Meera Shah"><span>MS</span><img src="../assets/samples/face-2.svg" alt=""></span>
```

Type: initials:

```html
<span class="su-avatar" data-size="56" data-tone="brand" role="img" aria-label="Meera Shah"><span>MS</span></span>
```

Type: icon:

```html
<span class="su-avatar" data-size="56" data-tone="brand" role="img" aria-label="Meera Shah"><svg aria-hidden="true"><use href="#icon-person"/></svg></span>
```

Group: on:

```html
<div class="su-avatars" role="group" aria-label="Eating together">
  <span class="su-avatar" data-size="56" role="img" aria-label="Arjun Rao"><span>AR</span><img src="../assets/samples/face-1.svg" alt=""></span>
  <span class="su-avatar" data-size="56" role="img" aria-label="Meera Shah"><span>MS</span><img src="../assets/samples/face-2.svg" alt=""></span>
  <span class="su-avatar" data-size="56" role="img" aria-label="Dev Singh"><span>DS</span><img src="../assets/samples/face-3.svg" alt=""></span>
  <span class="su-avatar" data-size="56" role="img" aria-label="Tara Bose"><span>TB</span><img src="../assets/samples/face-4.svg" alt=""></span>
  <span class="su-avatar" data-size="56" data-tone="neutral" role="img" aria-label="3 more"><span>+3</span></span>
</div>
```

Tokens: `--su-avatar-…`

## Thumbnail

A small picture you can choose, play or remove. Also called: image picture photo video.

Thumbnail.  A small picture you can pick, play or remove.
data-size: small 48, medium 72, large 112px tall. data-ratio: "1/1", "4/3", "16/9" or "3/4".
Thumbnail behaviour: shows that a picture is loading, and says so if it can't load. The remove button closes smoothly with shared.js.

Options:

- State: chosen: `checked`; loading: `data-state="loading"`; failed: `data-state="failed"`; disabled: `disabled`
- Size: small: `data-size="small"`; medium: without `data-size="large"`
- Shape: 1:1: without `data-ratio="4/3"`; 16:9: `data-ratio="16/9"`; 3:4: `data-ratio="3/4"`
- Video: on: `class="su-thumb-play"` `class="su-thumb-time"`
- Remove: on: see below

```html
<div class="su-thumb" data-size="large" data-ratio="4/3">
  <div class="su-thumb-pic"><img src="your-pictures/pizza.jpg" alt=""><div class="su-thumb-note"><svg aria-hidden="true"><use href="#icon-broken_image"/></svg><span>No picture</span></div></div>
  <input type="checkbox" aria-label="Pizza">
  <span class="su-thumb-tick"><svg aria-hidden="true"><use href="#icon-check"/></svg></span>
</div>
```

Remove: on:

```html
<div class="su-thumb" data-size="large" data-ratio="4/3" data-closable>
  <div class="su-thumb-pic"><img src="your-pictures/pizza.jpg" alt=""><div class="su-thumb-note"><svg aria-hidden="true"><use href="#icon-broken_image"/></svg><span>No picture</span></div></div>
  <input type="checkbox" aria-label="Pizza">
  <span class="su-thumb-tick"><svg aria-hidden="true"><use href="#icon-check"/></svg></span>
  <button type="button" class="su-x" data-close aria-label="Remove Pizza"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
</div>
```

Tokens: `--su-thumbnail-…`

## Carousel

Things side by side that you swipe through. Also called: slider slideshow gallery banner swipe scroll.

Carousel.  Things side by side that you swipe through: photos, offers, cards. A slide holds a picture with words on it, or anything else, such as a card.
data-show: "one" fills the width, "peek" shows the edge of the next one, "many" puts as many as fit, each --slide wide.
data-ratio on the carousel gives the pictures their shape: "16/9", "4/3" or "1/1". data-auto="5" moves on by itself every 5 seconds, and then it needs the pause button.
Carousel behaviour.  It works for every .su-carousel, also ones added later: run SutraCarousel(element) for those, or after adding slides. Swipe on a phone, drag with a mouse, press the arrows, or use the arrow keys. The empty .su-dots fills itself with a dot for each slide.
data-auto="5" moves on every 5 seconds and starts again after the last. It waits while someone points at it, tabs into it or presses pause, when it is out of view, and for people who want less movement. SutraCarousel(element).go(2) shows the third slide. Event: "carousel:change" with { index }.

Options:

- In view: one: without `data-show="peek"`; many: see below
- Shape: 4:3: `data-ratio="4/3"`; 1:1: `data-ratio="1/1"`
- Pictures: music: `aria-label="Songs to do dishes to. 42 songs, 1 plate washed"` `aria-label="Long drive, no signal. 3 hours of the same chorus"` `aria-label="It’s my birthday. On repeat until somebody notices"`; offers: `aria-label="Half off biryani. Until midnight, or until it’s gone"` `aria-label="Run, they’re ₹1,999. Also good for walking slowly"` `aria-label="Buy one, share none. We won’t tell anyone"`
- Arrows: off: see below
- Dots: off: without `class="su-carousel-foot"` `class="su-dots"`
- Words: off: without `class="su-carousel-words"`
- By itself: on: see below

```html
<section class="su-carousel" aria-roledescription="carousel" aria-label="Picked for you" data-show="peek">
  <div class="su-carousel-in">
    <div class="su-carousel-rail" tabindex="0">
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Goa, again. From ₹4,200. Sand included"><img src="your-pictures/beach.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Goa, again</strong><span>From ₹4,200. Sand included</span></div></a></div>
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Manali, in socks. From ₹3,100. Bring a jumper"><img src="your-pictures/mountains.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Manali, in socks</strong><span>From ₹3,100. Bring a jumper</span></div></a></div>
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Your own balcony. Free. Nobody will ask for photos"><img src="your-pictures/chai.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Your own balcony</strong><span>Free. Nobody will ask for photos</span></div></a></div>
    </div>
    <button type="button" class="su-carousel-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
    <button type="button" class="su-carousel-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
  </div>
  <div class="su-carousel-foot"><div class="su-dots" aria-hidden="true"></div></div>
</section>
```

In view: many:

```html
<section class="su-carousel" aria-roledescription="carousel" aria-label="Picked for you" data-show="many">
  <div class="su-carousel-in">
    <div class="su-carousel-rail" tabindex="0">
      <div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="your-pictures/sneakers.jpg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">Fast feet</button></div><p>₹1,999</p></div></article></div>
      <div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="your-pictures/record.jpg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">Old songs</button></div><p>₹899</p></div></article></div>
      <div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="your-pictures/beach.jpg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">A weekend</button></div><p>₹4,200</p></div></article></div>
      <div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="your-pictures/chai.jpg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">The good chai</button></div><p>₹40</p></div></article></div>
      <div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="your-pictures/cake.jpg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">Regret, sliced</button></div><p>₹350</p></div></article></div>
      <div class="su-carousel-slide"><article class="su-card"><div class="su-card-pic"><img src="your-pictures/mountains.jpg" alt="" draggable="false"></div><div class="su-card-in"><div class="su-card-top"><button type="button" class="su-card-link">Fresh air</button></div><p>Free</p></div></article></div>
    </div>
    <button type="button" class="su-carousel-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
    <button type="button" class="su-carousel-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
  </div>
  <div class="su-carousel-foot"><div class="su-dots" aria-hidden="true"></div></div>
</section>
```

Arrows: off:

```html
<section class="su-carousel" aria-roledescription="carousel" aria-label="Picked for you" data-show="peek">
  <div class="su-carousel-in">
    <div class="su-carousel-rail" tabindex="0">
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Goa, again. From ₹4,200. Sand included"><img src="your-pictures/beach.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Goa, again</strong><span>From ₹4,200. Sand included</span></div></a></div>
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Manali, in socks. From ₹3,100. Bring a jumper"><img src="your-pictures/mountains.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Manali, in socks</strong><span>From ₹3,100. Bring a jumper</span></div></a></div>
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Your own balcony. Free. Nobody will ask for photos"><img src="your-pictures/chai.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Your own balcony</strong><span>Free. Nobody will ask for photos</span></div></a></div>
    </div>
  </div>
  <div class="su-carousel-foot"><div class="su-dots" aria-hidden="true"></div></div>
</section>
```

By itself: on:

```html
<section class="su-carousel" aria-roledescription="carousel" aria-label="Picked for you" data-show="peek" data-auto="5">
  <div class="su-carousel-in">
    <div class="su-carousel-rail" tabindex="0">
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Goa, again. From ₹4,200. Sand included"><img src="your-pictures/beach.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Goa, again</strong><span>From ₹4,200. Sand included</span></div></a></div>
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Manali, in socks. From ₹3,100. Bring a jumper"><img src="your-pictures/mountains.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Manali, in socks</strong><span>From ₹3,100. Bring a jumper</span></div></a></div>
      <div class="su-carousel-slide"><a class="su-carousel-pic" href="#" aria-label="Your own balcony. Free. Nobody will ask for photos"><img src="your-pictures/chai.jpg" alt="" draggable="false"><div class="su-carousel-words"><strong>Your own balcony</strong><span>Free. Nobody will ask for photos</span></div></a></div>
    </div>
    <button type="button" class="su-carousel-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
    <button type="button" class="su-carousel-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
  </div>
  <div class="su-carousel-foot"><div class="su-dots" aria-hidden="true"></div><button type="button" class="su-x" data-pause aria-label="Pause"><svg aria-hidden="true"><use href="#icon-pause"/></svg></button></div>
</section>
```

Tokens: `--su-carousel-…`

## Image viewer

A picture over the whole screen, with zoom. Also called: lightbox gallery photo zoom fullscreen picture.

Image viewer.  Opens a picture over the whole screen, with the others one swipe away. It is a <dialog class="su-over" data-kind="viewer"> with one .su-panel: a top row, the pictures and, when there are many, small thumbnails to jump with. A button with data-opens="its id" and data-at="2" opens the third picture. The picture grows out of the button it came from, and goes back there.
--i on the .su-viewer-track says which picture is in view, from 0.
Image viewer behaviour. Swipe or use the arrow keys for the next picture. Double press, pinch, + and - zoom in; then drag to look around. Pull down or press Escape to close. From code: SutraView(dialog, 2) opens the third picture. Event: "view:change" with { index }.

Options:

- Pictures: shoes: see below; dinner: see below
- Thumbnails: off: see below
- Words: off: other words or numbers
- Zoom buttons: off: see below

```html
<div class="su-thumbs">
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="0" aria-label="Day one, open"><span class="su-thumb-pic"><img src="your-pictures/beach.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="1" aria-label="Day three, open"><span class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="2" aria-label="Day four, open"><span class="su-thumb-pic"><img src="your-pictures/chai.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="3" aria-label="Day five, open"><span class="su-thumb-pic"><img src="your-pictures/ramen.jpg" alt=""></span></button>
</div>

<dialog class="su-over" data-kind="viewer" id="my-pictures" aria-label="Pictures">
  <div class="su-panel" data-kind="viewer" tabindex="-1">
    <div class="su-viewer-top">
      <span class="su-viewer-count" aria-live="polite">1 of 4</span>
      <button type="button" class="su-x" data-zoom="-1" aria-label="Zoom out" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button>
      <button type="button" class="su-x" data-zoom="1" aria-label="Zoom in"><svg aria-hidden="true"><use href="#icon-add"/></svg></button>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-viewer-stage">
      <div class="su-viewer-track">
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/beach.jpg" alt="Day one"></div><figcaption><strong>Day one</strong>Nobody has a sunburn yet.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/mountains.jpg" alt="Day three"></div><figcaption><strong>Day three</strong>We took a wrong turn. A good one.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/chai.jpg" alt="Day four"></div><figcaption><strong>Day four</strong>The best thing we did all week.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/ramen.jpg" alt="Day five"></div><figcaption><strong>Day five</strong>Yes, again.</figcaption></figure>
      </div>
      <button type="button" class="su-viewer-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
      <button type="button" class="su-viewer-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
    </div>
    <div class="su-viewer-foot"><div class="su-thumbs" role="radiogroup" aria-label="Pictures">
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/beach.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day one" checked></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day three"></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/chai.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day four"></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/ramen.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day five"></div>
    </div></div>
  </div>
</dialog>
```

Pictures: shoes:

```html
<div class="su-thumbs">
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="0" aria-label="From the side, open"><span class="su-thumb-pic"><img src="your-pictures/sneakers.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="1" aria-label="In the box, open"><span class="su-thumb-pic"><img src="your-pictures/record.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="2" aria-label="Outdoors, open"><span class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></span></button>
</div>

<dialog class="su-over" data-kind="viewer" id="my-pictures" aria-label="Pictures">
  <div class="su-panel" data-kind="viewer" tabindex="-1">
    <div class="su-viewer-top">
      <span class="su-viewer-count" aria-live="polite">1 of 3</span>
      <button type="button" class="su-x" data-zoom="-1" aria-label="Zoom out" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button>
      <button type="button" class="su-x" data-zoom="1" aria-label="Zoom in"><svg aria-hidden="true"><use href="#icon-add"/></svg></button>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-viewer-stage">
      <div class="su-viewer-track">
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/sneakers.jpg" alt="From the side"></div><figcaption><strong>From the side</strong>The good side.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/record.jpg" alt="In the box"></div><figcaption><strong>In the box</strong>Not included. We just like it.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/mountains.jpg" alt="Outdoors"></div><figcaption><strong>Outdoors</strong>They claim to be waterproof.</figcaption></figure>
      </div>
      <button type="button" class="su-viewer-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
      <button type="button" class="su-viewer-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
    </div>
    <div class="su-viewer-foot"><div class="su-thumbs" role="radiogroup" aria-label="Pictures">
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/sneakers.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="From the side" checked></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/record.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="In the box"></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Outdoors"></div>
    </div></div>
  </div>
</dialog>
```

Pictures: dinner:

```html
<div class="su-thumbs">
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="0" aria-label="Before, open"><span class="su-thumb-pic"><img src="your-pictures/biryani.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="1" aria-label="Also before, open"><span class="su-thumb-pic"><img src="your-pictures/pizza.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="2" aria-label="After, open"><span class="su-thumb-pic"><img src="your-pictures/cake.jpg" alt=""></span></button>
</div>

<dialog class="su-over" data-kind="viewer" id="my-pictures" aria-label="Pictures">
  <div class="su-panel" data-kind="viewer" tabindex="-1">
    <div class="su-viewer-top">
      <span class="su-viewer-count" aria-live="polite">1 of 3</span>
      <button type="button" class="su-x" data-zoom="-1" aria-label="Zoom out" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button>
      <button type="button" class="su-x" data-zoom="1" aria-label="Zoom in"><svg aria-hidden="true"><use href="#icon-add"/></svg></button>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-viewer-stage">
      <div class="su-viewer-track">
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/biryani.jpg" alt="Before"></div><figcaption><strong>Before</strong>So much hope.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/pizza.jpg" alt="Also before"></div><figcaption><strong>Also before</strong>We were hungry.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/cake.jpg" alt="After"></div><figcaption><strong>After</strong>No regrets. One regret.</figcaption></figure>
      </div>
      <button type="button" class="su-viewer-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
      <button type="button" class="su-viewer-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
    </div>
    <div class="su-viewer-foot"><div class="su-thumbs" role="radiogroup" aria-label="Pictures">
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/biryani.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Before" checked></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/pizza.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Also before"></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/cake.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="After"></div>
    </div></div>
  </div>
</dialog>
```

Thumbnails: off:

```html
<div class="su-thumbs">
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="0" aria-label="Day one, open"><span class="su-thumb-pic"><img src="your-pictures/beach.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="1" aria-label="Day three, open"><span class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="2" aria-label="Day four, open"><span class="su-thumb-pic"><img src="your-pictures/chai.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="3" aria-label="Day five, open"><span class="su-thumb-pic"><img src="your-pictures/ramen.jpg" alt=""></span></button>
</div>

<dialog class="su-over" data-kind="viewer" id="my-pictures" aria-label="Pictures">
  <div class="su-panel" data-kind="viewer" tabindex="-1">
    <div class="su-viewer-top">
      <span class="su-viewer-count" aria-live="polite">1 of 4</span>
      <button type="button" class="su-x" data-zoom="-1" aria-label="Zoom out" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button>
      <button type="button" class="su-x" data-zoom="1" aria-label="Zoom in"><svg aria-hidden="true"><use href="#icon-add"/></svg></button>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-viewer-stage">
      <div class="su-viewer-track">
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/beach.jpg" alt="Day one"></div><figcaption><strong>Day one</strong>Nobody has a sunburn yet.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/mountains.jpg" alt="Day three"></div><figcaption><strong>Day three</strong>We took a wrong turn. A good one.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/chai.jpg" alt="Day four"></div><figcaption><strong>Day four</strong>The best thing we did all week.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/ramen.jpg" alt="Day five"></div><figcaption><strong>Day five</strong>Yes, again.</figcaption></figure>
      </div>
      <button type="button" class="su-viewer-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
      <button type="button" class="su-viewer-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
    </div>
  </div>
</dialog>
```

Zoom buttons: off:

```html
<div class="su-thumbs">
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="0" aria-label="Day one, open"><span class="su-thumb-pic"><img src="your-pictures/beach.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="1" aria-label="Day three, open"><span class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="2" aria-label="Day four, open"><span class="su-thumb-pic"><img src="your-pictures/chai.jpg" alt=""></span></button>
  <button type="button" class="su-thumb" data-size="large" data-opens="my-pictures" data-at="3" aria-label="Day five, open"><span class="su-thumb-pic"><img src="your-pictures/ramen.jpg" alt=""></span></button>
</div>

<dialog class="su-over" data-kind="viewer" id="my-pictures" aria-label="Pictures">
  <div class="su-panel" data-kind="viewer" tabindex="-1">
    <div class="su-viewer-top">
      <span class="su-viewer-count" aria-live="polite">1 of 4</span>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-viewer-stage">
      <div class="su-viewer-track">
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/beach.jpg" alt="Day one"></div><figcaption><strong>Day one</strong>Nobody has a sunburn yet.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/mountains.jpg" alt="Day three"></div><figcaption><strong>Day three</strong>We took a wrong turn. A good one.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/chai.jpg" alt="Day four"></div><figcaption><strong>Day four</strong>The best thing we did all week.</figcaption></figure>
        <figure class="su-viewer-slide"><div class="su-viewer-pic"><img src="your-pictures/ramen.jpg" alt="Day five"></div><figcaption><strong>Day five</strong>Yes, again.</figcaption></figure>
      </div>
      <button type="button" class="su-viewer-go" data-go="-1" aria-label="Previous" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-left"/></svg></button>
      <button type="button" class="su-viewer-go" data-go="1" aria-label="Next"><svg aria-hidden="true"><use href="#icon-right"/></svg></button>
    </div>
    <div class="su-viewer-foot"><div class="su-thumbs" role="radiogroup" aria-label="Pictures">
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/beach.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day one" checked></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/mountains.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day three"></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/chai.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day four"></div>
      <div class="su-thumb" data-size="small"><div class="su-thumb-pic"><img src="your-pictures/ramen.jpg" alt=""></div><input type="radio" name="my-pictures-at" aria-label="Day five"></div>
    </div></div>
  </div>
</dialog>
```

Tokens: `--su-image-viewer-…`

# Content

## Card

One dish, place or order, with a picture, a few words and something to do. Also called: tile dish product.

Card.  One thing with a picture, words and something to do.
.su-card-link is the name and also the whole card. Buttons on the card lie above it. data-way="side" puts the picture next to the words. data-off is for sold out.

Options:

- Type: place: see below; order: see below
- State: sold out: `data-off` `class="su-badge"` `data-tone="neutral"`
- Picture: side: `data-way="side"`
- Tag: off: without `class="su-badge su-card-tag"` `data-tone="brand"` `data-look="solid"`
- Save button: off: without `class="su-x su-card-save"` `type="checkbox"` `aria-label="Save Midnight ramen"`

```html
<article class="su-card">
  <div class="su-card-pic"><img src="your-pictures/ramen.jpg" alt=""><span class="su-badge su-card-tag" data-tone="brand" data-look="solid"><span>Bestseller</span></span></div>
  <div class="su-card-in">
    <div class="su-card-top"><span class="su-veg" data-is="nonveg" data-size="small" role="img" aria-label="Non-veg"></span><button type="button" class="su-card-link">Midnight ramen</button><span class="su-rating" data-size="small"><span class="su-badge" data-tone="neutral" data-look="outline" data-size="small" role="img" aria-label="4.6 of 5"><span class="su-star"></span><span>4.6</span></span></span></div>
    <p>Spicy enough to text your ex.</p>
    <div class="su-card-foot"><div class="su-price"><b>₹320</b></div><div class="su-stepper" role="group" aria-label="Midnight ramen" data-value="0" data-min="0" data-max="10">
        <button type="button" data-by="-1" aria-label="One less"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button>
        <output aria-live="polite">0</output>
        <button type="button" data-by="1" aria-label="One more"><svg aria-hidden="true"><use href="#icon-add"/></svg></button>
        <input type="hidden" name="example" value="0">
        <button type="button" class="su-stepper-add" data-by="1"><svg aria-hidden="true"><use href="#icon-add"/></svg>Add</button>
      </div></div>
  </div>
  <label class="su-x su-card-save"><input type="checkbox" aria-label="Save Midnight ramen"><svg aria-hidden="true"><use href="#icon-bookmark"/></svg></label>
</article>
```

Type: place:

```html
<article class="su-card">
  <div class="su-card-pic"><img src="your-pictures/biryani.jpg" alt=""><span class="su-badge su-card-tag" data-tone="error" data-look="solid"><span>50% off</span></span></div>
  <div class="su-card-in">
    <div class="su-card-top"><button type="button" class="su-card-link">Biryani Before Bed</button><span class="su-rating" data-size="small"><span class="su-badge" data-tone="neutral" data-look="outline" data-size="small" role="img" aria-label="4.8 of 5"><span class="su-star"></span><span>4.8</span></span></span></div>
    <p>Biryani, kebabs, bad decisions</p>
    <div class="su-card-foot"><p>25 min, 2 km away</p><p>₹300 for one</p></div>
  </div>
  <label class="su-x su-card-save"><input type="checkbox" aria-label="Save Biryani Before Bed"><svg aria-hidden="true"><use href="#icon-bookmark"/></svg></label>
</article>
```

Type: order:

```html
<article class="su-card">
  <div class="su-card-pic"><img src="your-pictures/burger.jpg" alt=""><span class="su-badge su-card-tag" data-tone="success" data-look="solid"><span>Delivered</span></span></div>
  <div class="su-card-in">
    <div class="su-card-top"><button type="button" class="su-card-link">Double trouble burger</button></div>
    <p>Delivered at 1:12 am. We don’t judge.</p>
    <div class="su-card-foot" data-wide><button type="button" class="btn" data-type="primary" data-size="md"><span class="lab">Help</span></button><button type="button" class="btn" data-type="secondary" data-size="md"><span class="lab">Order again</span></button></div>
  </div>
  <label class="su-x su-card-save"><input type="checkbox" aria-label="Save Double trouble burger"><svg aria-hidden="true"><use href="#icon-bookmark"/></svg></label>
</article>
```

Tokens: `--su-card-…`

## List item

A row with something in front, words, and something at the end. For settings, dishes and people. Also called: row cell.

List item.  A row with something in front, words, and something at the end. It can be a link, a button, or a label around a switch.
.su-list is the frame around the rows. data-plain leaves the frame out, data-lines puts a line between the rows, and data-size="large" makes them 45px for thumbs.

Options:

- In front: picture: without the `<svg>` icon; person: `class="su-avatar"` `data-size="40"` `data-tone="brand"`; nothing: without the `<svg>` icon
- At the end: words: without `data-go`; tick: `aria-pressed="false"` `data-tick` `aria-pressed="true"`; switch: see below; nothing: without `class="su-item-end"` `data-go`
- State: disabled: `disabled`
- Size: large: `data-size="large"`
- Second line: off: other words or numbers
- Lines: on: `data-lines`
- Frame: off: `data-plain`

```html
<ul class="su-list" data-corners>
  <li><button class="su-item" type="button"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg><span class="su-item-words">Your orders<small>23 of them, no regrets</small></span><span class="su-item-end" data-go><svg aria-hidden="true"><use href="#icon-chevron_right"/></svg></span></button></li>
  <li><button class="su-item" type="button"><svg aria-hidden="true"><use href="#icon-credit_card"/></svg><span class="su-item-words">Payment<small>Your bank is watching</small></span><span class="su-item-end" data-go><svg aria-hidden="true"><use href="#icon-chevron_right"/></svg></span></button></li>
  <li><button class="su-item" type="button"><svg aria-hidden="true"><use href="#icon-location_on"/></svg><span class="su-item-words">Addresses<small>Home, mind the cat</small></span><span class="su-item-end" data-go><svg aria-hidden="true"><use href="#icon-chevron_right"/></svg></span></button></li>
  <li><button class="su-item" type="button"><svg aria-hidden="true"><use href="#icon-notifications"/></svg><span class="su-item-words">Order updates<small>Only the tasty ones</small></span><span class="su-item-end" data-go><svg aria-hidden="true"><use href="#icon-chevron_right"/></svg></span></button></li>
</ul>
```

At the end: switch:

```html
<ul class="su-list" data-corners>
  <li><label class="su-item"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg><span class="su-item-words">Your orders<small>23 of them, no regrets</small></span><span class="flip"><input type="checkbox" role="switch" aria-label="Your orders" checked><span class="flip-track"><span class="flip-knob"></span></span></span></label></li>
  <li><label class="su-item"><svg aria-hidden="true"><use href="#icon-credit_card"/></svg><span class="su-item-words">Payment<small>Your bank is watching</small></span><span class="flip"><input type="checkbox" role="switch" aria-label="Payment"><span class="flip-track"><span class="flip-knob"></span></span></span></label></li>
  <li><label class="su-item"><svg aria-hidden="true"><use href="#icon-location_on"/></svg><span class="su-item-words">Addresses<small>Home, mind the cat</small></span><span class="flip"><input type="checkbox" role="switch" aria-label="Addresses"><span class="flip-track"><span class="flip-knob"></span></span></span></label></li>
  <li><label class="su-item"><svg aria-hidden="true"><use href="#icon-notifications"/></svg><span class="su-item-words">Order updates<small>Only the tasty ones</small></span><span class="flip"><input type="checkbox" role="switch" aria-label="Order updates" checked><span class="flip-track"><span class="flip-knob"></span></span></span></label></li>
</ul>
```

Tokens: `--su-list-item-…`

## Accordion

Questions that open to show their answer, so a long page stays short. Also called: faq expand collapse fold.

Accordion.  Questions that open to show their answer. The folding is in shared.css.
data-apart gives each question its own frame. data-one keeps only one open; that needs accordion.js.
Accordion behaviour.  With data-one on the .su-acc, opening one question closes the others. Arrow up and down, Home and End move between the questions.

Options:

- Look: apart: `data-apart`
- One at a time: off: without `data-one`
- Icons: on: `data-icons`

```html
<div class="su-acc" data-one>
  <div class="su-acc-part">
    <h3><button type="button" class="su-acc-top" data-fold aria-expanded="true" aria-controls="example-0"><span>Where is my food?</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button></h3>
    <div class="su-fold" id="example-0"><div class="su-acc-say"><p>Two streets away. Your rider is arguing with a cow, and the cow is winning.</p></div></div>
  </div>
  <div class="su-acc-part">
    <h3><button type="button" class="su-acc-top" data-fold aria-expanded="false" aria-controls="example-1"><span>Can I cancel?</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button></h3>
    <div class="su-fold" id="example-1"><div class="su-acc-say"><p>Yes, until the chef starts chopping. After that it’s yours, with love.</p></div></div>
  </div>
  <div class="su-acc-part">
    <h3><button type="button" class="su-acc-top" data-fold aria-expanded="false" aria-controls="example-2"><span>Why do I pay ₹5 for packing?</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button></h3>
    <div class="su-fold" id="example-2"><div class="su-acc-say"><p>So the soup stays in the soup.</p></div></div>
  </div>
  <div class="su-acc-part">
    <h3><button type="button" class="su-acc-top" data-fold aria-expanded="false" aria-controls="example-3"><span>Is the biryani really that spicy?</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button></h3>
    <div class="su-fold" id="example-3"><div class="su-acc-say"><p>The chef laughed when we asked. Take that as a yes.</p></div></div>
  </div>
</div>
```

Tokens: `--su-accordion-…`

## Rating

Give stars, or show how many something has. Also called: stars review.

Rating.  .su-stars shows a number as stars, with --value from 0 to 5, also halves and tenths. .su-star is one star.
.su-rate is for giving stars: five radio buttons, so it works with arrow keys. rating.js writes the words under them. The star is Hugeicons' own shape, filled in, because a line can't show 4.6.
Rating behaviour.  When someone gives stars it writes the data-say of that star under them. Event: "rating:change" with { value }, from 1 to 5.

Options:

- Type: stars: see below; short: see below; tag: see below; overview: see below
- State: error: `data-wrong`; disabled: `disabled`
- Size: small: `data-size="small"`; large: `data-size="large"`

```html
<fieldset class="su-rate">
  <legend>How was the ramen?</legend>
  <div class="su-rate-row">
    <label><input type="radio" name="example" value="1" data-say="Crime scene" aria-label="1 star: Crime scene"><i></i></label>
    <label><input type="radio" name="example" value="2" data-say="I’ve had better" aria-label="2 stars: I’ve had better"><i></i></label>
    <label><input type="radio" name="example" value="3" data-say="It was food" aria-label="3 stars: It was food"><i></i></label>
    <label><input type="radio" name="example" value="4" data-say="Would eat again" aria-label="4 stars: Would eat again"><i></i></label>
    <label><input type="radio" name="example" value="5" data-say="Marry the chef" aria-label="5 stars: Marry the chef"><i></i></label>
  </div>
  <output class="su-rate-say">Be honest. The chef can take it.</output>
</fieldset>
```

Type: stars:

```html
<span class="su-rating"><span class="su-stars" style="--value:4.6" role="img" aria-label="4.6 of 5"></span><b aria-hidden="true">4.6</b><span>2,104</span></span>
```

Type: short:

```html
<span class="su-rating"><span class="su-badge" data-tone="neutral" data-look="outline" role="img" aria-label="4.6 of 5"><span class="su-star"></span><span>4.6</span></span><span>2,104</span></span>
```

Type: tag:

```html
<span class="su-badge" data-tone="brand" data-look="solid" role="img" aria-label="4.6 of 5"><span class="su-star"></span><span>4.6</span></span>
```

Type: overview:

```html
<div class="su-rating-all">
  <div class="su-rating-sum"><b>4.6</b><span class="su-stars" style="--value:4.6" role="img" aria-label="4.6 of 5"></span><span>2,104 opinions</span></div>
  <ul class="su-rating-rows">
    <li><span>5</span><i style="--p:0.51"></i><span>51%</span></li>
    <li><span>4</span><i style="--p:0.43"></i><span>43%</span></li>
    <li><span>3</span><i style="--p:0.06"></i><span>6%</span></li>
    <li><span>2</span><i style="--p:0"></i><span>0%</span></li>
    <li><span>1</span><i style="--p:0"></i><span>0%</span></li>
  </ul>
</div>
```

Tokens: `--su-rating-…`

## Chart

Numbers as bars, a line or a donut. Also called: graph bars line donut pie spending analytics sparkline.

Chart.  Numbers as bars, a line or a donut. The numbers are in a table inside, so they can also be read without the drawing: chart.js draws them.
data-kind: "bar", "line", "donut", or "spark", a small line without words. With two or more columns, bars stand side by side and lines cross, and a legend appears.
data-before and data-after add words around a number, such as ₹ or km. data-goal="800" with data-goal-name="Budget" draws a line to stay under or to reach. Colours always come in the same order: 1 to 4, and grey for the rest. Never more than five. The height of the drawing is --tall.
Chart behaviour.  It works for every .su-chart, also ones added later: run SutraChart(element) for those, or after changing its table or attributes. The drawing moves to the new numbers. Point at it, press it or use the arrow keys to read one place. Event: "chart:point" with { index, label, values }, and index -1 when nothing is pointed at.

Options:

- Type: line: `data-kind="line"`; donut: see below; spark: `data-kind="spark"`
- Numbers: steps: `data-tone="info"`
- Two weeks: on: other words or numbers
- Goal line: on: `data-goal="800"` `data-goal-name="Budget"`
- Total: off: without `class="su-badge"` `data-tone="success"`
- On a card: off: without `data-boxed`

```html
<figure class="su-chart" data-kind="bar" data-boxed data-before="₹">
  <figcaption><span>Spent this week</span><strong>₹4,820</strong><span class="su-badge" data-tone="success"><span>12% less</span></span></figcaption>
  <table>
    <caption>Spent this week</caption>
    <thead><tr><th>Day</th><th>Spent</th></tr></thead>
    <tbody><tr><td>Mon</td><td>320</td></tr><tr><td>Tue</td><td>540</td></tr><tr><td>Wed</td><td>210</td></tr><tr><td>Thu</td><td>690</td></tr><tr><td>Fri</td><td>1240</td></tr><tr><td>Sat</td><td>1430</td></tr><tr><td>Sun</td><td>390</td></tr></tbody>
  </table>
</figure>
```

Type: donut:

```html
<figure class="su-chart" data-kind="donut" data-boxed data-before="₹">
  <figcaption><span>Where it went</span><strong>₹30,819</strong></figcaption>
  <table>
    <caption>Where it went</caption>
    <thead><tr><th>What</th><th>Spent</th></tr></thead>
    <tbody><tr><td>Food</td><td>8400</td></tr><tr><td>Rent</td><td>14000</td></tr><tr><td>Trips</td><td>5200</td></tr><tr><td>Songs</td><td>119</td></tr><tr><td>No idea</td><td>3100</td></tr></tbody>
  </table>
</figure>
```

Tokens: `--su-chart-…`

## Empty state

What people see when there is nothing: why, and what to do next. Also called: nothing blank zero.

Empty state.  What people see when there is nothing: why, and what to do next.
data-size="small" is for inside a list or a sheet. data-boxed puts a frame around it.

Options:

- Type: search: `data-tone="neutral"`; orders: other words or numbers; saved: other words or numbers; offline: `data-tone="warning"`; failed: `data-tone="error"`
- Size: small: `data-size="small"` `data-size="sm"`
- Second line: off: other words or numbers
- Button: off: see below
- Second button: on: see below
- Frame: on: `data-boxed`

```html
<div class="su-empty">
  <span class="su-empty-icon" data-tone="brand"><svg aria-hidden="true"><use href="#icon-shopping_bag"/></svg></span>
  <h3>Your cart is on a diet</h3>
  <p>Add something it will regret in the morning.</p>
  <div class="su-empty-do"><button type="button" class="btn" data-type="secondary" data-size="md"><span class="lab">Feed it</span></button></div>
</div>
```

Button: off:

```html
<div class="su-empty">
  <span class="su-empty-icon" data-tone="brand"><svg aria-hidden="true"><use href="#icon-shopping_bag"/></svg></span>
  <h3>Your cart is on a diet</h3>
  <p>Add something it will regret in the morning.</p>
</div>
```

Second button: on:

```html
<div class="su-empty">
  <span class="su-empty-icon" data-tone="brand"><svg aria-hidden="true"><use href="#icon-shopping_bag"/></svg></span>
  <h3>Your cart is on a diet</h3>
  <p>Add something it will regret in the morning.</p>
  <div class="su-empty-do"><button type="button" class="btn" data-type="primary" data-size="md"><span class="lab">See offers</span></button><button type="button" class="btn" data-type="secondary" data-size="md"><span class="lab">Feed it</span></button></div>
</div>
```

Tokens: `--su-empty-state-…`

# Food

## Veg marker

Veg, non-veg or has egg, at a glance. The square mark people know from Indian menus. Also called: vegetarian egg mark.

Veg and non-veg marker.  The square mark Indian menus use: a green dot is veg, a red triangle is non-veg, a yellow egg has egg.

Options:

- Type: non-veg: `data-is="nonveg"` `aria-label="Non-veg"`; egg: `data-is="egg"` `aria-label="Has egg"`
- Size: small: `data-size="small"`; medium: without `data-size="large"`
- Words: on: `class="su-veg-row"`
- Sold out: on: `data-off`

```html
<span class="su-veg" data-is="veg" data-size="large" role="img" aria-label="Veg"></span>
```

Tokens: `--su-veg-…`

## Price

What it costs, and how good the deal is. Ten ways to show it. Also called: cost money discount.

Price.  The number people pay is the largest and brightest. What it was before is crossed out and quiet.

Options:

- Type: was and now: see below; money saved: without `data-tag`; with a coupon: see below; for members: `data-tag="brand"`; free: see below; plain: see below; from: see below; for each: see below; sold out: see below
- Size: small: `data-size="small"`; medium: without `data-size="large"`
- One under the other: on: `data-stack`

```html
<div class="su-price" data-size="large"><b><span class="su-hide">Now </span>₹299</b><s><span class="su-hide">Was </span>₹399</s><em data-tag>25% off</em></div>
```

Type: was and now:

```html
<div class="su-price" data-size="large"><b><span class="su-hide">Now </span>₹299</b><s><span class="su-hide">Was </span>₹399</s></div>
```

Type: with a coupon:

```html
<div class="su-price" data-size="large"><b>₹399</b><span>₹299 with</span><em data-code>HUNGRY</em></div>
```

Type: free:

```html
<div class="su-price" data-size="large"><b>Free</b><s><span class="su-hide">Was </span>₹399</s></div>
```

Type: plain:

```html
<div class="su-price" data-size="large"><b>₹299</b></div>
```

Type: from:

```html
<div class="su-price" data-size="large"><span>From</span><b>₹299</b></div>
```

Type: for each:

```html
<div class="su-price" data-size="large"><b>₹299</b><span>for each plate</span></div>
```

Type: sold out:

```html
<div class="su-price" data-size="large" data-off><b>₹299</b><span>Sold out</span></div>
```

Tokens: `--su-price-…`

## Offer tag

Tells people about a deal. A tag, a ribbon, a strip or a coupon to copy. Also called: deal discount ribbon sale.

Offer tag.  Four shapes: .su-offer (a price tag), data-shape="ribbon" and "strip" for pictures, and .su-ticket (a coupon to copy). Ribbon and strip go inside something with position: relative, such as .su-offer-on.
Coupon behaviour: pressing a .su-ticket copies its data-code, says Copied for three seconds and sends "ticket:copy" with { code, copied }.

Options:

- Type: ribbon: see below; strip: see below; coupon: see below
- Colour: neutral: `data-tone="neutral"`; info: `data-tone="info"`; success: `data-tone="success"`; warning: `data-tone="warning"`; error: `data-tone="error"`
- Icon: on: with the `<svg>` icon

```html
<span class="su-offer" data-tone="brand">20% off</span>
```

Type: ribbon:

```html
<div class="su-offer-on">
  <img src="your-pictures/biryani.jpg" alt="Biryani">
  <span class="su-offer" data-tone="brand" data-shape="ribbon">Buy 1 get 1</span>
</div>
```

Type: strip:

```html
<div class="su-offer-on">
  <img src="your-pictures/biryani.jpg" alt="Biryani">
  <span class="su-offer" data-tone="brand" data-shape="strip">60% off up to ₹120</span>
</div>
```

Type: coupon:

```html
<button type="button" class="su-ticket" data-tone="brand" data-code="HUNGRY">
  <span><b>₹100 off</b><small>With code HUNGRY</small></span>
  <span class="su-ticket-copy"><span>Copy</span><span aria-hidden="true">Copied</span></span><span class="su-hide" role="status"></span>
</button>
```

Tokens: `--su-offer-…`

## Coupon card

A discount to use, with its rules folded away. Also called: promo code discount voucher.

Coupon card.  A ticket with what you get on the left, and the rest on the right.
data-state: "applied", "locked" (not enough in the cart yet) or "over". data-tone gives the left side its colour. The small print folds open with data-fold from shared.css. The corner stays 24px while it opens.
Coupon card behaviour. A button with data-apply uses the coupon, and pressing it again takes it off. Event: "coupon:change" with { code, applied }. preventDefault() stops it, for when your server says no.

Options:

- State: applied: `data-state="applied"` `data-type="primary"`; locked: `data-state="locked"` `class="su-coupon-bar"`; over: `data-state="over"`
- Colour: neutral: `data-tone="neutral"`; info: `data-tone="info"`; success: `data-tone="success"`; warning: `data-tone="warning"`; error: `data-tone="error"`
- Small print: off: see below

```html
<article class="su-coupon" data-tone="brand" data-code="HUNGRY">
  <div class="su-coupon-side"><b>50%</b>off</div>
  <div class="su-coupon-in">
    <div class="su-coupon-top"><span>Up to ₹120 off dinner<small role="status">On orders over ₹299</small></span><button type="button" class="btn" data-type="secondary" data-size="sm" data-apply><span class="lab">Apply</span></button></div>
    <div class="su-coupon-foot"><span class="su-coupon-code">HUNGRY</span><button type="button" class="su-coupon-more" data-fold aria-expanded="false" aria-controls="example-rules">Small print<svg aria-hidden="true"><use href="#icon-expand_more"/></svg></button></div>
    <div class="su-fold" id="example-rules"><ul><li>On orders over ₹299</li><li>Once per person, even if you ask nicely</li><li>Not together with other coupons</li></ul></div>
  </div>
</article>
```

Small print: off:

```html
<article class="su-coupon" data-tone="brand" data-code="HUNGRY">
  <div class="su-coupon-side"><b>50%</b>off</div>
  <div class="su-coupon-in">
    <div class="su-coupon-top"><span>Up to ₹120 off dinner<small role="status">On orders over ₹299</small></span><button type="button" class="btn" data-type="secondary" data-size="sm" data-apply><span class="lab">Apply</span></button></div>
    <div class="su-coupon-foot"><span class="su-coupon-code">HUNGRY</span></div>
  </div>
</article>
```

Tokens: `--su-coupon-…`

# Paying and delivery

## Cart bar

What is in the cart, and the way to pay. It stays at the bottom while people shop. Also called: basket checkout.

Cart bar.  Sits at the bottom of the screen while people shop. The whole yellow part is one button. Nested corners: the button has 12px and the bar 16px, because there are 4px between them. The same with or without the free delivery line.

Options:

- Pictures: on: `class="su-cart-pics"`
- Money saved: on: other words or numbers
- Free delivery bar: off: without `class="su-cart-more"`

```html
<div class="su-cart">
  <div class="su-cart-more" style="--p:0.64"><span>₹180 more and delivery is free</span><i></i></div>
  <button type="button" class="su-cart-go">
    <span>2 items</span>
    <span class="su-cart-view"><span data-roll="₹320">₹320</span></span>
    <span class="su-cart-view">View cart<svg aria-hidden="true"><use href="#icon-arrow_forward"/></svg></span>
  </button>
</div>
```

Tokens: `--su-cart-bar-…`

## Bill summary

What the food costs, what is added, what comes off and what is left to pay. Also called: receipt total checkout.

Bill summary.  What was ordered, what is added, what comes off and what is left to pay. The rows fold away.

Options:

- Open: off: `aria-expanded="false"`
- Coupon: off: `data-roll="₹677"`
- Free delivery: off: `data-roll="₹617"`
- Tip: on: `data-roll="₹607"`

```html
<section class="su-bill" aria-label="Bill">
  <button type="button" class="su-bill-top" data-fold aria-expanded="true"><span>The damage</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><dl>
    <div><dt>Food</dt><dd data-roll="₹640">₹640</dd></div>
    <div><dt>Delivery</dt><dd><s>₹40</s><em>Free</em></dd></div>
    <div><dt>Packing<small>So the soup stays in</small></dt><dd>₹5</dd></div>
    <div><dt>Taxes</dt><dd>₹32</dd></div>
    <div data-good><dt>Coupon HUNGRY</dt><dd>−₹100</dd></div>
  </dl></div>
  <div class="su-bill-pay"><span>To pay</span><span data-roll="₹577">₹577</span></div>
  <div class="su-bill-saved">You saved ₹140. Buy yourself something nice.</div>
</section>
```

Tokens: `--su-bill-…`

## Payment method

How people want to pay. One choice, and only the questions it needs. Also called: upi card checkout wallet cash.

Payment method.  It is a radio field, so radio.js checks it. Each way to pay is a .su-pay-way: a .su-pick label, and if needed a .su-fold after it that opens when it is chosen, such as for the CVV. A box starts 56px tall, so its corner is 12px and stays 12px when it opens.

Options:

- State: error: `aria-invalid="true"`; disabled: `data-disabled` `disabled`
- Second line: off: other words or numbers
- Bank asleep: off: without `disabled`
- Add a card: off: without `class="su-pick-pic"` `type="button"` `class="su-pay-way su-pay-add"` `data-add`

```html
<div class="field su-pay" data-radios data-required>
  <span class="field-label" id="example-label">How would you like to pay?</span>
  <div class="radios" role="radiogroup" aria-labelledby="example-label">
    <div class="su-pay-way"><label class="su-pick"><input type="radio" name="example" value="upi"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-smartphone"/></svg></span><span class="radio-text">UPI<small>asha@okbank</small></span><span class="radio-dot"></span></label></div>
    <div class="su-pay-way"><label class="su-pick"><input type="radio" name="example" value="card" checked><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-credit_card"/></svg></span><span class="radio-text">Card ending in 4242<small>Your bank is watching</small></span><span class="radio-dot"></span></label>
      <div class="su-fold"><div><div class="su-pay-more"><div class="field" data-text><div class="field-box"><input class="field-input" type="text" inputmode="numeric" maxlength="3" placeholder="CVV" aria-label="CVV" autocomplete="cc-csc"></div></div><span>The 3 digits on the back</span></div></div></div></div>
    <div class="su-pay-way"><label class="su-pick"><input type="radio" name="example" value="wallet"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-wallet"/></svg></span><span class="radio-text">Wallet<small>₹84 left. Be brave.</small></span><span class="radio-dot"></span></label></div>
    <div class="su-pay-way"><label class="su-pick"><input type="radio" name="example" value="bank" disabled><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-bank"/></svg></span><span class="radio-text">Net banking<small>The bank is asleep until 6 am</small></span><span class="radio-dot"></span></label></div>
    <div class="su-pay-way"><label class="su-pick"><input type="radio" name="example" value="cash"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-cash"/></svg></span><span class="radio-text">Cash on delivery<small>Exact change makes friends</small></span><span class="radio-dot"></span></label></div>
    <button type="button" class="su-pay-way su-pay-add" data-add><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-add"/></svg></span><span>Add a new card</span></button>
  </div>
  <div class="field-foot"><span class="field-help" id="example-help">We never keep your CVV</span><span class="field-error" id="example-error"><svg aria-hidden="true"><use href="#icon-info"/></svg>Pick one. The food can’t pay for itself.</span></div>
</div>
```

Tokens: `--su-payment-…`

## Address picker

Where the food should go. Also called: location delivery map.

Address picker.  The rows are .su-item, each a label around a radio button.
data-short shows only the chosen address, and the rest folds open below it with data-fold. The corner is 24px, or 16px when short, and stays while it opens.
Address picker behaviour. The browser handles choosing and the arrow keys. Event: "address:change" with { value }. When data-short, the button at the top shows the new address and the list closes, unless the arrow keys are still moving through it. A button with data-locate sends "address:locate" and waits. Then call SutraAddress.found(picker, 'Church Street') or SutraAddress.found(picker) when it didn't work.

Options:

- State: disabled: `disabled`
- Look: short: see below
- Location: off: see below
- Add new: off: see below
- Edit buttons: on: see below

```html
<div class="su-address">
  <button type="button" class="su-item" data-locate aria-pressed="false"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-my_location"/></svg></span><span class="su-item-words"><b>Use where I am</b><small>So we find the right gate</small></span></button>
  <hr>
  <ul class="su-list" data-plain role="radiogroup" aria-label="Your addresses">
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="home" checked><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span class="su-item-words"><b>Home</b><small>12, Church Street. Mind the cat.</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="work"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-work"/></svg></span><span class="su-item-words"><b>Work</b><small>4th floor, next to the sad plant</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="mum"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></span><span class="su-item-words"><b>Mum</b><small>She has already cooked</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="far" disabled><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-location_on"/></svg></span><span class="su-item-words"><b>Goa</b><small>Too far. The food would get a tan.</small></span><span class="radio-dot"></span></label></li>
  </ul>
  <hr>
  <button type="button" class="su-item" data-new><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-add"/></svg></span><span class="su-item-words"><b>Add a new address</b></span></button>
</div>
```

Look: short:

```html
<div class="su-address" data-short>
  <button type="button" class="su-item" data-fold aria-expanded="false" aria-controls="example-list"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span class="su-item-words"><b>Home</b><small>12, Church Street. Mind the cat.</small></span><span class="su-item-end su-turn"><svg aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button>
  <div class="su-fold" id="example-list"><div>
  <hr>
  <button type="button" class="su-item" data-locate aria-pressed="false"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-my_location"/></svg></span><span class="su-item-words"><b>Use where I am</b><small>So we find the right gate</small></span></button>
  <hr>
  <ul class="su-list" data-plain role="radiogroup" aria-label="Your addresses">
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="home" checked><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span class="su-item-words"><b>Home</b><small>12, Church Street. Mind the cat.</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="work"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-work"/></svg></span><span class="su-item-words"><b>Work</b><small>4th floor, next to the sad plant</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="mum"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></span><span class="su-item-words"><b>Mum</b><small>She has already cooked</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="far" disabled><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-location_on"/></svg></span><span class="su-item-words"><b>Goa</b><small>Too far. The food would get a tan.</small></span><span class="radio-dot"></span></label></li>
  </ul>
  <hr>
  <button type="button" class="su-item" data-new><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-add"/></svg></span><span class="su-item-words"><b>Add a new address</b></span></button>
  </div></div>
</div>
```

Location: off:

```html
<div class="su-address">
  
  <ul class="su-list" data-plain role="radiogroup" aria-label="Your addresses">
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="home" checked><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span class="su-item-words"><b>Home</b><small>12, Church Street. Mind the cat.</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="work"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-work"/></svg></span><span class="su-item-words"><b>Work</b><small>4th floor, next to the sad plant</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="mum"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></span><span class="su-item-words"><b>Mum</b><small>She has already cooked</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="far" disabled><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-location_on"/></svg></span><span class="su-item-words"><b>Goa</b><small>Too far. The food would get a tan.</small></span><span class="radio-dot"></span></label></li>
  </ul>
  <hr>
  <button type="button" class="su-item" data-new><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-add"/></svg></span><span class="su-item-words"><b>Add a new address</b></span></button>
</div>
```

Add new: off:

```html
<div class="su-address">
  <button type="button" class="su-item" data-locate aria-pressed="false"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-my_location"/></svg></span><span class="su-item-words"><b>Use where I am</b><small>So we find the right gate</small></span></button>
  <hr>
  <ul class="su-list" data-plain role="radiogroup" aria-label="Your addresses">
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="home" checked><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span class="su-item-words"><b>Home</b><small>12, Church Street. Mind the cat.</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="work"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-work"/></svg></span><span class="su-item-words"><b>Work</b><small>4th floor, next to the sad plant</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="mum"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></span><span class="su-item-words"><b>Mum</b><small>She has already cooked</small></span><span class="radio-dot"></span></label></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="far" disabled><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-location_on"/></svg></span><span class="su-item-words"><b>Goa</b><small>Too far. The food would get a tan.</small></span><span class="radio-dot"></span></label></li>
  </ul>
</div>
```

Edit buttons: on:

```html
<div class="su-address">
  <button type="button" class="su-item" data-locate aria-pressed="false"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-my_location"/></svg></span><span class="su-item-words"><b>Use where I am</b><small>So we find the right gate</small></span></button>
  <hr>
  <ul class="su-list" data-plain role="radiogroup" aria-label="Your addresses">
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="home" checked><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span class="su-item-words"><b>Home</b><small>12, Church Street. Mind the cat.</small></span><span class="radio-dot"></span></label><button type="button" class="su-x" data-edit aria-label="Change Home"><svg class="su-icon" aria-hidden="true"><use href="#icon-edit"/></svg></button></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="work"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-work"/></svg></span><span class="su-item-words"><b>Work</b><small>4th floor, next to the sad plant</small></span><span class="radio-dot"></span></label><button type="button" class="su-x" data-edit aria-label="Change Work"><svg class="su-icon" aria-hidden="true"><use href="#icon-edit"/></svg></button></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="mum"><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></span><span class="su-item-words"><b>Mum</b><small>She has already cooked</small></span><span class="radio-dot"></span></label><button type="button" class="su-x" data-edit aria-label="Change Mum"><svg class="su-icon" aria-hidden="true"><use href="#icon-edit"/></svg></button></li>
    <li role="none"><label class="su-item su-pick"><input type="radio" name="example" value="far" disabled><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-location_on"/></svg></span><span class="su-item-words"><b>Goa</b><small>Too far. The food would get a tan.</small></span><span class="radio-dot"></span></label><button type="button" class="su-x" data-edit aria-label="Change Goa"><svg class="su-icon" aria-hidden="true"><use href="#icon-edit"/></svg></button></li>
  </ul>
  <hr>
  <button type="button" class="su-item" data-new><span class="su-pick-pic"><svg aria-hidden="true"><use href="#icon-add"/></svg></span><span class="su-item-words"><b>Add a new address</b></span></button>
</div>
```

Tokens: `--su-address-…`

## Order tracker

Where the food is, when it comes and who brings it. Also called: delivery timeline steps status.

Order tracker.  Where the food is, when it comes and who brings it. The steps are .su-order-steps, one below the other with a time, or .su-track from progress.css, all in one row.
data-on is a step that has happened and aria-current="step" is where it is now. data-state="done" turns it green and "error" red.

Options:

- Where it is: placed: see below; cooking: see below; delivered: see below
- State: late: `data-roll="21 min"` `data-tone="warning"`; delivered: `data-state="done"` `data-roll="1:33 am"` `data-on`; cancelled: `data-state="error"` `data-roll="Cancelled"` `data-tone="error"`
- Look: row: see below
- Second line: off: other words or numbers
- Times: off: other words or numbers
- Rider: off: see below

```html
<section class="su-order" aria-label="Your order">
  <div class="su-order-top"><div role="status"><small>Arriving in</small><b data-roll="12 min">12 min</b></div><span class="su-badge" data-tone="success"><span>On time</span></span></div>
  <ol class="su-order-steps">
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span><span>Order placed</span><time>1:02 am</time></li>
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span><span>Cooking</span><time>1:05 am</time></li>
    <li data-on aria-current="step"><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span><span>On the way<small>Two streets and one cow away</small></span><time>1:21 am</time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span>Delivered</span><time>1:33 am</time></li>
  </ol>
  <div class="su-order-who"><span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""></span><span>Arjun Rao<small>Never gets lost</small></span><button type="button" class="su-x" aria-label="Write to Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-chat"/></svg></button><button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button></div>
</section>
```

Where it is: placed:

```html
<section class="su-order" aria-label="Your order">
  <div class="su-order-top"><div role="status"><small>Arriving in</small><b data-roll="31 min">31 min</b></div><span class="su-badge" data-tone="success"><span>On time</span></span></div>
  <ol class="su-order-steps">
    <li data-on aria-current="step"><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span><span>Order placed<small>No going back now</small></span><time>1:02 am</time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span><span>Cooking</span><time></time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span><span>On the way</span><time></time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span>Delivered</span><time>1:33 am</time></li>
  </ol>
  <div class="su-order-who"><span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""></span><span>Arjun Rao<small>Never gets lost</small></span><button type="button" class="su-x" aria-label="Write to Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-chat"/></svg></button><button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button></div>
</section>
```

Where it is: cooking:

```html
<section class="su-order" aria-label="Your order">
  <div class="su-order-top"><div role="status"><small>Arriving in</small><b data-roll="28 min">28 min</b></div><span class="su-badge" data-tone="success"><span>On time</span></span></div>
  <ol class="su-order-steps">
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span><span>Order placed</span><time>1:02 am</time></li>
    <li data-on aria-current="step"><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span><span>Cooking<small>The chef is humming</small></span><time>1:05 am</time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span><span>On the way</span><time></time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span>Delivered</span><time>1:33 am</time></li>
  </ol>
  <div class="su-order-who"><span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""></span><span>Arjun Rao<small>Never gets lost</small></span><button type="button" class="su-x" aria-label="Write to Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-chat"/></svg></button><button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button></div>
</section>
```

Where it is: delivered:

```html
<section class="su-order" aria-label="Your order" data-state="done">
  <div class="su-order-top"><div role="status"><small>Arrived at</small><b data-roll="1:33 am">1:33 am</b></div><span class="su-badge" data-tone="success"><span>Delivered</span></span></div>
  <ol class="su-order-steps">
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span><span>Order placed</span><time>1:02 am</time></li>
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span><span>Cooking</span><time>1:05 am</time></li>
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span><span>On the way</span><time>1:21 am</time></li>
    <li data-on aria-current="step"><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span>Delivered<small>Eat it while it’s hot</small></span><time>1:33 am</time></li>
  </ol>
  <div class="su-order-who"><span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""></span><span>Arjun Rao<small>Never gets lost</small></span><button type="button" class="su-x" aria-label="Write to Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-chat"/></svg></button><button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button></div>
</section>
```

Look: row:

```html
<section class="su-order" aria-label="Your order">
  <div class="su-order-top"><div role="status"><small>Arriving in</small><b data-roll="12 min">12 min</b></div><span class="su-badge" data-tone="success"><span>On time</span></span></div>
  <ol class="su-track" aria-label="Your order">
    <li data-on><span><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span>Placed</li>
    <li data-on><span><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span>Cooking</li>
    <li data-on aria-current="step"><span><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span>On the way</li>
    <li><span><svg aria-hidden="true"><use href="#icon-home"/></svg></span>Delivered</li>
  </ol>
  <div class="su-order-who"><span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""></span><span>Arjun Rao<small>Never gets lost</small></span><button type="button" class="su-x" aria-label="Write to Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-chat"/></svg></button><button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button></div>
</section>
```

Rider: off:

```html
<section class="su-order" aria-label="Your order">
  <div class="su-order-top"><div role="status"><small>Arriving in</small><b data-roll="12 min">12 min</b></div><span class="su-badge" data-tone="success"><span>On time</span></span></div>
  <ol class="su-order-steps">
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span><span>Order placed</span><time>1:02 am</time></li>
    <li data-on><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg></span><span>Cooking</span><time>1:05 am</time></li>
    <li data-on aria-current="step"><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg></span><span>On the way<small>Two streets and one cow away</small></span><time>1:21 am</time></li>
    <li><span class="su-order-mark"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span>Delivered</span><time>1:33 am</time></li>
  </ol>
</section>
```

Tokens: `--su-order-tracker-…`

## Chat

Talk to the rider, the kitchen or us. Mostly about the cat. Also called: message conversation bubble support.

Chat.
.su-chat holds the top bar, the messages in .su-chat-list, the quick replies and the box to write in. Every part but the list can be left out.
data-is on .su-chat says what the other person does: online, typing or away. data-horn="bottom" moves the horns to the bottom corner.
.su-msg is one message and data-mine one of your own, with data-state: sending, sent, delivered, read or failed.
Chat behaviour. Enter or the button sends, Shift and Enter starts a new line, and a quick reply sends itself. Events: "chat:send" with { text, message }, after the message is in the list as "sending", and "chat:retry" with { message }. SutraChat.add(chat, { text, mine, time, state })   puts a message in the list
SutraChat.mark(message, 'read')                    sending, sent, delivered, read or failed
SutraChat.quick(chat, ['On my way', 'Two minutes']) shows new quick replies, and none without a list
chat.dataset.is = 'typing'                         or online, or away for last seen

Options:

- Arjun is: typing: `data-is="typing"`; last seen: `data-is="away"`
- Your message is: sending: `data-state="sending"`; sent: `data-state="sent"`; delivered: `data-state="delivered"`; not sent: `type="button"` `data-state="failed"` `class="su-msg-again"`
- Horn: bottom: `data-horn="bottom"`
- Quick replies: off: `data-away`
- Top bar: off: see below
- Text box: off: see below

```html
<section class="su-chat" data-is="online" aria-label="Chat with Arjun">
  <header class="su-chat-top">
    <span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""><span class="su-avatar-mark"></span></span>
    <div class="su-chat-who"><b>Arjun Rao</b><small class="su-chat-is" role="status"><span data-when="online">Online</span><span data-when="typing">Typing…</span><span data-when="away">Last seen at 1:20 am</span></small></div>
    <button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button>
  </header>
  <div class="su-chat-list" role="log" aria-label="Messages" tabindex="0">
    <div class="su-chat-day">Today</div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>I have your biryani<span class="su-msg-meta"><time>1:17 am</time></span></p></div></div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>It smells unfair. Which gate?<span class="su-msg-meta"><time>1:18 am</time></span></p></div></div>
    <div class="su-msg" data-mine data-state="read"><div class="su-msg-box" data-corners><p>The blue one. Mind the cat.<span class="su-msg-meta"><time>1:19 am</time><svg aria-hidden="true"><use href="#icon-done_all"/></svg><span class="su-hide">Read</span></span></p></div></div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>Reached. The cat has seen me.<span class="su-msg-meta"><time>1:21 am</time></span></p></div></div>
    <div class="su-msg" data-typing aria-hidden="true"><div class="su-msg-box" data-corners><span class="su-msg-dots"><i></i><i></i><i></i></span></div></div>
  </div>
  <div class="su-chat-foot">
    <div class="su-chat-quick" role="group" aria-label="Quick replies"><div><button type="button" class="su-chip" data-reply><span>Coming down</span></button><button type="button" class="su-chip" data-reply><span>Leave it at the door</span></button><button type="button" class="su-chip" data-reply><span>Run</span></button><button type="button" class="su-chip" data-reply><span>Give the cat a hug</span></button></div></div>
    <form class="su-chat-write">
      <div class="field" data-text data-many data-max-rows="4"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Message" placeholder="Message Arjun" autocomplete="off"></textarea></div></div>
      <button class="btn" data-type="primary" aria-label="Send"><svg aria-hidden="true"><use href="#icon-send"/></svg></button>
    </form>
  </div>
</section>
```

Top bar: off:

```html
<section class="su-chat" data-is="online" aria-label="Chat with Arjun">
  <div class="su-chat-list" role="log" aria-label="Messages" tabindex="0">
    <div class="su-chat-day">Today</div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>I have your biryani<span class="su-msg-meta"><time>1:17 am</time></span></p></div></div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>It smells unfair. Which gate?<span class="su-msg-meta"><time>1:18 am</time></span></p></div></div>
    <div class="su-msg" data-mine data-state="read"><div class="su-msg-box" data-corners><p>The blue one. Mind the cat.<span class="su-msg-meta"><time>1:19 am</time><svg aria-hidden="true"><use href="#icon-done_all"/></svg><span class="su-hide">Read</span></span></p></div></div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>Reached. The cat has seen me.<span class="su-msg-meta"><time>1:21 am</time></span></p></div></div>
    <div class="su-msg" data-typing aria-hidden="true"><div class="su-msg-box" data-corners><span class="su-msg-dots"><i></i><i></i><i></i></span></div></div>
  </div>
  <div class="su-chat-foot">
    <div class="su-chat-quick" role="group" aria-label="Quick replies"><div><button type="button" class="su-chip" data-reply><span>Coming down</span></button><button type="button" class="su-chip" data-reply><span>Leave it at the door</span></button><button type="button" class="su-chip" data-reply><span>Run</span></button><button type="button" class="su-chip" data-reply><span>Give the cat a hug</span></button></div></div>
    <form class="su-chat-write">
      <div class="field" data-text data-many data-max-rows="4"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Message" placeholder="Message Arjun" autocomplete="off"></textarea></div></div>
      <button class="btn" data-type="primary" aria-label="Send"><svg aria-hidden="true"><use href="#icon-send"/></svg></button>
    </form>
  </div>
</section>
```

Text box: off:

```html
<section class="su-chat" data-is="online" aria-label="Chat with Arjun">
  <header class="su-chat-top">
    <span class="su-avatar" data-size="40" data-tone="brand"><span>A</span><img src="../assets/samples/face-1.svg" alt=""><span class="su-avatar-mark"></span></span>
    <div class="su-chat-who"><b>Arjun Rao</b><small class="su-chat-is" role="status"><span data-when="online">Online</span><span data-when="typing">Typing…</span><span data-when="away">Last seen at 1:20 am</span></small></div>
    <button type="button" class="su-x" aria-label="Call Arjun"><svg class="su-icon" aria-hidden="true"><use href="#icon-call"/></svg></button>
  </header>
  <div class="su-chat-list" role="log" aria-label="Messages" tabindex="0">
    <div class="su-chat-day">Today</div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>I have your biryani<span class="su-msg-meta"><time>1:17 am</time></span></p></div></div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>It smells unfair. Which gate?<span class="su-msg-meta"><time>1:18 am</time></span></p></div></div>
    <div class="su-msg" data-mine data-state="read"><div class="su-msg-box" data-corners><p>The blue one. Mind the cat.<span class="su-msg-meta"><time>1:19 am</time><svg aria-hidden="true"><use href="#icon-done_all"/></svg><span class="su-hide">Read</span></span></p></div></div>
    <div class="su-msg"><div class="su-msg-box" data-corners><p>Reached. The cat has seen me.<span class="su-msg-meta"><time>1:21 am</time></span></p></div></div>
    <div class="su-msg" data-typing aria-hidden="true"><div class="su-msg-box" data-corners><span class="su-msg-dots"><i></i><i></i><i></i></span></div></div>
  </div>
  <div class="su-chat-foot">
    <div class="su-chat-quick" role="group" aria-label="Quick replies"><div><button type="button" class="su-chip" data-reply><span>Coming down</span></button><button type="button" class="su-chip" data-reply><span>Leave it at the door</span></button><button type="button" class="su-chip" data-reply><span>Run</span></button><button type="button" class="su-chip" data-reply><span>Give the cat a hug</span></button></div></div>
  </div>
</section>
```

Tokens: `--su-chat-…`

# Finding the way

## Tabs

Parts of one page that take turns. Also called: tab panel section switch views.

Tabs.  Parts of one page that take turns, such as About, Reviews and Photos. To switch between whole screens of an app, use a tab bar. The box holds a list of buttons with role="tab", then a panel for each with role="tabpanel". The panels that wait are hidden.
data-size="small" is for tight places. data-wide shares the whole width. More tabs than fit can be scrolled sideways.
Tabs behaviour.  It works for every .su-tabset, also ones added later: run SutraTabs(element) for those, and SutraTabs(element, 1) to open the second tab. Arrow keys, Home and End move between the tabs. The panels follow aria-controls. Event: "tabs:change" with { index, id }, the id of the panel that is now open.

Options:

- State: disabled: `disabled`
- Size: small: `data-size="small"`
- Icons: on: with the `<svg>` icon
- Numbers: off: without `class="su-count"` `data-tone="brand"` `data-tone="neutral"`
- Full width: on: `data-wide`

```html
<div class="su-tabset">
  <div class="su-tabset-list" role="tablist" aria-label="About this flat">
    <button type="button" class="su-tabset-tab" role="tab" id="example-tab-1" aria-controls="example-1" aria-selected="true"><span>About</span></button>
    <button type="button" class="su-tabset-tab" role="tab" id="example-tab-2" aria-controls="example-2" aria-selected="false"><span>Reviews</span><span class="su-count" data-tone="brand">48</span></button>
    <button type="button" class="su-tabset-tab" role="tab" id="example-tab-3" aria-controls="example-3" aria-selected="false"><span>Photos</span><span class="su-count" data-tone="neutral">12</span></button>
  </div>
  <div class="su-tabset-panels">
    <div class="su-tabset-panel" role="tabpanel" id="example-1" aria-labelledby="example-tab-1" tabindex="0">Two beds, one balcony, and a neighbour with strong opinions about your music.</div>
    <div class="su-tabset-panel" role="tabpanel" id="example-2" aria-labelledby="example-tab-2" tabindex="0" hidden>People love the sofa. One person married it.</div>
    <div class="su-tabset-panel" role="tabpanel" id="example-3" aria-labelledby="example-tab-3" tabindex="0" hidden>Twelve photos. The cat is in eleven of them.</div>
  </div>
</div>
```

Tokens: `--su-tabs-…`

## Tab bar

The main places in an app, at the bottom of the screen. Three to five of them. Also called: bottom navigation tabs.

Tab bar.  The main places in an app, at the bottom of the screen. Three to five of them. The current one has aria-current="page", and the yellow marker follows it. data-look: "words" (icon and word), "pill" (only the current word) or "icons".

Options:

- Look: pill: `data-look="pill"`; icons: `data-look="icons"`
- How many: 3: without `class="su-tab"` `class="su-tab-pic"`; 4: without `class="su-tab"` `class="su-tab-pic"`
- Number on the cart: off: without `class="su-count"` `data-tone="brand"`

```html
<nav class="su-tabs" data-corners aria-label="Main">
  <a class="su-tab" href="#home" aria-current="page"><span class="su-tab-pic"><svg aria-hidden="true"><use href="#icon-home"/></svg></span><span>Home</span></a>
  <a class="su-tab" href="#search"><span class="su-tab-pic"><svg aria-hidden="true"><use href="#icon-search"/></svg></span><span>Search</span></a>
  <a class="su-tab" href="#cart"><span class="su-tab-pic"><svg aria-hidden="true"><use href="#icon-shopping_bag"/></svg><span class="su-count" data-tone="brand">3</span></span><span>Cart</span></a>
  <a class="su-tab" href="#orders"><span class="su-tab-pic"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg></span><span>Orders</span></a>
  <a class="su-tab" href="#you"><span class="su-tab-pic"><svg aria-hidden="true"><use href="#icon-person"/></svg></span><span>You</span></a>
</nav>
```

Tokens: `--su-tab-bar-…`

## App bar

The top of a screen: where you are, the way back and one or two actions. Also called: header top bar navigation.

App bar.  The top of a screen: where you are, the way back and one or two actions. Put it first inside the part that scrolls. app-bar.js adds data-scrolled, which draws the line under it and moves a large title up.
App bar behaviour: adds data-scrolled once the page, or the part that scrolls, has moved.

Options:

- Type: large: see below; place: see below; search: see below
- Back: off: without `type="button"` `class="su-x"` `aria-label="Back"`
- Actions: off: without `type="button"` `class="su-x"` `aria-label="Save"` `aria-label="Share"`
- Second line: on: other words or numbers
- Middle: on: `data-middle`

```html
<header class="su-appbar">
  <div class="su-appbar-row"><button type="button" class="su-x" aria-label="Back"><svg aria-hidden="true"><use href="#icon-arrow_back"/></svg></button><div class="su-appbar-title">Biryani Before Bed</div><button type="button" class="su-x" aria-label="Save"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></button><button type="button" class="su-x" aria-label="Share"><svg aria-hidden="true"><use href="#icon-share"/></svg></button></div>
</header>
```

Type: large:

```html
<header class="su-appbar">
  <div class="su-appbar-row"><button type="button" class="su-x" aria-label="Back"><svg aria-hidden="true"><use href="#icon-arrow_back"/></svg></button><div class="su-appbar-title" aria-hidden="true">Biryani Before Bed</div><button type="button" class="su-x" aria-label="Save"><svg aria-hidden="true"><use href="#icon-favorite"/></svg></button><button type="button" class="su-x" aria-label="Share"><svg aria-hidden="true"><use href="#icon-share"/></svg></button></div>
  <div class="su-appbar-big"><span role="heading" aria-level="1">Biryani Before Bed</span></div>
</header>
```

Type: place:

```html
<header class="su-appbar">
  <div class="su-appbar-row"><button type="button" class="su-appbar-place"><svg aria-hidden="true"><use href="#icon-location_on"/></svg><span><b>Home<svg aria-hidden="true"><use href="#icon-expand_more"/></svg></b><small>3rd floor, mind the cat</small></span></button><button type="button" class="su-x" aria-label="You"><svg aria-hidden="true"><use href="#icon-person"/></svg></button></div>
</header>
```

Type: search:

```html
<header class="su-appbar">
  <div class="su-appbar-row"><button type="button" class="su-x" aria-label="Back"><svg aria-hidden="true"><use href="#icon-arrow_back"/></svg></button><button type="button" class="su-appbar-find"><svg aria-hidden="true"><use href="#icon-search"/></svg><span>What are you craving?</span></button><button type="button" class="su-x" aria-label="Filters"><svg aria-hidden="true"><use href="#icon-tune"/></svg></button></div>
</header>
```

Tokens: `--su-app-bar-…`

## Breadcrumbs

The way back up, one step at a time. Also called: path navigation.

Breadcrumbs.  The way back up. The last one is where you are, so it isn't a link.
Breadcrumbs behaviour: the button with three dots shows the steps that were hidden, and the focus moves to the first of them.

Options:

- Between them: slash: `data-look="slash"`
- Home icon: off: without the `<svg>` icon
- Shorten: on: see below

```html
<nav class="su-crumbs" aria-label="Where you are"><ol>
  <li><a class="su-crumb" href="#home"><svg aria-hidden="true"><use href="#icon-home"/></svg>Home</a></li>
  <li><a class="su-crumb" href="#bengaluru">Bengaluru</a></li>
  <li><a class="su-crumb" href="#indiranagar">Indiranagar</a></li>
  <li><a class="su-crumb" href="#biryani">Biryani</a></li>
  <li><span aria-current="page">Biryani Before Bed</span></li>
</ol></nav>
```

Shorten: on:

```html
<nav class="su-crumbs" aria-label="Where you are"><ol>
  <li><a class="su-crumb" href="#home"><svg aria-hidden="true"><use href="#icon-home"/></svg>Home</a></li>
  <li><button type="button" class="su-crumb" data-more aria-label="Show 2 more"><svg aria-hidden="true"><use href="#icon-more_horiz"/></svg></button></li>
  <li hidden><a class="su-crumb" href="#bengaluru">Bengaluru</a></li>
  <li hidden><a class="su-crumb" href="#indiranagar">Indiranagar</a></li>
  <li><a class="su-crumb" href="#biryani">Biryani</a></li>
  <li><span aria-current="page">Biryani Before Bed</span></li>
</ol></nav>
```

Tokens: `--su-breadcrumbs-…`

## Pagination

Moves through a long list, one page at a time. Also called: pages next previous.

Pagination.  The number of boxes stays the same from page to page, so the arrows don't move under your finger.
Pagination behaviour. <nav class="su-pages" data-page="3" data-total="12"> fills itself. data-look="short" shows "3 of 12". SutraPages(element, 5) goes to a page from code. Event: "page:change" with { page }. Below 330px wide it shows five numbers instead of seven.

Options:

- Look: short: `data-look="short"`
- Size: small: `data-size="small"`

```html
<nav class="su-pages" data-page="1" data-total="12" aria-label="Pages"></nav>
```

Tokens: `--su-pagination-…`

## Side navigation

The places in a bigger app, down the side. On phones it opens as a drawer. Also called: sidebar drawer navigation.

Side navigation.  The places in a bigger app, down the side. The current one has aria-current="page".
data-narrow leaves only the icons. On small screens put it in a side sheet with data-side="left".
Side navigation behaviour: a button with data-narrower makes the .su-side around it narrow and wide again. Event: "side:change" with { narrow }. Folding parts use shared.js.

Options:

- Narrow: on: see below
- Menu open: off: `aria-expanded="false"`
- Numbers: off: without `class="su-count"` `data-tone="brand"`
- Heading: off: without `class="su-side-name"`

```html
<nav class="su-side" aria-label="Main">
  <div class="su-side-name">Kitchen</div>
  <a class="su-side-item" href="#home"><svg aria-hidden="true"><use href="#icon-home"/></svg><span>Home</span></a>
  <a class="su-side-item" href="#orders" aria-current="page"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg><span>Orders</span><span class="su-count" data-tone="brand">4</span></a>
  <button type="button" class="su-side-item" data-fold aria-expanded="true"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg><span>Menu</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><div class="su-side-sub">
    <a class="su-side-item" href="#starters"><span>Starters</span></a>
    <a class="su-side-item" href="#mains"><span>Mains</span></a>
    <a class="su-side-item" href="#desserts"><span>Desserts</span></a>
  </div></div>
  <a class="su-side-item" href="#riders"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg><span>Riders</span></a>
  <a class="su-side-item" href="#reviews"><svg aria-hidden="true"><use href="#icon-star"/></svg><span>Reviews</span><span class="su-count" data-tone="brand">12</span></a>
  <div class="su-side-end"><button type="button" class="su-side-item su-side-close" data-narrower aria-expanded="true"><svg aria-hidden="true"><use href="#icon-chevron_left"/></svg><span>Make it narrow</span></button></div>
</nav>
```

Narrow: on:

```html
<nav class="su-side" aria-label="Main" data-narrow>
  <div class="su-side-name">Kitchen</div>
  <a class="su-side-item" href="#home" title="Home"><svg aria-hidden="true"><use href="#icon-home"/></svg><span>Home</span></a>
  <a class="su-side-item" href="#orders" aria-current="page" title="Orders"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg><span>Orders</span><span class="su-count" data-tone="brand">4</span></a>
  <button type="button" class="su-side-item" data-fold aria-expanded="true"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg><span>Menu</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><div class="su-side-sub">
    <a class="su-side-item" href="#starters" title="Starters"><span>Starters</span></a>
    <a class="su-side-item" href="#mains" title="Mains"><span>Mains</span></a>
    <a class="su-side-item" href="#desserts" title="Desserts"><span>Desserts</span></a>
  </div></div>
  <a class="su-side-item" href="#riders" title="Riders"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg><span>Riders</span></a>
  <a class="su-side-item" href="#reviews" title="Reviews"><svg aria-hidden="true"><use href="#icon-star"/></svg><span>Reviews</span><span class="su-count" data-tone="brand">12</span></a>
  <div class="su-side-end"><button type="button" class="su-side-item su-side-close" data-narrower aria-expanded="false"><svg aria-hidden="true"><use href="#icon-chevron_left"/></svg><span>Make it narrow</span></button></div>
</nav>
```

Tokens: `--su-side-nav-…`

# On top of the page

## Dialog

Stops everything to ask one question. Use it when the answer matters. Also called: modal pop-up popup alert confirm.

Dialog, bottom sheet, side sheet and action sheet.  overlay.js opens them. <dialog class="su-over" data-kind="dialog | bottom | side | action"> covers the whole screen and holds one .su-panel. A <span class="su-panel-icon"> with an icon, first in the panel, puts everything in the middle.
Opens the dialog and the sheets. They cover the whole website, wherever they are in the page. A button with data-opens="id" opens the <dialog class="su-over" id="id">. Buttons inside with data-shut close it; data-shut="yes" says what was pressed. Escape, pressing outside and pulling the sheet away also close it. data-stay on the dialog turns those off. From code: SutraOpen(dialog) and SutraClose(dialog, 'why'). Events: "over:open" and "over:close" with { why }; preventDefault() on the second keeps it open.

Options:

- Type: delete: `data-shut="keep it"` `data-type="error"` `data-shut="delete"`; form: see below; picture: see below; icon: see below
- Size: large: `data-wide`
- Close: off: without `type="button"` `class="su-x"` `data-shut="close"` `aria-label="Close"`
- Wide buttons: on: `data-wide`
- Must choose: on: `data-stay`

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-dialog"><span class="lab">Open dialog</span></button>

<dialog class="su-over" data-kind="dialog" id="my-dialog" aria-labelledby="my-dialog-title" aria-describedby="my-dialog-text">
  <div class="su-panel" data-kind="dialog">
    <div class="su-panel-top"><h2 class="su-panel-title" id="my-dialog-title">Leave your biryani behind?</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body"><p id="my-dialog-text">It’s still hot, and it has done nothing wrong.</p></div>
    <div class="su-panel-foot"><button type="button" class="btn" data-type="primary" data-size="md" data-shut="stay"><span class="lab">Stay</span></button><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="leave"><span class="lab">Leave</span></button></div>
  </div>
</dialog>
```

Type: form:

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-dialog"><span class="lab">Open dialog</span></button>

<dialog class="su-over" data-kind="dialog" id="my-dialog" aria-labelledby="my-dialog-title" aria-describedby="my-dialog-text">
  <div class="su-panel" data-kind="dialog">
    <div class="su-panel-top"><h2 class="su-panel-title" id="my-dialog-title">Name this place</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body"><p id="my-dialog-text">So you don’t send lunch to your ex again.</p>
      <div class="field" data-text><label class="field-label" for="my-dialog-name">Name</label><div class="field-box"><input class="field-input" id="my-dialog-name" type="text" placeholder="Home, work, mum’s" autocomplete="off"></div></div></div>
    <div class="su-panel-foot"><button type="button" class="btn" data-type="primary" data-size="md" data-shut="cancel"><span class="lab">Cancel</span></button><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="save"><span class="lab">Save</span></button></div>
  </div>
</dialog>
```

Type: picture:

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-dialog"><span class="lab">Open dialog</span></button>

<dialog class="su-over" data-kind="dialog" id="my-dialog" aria-labelledby="my-dialog-title" aria-describedby="my-dialog-text">
  <div class="su-panel" data-kind="dialog">
    <img class="su-panel-pic" src="your-pictures/cake.jpg" alt="">
    <div class="su-panel-top"><h2 class="su-panel-title" id="my-dialog-title">Dessert is on us</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body"><p id="my-dialog-text">You’ve ordered ten times. We’re a little worried, but also proud.</p></div>
    <div class="su-panel-foot"><button type="button" class="btn" data-type="primary" data-size="md" data-shut="later"><span class="lab">Later</span></button><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="pick a cake"><span class="lab">Pick a cake</span></button></div>
  </div>
</dialog>
```

Type: icon:

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-dialog"><span class="lab">Open dialog</span></button>

<dialog class="su-over" data-kind="dialog" id="my-dialog" aria-labelledby="my-dialog-title" aria-describedby="my-dialog-text">
  <div class="su-panel" data-kind="dialog">
    <span class="su-panel-icon"><svg aria-hidden="true"><use href="#icon-sad"/></svg></span>
    <div class="su-panel-top"><h2 class="su-panel-title" id="my-dialog-title">We’re out of biryani</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body"><p id="my-dialog-text">The last plate just left. We watched it go.</p></div>
    <div class="su-panel-foot"><button type="button" class="btn" data-type="primary" data-size="md" data-shut="i’ll wait"><span class="lab">I’ll wait</span></button><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="see the rest"><span class="lab">See the rest</span></button></div>
  </div>
</dialog>
```

Tokens: `--su-dialog-…`

## Bottom sheet

Slides up from the bottom with more to choose or read. Also called: modal drawer pop-up popup filter refine sort narrow.

Dialog, bottom sheet, side sheet and action sheet.  overlay.js opens them. <dialog class="su-over" data-kind="dialog | bottom | side | action"> covers the whole screen and holds one .su-panel. A <span class="su-panel-icon"> with an icon, first in the panel, puts everything in the middle.
Opens the dialog and the sheets. They cover the whole website, wherever they are in the page. A button with data-opens="id" opens the <dialog class="su-over" id="id">. Buttons inside with data-shut close it; data-shut="yes" says what was pressed. Escape, pressing outside and pulling the sheet away also close it. data-stay on the dialog turns those off. From code: SutraOpen(dialog) and SutraClose(dialog, 'why'). Events: "over:open" and "over:close" with { why }; preventDefault() on the second keeps it open.

Options:

- Type: filters: see below; details: see below
- Handle: off: without `class="su-panel-grip"` `data-pull`

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-sheet"><span class="lab">Open bottom sheet</span></button>

<dialog class="su-over" data-kind="bottom" id="my-sheet" aria-labelledby="my-sheet-title">
  <div class="su-panel" data-kind="bottom">
    <div class="su-panel-grip" data-pull></div>
    <div class="su-panel-top" data-pull>
      <h2 class="su-panel-title" id="my-sheet-title">Make it yours</h2>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-panel-body">What goes in the sheet</div>
    <div class="su-panel-foot" data-wide><div class="su-stepper" role="group" aria-label="How many" data-value="1" data-min="1" data-max="10"><button type="button" data-by="-1" aria-label="One less"><svg aria-hidden="true"><use href="#icon-remove"/></svg></button><output aria-live="polite">1</output><button type="button" data-by="1" aria-label="One more"><svg aria-hidden="true"><use href="#icon-add"/></svg></button><input type="hidden" name="my-sheet-n" value="1"></div><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="added"><span class="lab">Add for ₹340</span></button></div>
  </div>
</dialog>
```

Type: filters:

```html
<button type="button" class="btn su-filter-open" data-type="secondary" data-size="md" data-opens="my-sheet" aria-haspopup="dialog"><svg aria-hidden="true"><use href="#icon-tune"/></svg><span class="lab">Filters</span><span class="su-count" data-tone="brand" data-value="0">0</span></button>

<dialog class="su-over" data-kind="bottom" id="my-sheet" aria-labelledby="my-sheet-title">
  <form class="su-panel su-filter" data-kind="bottom">
    <div class="su-panel-grip" data-pull></div>
    <div class="su-panel-top" data-pull><h2 class="su-panel-title" id="my-sheet-title">Narrow it down</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body">
      <fieldset class="su-filter-part"><legend>Sort by</legend><div class="su-chips"><label class="su-chip"><input type="radio" name="sort" value="For you" checked><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>For you</span></label><label class="su-chip"><input type="radio" name="sort" value="Nearest"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Nearest</span></label><label class="su-chip"><input type="radio" name="sort" value="Cheapest"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Cheapest</span></label></div></fieldset>
      <fieldset class="su-filter-part"><legend>Mood</legend><div class="su-chips"><label class="su-chip"><input type="checkbox" name="mood" value="Comfort"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Comfort</span></label><label class="su-chip"><input type="checkbox" name="mood" value="Healthy-ish"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Healthy-ish</span></label><label class="su-chip"><input type="checkbox" name="mood" value="Cheat day"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Cheat day</span></label><label class="su-chip"><input type="checkbox" name="mood" value="Broke"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Broke</span></label></div></fieldset>
      <fieldset class="su-filter-part"><div class="field" data-slide data-before="₹"><div class="su-slide-top"><span class="field-label">At most, for one</span><output></output></div><div class="su-slide"><div class="su-slide-track"></div><input type="range" name="price" min="0" max="1000" step="50" value="1000" aria-label="At most, for one"><span class="su-slide-knob"></span></div></div></fieldset>
      <fieldset class="su-filter-part"><legend>Time</legend><div class="su-chips"><label class="su-chip"><input type="checkbox" name="time" value="Under 30 min"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Under 30 min</span></label><label class="su-chip"><input type="checkbox" name="time" value="I can wait"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>I can wait</span></label></div></fieldset>
    </div>
    <div class="su-panel-foot" data-wide><button type="button" class="btn" data-type="primary" data-size="md" data-wipe><span class="lab">Clear all</span></button><button type="submit" class="btn" data-type="secondary" data-size="md"><span class="lab">Show <span data-total data-roll="24">24</span> places</span></button></div>
  </form>
</dialog>
```

Type: details:

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-sheet"><span class="lab">Open bottom sheet</span></button>

<dialog class="su-over" data-kind="bottom" id="my-sheet" aria-labelledby="my-sheet-title">
  <div class="su-panel" data-kind="bottom">
    <div class="su-panel-grip" data-pull></div>
    <div class="su-panel-top" data-pull>
      <h2 class="su-panel-title" id="my-sheet-title">Biryani Before Bed</h2>
      <button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button>
    </div>
    <div class="su-panel-body">What goes in the sheet</div>
    <div class="su-panel-foot" data-wide><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="added"><span class="lab">Add for ₹340</span></button></div>
  </div>
</dialog>
```

Tokens: `--su-bottom-sheet-…`

## Side sheet

Slides in from the side, for a cart, news or filters. Also called: drawer panel modal filter refine narrow.

Dialog, bottom sheet, side sheet and action sheet.  overlay.js opens them. <dialog class="su-over" data-kind="dialog | bottom | side | action"> covers the whole screen and holds one .su-panel. A <span class="su-panel-icon"> with an icon, first in the panel, puts everything in the middle.
Opens the dialog and the sheets. They cover the whole website, wherever they are in the page. A button with data-opens="id" opens the <dialog class="su-over" id="id">. Buttons inside with data-shut close it; data-shut="yes" says what was pressed. Escape, pressing outside and pulling the sheet away also close it. data-stay on the dialog turns those off. From code: SutraOpen(dialog) and SutraClose(dialog, 'why'). Events: "over:open" and "over:close" with { why }; preventDefault() on the second keeps it open.

Options:

- Type: news: `data-type="primary"`; filters: see below
- Side: left: `data-side="left"`
- Button at the bottom: off: see below

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-sheet"><span class="lab">Open side sheet</span></button>

<dialog class="su-over" data-kind="side" id="my-sheet" aria-labelledby="my-sheet-title">
  <div class="su-panel" data-kind="side">
    <div class="su-panel-top" data-pull><h2 class="su-panel-title" id="my-sheet-title">Your cart</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body">What goes in the sheet</div>
    <div class="su-panel-foot" data-wide><button type="button" class="btn" data-type="secondary" data-size="md" data-shut="done"><span class="lab">Pay ₹1,020</span></button></div>
  </div>
</dialog>
```

Type: filters:

```html
<button type="button" class="btn su-filter-open" data-type="secondary" data-size="md" data-opens="my-sheet" aria-haspopup="dialog"><svg aria-hidden="true"><use href="#icon-tune"/></svg><span class="lab">Filters</span><span class="su-count" data-tone="brand" data-value="0">0</span></button>

<dialog class="su-over" data-kind="side" id="my-sheet" aria-labelledby="my-sheet-title">
  <form class="su-panel su-filter" data-kind="side">
    <div class="su-panel-top" data-pull><h2 class="su-panel-title" id="my-sheet-title">Narrow it down</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body">
      <fieldset class="su-filter-part"><legend>Sort by</legend><div class="su-chips"><label class="su-chip"><input type="radio" name="sort" value="For you" checked><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>For you</span></label><label class="su-chip"><input type="radio" name="sort" value="Nearest"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Nearest</span></label><label class="su-chip"><input type="radio" name="sort" value="Cheapest"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Cheapest</span></label></div></fieldset>
      <fieldset class="su-filter-part"><legend>Mood</legend><div class="su-chips"><label class="su-chip"><input type="checkbox" name="mood" value="Comfort"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Comfort</span></label><label class="su-chip"><input type="checkbox" name="mood" value="Healthy-ish"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Healthy-ish</span></label><label class="su-chip"><input type="checkbox" name="mood" value="Cheat day"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Cheat day</span></label><label class="su-chip"><input type="checkbox" name="mood" value="Broke"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Broke</span></label></div></fieldset>
      <fieldset class="su-filter-part"><div class="field" data-slide data-before="₹"><div class="su-slide-top"><span class="field-label">At most, for one</span><output></output></div><div class="su-slide"><div class="su-slide-track"></div><input type="range" name="price" min="0" max="1000" step="50" value="1000" aria-label="At most, for one"><span class="su-slide-knob"></span></div></div></fieldset>
      <fieldset class="su-filter-part"><legend>Time</legend><div class="su-chips"><label class="su-chip"><input type="checkbox" name="time" value="Under 30 min"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>Under 30 min</span></label><label class="su-chip"><input type="checkbox" name="time" value="I can wait"><svg class="su-chip-tick" aria-hidden="true"><use href="#icon-check"/></svg><span>I can wait</span></label></div></fieldset>
    </div>
    <div class="su-panel-foot" data-wide><button type="button" class="btn" data-type="primary" data-size="md" data-wipe><span class="lab">Clear all</span></button><button type="submit" class="btn" data-type="secondary" data-size="md"><span class="lab">Show <span data-total data-roll="24">24</span> places</span></button></div>
  </form>
</dialog>
```

Button at the bottom: off:

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-sheet"><span class="lab">Open side sheet</span></button>

<dialog class="su-over" data-kind="side" id="my-sheet" aria-labelledby="my-sheet-title">
  <div class="su-panel" data-kind="side">
    <div class="su-panel-top" data-pull><h2 class="su-panel-title" id="my-sheet-title">Your cart</h2><button type="button" class="su-x" data-shut="close" aria-label="Close"><svg aria-hidden="true"><use href="#icon-close"/></svg></button></div>
    <div class="su-panel-body">What goes in the sheet</div>
  </div>
</dialog>
```

Tokens: `--su-side-sheet-…`

## Action sheet

A short list of things to do with something, on a phone. Also called: menu options modal.

Dialog, bottom sheet, side sheet and action sheet.  overlay.js opens them. <dialog class="su-over" data-kind="dialog | bottom | side | action"> covers the whole screen and holds one .su-panel. A <span class="su-panel-icon"> with an icon, first in the panel, puts everything in the middle.
Opens the dialog and the sheets. They cover the whole website, wherever they are in the page. A button with data-opens="id" opens the <dialog class="su-over" id="id">. Buttons inside with data-shut close it; data-shut="yes" says what was pressed. Escape, pressing outside and pulling the sheet away also close it. data-stay on the dialog turns those off. From code: SutraOpen(dialog) and SutraClose(dialog, 'why'). Events: "over:open" and "over:close" with { why }; preventDefault() on the second keeps it open.

Options:

- Icons: off: without the `<svg>` icon
- Title: off: `aria-label="What next?"`
- Risky action: off: without `type="button"` `data-danger` `data-shut="cancel order"`

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-opens="my-actions"><span class="lab">Open action sheet</span></button>

<dialog class="su-over" data-kind="action" id="my-actions" aria-labelledby="my-actions-title">
  <div class="su-panel" data-kind="action">
    <div class="su-act">
      <div class="su-act-title" id="my-actions-title" data-pull>Biryani Before Bed, ₹340</div>
      <button type="button" data-shut="Order it again"><svg aria-hidden="true"><use href="#icon-replay"/></svg>Order it again</button>
      <button type="button" data-shut="See the bill"><svg aria-hidden="true"><use href="#icon-receipt_long"/></svg>See the bill</button>
      <button type="button" data-shut="Complain nicely"><svg aria-hidden="true"><use href="#icon-chat"/></svg>Complain nicely</button>
      <button type="button" data-danger data-shut="cancel order"><svg aria-hidden="true"><use href="#icon-delete"/></svg>Cancel the order</button>
    </div>
    <div class="su-act"><button type="button" data-shut="close">Never mind</button></div>
  </div>
</dialog>
```

Tokens: `--su-action-sheet-…`

## Menu

A short list of things to do that opens beside a button. Also called: dropdown options context pop-up popup.

Menu.  A short list of things to do that opens beside a button. It lies above everything on the page.
Menu behaviour. <button popovertarget="more">…</button> <div class="su-menu" id="more" popover role="menu"> with .su-menu-item buttons inside.
data-side ("bottom", "top", "left", "right") and data-align ("start", "middle", "end") on the menu say where it goes. Items with role="menuitemcheckbox" stay open and get a tick. Event: "menu:pick" with { item, checked }.

Options:

- Type: choices: see below
- Opens: top: `data-side="top"`; left: `data-side="left"`; right: `data-side="right"`
- Lined up with the button: middle: `data-align="middle"`; end: `data-align="end"`
- Icons: off: without the `<svg>` icon
- Risky action: off: without `type="button"` `class="su-menu-item"` `role="menuitem"` `data-danger`
- Keys: on: other words or numbers

```html
<button type="button" class="btn" data-type="secondary" data-size="md" popovertarget="my-menu" aria-haspopup="menu" aria-expanded="false"><span class="lab">Open menu</span></button>
<div class="su-menu" id="my-menu" popover role="menu" data-corners>
  <button type="button" class="su-menu-item" role="menuitem"><svg aria-hidden="true"><use href="#icon-replay"/></svg><span>Order it again</span></button>
  <button type="button" class="su-menu-item" role="menuitem"><svg aria-hidden="true"><use href="#icon-share"/></svg><span>Share with friends</span></button>
  <button type="button" class="su-menu-item" role="menuitem"><svg aria-hidden="true"><use href="#icon-help"/></svg><span>Get help</span></button>
  <button type="button" class="su-menu-item" role="menuitem" aria-disabled="true"><svg aria-hidden="true"><use href="#icon-star"/></svg><span>Rate it later</span></button>
  <hr>
  <button type="button" class="su-menu-item" role="menuitem" data-danger><svg aria-hidden="true"><use href="#icon-delete"/></svg><span>Forget I ate this</span></button>
</div>
```

Type: choices:

```html
<button type="button" class="btn" data-type="secondary" data-size="md" popovertarget="my-menu" aria-haspopup="menu" aria-expanded="false"><span class="lab">Open menu</span></button>
<div class="su-menu" id="my-menu" popover role="menu" data-corners>
  <button type="button" class="su-menu-item" role="menuitemcheckbox" aria-checked="true"><span>Hide spicy things</span><svg class="su-menu-tick" aria-hidden="true"><use href="#icon-check"/></svg></button>
  <button type="button" class="su-menu-item" role="menuitemcheckbox" aria-checked="false"><span>Only places nearby</span><svg class="su-menu-tick" aria-hidden="true"><use href="#icon-check"/></svg></button>
  <button type="button" class="su-menu-item" role="menuitemcheckbox" aria-checked="false"><span>Pretend I’m on a diet</span><svg class="su-menu-tick" aria-hidden="true"><use href="#icon-check"/></svg></button>
</div>
```

Tokens: `--su-menu-…`

## Tooltip

A few extra words when you point at something. Also called: hint popover info.

Tooltip.  A few words about something, shown when you point at it or tab to it. tooltip.js makes the box.
Tooltip behaviour.  Add data-tip="Words" to a button, a link or anything you can tab to.
data-tip-title adds a first line, data-tip-side picks "top", "bottom", "left" or "right". It waits a moment before it shows, and not at all when you go straight to the next one. Escape hides it. On touch it shows on a long press.
data-tip-press shows it on a press instead, for a button that has nothing else to do. It stays until the next press, or until the focus leaves.

Options:

- Side: bottom: `data-tip-side="bottom"`; left: `data-tip-side="left"`; right: `data-tip-side="right"`
- Title: on: `data-tip-title="Packing, ₹5"`
- On a press: on: `data-tip-press`

```html
<button type="button" class="btn" data-type="secondary" data-size="md" data-tip="It’s just water and optimism"><span class="lab">Point at me</span></button>
```

Tokens: `--su-tooltip-…`

# AI input

## Prompt input

Ask the AI for anything, and bring your own files. Also called: chat composer ask textarea.

Prompt input.  Where you ask the AI for something: words, files and what it may use.
data-busy turns the send button into a stop button. The whole box can be pressed to write.
Prompt input behaviour. Enter sends, Shift and Enter starts a new line, and Escape stops an answer. Files can be picked or dropped on the box. Events: "prompt:send" with { text, uses } where uses are the chips that are on, "prompt:stop", and "prompt:files" with { files, added } when files change. Put data-busy on the box while the answer is coming.

Options:

- State: working: `data-busy` `aria-label="Stop"`; disabled: `data-state="disabled"` `disabled`
- Files: off: see below
- Tools: off: without `class="su-chip"` `data-size="small"` `type="checkbox"`
- Voice: off: see below

```html
<form class="su-ai su-prompt" aria-label="Ask the kitchen">
  <div class="su-prompt-files"><span class="su-prompt-file" data-closable><img src="your-pictures/ramen.jpg" alt=""><span>fridge.jpg<small>1.2 MB</small></span><button type="button" class="su-x" data-close aria-label="Remove fridge.jpg"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></span><span class="su-prompt-file" data-closable><span class="su-prompt-kind"><svg class="su-icon" aria-hidden="true"><use href="#icon-file"/></svg></span><span>allergies.pdf<small>84 KB</small></span><button type="button" class="su-x" data-close aria-label="Remove allergies.pdf"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></span></div>
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="2" aria-label="Your question" placeholder="What can I cook with one egg and regret?"></textarea></div></div>
  <div class="su-prompt-foot">
    <label class="su-x"><svg class="su-icon" aria-hidden="true"><use href="#icon-attach"/></svg><input type="file" multiple aria-label="Add files"></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="web"><svg aria-hidden="true"><use href="#icon-globe"/></svg><span>Search</span></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="think"><svg aria-hidden="true"><use href="#icon-brain"/></svg><span>Think hard</span></label>
    <span class="su-prompt-end"><button type="button" class="su-x" data-write aria-label="Say it and I write it down"><svg class="su-icon" aria-hidden="true"><use href="#icon-mic"/></svg></button><button type="button" class="su-x" data-talk aria-label="Talk with the AI"><svg class="su-icon" aria-hidden="true"><use href="#icon-audio_wave"/></svg></button><button class="btn su-prompt-send" data-type="secondary" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11C6 11 10.42 5 12 5C13.58 5 18 11 18 11M12 5.5V19"/></svg></button></span>
    <div class="su-voice" data-for="write" role="group" aria-label="Voice input"><button type="button" class="su-x" data-cancel aria-label="Never mind"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button><span class="su-voice-wave" aria-hidden="true"></span><span class="su-voice-time">0:00</span><button type="button" class="btn" data-type="secondary" data-done aria-label="Write it down"><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button></div>
    <div class="su-voice" data-for="talk" role="group" aria-label="Talking with the AI"><button type="button" class="su-x" data-mute aria-label="Mute" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-mic"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-mic_off"/></svg></button><span class="su-voice-wave" aria-hidden="true"></span><span class="su-voice-turn" role="status"><span data-turn="you">Your turn</span><span data-turn="ai">Talking</span><span data-turn="muted">Muted</span></span><button type="button" class="btn" data-type="secondary" data-end><span class="lab">End</span></button></div>
  </div>
</form>
```

Files: off:

```html
<form class="su-ai su-prompt" aria-label="Ask the kitchen">
  <div class="su-prompt-files"></div>
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="2" aria-label="Your question" placeholder="What can I cook with one egg and regret?"></textarea></div></div>
  <div class="su-prompt-foot">
    <label class="su-x"><svg class="su-icon" aria-hidden="true"><use href="#icon-attach"/></svg><input type="file" multiple aria-label="Add files"></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="web"><svg aria-hidden="true"><use href="#icon-globe"/></svg><span>Search</span></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="think"><svg aria-hidden="true"><use href="#icon-brain"/></svg><span>Think hard</span></label>
    <span class="su-prompt-end"><button type="button" class="su-x" data-write aria-label="Say it and I write it down"><svg class="su-icon" aria-hidden="true"><use href="#icon-mic"/></svg></button><button type="button" class="su-x" data-talk aria-label="Talk with the AI"><svg class="su-icon" aria-hidden="true"><use href="#icon-audio_wave"/></svg></button><button class="btn su-prompt-send" data-type="secondary" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11C6 11 10.42 5 12 5C13.58 5 18 11 18 11M12 5.5V19"/></svg></button></span>
    <div class="su-voice" data-for="write" role="group" aria-label="Voice input"><button type="button" class="su-x" data-cancel aria-label="Never mind"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button><span class="su-voice-wave" aria-hidden="true"></span><span class="su-voice-time">0:00</span><button type="button" class="btn" data-type="secondary" data-done aria-label="Write it down"><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button></div>
    <div class="su-voice" data-for="talk" role="group" aria-label="Talking with the AI"><button type="button" class="su-x" data-mute aria-label="Mute" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-mic"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-mic_off"/></svg></button><span class="su-voice-wave" aria-hidden="true"></span><span class="su-voice-turn" role="status"><span data-turn="you">Your turn</span><span data-turn="ai">Talking</span><span data-turn="muted">Muted</span></span><button type="button" class="btn" data-type="secondary" data-end><span class="lab">End</span></button></div>
  </div>
</form>
```

Voice: off:

```html
<form class="su-ai su-prompt" aria-label="Ask the kitchen">
  <div class="su-prompt-files"><span class="su-prompt-file" data-closable><img src="your-pictures/ramen.jpg" alt=""><span>fridge.jpg<small>1.2 MB</small></span><button type="button" class="su-x" data-close aria-label="Remove fridge.jpg"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></span><span class="su-prompt-file" data-closable><span class="su-prompt-kind"><svg class="su-icon" aria-hidden="true"><use href="#icon-file"/></svg></span><span>allergies.pdf<small>84 KB</small></span><button type="button" class="su-x" data-close aria-label="Remove allergies.pdf"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></span></div>
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="2" aria-label="Your question" placeholder="What can I cook with one egg and regret?"></textarea></div></div>
  <div class="su-prompt-foot">
    <label class="su-x"><svg class="su-icon" aria-hidden="true"><use href="#icon-attach"/></svg><input type="file" multiple aria-label="Add files"></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="web"><svg aria-hidden="true"><use href="#icon-globe"/></svg><span>Search</span></label>
    <label class="su-chip" data-size="small"><input type="checkbox" value="think"><svg aria-hidden="true"><use href="#icon-brain"/></svg><span>Think hard</span></label>
    <span class="su-prompt-end"><button class="btn su-prompt-send" data-type="secondary" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11C6 11 10.42 5 12 5C13.58 5 18 11 18 11M12 5.5V19"/></svg></button></span>
  </div>
</form>
```

Tokens: `--su-prompt-input-…`

## Model selector

Pick who answers: the quick one or the clever one. Also called: dropdown llm picker.

Model selector.  Which AI answers, with what each one is good at. The list is a pop-up, so it has the shadow.
Model selector behaviour.  The button opens the list, a press or Enter picks, and Escape or a press outside closes it. Event: "model:change" with { value }.

Options:

- Button: secondary: `data-type="secondary"`; outline: `data-type="outline"`
- Size: sm: `data-size="sm"`; lg: `data-size="lg"`
- Fast and clever: off: without `class="su-model-how"` `data-on`

```html
<div class="su-model">
  <button type="button" class="btn" data-type="primary" data-size="md" aria-haspopup="true" aria-expanded="false"><svg aria-hidden="true"><use href="#icon-sparkles"/></svg><span class="lab">Sutra Meal</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-model-list" popover>
    <div role="radiogroup" aria-label="Which AI answers">
      <label class="su-item su-pick"><input type="radio" name="example-model" value="snack"><span class="su-item-words"><span data-name>Sutra Snack</span><small>Quick answers, few crumbs</small><span class="su-model-how"><span>Fast <i data-on></i><i data-on></i><i data-on></i></span><span>Clever <i data-on></i><i></i><i></i></span></span></span><span class="radio-dot"></span></label>
      <label class="su-item su-pick"><input type="radio" name="example-model" value="meal" checked><span class="su-item-words"><span data-name>Sutra Meal</span><small>Good at almost everything</small><span class="su-model-how"><span>Fast <i data-on></i><i data-on></i><i></i></span><span>Clever <i data-on></i><i data-on></i><i></i></span></span></span><span class="radio-dot"></span></label>
      <label class="su-item su-pick"><input type="radio" name="example-model" value="feast"><span class="su-item-words"><span data-name>Sutra Feast</span><small>Thinks long. Brings dessert.</small><span class="su-model-how"><span>Fast <i data-on></i><i></i><i></i></span><span>Clever <i data-on></i><i data-on></i><i data-on></i></span></span></span><span class="radio-dot"></span></label>
      <label class="su-item su-pick"><input type="radio" name="example-model" value="gran" disabled><span class="su-item-words"><span data-name>Sutra Gran</span><small>Only for members. Knows best.</small><span class="su-model-how"><span>Fast <i data-on></i><i></i><i></i></span><span>Clever <i data-on></i><i data-on></i><i data-on></i></span></span></span><span class="radio-dot"></span></label>
    </div>
  </div>
</div>
```

Tokens: `--su-model-selector-…`

## Suggestions

For when the page is empty and so is your stomach. Also called: prompts quick replies starters.

Suggestions.  Something to ask when the page is still empty.
data-look="list" puts them under each other. data-look="small" is one row of small chips without icons, for right above the box people write in: add chip.css. data-away folds that row away.

Options:

- Look: list: `data-look="list"`; small: see below
- Title: off: other words or numbers
- Second line: off: other words or numbers

```html
<section class="su-ideas" aria-label="Things to ask">
  <h3>What are we eating?</h3>
  <div>
    <button type="button" class="su-ai su-idea"><svg aria-hidden="true"><use href="#icon-restaurant"/></svg><span>Dinner for six<small>One is vegan, one is picky</small></span></button>
    <button type="button" class="su-ai su-idea"><svg aria-hidden="true"><use href="#icon-cash"/></svg><span>Feed me for ₹150<small>Dignity included</small></span></button>
    <button type="button" class="su-ai su-idea"><svg aria-hidden="true"><use href="#icon-favorite"/></svg><span>Something like Mum’s<small>She must not find out</small></span></button>
    <button type="button" class="su-ai su-idea"><svg aria-hidden="true"><use href="#icon-two_wheeler"/></svg><span>Where is my food?<small>And why is it in Goa?</small></span></button>
  </div>
</section>
```

Look: small:

```html
<div class="su-ask">
<div class="su-ideas" data-look="small" role="group" aria-label="Things to ask">
  <div>
    <button type="button" class="su-chip" data-size="small"><span>Something light</span></button>
    <button type="button" class="su-chip" data-size="small"><span>Under ₹150</span></button>
    <button type="button" class="su-chip" data-size="small"><span>Cheer me up</span></button>
    <button type="button" class="su-chip" data-size="small"><span>Same as last Friday</span></button>
  </div>
</div>
<form class="su-ai su-prompt" aria-label="Ask the kitchen">
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Your question" placeholder="Ask about dinner"></textarea></div></div>
  <div class="su-prompt-foot"><span class="su-prompt-end"><button class="btn su-prompt-send" data-type="secondary" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11C6 11 10.42 5 12 5C13.58 5 18 11 18 11M12 5.5V19"/></svg></button></span></div>
</form>
</div>
```

Tokens: `--su-suggestions-…`

## Voice input

Say it with your mouth full. It understands. Also called: microphone speech dictation talk audio.

Voice input.  Two buttons in the foot of the prompt input: data-write writes down what you say, data-talk starts talking with the AI. While one of them is on, a row takes the place of the foot. data-voice on .su-prompt says what happens:
listening, or thinking while the words are written down; talking when it is your turn, or answering when the AI speaks. data-muted turns your own voice off.
Voice input behaviour: opens the row, moves the bars and counts the time.  It never turns on the microphone or listens by itself; that is up to you. Writing down: "voice:write" when someone starts, "voice:cancel", and "voice:done" when they are finished. Answer "voice:done" with SutraVoice.put(el, 'the words'). They are added to what was already written, and nothing is sent yet. Talking with the AI: "voice:talk" when it starts, "voice:mute" with { muted }, and "voice:end". Set data-voice="answering" while the AI speaks, and "talking" when it is your turn again. SutraVoice.level(el, 0.7) sets how loud it is now, from 0 to 1. Without it the bars move as if someone is talking.

Options:

- State: listening: `data-voice="listening"`; thinking: `data-voice="thinking"`; talking: `data-voice="talking"`; answering: `data-voice="answering"`

```html
<form class="su-ai su-prompt" aria-label="Ask the kitchen">
  <div class="field" data-text data-many data-max-rows="6"><div class="field-box"><textarea class="field-input" rows="1" aria-label="Your question" placeholder="Ask with your mouth full"></textarea></div></div>
  <div class="su-prompt-foot">
    <label class="su-x"><svg class="su-icon" aria-hidden="true"><use href="#icon-attach"/></svg><input type="file" multiple aria-label="Add files"></label>
    <span class="su-prompt-end"><button type="button" class="su-x" data-write aria-label="Say it and I write it down"><svg class="su-icon" aria-hidden="true"><use href="#icon-mic"/></svg></button><button type="button" class="su-x" data-talk aria-label="Talk with the AI"><svg class="su-icon" aria-hidden="true"><use href="#icon-audio_wave"/></svg></button><button class="btn su-prompt-send" data-type="secondary" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11C6 11 10.42 5 12 5C13.58 5 18 11 18 11M12 5.5V19"/></svg></button></span>
    <div class="su-voice" data-for="write" role="group" aria-label="Voice input"><button type="button" class="su-x" data-cancel aria-label="Never mind"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button><span class="su-voice-wave" aria-hidden="true"></span><span class="su-voice-time">0:00</span><button type="button" class="btn" data-type="secondary" data-done aria-label="Write it down"><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button></div>
    <div class="su-voice" data-for="talk" role="group" aria-label="Talking with the AI"><button type="button" class="su-x" data-mute aria-label="Mute" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-mic"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-mic_off"/></svg></button><span class="su-voice-wave" aria-hidden="true"></span><span class="su-voice-turn" role="status"><span data-turn="you">Your turn</span><span data-turn="ai">Talking</span><span data-turn="muted">Muted</span></span><button type="button" class="btn" data-type="secondary" data-end><span class="lab">End</span></button></div>
  </div>
</form>
```

Tokens: `--su-voice-…`

## Ghost text

It finishes your sentences, like an old couple. Also called: autocomplete inline completion.

Ghost text.  The AI finishes your sentence in grey. Tab, the right arrow or a press on "Tab" takes it. It builds on the text field, so the label, the help and the error stay the same.
Ghost text behaviour. When someone stops typing it asks for the rest of the sentence with the event "ghost:ask" and { value }. Answer with SutraGhost.show(field, ' and extra raita'). Words that come too late are ignored when you pass { for: value }.
"ghost:take" with { value, added } tells that it was used. Escape sends it away, and then Tab goes to the next field as always.

Options:

- State: disabled: `disabled`

```html
<div class="field su-ghost" data-text>
  <label class="field-label" for="example-note">Note for the kitchen</label>
  <div class="field-box"><span class="su-ghost-rest" aria-hidden="true"></span><input class="field-input" id="example-note" type="text" autocomplete="off" placeholder="Start with “No”"><button type="button" class="su-ghost-key" tabindex="-1" aria-label="Use the suggestion">Tab</button></div>
  <div class="field-foot"><span class="field-help">Tab finishes your sentence</span></div>
  <span class="su-hide" role="status"></span>
</div>
```

Tokens: `--su-ghost-text-…`

## Selection toolbar

Select some words and make them behave. Also called: rewrite edit highlight.

Selection toolbar.  Select words in anything with data-rewrite and it floats beside them. It is a pop-up, so it has the shadow. data-is="done" shows Keep and Undo.
Selection toolbar behaviour.  Event: "rewrite:ask" with { text, how, put }: how is the data-how of the button, and put('new words') answers.
"rewrite:keep" with { text } and "rewrite:undo" tell what happened next. Escape closes it.

Options:

- Can be edited: off: see below

```html
<div class="su-ai"><p class="su-rewrite-text" data-rewrite tabindex="0" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Your message" spellcheck="false">Dear kitchen, the soup was quite cold, which is somewhat unusual for a soup. I would be very greatful if you could kindly send me another one that is warm.</p></div>
```

Can be edited: off:

```html
<div class="su-ai"><p class="su-rewrite-text" data-rewrite tabindex="0">Dear kitchen, the soup was quite cold, which is somewhat unusual for a soup. I would be very greatful if you could kindly send me another one that is warm.</p></div>
```

Tokens: `--su-selection-toolbar-…`

## Queue

Keep asking. It will get to you. Also called: waiting pending list.

Queue.  What you asked while the AI was still busy. The first one goes next. You can bring one to the front or take it out. It has no fill and no border, so it sits quietly above the prompt input.
Queue behaviour. SutraQueue.add(el, 'More raita') puts something at the end, and SutraQueue.next(el) takes the first one out and gives you its words. Event: "queue:change" with { items } after every change.

```html
<section class="su-queue" aria-label="What comes next">
  <div class="su-queue-top"><span>Up next</span><small role="status" data-count>3 waiting</small></div>
  <ol>
    <li><i></i><span>Add more raita</span><button type="button" class="su-x" data-first aria-label="Do this next"><svg class="su-icon" aria-hidden="true"><use href="#icon-up"/></svg></button><button type="button" class="su-x" data-out aria-label="Take it out"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></li>
    <li><i></i><span>And a spoon this time</span><button type="button" class="su-x" data-first aria-label="Do this next"><svg class="su-icon" aria-hidden="true"><use href="#icon-up"/></svg></button><button type="button" class="su-x" data-out aria-label="Take it out"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></li>
    <li><i></i><span>What goes with regret?</span><button type="button" class="su-x" data-first aria-label="Do this next"><svg class="su-icon" aria-hidden="true"><use href="#icon-up"/></svg></button><button type="button" class="su-x" data-out aria-label="Take it out"><svg class="su-icon" aria-hidden="true"><use href="#icon-close"/></svg></button></li>
  </ol>
</section>
```

Tokens: `--su-queue-…`

# AI activity

## Reasoning

What it’s thinking, out loud. Also called: thinking thoughts.

Reasoning.  One line that says what the AI is thinking about now. It opens to show every thought so far.
data-busy while it thinks.
Reasoning behaviour. SutraReasoning.say(el, 'Comparing 14 biryanis') adds a thought and shows it in the line. SutraReasoning.done(el, 'Thought for 8 seconds') ends it. The opening and closing comes from shared.js.

Options:

- The AI: done: without `data-busy` `class="su-ai-shine"`
- Open: off: `aria-expanded="false"`

```html
<div class="su-reasoning" data-busy>
  <button type="button" class="su-reasoning-top" data-fold aria-expanded="true"><svg class="su-icon" aria-hidden="true"><use href="#icon-sparkles"/></svg><span class="su-reasoning-now" role="status"><span class="su-ai-shine">You said “something light”</span></span><svg class="su-icon su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><ol class="su-reasoning-list">
    <li>You said “something light”</li>
  </ol></div>
</div>
```

Tokens: `--su-reasoning-…`

## Chain of thought

Every step it takes, and what it found there. Also called: steps thinking.

Chain of thought.  What the AI is doing for you, one step at a time. A step opens to show what it found.
data-state on a step: waiting, running, done, failed or skipped. Setting it is enough, the mark changes by itself.

Options:

- The AI is: done: `data-state="done"`; stopped: `data-state="skipped"`; failed: `data-state="failed"`

```html
<section class="su-ai su-chain" data-plain aria-label="Dinner for six">
  <div class="su-ai-top"><span>Dinner for six<small role="status">Step 3 of 5</small></span><button type="button" class="btn" data-type="primary" data-size="sm" data-go><span class="lab">Stop</span></button></div>
  <ol class="su-chain-steps">
    <li data-state="done"><button type="button" class="su-item" data-fold aria-expanded="false"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg><svg data-skip><use href="#icon-remove"/></svg></span><span class="su-item-words">Reading what you like</span><span class="su-item-end">1s<svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button><div class="su-fold"><div><div class="su-chain-more"><p>No mushrooms. Never again.</p><ul><li><span>Vegan</span><span>Asha</span></li><li><span>Picky</span><span>Dev</span></li><li><span>Eats anything</span><span>You</span></li></ul></div></div></div></li>
    <li data-state="done"><button type="button" class="su-item" data-fold aria-expanded="true"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg><svg data-skip><use href="#icon-remove"/></svg></span><span class="su-item-words">Searching 14 restaurants</span><span class="su-item-end">3s<svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button><div class="su-fold"><div><div class="su-chain-more"><p>Six are open and awake</p><ul><li><span>Biryani House</span><span>4.6</span></li><li><span>The Slow Noodle</span><span>4.4</span></li><li><span>Dosa Dosa</span><span>4.8</span></li></ul></div></div></div></li>
    <li data-state="running"><button type="button" class="su-item" data-fold aria-expanded="false"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg><svg data-skip><use href="#icon-remove"/></svg></span><span class="su-item-words">Comparing the prices<small class="su-chain-now">Working on it</small></span><span class="su-item-end"><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button><div class="su-fold"><div><div class="su-chain-more"><p>The noodles come with regret</p><ul><li><span>Biryani for six</span><span>₹840</span></li><li><span>Noodles for six</span><span>₹1,120</span></li></ul></div></div></div></li>
    <li data-state="waiting"><button type="button" class="su-item" data-fold aria-expanded="false" tabindex="-1" aria-disabled="true"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg><svg data-skip><use href="#icon-remove"/></svg></span><span class="su-item-words">Checking the weather</span><span class="su-item-end"><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button><div class="su-fold"><div><div class="su-chain-more"><p>Rain at eight, so order at seven</p><ul><li><span>19:00</span><span>Dry</span></li><li><span>20:00</span><span>Very wet</span></li></ul></div></div></div></li>
    <li data-state="waiting"><button type="button" class="su-item" data-fold aria-expanded="false" tabindex="-1" aria-disabled="true"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg><svg data-skip><use href="#icon-remove"/></svg></span><span class="su-item-words">Writing the list</span><span class="su-item-end"><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button><div class="su-fold"><div><div class="su-chain-more"><p>Six people, one bill</p><ul><li><span>Biryani</span><span>4</span></li><li><span>Dosa</span><span>2</span></li><li><span>Raita</span><span>6</span></li></ul></div></div></div></li>
  </ol>
</section>
```

Tokens: `--su-chain-of-thought-…`

## Plan

What it wants to do, before it does it. Also called: steps approve.

Plan.  What the AI wants to do, before it does it. Take out what you don't want, then let it start.
data-state: planning, ready or started.
Plan behaviour. Event: "plan:start" with { steps }, the values that are still ticked, and "plan:change" when someone wants to talk about it first. It can't start with nothing to do.

Options:

- State: planning: `data-state="planning"` `class="su-ai-shine"` `disabled`; started: `data-state="started"` `disabled`

```html
<section class="su-ai su-plan" data-plain data-state="ready" aria-label="The plan">
  <div class="su-ai-top"><span><span>Dinner for six</span><small>Tonight, at yours, without panic</small></span></div>
  <div class="field"><ol class="su-plan-steps">
    <li><label class="tick"><input type="checkbox" value="invite" checked><span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span><span class="tick-text">Ask everyone what they don’t eat</span></label></li>
    <li><label class="tick"><input type="checkbox" value="find" checked><span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span><span class="tick-text">Find a place that can handle Dev</span></label></li>
    <li><label class="tick"><input type="checkbox" value="order" checked><span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span><span class="tick-text">Order for eight o’clock</span></label></li>
    <li><label class="tick"><input type="checkbox" value="hide" checked><span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span><span class="tick-text">Hide the boxes and say you cooked</span></label></li>
  </ol></div>
  <div class="su-plan-foot"><small role="status"></small><div><button type="button" class="btn" data-type="secondary" data-size="sm" data-start><span class="lab">Start</span></button><button type="button" class="btn" data-type="primary" data-size="sm" data-change><span class="lab">Change it</span></button></div></div>
</section>
```

Tokens: `--su-plan-…`

## Tasks

A to-do list that does itself. Also called: todo to-do checklist.

Tasks.  What has to be done, ticked off as the AI goes. The list folds away. Change data-state on a row: waiting, running, done or skipped. Put data-now on the running one, from 0 to 100, for its percentage.
Tasks behaviour. Change data-state on a row, and data-now for how far the running one is, from 0 to 100. This file does the rest: the ring and the count at the top, and the badge with the percentage, which glides to the row that is running. Tasks on the page start by themselves. Call SutraTasks(element) for one you add later.

Options:

- Open: off: `aria-expanded="false"`

```html
<section class="su-ai su-tasks" data-plain aria-label="Tasks">
  <button type="button" class="su-tasks-top" data-fold aria-expanded="true"><span class="su-tasks-ring" style="--p:0.44" aria-hidden="true"><svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg></span><span>Getting dinner ready</span><small><span data-roll="2">2</span> of 5</small><svg class="su-icon su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><div><ul>
    <li data-state="done"><span class="su-tasks-mark" aria-hidden="true"><svg><use href="#icon-arrow_forward"/></svg><svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg></span><span><span>Count the guests</span></span></li>
    <li data-state="done"><span class="su-tasks-mark" aria-hidden="true"><svg><use href="#icon-arrow_forward"/></svg><svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg></span><span><span>Count them again, Dev moved</span></span></li>
    <li data-state="running" data-now="20"><span class="su-tasks-mark" aria-hidden="true"><svg><use href="#icon-arrow_forward"/></svg><svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg></span><span><span>Order six biryanis</span></span></li>
    <li data-state="waiting"><span class="su-tasks-mark" aria-hidden="true"><svg><use href="#icon-arrow_forward"/></svg><svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg></span><span><span>Ask for seven spoons</span></span></li>
    <li data-state="waiting"><span class="su-tasks-mark" aria-hidden="true"><svg><use href="#icon-arrow_forward"/></svg><svg class="su-tasks-tick" viewBox="0 0 20 20"><path pathLength="1" d="m6 10.5 2.8 2.8L14 7.5"/></svg></span><span><span>Light one candle</span></span></li>
  </ul><span class="su-tasks-now su-badge" data-tone="neutral" data-size="small" aria-hidden="true"><span data-roll="20">20</span>%</span></div></div>
</section>
```

Tokens: `--su-tasks-…`

## Tool

One tool it used, and what came out. Also called: function call mcp.

Tool.  One tool the AI used: what it sent and what came back. Closed it is one line, so it fits between two messages.
data-state: waiting, running, done or failed.

Options:

- State: waiting: `data-state="waiting"`; running: `data-state="running"`; failed: `data-state="failed"`
- Open: off: `aria-expanded="false"`

```html
<section class="su-ai su-tool" data-plain data-state="done" aria-label="Tool: find_biryani">
  <button type="button" class="su-item" data-fold aria-expanded="true"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><span class="su-item-words su-tool-name">find_biryani</span><span class="su-item-end" role="status">0.8s<svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button>
  <div class="su-fold"><div><div class="su-tool-in">
    <div><h4>What it sent</h4><pre><i>near:</i> "Church Street"
<i>spicy:</i> true</pre></div>
    <div><h4>What came back</h4><pre>{ "name": "Biryani House",
  "stars": 4.6, "open": true }</pre></div>
  </div></div></div>
</section>
```

Tokens: `--su-tool-…`

## Subagents

Many cooks. This time it helps. Also called: agents helpers parallel.

Subagents.  Several helpers who work at the same time, each on its own part.
data-state on a helper: waiting, running, done or failed.

Options:

- One fails: on: `data-state="failed"` `data-state="error"`

```html
<section class="su-ai su-crew" data-plain aria-label="Helpers">
  <div class="su-ai-top"><span>Three helpers<small role="status">0 of 3 are back</small></span></div>
  <ul>
    <li data-state="running"><span class="su-avatar" data-size="24" data-tone="brand" aria-hidden="true"><span>M</span></span><span>Menu reader<small class="su-ai-shine">Reading page 9 of Dosa Dosa</small></span><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><div class="su-progress" data-size="small" role="progressbar" aria-label="Menu reader" aria-valuenow="80" style="--p:0.80"><div class="su-progress-track"></div></div></li>
    <li data-state="running"><span class="su-avatar" data-size="24" data-tone="info" aria-hidden="true"><span>P</span></span><span>Price hunter<small class="su-ai-shine">Arguing about delivery fees</small></span><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><div class="su-progress" data-size="small" role="progressbar" aria-label="Price hunter" aria-valuenow="50" style="--p:0.50"><div class="su-progress-track"></div></div></li>
    <li data-state="running"><span class="su-avatar" data-size="24" data-tone="success" aria-hidden="true"><span>T</span></span><span>Taste checker<small class="su-ai-shine">Asking 200 strangers</small></span><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><div class="su-progress" data-size="small" role="progressbar" aria-label="Taste checker" aria-valuenow="20" style="--p:0.20"><div class="su-progress-track"></div></div></li>
  </ul>
</section>
```

Tokens: `--su-subagents-…`

## Confirmation

It asks before it touches your money. Also called: approve permission allow.

Confirmation.  The AI asks before it does something that matters, such as paying.
data-state: asking, allowed or refused. Once it is answered only one line stays, with a way back. data-tone="error" is for things that can't be undone.
Confirmation behaviour. Event: "confirm:answer" with { allow, always }. preventDefault() stops it, for example when a fingerprint comes first.
"confirm:undo" when someone changes their mind.

Options:

- What it wants: delete: see below
- State: allowed: `data-state="allowed"`; refused: `data-state="refused"`
- Don’t ask again: off: see below

```html
<section class="su-ai su-confirm" data-plain data-state="asking" role="group" aria-label="Order dinner for six?">
  <div class="su-ai-top"><span class="su-confirm-icon" aria-hidden="true"><svg class="su-icon" data-ask="" aria-hidden="true"><use href="#icon-shopping_bag"/></svg><svg class="su-icon" data-yes="" aria-hidden="true"><use href="#icon-check"/></svg><svg class="su-icon" data-no="" aria-hidden="true"><use href="#icon-close"/></svg></span><span>Order dinner for six?<span class="su-ai-swap" role="status"><small data-for="asking">This spends your money</small><small data-for="allowed" data-off>You said yes</small><small data-for="refused" data-off>You said no</small></span></span><button type="button" class="btn" data-type="primary" data-size="sm" data-undo><span class="lab">Undo</span></button></div>
  <div class="su-confirm-more"><div>
    <dl><div><dt>Where</dt><dd>Biryani House</dd></div><div><dt>Pays with</dt><dd>UPI, asha@okbank</dd></div><div><dt>Total</dt><dd>₹840</dd></div></dl>
    <div class="field"><label class="tick"><input type="checkbox"><span class="tick-box"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="yes" pathLength="1" d="m5 10.5 3.5 3.5L15 6.5"/></svg></span><span class="tick-text">Don’t ask again under ₹500</span></label></div>
    <div class="su-confirm-foot"><button type="button" class="btn" data-type="secondary" data-size="sm" data-allow><span class="lab">Allow</span></button><button type="button" class="btn" data-type="primary" data-size="sm" data-refuse><span class="lab">No</span></button></div>
  </div></div>
</section>
```

What it wants: delete:

```html
<section class="su-ai su-confirm" data-plain data-state="asking" data-tone="error" role="group" aria-label="Delete your diet plan?">
  <div class="su-ai-top"><span class="su-confirm-icon" aria-hidden="true"><svg class="su-icon" data-ask="" aria-hidden="true"><use href="#icon-delete"/></svg><svg class="su-icon" data-yes="" aria-hidden="true"><use href="#icon-check"/></svg><svg class="su-icon" data-no="" aria-hidden="true"><use href="#icon-close"/></svg></span><span>Delete your diet plan?<span class="su-ai-swap" role="status"><small data-for="asking">This can’t be undone</small><small data-for="allowed" data-off>You said yes</small><small data-for="refused" data-off>You said no</small></span></span><button type="button" class="btn" data-type="primary" data-size="sm" data-undo><span class="lab">Undo</span></button></div>
  <div class="su-confirm-more"><div>
    <dl><div><dt>File</dt><dd>new-me.pdf</dd></div><div><dt>Opened</dt><dd>Once, in January</dd></div></dl>
    <div class="su-confirm-foot"><button type="button" class="btn" data-type="error" data-size="sm" data-allow><span class="lab">Delete</span></button><button type="button" class="btn" data-type="primary" data-size="sm" data-refuse><span class="lab">No</span></button></div>
  </div></div>
</section>
```

Don’t ask again: off:

```html
<section class="su-ai su-confirm" data-plain data-state="asking" role="group" aria-label="Order dinner for six?">
  <div class="su-ai-top"><span class="su-confirm-icon" aria-hidden="true"><svg class="su-icon" data-ask="" aria-hidden="true"><use href="#icon-shopping_bag"/></svg><svg class="su-icon" data-yes="" aria-hidden="true"><use href="#icon-check"/></svg><svg class="su-icon" data-no="" aria-hidden="true"><use href="#icon-close"/></svg></span><span>Order dinner for six?<span class="su-ai-swap" role="status"><small data-for="asking">This spends your money</small><small data-for="allowed" data-off>You said yes</small><small data-for="refused" data-off>You said no</small></span></span><button type="button" class="btn" data-type="primary" data-size="sm" data-undo><span class="lab">Undo</span></button></div>
  <div class="su-confirm-more"><div>
    <dl><div><dt>Where</dt><dd>Biryani House</dd></div><div><dt>Pays with</dt><dd>UPI, asha@okbank</dd></div><div><dt>Total</dt><dd>₹840</dd></div></dl>
    <div class="su-confirm-foot"><button type="button" class="btn" data-type="secondary" data-size="sm" data-allow><span class="lab">Allow</span></button><button type="button" class="btn" data-type="primary" data-size="sm" data-refuse><span class="lab">No</span></button></div>
  </div></div>
</section>
```

Tokens: `--su-confirmation-…`

## Image generation

Watch it paint your dinner. Also called: picture photo create.

Image generation.  A picture the AI is painting: it starts as a haze and gets sharper as it goes. The words stand below the picture, and there is no fill behind it. --made is how far it is, from 0 to 1. data-state: waiting, making, done or failed.

Options:

- State: waiting: `data-state="waiting"` `data-roll="0%"`; done: `data-state="done"` `data-roll="100%"`; failed: `data-state="failed"`
- Ratio: 1/1: other words or numbers; 16/9: other words or numbers

```html
<figure class="su-picture" data-state="making" style="--made:0.12;--ratio:4/3">
  <div class="su-picture-in">
  <img src="your-pictures/biryani.jpg" alt="">
  <span class="su-picture-dots" aria-hidden="true"></span>
  <div class="su-picture-acts"><button type="button" class="su-x" data-again aria-label="Make another one"><svg class="su-icon" aria-hidden="true"><use href="#icon-replay"/></svg></button><button type="button" class="su-x" data-share aria-label="Share it"><svg class="su-icon" aria-hidden="true"><use href="#icon-share"/></svg></button></div>
  <div class="su-picture-sad"><span>The paint ran out</span><button type="button" class="btn" data-type="primary" data-size="sm" data-again><span class="lab">Try again</span></button></div>
  </div>
  <figcaption class="su-picture-note"><span>Finding a big enough plate</span><span data-roll="12%">12%</span></figcaption>
</figure>
```

Tokens: `--su-image-generation-…`

# AI output

## Message

What it says, and what you can do about it. Also called: answer response reply.

Message.  What the AI says, and what you can do with it: copy, rate, ask again and go back to an older one.
data-state: writing, done, stopped or failed. The buttons come when it has finished.
Message behaviour. SutraAnswer.write(el, html) writes an answer word by word and shows the buttons when it is done. SutraAnswer.stop(el) stops it. Events: "answer:rate" with { rate, why }, where rate is "good", "bad" or "", "answer:again", and "answer:older" with { step }, -1 or 1.

Options:

- State: stopped: `data-state="stopped"`; failed: `data-state="failed"`
- Older answers: off: see below

```html
<article class="su-answer" data-state="done" aria-label="Answer">
  <div class="su-answer-text" aria-live="polite"><p><b>Yes, you can eat it.</b> Rice is safe for a day in the fridge if you put it there within an hour.</p><ul><li>Heat it until it steams</li><li>Add a spoon of water first</li><li>Don’t heat it twice</li></ul><p>If it smells like regret, order a new one.</p></div>
  <div class="su-answer-note" role="status"><span>You stopped it here</span></div>
  <div class="su-answer-foot">
    <button type="button" class="su-x" data-copy aria-label="Copy the answer"><svg class="su-icon" aria-hidden="true"><use href="#icon-content_copy"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button><button type="button" class="su-x" data-rate="good" aria-label="Good answer" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-thumb_up"/></svg></button><button type="button" class="su-x" data-rate="bad" aria-label="Bad answer" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-thumb_down"/></svg></button><button type="button" class="su-x" data-again aria-label="Ask again"><svg class="su-icon" aria-hidden="true"><use href="#icon-replay"/></svg></button>
    <span class="su-answer-older"><button type="button" class="su-x" data-step="-1" aria-label="The answer before" disabled><svg class="su-icon" aria-hidden="true"><use href="#icon-chevron_left"/></svg></button><span data-roll="1 of 3">1 of 3</span><button type="button" class="su-x" data-step="1" aria-label="The next answer"><svg class="su-icon" aria-hidden="true"><use href="#icon-chevron_right"/></svg></button></span>
  </div>
  <div class="su-answer-why"><div><div class="su-ai-swap"><div data-for="why">What was wrong with it?<div class="su-chips"><button type="button" class="su-chip" data-size="small" data-why="wrong"><span>Not true</span></button><button type="button" class="su-chip" data-size="small" data-why="long"><span>Too long</span></button><button type="button" class="su-chip" data-size="small" data-why="rude"><span>A bit rude</span></button></div></div><div data-for="thanks" data-off>Thank you. I will tell the chef.</div></div></div></div>
</article>
```

Older answers: off:

```html
<article class="su-answer" data-state="done" aria-label="Answer">
  <div class="su-answer-text" aria-live="polite"><p><b>Yes, you can eat it.</b> Rice is safe for a day in the fridge if you put it there within an hour.</p><ul><li>Heat it until it steams</li><li>Add a spoon of water first</li><li>Don’t heat it twice</li></ul><p>If it smells like regret, order a new one.</p></div>
  <div class="su-answer-note" role="status"><span>You stopped it here</span></div>
  <div class="su-answer-foot">
    <button type="button" class="su-x" data-copy aria-label="Copy the answer"><svg class="su-icon" aria-hidden="true"><use href="#icon-content_copy"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button><button type="button" class="su-x" data-rate="good" aria-label="Good answer" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-thumb_up"/></svg></button><button type="button" class="su-x" data-rate="bad" aria-label="Bad answer" aria-pressed="false"><svg class="su-icon" aria-hidden="true"><use href="#icon-thumb_down"/></svg></button><button type="button" class="su-x" data-again aria-label="Ask again"><svg class="su-icon" aria-hidden="true"><use href="#icon-replay"/></svg></button>
  </div>
  <div class="su-answer-why"><div><div class="su-ai-swap"><div data-for="why">What was wrong with it?<div class="su-chips"><button type="button" class="su-chip" data-size="small" data-why="wrong"><span>Not true</span></button><button type="button" class="su-chip" data-size="small" data-why="long"><span>Too long</span></button><button type="button" class="su-chip" data-size="small" data-why="rude"><span>A bit rude</span></button></div></div><div data-for="thanks" data-off>Thank you. I will tell the chef.</div></div></div></div>
</article>
```

Tokens: `--su-message-…`

## Inline citation

Says who? Says them. Also called: source reference footnote.

Sources behaviour.  A number is <button class="su-cite" data-source="ID">, and ID is the id of that source in the list. The box shows the same words, with the quote. It opens when you point at the number, tab to it or press it, and stays while you are in it. Escape closes it.

```html
<div class="su-sources"><p style="margin:0">Yes, if it went into the fridge within an <span class="su-cited">hour.<button type="button" class="su-cite" data-source="example-0" aria-label="Source 1: Food Safety India" aria-expanded="false">1</button></span> Many say it even tastes <span class="su-cited">better.<button type="button" class="su-cite" data-source="example-1" aria-label="Source 2: The Leftover Club" aria-expanded="false">2</button></span> Add a spoon of water when you heat <span class="su-cited">it.<button type="button" class="su-cite" data-source="example-2" aria-label="Source 3: Asha’s Kitchen" aria-expanded="false">3</button></span></p>
  <ol hidden><li id="example-0"><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:#1B7EBB" aria-hidden="true">F</span><span class="su-item-words">How to keep cooked rice<small>fssai.gov.in</small></span></a><q>Cooked rice should be cooled and put in the fridge within one hour.</q></li><li id="example-1"><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:#BE43EF" aria-hidden="true">L</span><span class="su-item-words">Day-old biryani, ranked<small>leftoverclub.in</small></span></a><q>It tastes better the next day. We asked 400 people and one cat.</q></li><li id="example-2"><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:#CB5810" aria-hidden="true">A</span><span class="su-item-words">Water is the secret<small>ashaskitchen.in</small></span></a><q>One spoon of water, a lid and three minutes.</q></li></ol>
</div>
```

Tokens: `--su-inline-citation-…`

## Sources

Everyone it asked before it answered. Also called: references links citation.

Sources.  Where the AI got it from: small numbers in the words, and the list below. Point at a number, tab to it or press it, and sources.js shows that source beside it.

Options:

- Open: off: `aria-expanded="false"`

```html
<section class="su-sources" aria-label="Sources">
  <button type="button" class="su-sources-top" data-fold aria-expanded="true"><span class="su-sources-marks"><span class="su-source-mark" style="--mark:#1B7EBB" aria-hidden="true">F</span><span class="su-source-mark" style="--mark:#BE43EF" aria-hidden="true">L</span><span class="su-source-mark" style="--mark:#CB5810" aria-hidden="true">A</span></span><span>3 sources</span><svg class="su-icon su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><div><ol>
    <li><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:#1B7EBB" aria-hidden="true">F</span><span class="su-item-words">How to keep cooked rice<small>fssai.gov.in</small></span></a></li>
    <li><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:#BE43EF" aria-hidden="true">L</span><span class="su-item-words">Day-old biryani, ranked<small>leftoverclub.in</small></span></a></li>
    <li><a class="su-item" href="https://example.com/" target="_blank" rel="noopener"><span class="su-source-mark" style="--mark:#CB5810" aria-hidden="true">A</span><span class="su-item-words">Water is the secret<small>ashaskitchen.in</small></span></a></li>
  </ol></div></div>
</section>
```

Tokens: `--su-sources-…`

## Confidence score

How sure it is. Sometimes it’s just hungry. Also called: certainty sure.

Confidence score.  How sure the AI is about its answer, in three bars and plain words. It opens to say why.
data-level: 1 is a guess, 2 is quite sure, 3 is very sure.

Options:

- How sure: low: `data-level="1"`; high: `data-level="3"`
- Open: off: `aria-expanded="false"`

```html
<div class="su-sure" data-level="2">
  <button type="button" class="su-sure-top" data-fold aria-expanded="true"><span class="su-sure-bars" aria-hidden="true"><i></i><i></i><i></i></span><span role="status">Quite sure</span><svg class="su-icon su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button>
  <div class="su-fold"><div><div class="su-sure-why"><ul><li>Two sources say the same</li><li>One of them is your cousin</li></ul></div></div></div>
</div>
```

Tokens: `--su-confidence-…`

## Response comparison

Two answers walk into a kitchen. Also called: compare a/b choose vote.

Response comparison.  Two answers to the same question, and you pick the better one. They stand side by side when there is room.

Options:

- Both: off: without `type="radio"` `class="su-compare-foot"` `class="su-chip"`

```html
<fieldset class="su-compare">
  <legend>Which one is better?</legend>
  <div class="su-compare-two">
    <label class="su-ai su-pick su-compare-one"><input type="radio" name="example-best" value="a"><span>Answer 1<span class="radio-dot"></span></span><p>Order the biryani. It feeds six, costs ₹840 and nobody has ever been sad about biryani.</p></label>
    <label class="su-ai su-pick su-compare-one"><input type="radio" name="example-best" value="b"><span>Answer 2<span class="radio-dot"></span></span><p>You could cook. You have rice, one egg and four hours. You also have a phone. Order the biryani.</p></label>
  </div>
  <div class="su-compare-foot"><label class="su-chip"><input type="radio" name="example-best" value="same"><span>Both are good</span></label><label class="su-chip"><input type="radio" name="example-best" value="none"><span>Both are bad</span></label></div>
</fieldset>
```

Tokens: `--su-response-comparison-…`

## Diff

What it changed, and whether you like it. Also called: changes edits compare.

Diff.  What the AI wants to change in your words. The old words are struck out, and the new ones come after them.
data-is on a change: yes or no once you have decided. Then only the words you chose stay.
Diff behaviour. Each .su-change holds a <del> with the old words and an <ins> with the new ones. Press one to go to it, then say yes or no. Events: "changes:answer" with { yes, change } for each one, and "changes:done" with { text } when all have an answer.

Options:

- Yes to all: off: see below

```html
<section class="su-ai su-changes" aria-label="Changes to your message">
  <p class="su-changes-text">Dear neighbour, <span class="su-change" role="button" tabindex="0" aria-current="true"><del>we would like to inform you</del> <ins>just so you know</ins></span> that your cat <span class="su-change" role="button" tabindex="0" aria-current="false"><del>has been observed eating</del> <ins>ate</ins></span> our biryani. <span class="su-change" role="button" tabindex="0" aria-current="false"><del>Compensation is expected.</del> <ins>Come over, there is more.</ins></span></p>
  <div class="su-changes-foot"><div class="su-ai-swap">
    <div data-for="open"><button type="button" class="su-x" data-step="-1" aria-label="The change before"><svg class="su-icon" aria-hidden="true"><use href="#icon-chevron_left"/></svg></button><span data-roll="1 of 3">1 of 3</span><button type="button" class="su-x" data-step="1" aria-label="The next change"><svg class="su-icon" aria-hidden="true"><use href="#icon-chevron_right"/></svg></button><button type="button" class="btn su-push" data-type="primary" data-size="sm" data-no><span class="lab">No</span></button><button type="button" class="btn" data-type="secondary" data-size="sm" data-yes><span class="lab">Yes</span></button><button type="button" class="btn" data-type="secondary" data-size="sm" data-all><span class="lab">Yes to all</span></button></div>
    <div data-for="done" data-off><small role="status">All done. The cat agrees.</small><button type="button" class="btn su-push" data-type="primary" data-size="sm" data-back><span class="lab">Start over</span></button></div>
  </div></div>
</section>
```

Yes to all: off:

```html
<section class="su-ai su-changes" aria-label="Changes to your message">
  <p class="su-changes-text">Dear neighbour, <span class="su-change" role="button" tabindex="0" aria-current="true"><del>we would like to inform you</del> <ins>just so you know</ins></span> that your cat <span class="su-change" role="button" tabindex="0" aria-current="false"><del>has been observed eating</del> <ins>ate</ins></span> our biryani. <span class="su-change" role="button" tabindex="0" aria-current="false"><del>Compensation is expected.</del> <ins>Come over, there is more.</ins></span></p>
  <div class="su-changes-foot"><div class="su-ai-swap">
    <div data-for="open"><button type="button" class="su-x" data-step="-1" aria-label="The change before"><svg class="su-icon" aria-hidden="true"><use href="#icon-chevron_left"/></svg></button><span data-roll="1 of 3">1 of 3</span><button type="button" class="su-x" data-step="1" aria-label="The next change"><svg class="su-icon" aria-hidden="true"><use href="#icon-chevron_right"/></svg></button><button type="button" class="btn su-push" data-type="primary" data-size="sm" data-no><span class="lab">No</span></button><button type="button" class="btn" data-type="secondary" data-size="sm" data-yes><span class="lab">Yes</span></button></div>
    <div data-for="done" data-off><small role="status">All done. The cat agrees.</small><button type="button" class="btn su-push" data-type="primary" data-size="sm" data-back><span class="lab">Start over</span></button></div>
  </div></div>
</section>
```

Tokens: `--su-diff-…`

## Checkpoint

Go back to before the onions. Also called: restore undo history version.

Checkpoint.  A point in the conversation you can go back to. Put it between two messages.
data-state="restored" after going back. What came after it steps back too, until you undo it or go on.
Checkpoint behaviour. The button goes back, and pressing it again undoes that. What comes after it in the same parent gets data-undone and can't be pressed. Event: "checkpoint:restore" with { id, back }.

Options:

- State: restored: `data-state="restored"`

```html
<div class="su-checkpoint" data-id="onions" role="group" aria-label="Checkpoint: Before the onions"><span class="su-checkpoint-in"><svg aria-hidden="true"><use href="#icon-flag"/></svg><span>Before the onions</span><button type="button" class="btn" data-type="primary" data-size="sm"><span class="lab su-ai-swap"><span data-for="now">Go back</span><span data-for="restored" data-off>Undo</span></span></button></span></div>
```

Tokens: `--su-checkpoint-…`

# AI coding

## File tree

Where it keeps the recipes. Also called: folder explorer files.

File tree.  The files the AI works on, in their folders. data-change on a file says what it did: new, changed or gone.
File tree behaviour, with the keys people know: up and down, right opens a folder, left closes it, Home and End, Enter picks. Typing a letter goes to the next name with it. Event: "tree:pick" with { path }.

Options:

- What changed: off: without `data-change="changed"` `data-change="new"` `data-change="gone"`
- Folders open: off: `aria-expanded="false"`

```html
<nav class="su-ai su-tree" aria-label="Files"><ul role="tree" aria-label="Files">
  <li role="treeitem" aria-expanded="true" tabindex="0"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-chevron_right"/></svg><svg aria-hidden="true"><use href="#icon-folder"/></svg><span>kitchen</span></div><div class="su-tree-in"><ul role="group">
    <li role="treeitem" aria-expanded="true" tabindex="-1"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-chevron_right"/></svg><svg aria-hidden="true"><use href="#icon-folder"/></svg><span>recipes</span></div><div class="su-tree-in"><ul role="group">
      <li role="treeitem" aria-selected="false" tabindex="-1" data-change="changed"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>biryani.js</span><b>Changed</b></div></li>
      <li role="treeitem" aria-selected="true" tabindex="-1" data-change="new"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>raita.js</span><b>New</b></div></li>
      <li role="treeitem" aria-selected="false" tabindex="-1" data-change="gone"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>kale-soup.js</span><b>Deleted</b></div></li>
    </ul></div></li>
    <li role="treeitem" aria-selected="false" tabindex="-1"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>oven.js</span></div></li>
    <li role="treeitem" aria-selected="false" tabindex="-1"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>spoons.css</span></div></li>
  </ul></div></li>
  <li role="treeitem" aria-selected="false" tabindex="-1" data-change="changed"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>menu.html</span><b>Changed</b></div></li>
  <li role="treeitem" aria-selected="false" tabindex="-1"><div class="su-tree-row"><svg aria-hidden="true"><use href="#icon-file"/></svg><span>README.md</span></div></li>
</ul></nav>
```

Tokens: `--su-file-tree-…`

## Terminal

What it types when it thinks nobody is looking. Also called: console command shell.

Terminal.  What the AI runs on the computer and what comes back. The newest line stays in view.
data-kind on a line: run for a command, good, bad or note. data-busy while something runs.
Terminal behaviour. SutraTerminal.add(el, 'Found 3 onions', 'good') puts a line at the end. SutraTerminal.run(el, [[words, kind], …], { speed }) types a list of them, and commands letter by letter. The view follows the newest line, unless someone scrolled up.

Options:

- State: failed: `data-tone="error"` `data-kind="bad"`

```html
<section class="su-ai su-term" aria-label="Terminal">
  <div class="su-ai-top"><svg aria-hidden="true"><use href="#icon-terminal"/></svg><span>Kitchen</span><span class="su-badge" data-tone="success" role="status"><span>Done</span></span></div>
  <div class="su-term-lines" tabindex="0" role="log" aria-label="What it says"><p data-kind="run">npm install dinner</p><p>added 6 biryanis and 1 raita in 3s</p><p data-kind="run">npm test</p><p data-kind="good">✓ rice is hot</p><p data-kind="good">✓ raita is cold</p><p data-kind="note">Everything tastes fine.</p></div>
</section>
```

Tokens: `--su-terminal-…`

## Stack trace

Who dropped the plate. Also called: error bug exception.

Stack trace.  What went wrong in the code and where. Your own lines are bright, and those from elsewhere stay folded until you ask.
Stack trace behaviour. Events: "trace:open" with { at }, such as "kitchen.js:42", and "trace:fix". Copy takes the whole trace, also what is folded.

Options:

- Other code: off: see below
- Open: on: `aria-expanded="true"`
- Fix button: off: see below

```html
<section class="su-ai su-trace" aria-label="Error">
  <div class="su-ai-top"><span><span class="su-trace-name">TooSpicyError</span><span class="su-trace-says">Can’t add chilli to a dish that is already on fire</span></span><button type="button" class="su-x" data-copy aria-label="Copy the error"><svg class="su-icon" aria-hidden="true"><use href="#icon-content_copy"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button></div>
  <ol>
    <li><button type="button" class="su-trace-line" data-at="kitchen/spice.js:42"><span>addSpice</span><span>kitchen/spice.js:42</span></button></li>
    <li><button type="button" class="su-trace-line" data-at="kitchen/biryani.js:17"><span>cookBiryani</span><span>kitchen/biryani.js:17</span></button></li>
    <li><button type="button" class="su-trace-line" data-at="dinner.js:8"><span>makeDinner</span><span>dinner.js:8</span></button></li>
    <li data-far><button type="button" class="su-trace-line su-trace-more" data-fold aria-expanded="false"><span>2 more from elsewhere</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button><div class="su-fold"><ol><li><button type="button" class="su-trace-line" data-at="node:events:519"><span>Oven.emit</span><span>node:events:519</span></button></li><li><button type="button" class="su-trace-line" data-at="oven-core/index.js:203"><span>Oven.heat</span><span>oven-core/index.js:203</span></button></li></ol></div></li>
  </ol>
  <div class="su-trace-foot"><button type="button" class="btn" data-type="secondary" data-fix><svg aria-hidden="true"><use href="#icon-sparkles"/></svg><span class="lab">Fix it</span></button></div>
</section>
```

Other code: off:

```html
<section class="su-ai su-trace" aria-label="Error">
  <div class="su-ai-top"><span><span class="su-trace-name">TooSpicyError</span><span class="su-trace-says">Can’t add chilli to a dish that is already on fire</span></span><button type="button" class="su-x" data-copy aria-label="Copy the error"><svg class="su-icon" aria-hidden="true"><use href="#icon-content_copy"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button></div>
  <ol>
    <li><button type="button" class="su-trace-line" data-at="kitchen/spice.js:42"><span>addSpice</span><span>kitchen/spice.js:42</span></button></li>
    <li><button type="button" class="su-trace-line" data-at="kitchen/biryani.js:17"><span>cookBiryani</span><span>kitchen/biryani.js:17</span></button></li>
    <li><button type="button" class="su-trace-line" data-at="dinner.js:8"><span>makeDinner</span><span>dinner.js:8</span></button></li>
  </ol>
  <div class="su-trace-foot"><button type="button" class="btn" data-type="secondary" data-fix><svg aria-hidden="true"><use href="#icon-sparkles"/></svg><span class="lab">Fix it</span></button></div>
</section>
```

Fix button: off:

```html
<section class="su-ai su-trace" aria-label="Error">
  <div class="su-ai-top"><span><span class="su-trace-name">TooSpicyError</span><span class="su-trace-says">Can’t add chilli to a dish that is already on fire</span></span><button type="button" class="su-x" data-copy aria-label="Copy the error"><svg class="su-icon" aria-hidden="true"><use href="#icon-content_copy"/></svg><svg class="su-icon" aria-hidden="true"><use href="#icon-check"/></svg></button></div>
  <ol>
    <li><button type="button" class="su-trace-line" data-at="kitchen/spice.js:42"><span>addSpice</span><span>kitchen/spice.js:42</span></button></li>
    <li><button type="button" class="su-trace-line" data-at="kitchen/biryani.js:17"><span>cookBiryani</span><span>kitchen/biryani.js:17</span></button></li>
    <li><button type="button" class="su-trace-line" data-at="dinner.js:8"><span>makeDinner</span><span>dinner.js:8</span></button></li>
    <li data-far><button type="button" class="su-trace-line su-trace-more" data-fold aria-expanded="false"><span>2 more from elsewhere</span><svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></button><div class="su-fold"><ol><li><button type="button" class="su-trace-line" data-at="node:events:519"><span>Oven.emit</span><span>node:events:519</span></button></li><li><button type="button" class="su-trace-line" data-at="oven-core/index.js:203"><span>Oven.heat</span><span>oven-core/index.js:203</span></button></li></ol></div></li>
  </ol>
</section>
```

Tokens: `--su-stack-trace-…`

## Test runner

Is the rice hot? Prove it. Also called: tests results.

Test runner.  What was checked, what passed and what didn't. One that failed opens to say what was expected.
data-state on a test: waiting, running, done, failed or skipped.
Test runner behaviour. After you change data-state on a test, call SutraTests.count(el): it fills the bar and writes how it went. Event: "tests:run" when someone presses the button.

Options:

- State: running: other words or numbers
- One fails: off: `data-state="done"`
- Filter: off: without `class="su-chip"` `data-size="small"` `type="checkbox"` `data-only`

```html
<section class="su-ai su-tests" aria-label="Tests">
  <div class="su-ai-top"><span>Dinner tests<small role="status" data-count>4 passed, 1 didn’t</small></span><button type="button" class="btn" data-type="primary" data-size="sm" data-run><svg aria-hidden="true"><use href="#icon-replay"/></svg><span class="lab">Run again</span></button></div>
  <div class="su-tests-bar" aria-hidden="true"><i style="--n:80"></i><i style="--n:20"></i></div>
  <label class="su-chip" data-size="small"><input type="checkbox" data-only><span>Only what failed</span></label>
  <ul class="su-tests-list">
    <li data-state="done"><div data-state="done"><div class="su-item"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><span class="su-item-words">Rice is hot</span><span class="su-item-end">12 ms</span></div></div></li>
    <li data-state="done"><div data-state="done"><div class="su-item"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><span class="su-item-words">Raita is cold</span><span class="su-item-end">8 ms</span></div></div></li>
    <li data-state="failed"><div data-state="failed"><button class="su-item" type="button" data-fold aria-expanded="true"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><span class="su-item-words">Enough spoons</span><span class="su-item-end">31 ms<svg class="su-turn" aria-hidden="true"><use href="#icon-expand_more"/></svg></span></button><div class="su-fold"><div><dl class="su-tests-why"><dt>Expected</dt><dd>7 spoons</dd><dt>Got</dt><dd>6 spoons and a fork</dd></dl></div></div></div></li>
    <li data-state="done"><div data-state="done"><div class="su-item"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><span class="su-item-words">Doorbell works</span><span class="su-item-end">204 ms</span></div></div></li>
    <li data-state="done"><div data-state="done"><div class="su-item"><span class="su-ai-mark" aria-hidden="true"><span class="su-spin"><i></i></span><svg data-yes><use href="#icon-check"/></svg><svg data-no><use href="#icon-close"/></svg></span><span class="su-item-words">Dev has eaten</span><span class="su-item-end">1.2 s</span></div></div></li>
  </ul>
</section>
```

Tokens: `--su-test-runner-…`

# AI memory

## Memory

What it knows about you. Awkward. Also called: remember saved.

Memory.  What the AI remembers about you. Everything can be forgotten, and all of it can be turned off.
data-gone on a row says it was just forgotten, and offers Undo for a moment.
Memory behaviour. A button with data-forget takes a row away. For five seconds it can be undone, and then "memory:forget" with { id } tells you to delete it for real.
"memory:on" with { on } when remembering is turned on or off. SutraMemory.add(el, html) puts something new on top.

Options:

- Turned on: off: `inert`

```html
<section class="su-ai su-memory" aria-label="Memory">
  <div class="su-ai-top"><span>Memory<small role="status" data-count>4 things I know about you</small></span><label class="flip"><input type="checkbox" role="switch" aria-label="Remember things" checked><span class="flip-track"><span class="flip-knob"></span></span></label></div>
  <ul class="su-memory-list">
    <li data-id="raita"><div><svg aria-hidden="true"><use href="#icon-favorite"/></svg><span>Wants extra raita, always<small>You said so eleven times</small></span><button type="button" class="su-x" data-forget aria-label="Forget: Wants extra raita, always"><svg class="su-icon" aria-hidden="true"><use href="#icon-delete"/></svg></button></div><div><span>Forgotten. What was it again?</span><button type="button" class="btn" data-type="primary" data-size="sm" data-keep><span class="lab">Undo</span></button></div></li>
    <li data-id="peanut"><div><svg aria-hidden="true"><use href="#icon-warning"/></svg><span>Allergic to peanuts<small>Since June</small></span><button type="button" class="su-x" data-forget aria-label="Forget: Allergic to peanuts"><svg class="su-icon" aria-hidden="true"><use href="#icon-delete"/></svg></button></div><div><span>Forgotten. What was it again?</span><button type="button" class="btn" data-type="primary" data-size="sm" data-keep><span class="lab">Undo</span></button></div></li>
    <li data-id="gate"><div><svg aria-hidden="true"><use href="#icon-home"/></svg><span>Lives behind the blue gate<small>The rider told me</small></span><button type="button" class="su-x" data-forget aria-label="Forget: Lives behind the blue gate"><svg class="su-icon" aria-hidden="true"><use href="#icon-delete"/></svg></button></div><div><span>Forgotten. What was it again?</span><button type="button" class="btn" data-type="primary" data-size="sm" data-keep><span class="lab">Undo</span></button></div></li>
    <li data-id="diet"><div><svg aria-hidden="true"><use href="#icon-schedule"/></svg><span>Starts a diet on Monday<small>Every Monday</small></span><button type="button" class="su-x" data-forget aria-label="Forget: Starts a diet on Monday"><svg class="su-icon" aria-hidden="true"><use href="#icon-delete"/></svg></button></div><div><span>Forgotten. What was it again?</span><button type="button" class="btn" data-type="primary" data-size="sm" data-keep><span class="lab">Undo</span></button></div></li>
  </ul>
</section>
```

Tokens: `--su-memory-…`

## Context

How much still fits in its head. Also called: tokens window usage.

Context.  How much fits in the AI's head, and what fills it. Each part has --n, its share in percent.
data-tone="warning" when it is nearly full and "error" when it is. Point at a part and the others step back.

Options:

- Menus: off: `data-roll="40%"` `aria-label="40% full"` `data-roll="0%"`
- Parts: off: without `data-roll="34%"` `data-roll="28%"` `data-roll="6%"`
- Tidy up: off: see below

```html
<section class="su-ai su-context" aria-label="Context">
  <div class="su-context-top"><span><span data-roll="68%">68%</span> full<small role="status">Plenty of room for dessert</small></span><button type="button" class="btn" data-type="primary" data-size="sm" data-tidy><span class="lab">Tidy up</span></button></div>
  <div class="su-context-bar" role="img" aria-label="68% full"><i style="--n:34"></i><i style="--n:28"></i><i style="--n:6"></i></div>
  <ul>
    <li><i></i><span>This chat</span><b data-roll="34%">34%</b></li>
    <li><i></i><span>Menus</span><b data-roll="28%">28%</b></li>
    <li><i></i><span>Memory</span><b data-roll="6%">6%</b></li>
  </ul>
</section>
```

Tidy up: off:

```html
<section class="su-ai su-context" aria-label="Context">
  <div class="su-context-top"><span><span data-roll="68%">68%</span> full<small role="status">Plenty of room for dessert</small></span></div>
  <div class="su-context-bar" role="img" aria-label="68% full"><i style="--n:34"></i><i style="--n:28"></i><i style="--n:6"></i></div>
  <ul>
    <li><i></i><span>This chat</span><b data-roll="34%">34%</b></li>
    <li><i></i><span>Menus</span><b data-roll="28%">28%</b></li>
    <li><i></i><span>Memory</span><b data-roll="6%">6%</b></li>
  </ul>
</section>
```

Tokens: `--su-context-…`
