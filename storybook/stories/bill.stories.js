// Made by make.mjs from components/bill-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/bill-docs.js';

const page = stories('bill');
export default {
  title: 'Paying and delivery/Bill summary',
  ...page.meta,
  parameters: { docs: { description: { component: 'What the food costs, what is added, what comes off and what is left to pay.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const Open = { name: 'Open', ...page.example('all', 0) };
export const Closed = { name: 'Closed', ...page.example('all', 1) };
export const Hover = { name: 'Hover', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const NoSavings = { name: 'No savings', ...page.example('ways', 0) };
export const WithATip = { name: 'With a tip', ...page.example('ways', 1) };
