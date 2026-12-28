// Made by make.mjs from components/memory-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/memory.js';
import '../../components/memory-docs.js';

const page = stories('memory');
export default {
  title: 'AI memory/Memory',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it knows about you. Awkward.' } }, actions: { handles: ["memory:forget","memory:on"] } },
};
export const Playground = page.playground;
export const On = { name: 'On', ...page.example('all', 0) };
export const JustForgotten = { name: 'Just forgotten', ...page.example('all', 1) };
export const Off = { name: 'Off', ...page.example('all', 2) };
export const NothingYet = { name: 'Nothing yet', ...page.example('all', 3) };
