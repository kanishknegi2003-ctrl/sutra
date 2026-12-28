// Writes the stories: one file for each component on the website, in the groups of its Components page.
// npm run storybook and npm run build do this first, so a new component gets its stories by itself.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const here = new URL('.', import.meta.url).pathname, site = `${here}../`, read = f => readFileSync(`${site}${f}`, 'utf8');
const plain = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const quote = s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const page = read('components.html');

// The names of a page's examples. Its file runs up to where it hands over its description.
function examples(files) {
  let spec;
  const Stop = class extends Error {}, take = s => { spec = s; throw new Stop(); };
  // Only the names matter here, so what a component's own script would answer is left blank.
  const blank = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => '' : blank, apply: () => blank });
  const window = new Proxy({ SutraPage: take, SutraStory: take, Sutra: {} }, { get: (o, k) => k in o ? o[k] : String(k).startsWith('Sutra') ? blank : undefined });
  const world = vm.createContext({ window, structuredClone, console, matchMedia: () => ({ matches: true }), document: { querySelector: () => null } });
  const kit = read('components/docs-kit.js');
  vm.runInContext(kit.slice(kit.indexOf('\nwindow.SutraKit =')), world);
  for (const f of files) try { vm.runInContext(read(`components/${f}`), world, { filename: f }); } catch (e) { if (!(e instanceof Stop)) throw e; }
  if (!spec) throw new Error(`${files.at(-1)} hands nothing to SutraPage or SutraStory`);
  return Object.entries(spec.examples || {}).flatMap(([part, list]) => list.map(([name], i) => ({ part, i, name })));
}

mkdirSync(`${here}stories`, { recursive: true });
readdirSync(`${here}stories`).forEach(f => rmSync(`${here}stories/${f}`));

// The styles in the order of the Components page. The website's own three stay out.
const styles = [...page.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map(m => m[1]).filter(f => !['styles.css', 'foundations.css', 'components.css'].includes(f));
writeFileSync(`${here}stories/styles.css`, `/* Made by make.mjs. */\n${styles.map(f => `@import '../../${f}';`).join('\n')}\n`);

let files = 0, total = 0;
for (const [, group, cards] of page.matchAll(/<h2 id="kind-\d+">(.*?)<\/h2>(.*?)(?=<h2 id="kind-|<\/main>)/gs))
  for (const [, id, name, about] of cards.matchAll(/data-card="([^"]+)".*?<div class="body"><h3>(.*?)<\/h3><p>(.*?)<\/p>/gs)) {
    const html = read(`components/${id}.html`), scripts = [...html.matchAll(/<script src="([^"?/]+\.js)/g)].map(m => m[1]).filter(f => f !== 'docs-kit.js');
    const docs = existsSync(`${site}components/${id}-docs.js`) ? `${id}-docs.js` : `${id}.js`;
    const words = [docs, ...scripts].map(f => read(`components/${f}`)).join('');
    const events = [...new Set([...read(`components/${scripts.includes(`${id}.js`) ? `${id}.js` : docs}`).matchAll(/['"]([a-z]+:[a-z]+)['"]/g)].map(m => m[1]))];
    const used = { Playground: 1 }, lines = [];
    for (const { part, i, name: said } of examples(words.includes('SutraOverlayPage') ? ['overlay-docs.js', docs] : [docs])) {
      let label = said, n = 1;
      const over = plain(html.match(new RegExp(`<h2[^>]*>([^<]*)</h2>(?:(?!<h2)[^])*?id="${part}"`))?.[1] || '');
      const slug = s => s.replace(/[^A-Za-z0-9]+(.)?/g, (_, c) => (c || '').toUpperCase()).replace(/^\d/, d => `N${d}`).replace(/^./, c => c.toUpperCase());
      // A second Hover is named after the heading above it, such as Cards, hover.
      if (used[slug(label)]) label = `${over}, ${said[0].toLowerCase()}${said.slice(1)}`;
      while (used[slug(label)]) label = `${said} ${++n}`;
      used[slug(label)] = 1;
      lines.push(`export const ${slug(label)} = { name: ${quote(label)}, ...page.example('${part}', ${i}) };`);
    }
    writeFileSync(`${here}stories/${id}.stories.js`, `// Made by make.mjs from components/${docs}. Change that file, not this one.
import { stories } from '../kit.js';
${[...scripts.filter(f => f !== docs), docs].map(f => `import '../../components/${f}';`).join('\n')}

const page = stories('${id}');
export default {
  title: ${quote(`${plain(group)}/${plain(name)}`)},
  ...page.meta,
  parameters: { docs: { description: { component: ${quote(plain(about))} } }${events.length ? `, actions: { handles: ${JSON.stringify(events)} }` : ''} },
};
export const Playground = page.playground;
${lines.join('\n')}
`);
    files++; total += lines.length + 1;
  }
console.log(`${total} stories for ${files} components`);
