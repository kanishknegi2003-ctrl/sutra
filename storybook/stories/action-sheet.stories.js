// Made by make.mjs from components/action-sheet-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/overlay-docs.js';
import '../../components/action-sheet-docs.js';

const page = stories('action-sheet');
export default {
  title: 'On top of the page/Action sheet',
  ...page.meta,
  parameters: { docs: { description: { component: 'A short list of things to do with something, on a phone.' } } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const OnlyWords = { name: 'Only words', ...page.example('ways', 0) };
export const WithoutATitle = { name: 'Without a title', ...page.example('ways', 1) };
