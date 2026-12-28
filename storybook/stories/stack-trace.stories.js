// Made by make.mjs from components/stack-trace-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/stack-trace.js';
import '../../components/stack-trace-docs.js';

const page = stories('stack-trace');
export default {
  title: 'AI coding/Stack trace',
  ...page.meta,
  parameters: { docs: { description: { component: 'Who dropped the plate.' } }, actions: { handles: ["trace:open","trace:fix"] } },
};
export const Playground = page.playground;
export const Folded = { name: 'Folded', ...page.example('all', 0) };
export const Open = { name: 'Open', ...page.example('all', 1) };
export const OneLine = { name: 'One line', ...page.example('ways', 0) };
