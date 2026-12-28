// Made by make.mjs from components/selection-toolbar-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/float.js';
import '../../components/ai.js';
import '../../components/selection-toolbar.js';
import '../../components/selection-toolbar-docs.js';

const page = stories('selection-toolbar');
export default {
  title: 'AI input/Selection toolbar',
  ...page.meta,
  parameters: { docs: { description: { component: 'Select some words and make them behave.' } }, actions: { handles: ["rewrite:ask","rewrite:keep","rewrite:undo"] } },
};
export const Playground = page.playground;
export const WordsSelected = { name: 'Words selected', ...page.example('all', 0) };
export const WhenItIsDone = { name: 'When it is done', ...page.example('all', 1) };
export const WhileItWrites = { name: 'While it writes', ...page.example('ways', 0) };
export const TheNewWords = { name: 'The new words', ...page.example('ways', 1) };
