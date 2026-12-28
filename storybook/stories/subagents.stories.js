// Made by make.mjs from components/subagents-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/subagents-docs.js';

const page = stories('subagents');
export default {
  title: 'AI activity/Subagents',
  ...page.meta,
  parameters: { docs: { description: { component: 'Many cooks. This time it helps.' } } },
};
export const Playground = page.playground;
export const JustSent = { name: 'Just sent', ...page.example('all', 0) };
export const Working = { name: 'Working', ...page.example('all', 1) };
export const OneFailed = { name: 'One failed', ...page.example('all', 2) };
export const AllBack = { name: 'All back', ...page.example('all', 3) };
