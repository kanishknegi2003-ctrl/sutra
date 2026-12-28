// Made by make.mjs from components/image-generation-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/image-generation-docs.js';

const page = stories('image-generation');
export default {
  title: 'AI activity/Image generation',
  ...page.meta,
  parameters: { docs: { description: { component: 'Watch it paint your dinner.' } } },
};
export const Playground = page.playground;
export const Waiting = { name: 'Waiting', ...page.example('all', 0) };
export const Making = { name: 'Making', ...page.example('all', 1) };
export const Done = { name: 'Done', ...page.example('all', 2) };
export const Failed = { name: 'Failed', ...page.example('all', 3) };
export const Square = { name: 'Square', ...page.example('ways', 0) };
export const Wide = { name: 'Wide', ...page.example('ways', 1) };
