// Writes what an AI reads about the components: package/components.md, with the real HTML of every one, and the lists inside package/CLAUDE.md.
// tools/package.py runs it. The words around the lists in CLAUDE.md are written by hand.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';

const site = new URL('../', import.meta.url).pathname, read = f => readFileSync(site + f, 'utf8');
const plain = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const TEXT = ['text', 'area'], key = c => c.id || c.kind;

// Runs a component's page file in an empty page with Sutra in it, and catches how it describes itself.
function describe(files) {
  const { window } = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only', virtualConsole: new VirtualConsole() });
  Object.assign(window, { matchMedia: () => ({ matches: true, addEventListener() {} }), structuredClone, setInterval: () => 0 });
  for (const name of ['ResizeObserver', 'IntersectionObserver']) window[name] = class { observe() {} unobserve() {} disconnect() {} };
  Object.defineProperty(window.document, 'readyState', { value: 'complete' });
  window.eval(read('package/dist/sutra.js'));
  window.Sutra = { $: (s, el = window.document) => el.querySelector(s), $$: (s, el = window.document) => [...el.querySelectorAll(s)], say() {} };
  window.eval(read('components/docs-kit.js'));
  let spec;
  window.SutraPage = window.SutraStory = s => { spec = s; return { v: {}, set() {}, render() {} }; };
  files.forEach(f => window.eval(read(`components/${f}`)));
  return spec;
}
const values = (spec, change = {}) => {
  const v = { ...structuredClone(spec.base || {}) };
  spec.controls.filter(c => !TEXT.includes(c.kind)).forEach(c => { v[key(c)] = c.kind === 'toggle' ? !!c.value : c.kind === 'range' ? c.value ?? 0 : c.value ?? (c.options || ['neutral'])[0]; });
  Object.assign(v, change);
  spec.controls.filter(c => TEXT.includes(c.kind)).forEach(c => { v[c.id] = typeof c.hint === 'function' ? c.hint(v) : c.hint; });
  return { ...v, state: (spec.keep || ['disabled', 'error']).includes(v.state) ? v.state : 'default' };
};
const code = (spec, change) => (spec.code || spec.html)(values(spec, change), 'example').trim();

// What a choice changes in the HTML: attributes, an icon, or, when the shape itself changes, the whole example.
const tags = html => [...html.matchAll(/<([a-z][\w-]*)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*\/?>/g)];
const parts = html => { const all = {}; for (const [, , inside] of tags(html)) for (const [a] of inside.matchAll(/[\w-]+(?:="[^"]*")?/g)) all[a] = (all[a] || 0) + 1; return all; };
const added = (a, b) => Object.keys(b).filter(k => (b[k] || 0) > (a[k] || 0) && !/^(id|for|name|value|aria-(controls|labelledby|describedby|hidden)|style|d|href|src|alt)(=|$)/.test(k));
const shape = html => tags(html).map(t => t[1]).filter(t => !/^(svg|use|path)$/.test(t)).join(), icons = html => (html.match(/<svg/g) || []).length;
const bare = html => html.replace(/\s+/g, ' ');
function choices(spec) {
  const base = code(spec), was = parts(base), lines = [], blocks = [];
  for (const c of spec.controls.filter(c => !TEXT.includes(c.kind) && c.kind !== 'range')) {
    const id = key(c), label = c.label || id[0].toUpperCase() + id.slice(1), list = c.kind === 'toggle' ? [!c.value] : c.options || ['neutral', 'brand', 'info', 'success', 'warning', 'error'], said = [];
    if (label === 'Picture' && !list.includes('side')) continue; // Only which sample picture is shown.
    for (const o of list) {
      const next = code(spec, { [id]: o }), word = c.kind === 'toggle' ? (o ? 'on' : 'off') : o;
      if (bare(next) === bare(base)) continue;
      const now = parts(next), more = added(was, now), gone = added(now, was), marks = a => a.map(m => `\`${m}\``).join(' ');
      if (c.kind !== 'toggle' && shape(next) !== shape(base) && /^(Type|Look|Mark|Where|What)/.test(label)) { said.push(`${word}: see below`); blocks.push([`${label}: ${word}`, next]); }
      else if (more.length && more.length <= 4) said.push(`${word}: ${marks(more)}`);
      else if (!more.length && gone.length && gone.length <= 4) said.push(`${word}: without ${marks(gone)}`);
      else if (!more.length && !gone.length && icons(next) !== icons(base)) said.push(`${word}: ${icons(next) > icons(base) ? 'with' : 'without'} the \`<svg>\` icon`);
      else if (more.length + gone.length) { said.push(`${word}: see below`); blocks.push([`${label}: ${word}`, next]); }
      else said.push(`${word}: other words or numbers`);
    }
    if (said.length) lines.push(`- ${label}: ${said.join('; ')}`);
  }
  return { lines, blocks };
}
const clean = html => html.replace(/(\.\.\/)*assets\/samples\/(\w+)\.svg/g, 'your-pictures/$2.jpg');

// The notes at the top of a component's files, without what is only about our own files.
const notes = f => (existsSync(`${site}components/${f}`) ? read(`components/${f}`).match(/^\/\*([^]*?)\*\//)?.[1] || '' : '')
  .replace(/\b(?:Add it after|Needs|It needs|Load it) (?:[^.\n]|\.(?=css|js))*\.(?=\s|$)/g, '').split('\n').map(l => l.trim()).join('\n')
  .split(/(?<=[.:])\s(?=[A-Z<])/).filter(s => !/Figma|foundations\.js|only for showing a state in docs/.test(s)).join(' ').replace(/ ?\n ?/g, '\n').trim();

const tokens = read('tokens/component.css'), page = read('components.html'), rows = [], docs = [], groups = [];
for (const [, group, cards] of page.matchAll(/<h2 id="kind-\d+">(.*?)<\/h2>(.*?)(?=<h2 id="kind-|<\/main>)/gs)) {
  groups.push(plain(group)); docs.push(`\n# ${plain(group)}`); rows.push(`\n**${plain(group)}**\n`);
  for (const [, id, words, title, about] of cards.matchAll(/data-card="([^"]+)" data-words="([^"]*)".*?<div class="body"><h3>(.*?)<\/h3><p>(.*?)<\/p>/gs)) {
    const name = plain(title), own = existsSync(`${site}components/${id}-docs.js`) ? `${id}-docs.js` : `${id}.js`;
    const spec = describe(read(`components/${own}`).includes('SutraOverlayPage') ? ['overlay-docs.js', own] : [own]);
    const html = clean(code(spec)), files = existsSync(`${site}components/${id}.css`) ? [`${id}.css`, ...(id === 'button' ? [] : [`${id}.js`])] : read(`components/${own}`).includes('SutraOverlayPage') ? ['overlay.css', 'overlay.js'] : [`${id}.js`];
    const said = files.map(notes).filter(Boolean).join('\n'), { lines: list, blocks } = choices(spec);
    if (/undefined|\[object/.test(html)) throw new Error(`${id}: its HTML has a hole`);
    const first = html.match(/class="((?:su-|btn|field|otp)[\w-]*)/)?.[1];
    rows.push(`- **${name}** \`${first ? '.' + first : 'SutraToast()'}\`: ${plain(about)}`);
    if (!tokens.includes(`--su-${id}-`)) throw new Error(`${id}: no tokens with that name`);
    docs.push(`\n## ${name}\n\n${plain(about)}${words ? ` Also called: ${words}.` : ''}\n${said ? `\n${said}\n` : ''}${list.length ? `\nOptions:\n\n${list.join('\n')}\n` : ''}\n\`\`\`${html.startsWith('<') ? 'html' : 'js'}\n${html}\n\`\`\`${blocks.map(([t, h]) => `\n\n${t}:\n\n\`\`\`html\n${clean(h)}\n\`\`\``).join('')}\n\nTokens: \`--su-${id}-…\``);
  }
}
const head = `# Sutra: every component

The real HTML of all ${rows.filter(r => r.startsWith('- ')).length} components, their options, events and functions. The rules are in CLAUDE.md, next to this file. Don't read all of this at once: search for \`## Name\` and read that part.

- Copy the HTML as it is and change the words, ids, names and values. Every \`id\`, and what points at it (\`for\`, \`aria-*\`, \`data-opens\`, \`popovertarget\`), must be yours and unique on the page.
- "Options" says what to add to that HTML. "without" means: leave it out.
- File names in the notes, such as shared.css or overlay.js, are parts of sutra.css and sutra.js. They are all there already.
- An event is a CustomEvent on the component. What is in { } is in \`event.detail\`.
- "Tokens" is how the names of its own tokens start. Find them all in tokens.css.
- Made by a script from the components themselves, so don't change it by hand.
`;
writeFileSync(`${site}package/components.md`, head + docs.join('\n') + '\n');

// The lists inside CLAUDE.md, between <!--name--> and <!--/name-->.
const colours = [...read('FOUNDATIONS.md').matchAll(/\| `--su-color-(text|surface|border)-` \| Colour \| For \|\n\|[-|]+\|\n((?:\|.*\n)+)/g)].map(([, kind, table]) =>
  `\n**\`--su-color-${kind}-…\`**\n\n${table.trim().split('\n').map(r => r.split('|').map(x => x.trim())).filter(r => !/Not used yet/.test(r[3])).map(r => `- \`${r[1]}\`: ${r[3]}`).join('\n')}`).join('\n');
const lists = { components: rows.join('\n').trim(), colours: colours.trim(), icons: [...read('package/dist/sutra.js').matchAll(/<symbol id="icon-([^"]+)"/g)].map(m => `\`${m[1]}\``).sort().join(', ') };
let guide = read('package/CLAUDE.md');
for (const [name, text] of Object.entries(lists)) {
  const now = new RegExp(`(<!--${name}-->)[^]*?(<!--/${name}-->)`);
  if (!now.test(guide)) throw new Error(`CLAUDE.md has no place for ${name}`);
  guide = guide.replace(now, (_, a, b) => `${a}\n${text}\n${b}`);
}
writeFileSync(`${site}package/CLAUDE.md`, guide);
console.log(`components.md: ${rows.filter(r => r.startsWith('- ')).length} components, ${Math.round((head + docs.join('\n')).length / 1024)} KB. CLAUDE.md: ${Math.round(guide.length / 1024)} KB`);
