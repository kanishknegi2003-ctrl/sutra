// Made by make.mjs from components/reasoning-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/reasoning.js';
import '../../components/reasoning-docs.js';

const page = stories('reasoning');
export default {
  title: 'AI activity/Reasoning',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it’s thinking, out loud.' } } },
};
export const Playground = page.playground;
export const Thinking = { name: 'Thinking', ...page.example('all', 0) };
export const Done = { name: 'Done', ...page.example('all', 1) };
export const Hover = { name: 'Hover', ...page.example('all', 2) };
export const Focused = { name: 'Focused', ...page.example('all', 3) };
export const OpenWhileItThinks = { name: 'Open while it thinks', ...page.example('ways', 0) };
export const OpenWhenItIsDone = { name: 'Open when it is done', ...page.example('ways', 1) };
