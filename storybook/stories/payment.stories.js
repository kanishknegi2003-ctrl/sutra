// Made by make.mjs from components/payment-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/radio.js';
import '../../components/payment-docs.js';

const page = stories('payment');
export default {
  title: 'Paying and delivery/Payment method',
  ...page.meta,
  parameters: { docs: { description: { component: 'How people want to pay. One choice, and only the questions it needs.' } }, actions: { handles: ["radios:change"] } },
};
export const Playground = page.playground;
export const Chosen = { name: 'Chosen', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const ACardNeedsItsCVV = { name: 'A card needs its CVV', ...page.example('ways', 0) };
export const OneThatDoesnTWorkNow = { name: 'One that doesn’t work now', ...page.example('ways', 1) };
export const OnlyNames = { name: 'Only names', ...page.example('ways', 2) };
