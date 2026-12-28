// Made by make.mjs from components/queue-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/queue.js';
import '../../components/queue-docs.js';

const page = stories('queue');
export default {
  title: 'AI input/Queue',
  ...page.meta,
  parameters: { docs: { description: { component: 'Keep asking. It will get to you.' } }, actions: { handles: ["queue:change"] } },
};
export const Playground = page.playground;
export const ThreeWaiting = { name: 'Three waiting', ...page.example('all', 0) };
export const OneWaiting = { name: 'One waiting', ...page.example('all', 1) };
export const NothingWaiting = { name: 'Nothing waiting', ...page.example('all', 2) };
