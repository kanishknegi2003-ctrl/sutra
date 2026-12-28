// Turns the page of a component on the website into stories: the same controls, the same HTML, the same examples.
import { addons, emitTransformCode } from 'storybook/preview-api';
import { UPDATE_STORY_ARGS } from 'storybook/internal/core-events';
import { action } from 'storybook/actions';
import '../components/docs-kit.js';

const none = () => () => {};
window.Sutra = { $: (s, el = document) => el.querySelector(s), $$: (s, el = document) => [...el.querySelectorAll(s)], say: action('Says'), copy: async () => true, choose: none, segment: none, swap() {} };

const TONES = ['neutral', 'brand', 'info', 'success', 'warning', 'error'], WORDS = ['text', 'area'];
const title = s => String(s)[0].toUpperCase() + String(s).slice(1);
const calm = matchMedia('(prefers-reduced-motion: reduce)'), mounts = new WeakMap();
let latest, count = 0;

// What a page hands to the website is caught here. Its own timers read and change the playground that is open.
const live = {};
window.SutraPage = spec => {
  latest = spec;
  spec.page = { get v() { return live[spec.id]?.v || {}; }, set: patch => live[spec.id]?.set(patch), render: () => live[spec.id]?.draw() };
  return spec.page;
};
// The pages written by hand start their fields only once, so those are drawn again after every change.
window.SutraStory = spec => window.SutraPage({ ...spec, fresh: !!spec.start });

const key = c => c.id || c.kind, choices = c => c.options || TONES;
const first = c => WORDS.includes(c.kind) ? '' : c.kind === 'toggle' ? !!c.value : c.kind === 'range' ? c.value ?? 0 : c.value ?? choices(c)[0];
const hint = (c, v) => typeof c.hint === 'function' ? c.hint(v) : c.hint;
function control(c, start) {
  const name = c.label || title(key(c));
  if (WORDS.includes(c.kind)) return { name, control: { type: 'text', maxLength: c.kind === 'text' ? c.max || 48 : undefined }, description: `Left empty: “${String(hint(c, start)).split('\n').join(', ')}”` };
  if (c.kind === 'toggle') return { name, control: 'boolean' };
  if (c.kind === 'range') return { name, control: { type: 'range', min: c.min ?? 0, max: c.max ?? 100, step: c.step || 1 } };
  return { name, options: choices(c), control: { type: c.kind === 'seg' ? 'inline-radio' : 'select', labels: Object.fromEntries(choices(c).map(o => [o, title(o)])) } };
}

export function stories(id) {
  const spec = latest, { controls, base = {}, examples = {}, keep = ['disabled', 'error'] } = spec;
  spec.id = id;
  const args = Object.fromEntries(controls.map(c => [key(c), first(c)]));
  const words = controls.filter(c => WORDS.includes(c.kind));
  const start = { ...structuredClone(base), ...args };
  words.forEach(c => { start[c.id] = hint(c, start); });
  // An empty text uses its example, unless the example of this story says it stays empty.
  const read = (given, v = {}, patch) => {
    Object.assign(v, given);
    words.forEach(c => { if (!v[c.id] && !(patch && patch[c.id] === '')) v[c.id] = patch ? start[c.id] : hint(c, v); });
    return v;
  };
  const code = (given, patch) => {
    if (typeof patch === 'string') return patch.trim();
    const v = read(given, { ...structuredClone(base), ...patch }, patch);
    return (spec.code || spec.html)({ ...v, state: keep.includes(v.state) ? v.state : 'default' }, 'example').trim();
  };
  const make = (part, name, patch) => ({
    args: patch && typeof patch === 'object' ? { ...args, ...Object.fromEntries(Object.entries(patch).filter(([k]) => k in args)) } : args,
    render: (given, context) => ({ spec, part, name, patch, given, context, read, base, args, code: () => code(given, patch) }),
    parameters: { docs: { source: { language: 'html' } }, ...(typeof patch === 'string' ? { controls: { disable: true } } : {}) },
  });
  return {
    meta: { args, argTypes: Object.fromEntries(controls.map(c => [key(c), control(c, start)])) },
    playground: make(),
    example: (part, i) => make(part, ...examples[part][i]),
  };
}

// Puts a story on the canvas. When a control changes, only what differs changes, so it moves instead of jumping.
export function paint({ storyFn, showMain, forceRemount }, canvas) {
  const { spec, part, name, patch, given, context, read, base, args, code } = storyFn();
  showMain();
  emitTransformCode(code(), context);
  let at = mounts.get(canvas);
  if (!at || forceRemount || at.id !== context.id || !canvas.contains(at.root)) {
    canvas.innerHTML = `<div class="story" data-ground="dark"><div class="${part ? 'states' : 'live'}"></div></div>`;
    let root = canvas.firstElementChild.firstElementChild;
    // data-hold keeps an example as it is, such as a picture that never finishes loading.
    if (part) { root.innerHTML = '<div data-hold></div>'; root = root.firstElementChild; }
    else if (!document.getElementById('live')) root.id = 'live'; // Some pages look for it.
    const own = part ? `${part}-${++count}` : 'preview', v = typeof patch === 'object' ? { ...structuredClone(base), ...patch } : structuredClone(base);
    at = { id: context.id, root, v, draw(fresh) {
      if (typeof patch === 'string') { if (fresh) { root.innerHTML = patch; spec.start?.(root, read(given, {}), part, name); } return; }
      const next = document.createElement('div');
      next.innerHTML = spec.html(v, own);
      const a = [...root.childNodes], b = [...next.childNodes];
      let changed = a.length !== b.length;
      if (spec.fresh) { root.replaceChildren(...b); changed = true; }
      else { b.forEach((n, i) => { if (a[i]) changed = window.SutraKit.morph(a[i], n, spec.own) || changed; else root.append(n); }); a.slice(b.length).forEach(n => n.remove()); }
      spec.start?.(root, v, part, name);
      if (changed && !fresh && !calm.matches) root.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    }, set(change) {
      if (!root.isConnected) return;
      Object.assign(v, change);
      read({}, v, patch);
      at.draw();
      const shown = Object.fromEntries(Object.entries(change).filter(([k]) => k in args));
      if (Object.keys(shown).length) addons.getChannel().emit(UPDATE_STORY_ARGS, { storyId: context.id, updatedArgs: shown });
    } };
    mounts.set(canvas, at);
    for (const type in spec.events) root.addEventListener(type, e => spec.events[type](e, at.set, v));
    if (root.id === 'live') live[spec.id] = at;
    read(given, v, patch);
    at.draw(true);
  } else {
    read(given, at.v, patch);
    at.draw();
  }
  // Leaving the story ends its playground.
  return () => { if (live[spec.id] === at) delete live[spec.id]; document.getElementById('shown')?.remove(); };
}
