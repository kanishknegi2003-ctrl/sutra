// Made by make.mjs from components/tasks-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/tasks-docs.js';

const page = stories('tasks');
export default {
  title: 'AI activity/Tasks',
  ...page.meta,
  parameters: { docs: { description: { component: 'A to-do list that does itself.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const JustStarted = { name: 'Just started', ...page.example('all', 0) };
export const Halfway = { name: 'Halfway', ...page.example('all', 1) };
export const AllDone = { name: 'All done', ...page.example('all', 2) };
export const Closed = { name: 'Closed', ...page.example('all', 3) };
