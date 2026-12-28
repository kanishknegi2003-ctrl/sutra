// Made by make.mjs from components/select-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/select.js';
import '../../components/select-docs.js';

const page = stories('select');
export default {
  title: 'Choosing/Select',
  ...page.meta,
  parameters: { docs: { description: { component: 'Opens a list to choose from. Use it when the answers are known and there are more than a few.' } }, actions: { handles: ["select:change","select:open"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Filled = { name: 'Filled', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const ChooseOne = { name: 'Choose one', ...page.example('open', 0) };
export const ChooseMany = { name: 'Choose many', ...page.example('open', 1) };
