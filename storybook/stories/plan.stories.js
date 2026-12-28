// Made by make.mjs from components/plan-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/plan.js';
import '../../components/plan-docs.js';

const page = stories('plan');
export default {
  title: 'AI activity/Plan',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it wants to do, before it does it.' } }, actions: { handles: ["plan:start","plan:change"] } },
};
export const Playground = page.playground;
export const Planning = { name: 'Planning', ...page.example('all', 0) };
export const Ready = { name: 'Ready', ...page.example('all', 1) };
export const Started = { name: 'Started', ...page.example('all', 2) };
export const OneStepTakenOut = { name: 'One step taken out', ...page.example('ways', 0) };
