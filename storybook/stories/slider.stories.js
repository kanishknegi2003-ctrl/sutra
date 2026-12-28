// Made by make.mjs from components/slider-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/slider.js';
import '../../components/slider-docs.js';

const page = stories('slider');
export default {
  title: 'Choosing/Slider',
  ...page.meta,
  parameters: { docs: { description: { component: 'Pick a rough amount by dragging. For an exact number, use a text field.' } }, actions: { handles: ["slide:change"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const Error = { name: 'Error', ...page.example('all', 3) };
export const Disabled = { name: 'Disabled', ...page.example('all', 4) };
export const Small = { name: 'Small', ...page.example('sizes', 0) };
export const Medium = { name: 'Medium', ...page.example('sizes', 1) };
export const Large = { name: 'Large', ...page.example('sizes', 2) };
export const OneValueWithEnds = { name: 'One value, with ends', ...page.example('ways', 0) };
export const FromAndTo = { name: 'From and to', ...page.example('ways', 1) };
export const AWordForEachStep = { name: 'A word for each step', ...page.example('ways', 2) };
