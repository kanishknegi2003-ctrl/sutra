// Made by make.mjs from components/inline-citation-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/float.js';
import '../../components/inline-citation.js';
import '../../components/inline-citation-docs.js';

const page = stories('inline-citation');
export default {
  title: 'AI output/Inline citation',
  ...page.meta,
  parameters: { docs: { description: { component: 'Says who? Says them.' } } },
};
export const Playground = page.playground;
export const InTheWords = { name: 'In the words', ...page.example('all', 0) };
export const ItsCard = { name: 'Its card', ...page.example('all', 1) };
export const ThreeOfThem = { name: 'Three of them', ...page.example('ways', 0) };
