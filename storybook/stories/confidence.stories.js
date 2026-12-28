// Made by make.mjs from components/confidence-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/confidence-docs.js';

const page = stories('confidence');
export default {
  title: 'AI output/Confidence score',
  ...page.meta,
  parameters: { docs: { description: { component: 'How sure it is. Sometimes it’s just hungry.' } }, actions: { handles: ["fold:change"] } },
};
export const Playground = page.playground;
export const Low = { name: 'Low', ...page.example('all', 0) };
export const Medium = { name: 'Medium', ...page.example('all', 1) };
export const High = { name: 'High', ...page.example('all', 2) };
export const Hover = { name: 'Hover', ...page.example('all', 3) };
export const Focused = { name: 'Focused', ...page.example('all', 4) };
export const ItSaysWhy = { name: 'It says why', ...page.example('ways', 0) };
