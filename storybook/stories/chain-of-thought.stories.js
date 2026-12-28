// Made by make.mjs from components/chain-of-thought-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/chain-of-thought-docs.js';

const page = stories('chain-of-thought');
export default {
  title: 'AI activity/Chain of thought',
  ...page.meta,
  parameters: { docs: { description: { component: 'Every step it takes, and what it found there.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const Working = { name: 'Working', ...page.example('all', 0) };
export const Done = { name: 'Done', ...page.example('all', 1) };
export const Stopped = { name: 'Stopped', ...page.example('all', 2) };
export const Failed = { name: 'Failed', ...page.example('all', 3) };
export const OneStepOpen = { name: 'One step open', ...page.example('ways', 0) };
