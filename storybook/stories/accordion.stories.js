// Made by make.mjs from components/accordion-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/accordion.js';
import '../../components/accordion-docs.js';

const page = stories('accordion');
export default {
  title: 'Content/Accordion',
  ...page.meta,
  parameters: { docs: { description: { component: 'Questions that open to show their answer, so a long page stays short.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const Closed = { name: 'Closed', ...page.example('all', 0) };
export const Open = { name: 'Open', ...page.example('all', 1) };
export const Hover = { name: 'Hover', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const Together = { name: 'Together', ...page.example('ways', 0) };
export const Apart = { name: 'Apart', ...page.example('ways', 1) };
