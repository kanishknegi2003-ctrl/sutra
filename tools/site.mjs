// Puts the website and Storybook together in site-build/, for Vercel: node tools/site.mjs
// Storybook goes to /storybook. Only what is in WEBSITE goes online.
import { execSync } from 'node:child_process';
import { cpSync, rmSync, mkdirSync, readdirSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname, out = `${root}site-build/`;
const WEBSITE = ['assets', 'components', 'foundations', 'getting-started', 'intro', 'package', 'tokens'];
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const name of [...WEBSITE, ...readdirSync(root).filter(f => /\.(html|css|js)$/.test(f))]) cpSync(root + name, out + name, { recursive: true });
execSync('npm run stories && npx storybook build -o ../site-build/storybook --disable-telemetry', { cwd: `${root}storybook`, stdio: 'inherit' });
