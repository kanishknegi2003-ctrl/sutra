// Made by make.mjs from components/tooltip-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/float.js';
import '../../components/tooltip.js';
import '../../components/tooltip-docs.js';

const page = stories('tooltip');
export default {
  title: 'On top of the page/Tooltip',
  ...page.meta,
  parameters: { docs: { description: { component: 'A few extra words when you point at something.' } } },
};
export const Playground = page.playground;
export const Above = { name: 'Above', ...page.example('all', 0) };
export const Below = { name: 'Below', ...page.example('all', 1) };
export const OnTheLeft = { name: 'On the left', ...page.example('all', 2) };
export const OnTheRight = { name: 'On the right', ...page.example('all', 3) };
export const WithATitle = { name: 'With a title', ...page.example('ways', 0) };
export const Longer = { name: 'Longer', ...page.example('ways', 1) };
