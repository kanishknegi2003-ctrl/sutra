// Made by make.mjs from components/side-nav-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/counter.js';
import '../../components/overlay.js';
import '../../components/side-nav.js';
import '../../components/side-nav-docs.js';

const page = stories('side-nav');
export default {
  title: 'Finding the way/Side navigation',
  ...page.meta,
  parameters: { docs: { description: { component: 'The places in a bigger app, down the side. On phones it opens as a drawer.' } }, actions: { handles: ["side:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const WithAPartOpen = { name: 'With a part open', ...page.example('ways', 0) };
export const Narrow = { name: 'Narrow', ...page.example('ways', 1) };
