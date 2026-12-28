// Made by make.mjs from components/diff-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/diff.js';
import '../../components/diff-docs.js';

const page = stories('diff');
export default {
  title: 'AI output/Diff',
  ...page.meta,
  parameters: { docs: { description: { component: 'What it changed, and whether you like it.' } }, actions: { handles: ["changes:answer","changes:done"] } },
};
export const Playground = page.playground;
export const Suggested = { name: 'Suggested', ...page.example('all', 0) };
export const Accepted = { name: 'Accepted', ...page.example('all', 1) };
export const TurnedDown = { name: 'Turned down', ...page.example('all', 2) };
