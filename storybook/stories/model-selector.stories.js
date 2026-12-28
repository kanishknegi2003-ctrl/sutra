// Made by make.mjs from components/model-selector-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/float.js';
import '../../components/model-selector.js';
import '../../components/model-selector-docs.js';

const page = stories('model-selector');
export default {
  title: 'AI input/Model selector',
  ...page.meta,
  parameters: { docs: { description: { component: 'Pick who answers: the quick one or the clever one.' } }, actions: { handles: ["model:change"] } },
};
export const Playground = page.playground;
export const Closed = { name: 'Closed', ...page.example('all', 0) };
export const Open = { name: 'Open', ...page.example('all', 1) };
export const SmallInABar = { name: 'Small, in a bar', ...page.example('ways', 0) };
export const OnlyTheNames = { name: 'Only the names', ...page.example('ways', 1) };
