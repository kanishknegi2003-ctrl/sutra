// Made by make.mjs from components/menu-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/float.js';
import '../../components/menu.js';
import '../../components/menu-docs.js';

const page = stories('menu');
export default {
  title: 'On top of the page/Menu',
  ...page.meta,
  parameters: { docs: { description: { component: 'A short list of things to do that opens beside a button.' } }, actions: { handles: ["menu:pick"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const OnlyWords = { name: 'Only words', ...page.example('ways', 0) };
export const WithKeys = { name: 'With keys', ...page.example('ways', 1) };
export const Choices = { name: 'Choices', ...page.example('ways', 2) };
