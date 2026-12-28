// Made by make.mjs from components/checkbox-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/checkbox.js';
import '../../components/checkbox-docs.js';

const page = stories('checkbox');
export default {
  title: 'Choosing/Checkbox',
  ...page.meta,
  parameters: { docs: { description: { component: 'Turns one thing on, or picks several from a short list. Every choice stays in view.' } }, actions: { handles: ["ticks:change"] } },
};
export const Playground = page.playground;
export const Empty = { name: 'Empty', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Ticked = { name: 'Ticked', ...page.example('all', 3) };
export const Some = { name: 'Some', ...page.example('all', 4) };
export const Error = { name: 'Error', ...page.example('all', 5) };
export const Disabled = { name: 'Disabled', ...page.example('all', 6) };
export const DisabledAndTicked = { name: 'Disabled and ticked', ...page.example('all', 7) };
export const WithASecondLine = { name: 'With a second line', ...page.example('all', 8) };
export const WithATickAllRow = { name: 'With a tick all row', ...page.example('ways', 0) };
export const APlainListOneSwitchedOff = { name: 'A plain list, one switched off', ...page.example('ways', 1) };
export const NothingChosenYet = { name: 'Nothing chosen yet', ...page.example('ways', 2) };
