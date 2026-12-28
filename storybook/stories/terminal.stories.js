// Made by make.mjs from components/terminal-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/terminal.js';
import '../../components/terminal-docs.js';

const page = stories('terminal');
export default {
  title: 'AI coding/Terminal',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it types when it thinks nobody is looking.' } } },
};
export const Playground = page.playground;
export const Running = { name: 'Running', ...page.example('all', 0) };
export const Done = { name: 'Done', ...page.example('all', 1) };
export const Failed = { name: 'Failed', ...page.example('all', 2) };
