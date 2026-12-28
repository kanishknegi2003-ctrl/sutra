// Made by make.mjs from components/suggestions-docs.js. Change that file, not this one.
import { stories } from '../kit.js';
import '../../components/select.js';
import '../../components/slider.js';
import '../../components/text-field.js';
import '../../components/shared.js';
import '../../components/overlay.js';
import '../../components/ai.js';
import '../../components/prompt-input.js';
import '../../components/suggestions-docs.js';

const page = stories('suggestions');
export default {
  title: 'AI input/Suggestions',
  ...page.meta,
  parameters: { docs: { description: { component: 'For when the page is empty and so is your stomach.' } }, actions: { handles: ["prompt:send","prompt:stop"] } },
};
export const Playground = page.playground;
export const Default = { name: 'Default', ...page.example('all', 0) };
export const Hover = { name: 'Hover', ...page.example('all', 1) };
export const Focused = { name: 'Focused', ...page.example('all', 2) };
export const SmallAboveThePromptInput = { name: 'Small, above the prompt input', ...page.example('ways', 0) };
export const InAList = { name: 'In a list', ...page.example('ways', 1) };
export const OnlyTheWords = { name: 'Only the words', ...page.example('ways', 2) };
