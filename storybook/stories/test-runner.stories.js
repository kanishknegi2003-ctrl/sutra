// Made by make.mjs from components/test-runner-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/test-runner.js';
import '../../components/test-runner-docs.js';

const page = stories('test-runner');
export default {
  title: 'AI coding/Test runner',
  ...page.meta,
  parameters: { docs: { description: { component: 'Is the rice hot? Prove it.' } }, actions: { handles: ["tests:run"] } },
};
export const Playground = page.playground;
export const Running = { name: 'Running', ...page.example('all', 0) };
export const OneFailed = { name: 'One failed', ...page.example('all', 1) };
export const AllPassed = { name: 'All passed', ...page.example('all', 2) };
