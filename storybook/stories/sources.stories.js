// Made by make.mjs from components/sources-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/sources-docs.js';

const page = stories('sources');
export default {
  title: 'AI output/Sources',
  ...page.meta,
  parameters: { docs: { description: { component: 'Everyone it asked before it answered.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const Closed = { name: 'Closed', ...page.example('all', 0) };
export const Open = { name: 'Open', ...page.example('all', 1) };
export const OnlyOne = { name: 'Only one', ...page.example('ways', 0) };
