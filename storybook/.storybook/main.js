// Storybook for Sutra. The components, their styles and their examples all come from the folders beside this one.
import { readdirSync, readFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url).pathname;

// The icons that the component pages carry, each once.
const icons = () => {
  const all = new Map();
  for (const file of readdirSync(`${root}components`).filter(f => f.endsWith('.html')))
    for (const [symbol, id] of readFileSync(`${root}components/${file}`, 'utf8').matchAll(/<symbol id="([^"]+)".*?<\/symbol>/gs))
      if (!all.has(id)) all.set(id, symbol);
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${[...all.values()].join('')}</svg>`;
};

export default {
  framework: '@storybook/html-vite',
  // In the order of the website's left menu.
  stories: ['../about.mdx', ...[...readFileSync(`${root}components.html`, 'utf8').matchAll(/data-card="([^"]+)"/g)].map(([, id]) => `../stories/${id}.stories.js`)],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  staticDirs: [{ from: '../../assets', to: '/assets' }],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false, interactions: false },
  previewBody: body => `${body}\n${icons()}`,
  previewHead: head => `${head}\n<link rel="icon" href="assets/mark-white.png">`,
  managerHead: head => `${head}\n<link rel="icon" href="assets/mark-white.png"><link rel="stylesheet" href="assets/fonts/fonts.css">
<style>img[alt=Sutra]{width:40px;height:40px}.sidebar-item[data-selected=true],.sidebar-item[data-selected=true]::before{background:#F2A541!important}.sidebar-item[data-selected=true] :is(a,button,span,svg){background:none!important;color:#0D0E12!important}</style>`,
  viteFinal: config => ({ ...config, server: { ...config.server, fs: { allow: [root] } } }),
};
