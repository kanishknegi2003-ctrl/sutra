// Made by make.mjs from components/status-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/status-docs.js';

const page = stories('status');
export default {
  title: 'Labels/Status',
  ...page.meta,
  parameters: { docs: { description: { component: 'How something is doing right now, in a word and a colour.' } }, actions: { handles: ["display:grid"] } },
};
export const Playground = page.playground;
export const WithADot = { name: 'With a dot', ...page.example('all', 0) };
export const WithAnIcon = { name: 'With an icon', ...page.example('all', 1) };
export const InABox = { name: 'In a box', ...page.example('all', 2) };
export const DotAndTime = { name: 'Dot and time', ...page.example('ways', 0) };
export const IconAndTime = { name: 'Icon and time', ...page.example('ways', 1) };
export const BoxIconAndTime = { name: 'Box, icon and time', ...page.example('ways', 2) };
