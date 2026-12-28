// Made by make.mjs from components/address-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/address.js';
import '../../components/address-docs.js';

const page = stories('address');
export default {
  title: 'Paying and delivery/Address picker',
  ...page.meta,
  parameters: { docs: { description: { component: 'Where the food should go.' } }, actions: { handles: ["address:change","address:locate"] } },
};
export const Playground = page.playground;
export const Chosen = { name: 'Chosen', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Disabled = { name: 'Disabled', ...page.example('all', 3) };
export const ShortClosed = { name: 'Short, closed', ...page.example('ways', 0) };
export const ShortOpen = { name: 'Short, open', ...page.example('ways', 1) };
export const TooFarAway = { name: 'Too far away', ...page.example('ways', 2) };
export const WhereIAmFound = { name: 'Where I am, found', ...page.example('ways', 3) };
