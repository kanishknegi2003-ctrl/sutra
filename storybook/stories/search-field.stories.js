// Made by make.mjs from components/search-field-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/search-field.js';
import '../../components/search-field-docs.js';

const page = stories('search-field');
export default {
  title: 'Typing/Search field',
  ...page.meta,
  parameters: { docs: { description: { component: 'Finds things. While it waits, it suggests what to look for, one idea at a time.' } }, actions: { handles: ["search:go"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Filled = { name: 'Filled', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
